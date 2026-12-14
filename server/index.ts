import express from 'express';
import dotenv from 'dotenv';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { getPool, verifyDatabaseConnection } from './db';
import { products as fallbackProducts, restaurants as fallbackRestaurants } from '../src/data';
import type { OrderStatus } from '../src/types';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);
const STATUS_SEQUENCE: OrderStatus[] = ['Placed', 'Preparing', 'In Transit', 'Delivered'];
const SERVICE_FEE = 40;

const DEFAULT_RESTAURANT_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop';
const DEFAULT_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop';

app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await verifyDatabaseConnection();
    res.json({ ok: true, database: process.env.DB_NAME || 'cravique' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database connection error';
    res.status(500).json({ ok: false, error: message });
  }
});

app.get('/api/data', async (_req, res) => {
  try {
    const db = getPool();
    const [users] = await db.query<RowDataPacket[]>('SELECT id, name, phone FROM users');
    const [addresses] = await db.query<RowDataPacket[]>('SELECT id, user_id, address FROM addresses');
    const [restaurantRows] = await db.query<RowDataPacket[]>('SELECT id, name FROM restaurants');
    const [productRows] = await db.query<RowDataPacket[]>(
      'SELECT id, name, price, restaurant_id FROM products'
    );
    const [orderRows] = await db.query<RowDataPacket[]>(
      'SELECT id, user_id, address_id, total_amount, order_date FROM orders ORDER BY id DESC'
    );
    const [payments] = await db.query<RowDataPacket[]>(
      'SELECT id, order_id, payment_method, payment_status FROM payments'
    );
    const [statusHistory] = await db.query<RowDataPacket[]>(
      'SELECT id, order_id, status, updated_at FROM order_status_history ORDER BY id ASC'
    );
    const [reviews] = await db.query<RowDataPacket[]>(
      'SELECT id, user_id, restaurant_id, rating, comment FROM reviews'
    );

    const restaurants = restaurantRows.map((row) => {
      const meta = fallbackRestaurants.find(
        (r) => r.id === Number(row.id) || r.name.toLowerCase() === String(row.name).toLowerCase()
      );
      const restaurantReviews = reviews.filter((rev) => Number(rev.restaurant_id) === Number(row.id));
      const avgRating =
        restaurantReviews.length > 0
          ? Number(
              (
                restaurantReviews.reduce((sum, rev) => sum + Number(rev.rating || 5), 0) /
                restaurantReviews.length
              ).toFixed(1)
            )
          : (meta?.rating ?? 5);

      return {
        id: Number(row.id),
        name: String(row.name),
        rating: avgRating,
        tag: meta?.tag ?? 'Regional • Kitchen',
        deliveryTime: meta?.deliveryTime ?? '25-35 min',
        image: meta?.image ?? DEFAULT_RESTAURANT_IMAGE,
      };
    });

    const products = productRows.map((row) => {
      const meta = fallbackProducts.find(
        (p) => p.id === Number(row.id) || p.name.toLowerCase() === String(row.name).toLowerCase()
      );
      return {
        id: Number(row.id),
        restaurant_id: Number(row.restaurant_id),
        name: String(row.name),
        price: Number(row.price),
        description: meta?.description ?? 'Freshly prepared chef special crafted to order.',
        image: meta?.image ?? DEFAULT_PRODUCT_IMAGE,
      };
    });

    const orders = orderRows.map((row) => {
      const historyForOrder = statusHistory.filter((h) => Number(h.order_id) === Number(row.id));
      const latestStatus = historyForOrder[historyForOrder.length - 1]?.status ?? 'Placed';
      return {
        id: Number(row.id),
        user_id: Number(row.user_id),
        address_id: Number(row.address_id),
        total_amount: Number(row.total_amount),
        order_date: String(row.order_date),
        status: latestStatus as OrderStatus,
      };
    });

    res.json({
      users,
      addresses,
      restaurants,
      products,
      orders,
      payments,
      statusHistory,
      reviews,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load data';
    res.status(500).json({ error: message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const identifier = typeof req.body?.identifier === 'string' ? req.body.identifier.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!identifier || !password) {
    res.status(400).json({ error: 'Name or phone and password are required.' });
    return;
  }

  try {
    const [rows] = await getPool().query<RowDataPacket[]>(
      'SELECT id, name, phone FROM users WHERE (LOWER(name) = LOWER(?) OR phone = ?) AND password = ? LIMIT 1',
      [identifier, identifier, password]
    );
    if (rows.length === 0) {
      res.status(401).json({ error: 'Invalid name/phone or password.' });
      return;
    }
    res.json({ user: rows[0] });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Login failed';
    res.status(500).json({ error: message });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!name || !phone || !password) {
    res.status(400).json({ error: 'Name, phone, and password are required.' });
    return;
  }

  try {
    const [result] = await getPool().query<ResultSetHeader>(
      'INSERT INTO users (name, password, phone) VALUES (?, ?, ?)',
      [name, password, phone]
    );
    res.status(201).json({
      user: {
        id: result.insertId,
        name,
        phone,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Signup failed';
    res.status(500).json({ error: message });
  }
});

app.post('/api/addresses', async (req, res) => {
  const userId = Number(req.body?.userId);
  const address = typeof req.body?.address === 'string' ? req.body.address.trim() : '';

  if (!userId || !address) {
    res.status(400).json({ error: 'userId and address are required.' });
    return;
  }

  try {
    const [result] = await getPool().query<ResultSetHeader>(
      'INSERT INTO addresses (user_id, address) VALUES (?, ?)',
      [userId, address]
    );
    res.status(201).json({
      address: {
        id: result.insertId,
        user_id: userId,
        address,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save address';
    res.status(500).json({ error: message });
  }
});

app.post('/api/orders', async (req, res) => {
  const userId = Number(req.body?.userId) || 1;
  const addressIdInput = Number(req.body?.addressId);
  const items = Array.isArray(req.body?.items) ? req.body.items : [];

  if (items.length === 0) {
    res.status(400).json({ error: 'Cart is empty.' });
    return;
  }

  const connection = await getPool().getConnection();
  try {
    await connection.beginTransaction();

    let addressId = addressIdInput;
    if (!addressId) {
      const [addrRows] = await connection.query<RowDataPacket[]>(
        'SELECT id FROM addresses WHERE user_id = ? ORDER BY id ASC LIMIT 1',
        [userId]
      );
      if (addrRows.length > 0) {
        addressId = Number(addrRows[0].id);
      } else {
        const [fallbackAddr] = await connection.query<RowDataPacket[]>(
          'SELECT id FROM addresses ORDER BY id ASC LIMIT 1'
        );
        addressId = Number(fallbackAddr[0]?.id || 1);
      }
    }

    const productIds = items.map((item: { productId: number }) => Number(item.productId));
    const [productRows] = await connection.query<RowDataPacket[]>(
      `SELECT id, price FROM products WHERE id IN (${productIds.map(() => '?').join(',')})`,
      productIds
    );
    const priceMap = new Map<number, number>(productRows.map((p) => [Number(p.id), Number(p.price)]));

    let subtotal = 0;
    for (const item of items) {
      const price = priceMap.get(Number(item.productId));
      const qty = Math.max(1, Number(item.quantity) || 1);
      if (price === undefined) {
        throw new Error(`Product ${item.productId} not found.`);
      }
      subtotal += price * qty;
    }

    const totalAmount = subtotal + SERVICE_FEE;
    const [orderRes] = await connection.query<ResultSetHeader>(
      'INSERT INTO orders (user_id, address_id, total_amount, order_date) VALUES (?, ?, ?, NOW())',
      [userId, addressId, totalAmount]
    );
    const orderId = orderRes.insertId;

    for (const item of items) {
      const productId = Number(item.productId);
      const qty = Math.max(1, Number(item.quantity) || 1);
      await connection.query('INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)', [
        orderId,
        productId,
        qty,
      ]);
    }

    const [paymentRes] = await connection.query<ResultSetHeader>(
      'INSERT INTO payments (order_id, payment_method, payment_status) VALUES (?, ?, ?)',
      [orderId, 'UPI', 'Success']
    );
    const [historyRes] = await connection.query<ResultSetHeader>(
      'INSERT INTO order_status_history (order_id, status, updated_at) VALUES (?, ?, NOW())',
      [orderId, 'Placed']
    );

    const [orderRows] = await connection.query<RowDataPacket[]>(
      'SELECT id, user_id, address_id, total_amount, order_date FROM orders WHERE id = ?',
      [orderId]
    );
    const [historyRows] = await connection.query<RowDataPacket[]>(
      'SELECT id, order_id, status, updated_at FROM order_status_history WHERE id = ?',
      [historyRes.insertId]
    );

    await connection.commit();

    res.status(201).json({
      order: {
        ...orderRows[0],
        status: 'Placed',
      },
      payment: {
        id: paymentRes.insertId,
        order_id: orderId,
        payment_method: 'UPI',
        payment_status: 'Success',
      },
      statusEntry: historyRows[0],
    });
  } catch (error) {
    await connection.rollback();
    const message = error instanceof Error ? error.message : 'Checkout failed';
    res.status(500).json({ error: message });
  } finally {
    connection.release();
  }
});

app.patch('/api/orders/:id/status', async (req, res) => {
  const orderId = Number(req.params.id);
  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();
    const [historyRows] = await connection.query<RowDataPacket[]>(
      'SELECT status FROM order_status_history WHERE order_id = ? ORDER BY id DESC LIMIT 1',
      [orderId]
    );

    const currentStatus = (historyRows[0]?.status as OrderStatus | undefined) ?? 'Placed';
    const currentIndex = STATUS_SEQUENCE.indexOf(currentStatus);
    if (currentIndex === -1 || currentIndex >= STATUS_SEQUENCE.length - 1) {
      await connection.rollback();
      res.status(400).json({ error: 'Order is already delivered.' });
      return;
    }

    const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
    const [insertRes] = await connection.query<ResultSetHeader>(
      'INSERT INTO order_status_history (order_id, status, updated_at) VALUES (?, ?, NOW())',
      [orderId, nextStatus]
    );
    const [insertedRows] = await connection.query<RowDataPacket[]>(
      'SELECT id, order_id, status, updated_at FROM order_status_history WHERE id = ?',
      [insertRes.insertId]
    );

    await connection.commit();
    res.json({ status: nextStatus, statusEntry: insertedRows[0] });
  } catch (error) {
    await connection.rollback();
    const message = error instanceof Error ? error.message : 'Failed to update status';
    res.status(500).json({ error: message });
  } finally {
    connection.release();
  }
});

async function start() {
  try {
    await verifyDatabaseConnection();
    console.log(`Connected to MySQL database "${process.env.DB_NAME || 'cravique'}".`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('MySQL connection failed:', message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Cravique API listening on http://localhost:${PORT}`);
  });
}

start();
