import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import type {
  Address,
  CartItem,
  Order,
  OrderStatus,
  OrderStatusEntry,
  Payment,
  Product,
  Restaurant,
  Review,
  User,
  View,
} from './types';
import { Header } from './components/Header';
import { LandingView, LoginView, SignupView } from './components/AuthViews';
import { HomeView } from './components/HomeView';
import { OrdersView } from './components/OrdersView';
import { ProfileView } from './components/ProfileView';
import { AdminView } from './components/AdminView';
import { CartDrawer } from './components/CartDrawer';

interface BootstrapPayload {
  users: User[];
  addresses: Address[];
  restaurants: Restaurant[];
  products: Product[];
  orders: Order[];
  payments: Payment[];
  statusHistory: OrderStatusEntry[];
  reviews: Review[];
}

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  const [users, setUsers] = useState<User[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [statusHistory, setStatusHistory] = useState<OrderStatusEntry[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await fetch('/api/data');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to connect to MySQL API');
      }
      const payload = data as BootstrapPayload;
      setUsers(payload.users);
      setAddresses(payload.addresses);
      setRestaurants(payload.restaurants);
      setProducts(payload.products);
      setOrders(payload.orders);
      setPayments(payload.payments);
      setStatusHistory(payload.statusHistory);
      setReviews(payload.reviews);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Unable to reach backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleLogin = async (identifier: string, password: string) => {
    setLoginError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setLoginError(data.error || 'Sign in failed.');
        return;
      }
      setCurrentUser(data.user as User);
      setView('home');
    } catch {
      setLoginError('Unable to reach server.');
    }
  };

  const handleSignup = async (name: string, phone: string, password: string) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || 'Signup failed.');
        return;
      }
      const user = data.user as User;
      setUsers((prev) => [...prev, user]);
      setCurrentUser(user);
      setView('home');
    } catch {
      setApiError('Unable to create account.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedRestaurant(null);
    setCart([]);
    setView('landing');
  };

  const handleAddToCart = (product: Product, restaurantId: number) => {
    const isDifferentRestaurant = cart.length > 0 && cart[0].product.restaurant_id !== restaurantId;
    if (isDifferentRestaurant && !window.confirm('You have items from another restaurant. Replace them?')) {
      return;
    }

    setCart((prev) => {
      const base = isDifferentRestaurant ? [] : prev;
      const existing = base.find((item) => item.product.id === product.id);
      if (existing) {
        return base.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...base, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    const activeUserId = currentUser?.id ?? 1;
    const userAddress = addresses.find((a) => a.user_id === activeUserId);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: activeUserId,
          addressId: userAddress?.id,
          items: cart.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || 'Checkout failed.');
        return;
      }

      setOrders((prev) => [data.order as Order, ...prev]);
      setPayments((prev) => [...prev, data.payment as Payment]);
      setStatusHistory((prev) => [...prev, data.statusEntry as OrderStatusEntry]);
      setOrderPlaced(true);
      setCart([]);
      setTimeout(() => {
        setOrderPlaced(false);
        setIsCartOpen(false);
        setSelectedRestaurant(null);
      }, 3000);
    } catch {
      setApiError('Checkout failed.');
    }
  };

  const handleAddAddress = async (address: string) => {
    if (!currentUser) return;
    try {
      const response = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, address }),
      });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || 'Failed to add address.');
        return;
      }
      setAddresses((prev) => [...prev, data.address as Address]);
    } catch {
      setApiError('Failed to save address.');
    }
  };

  const handleAdvanceOrderStatus = async (orderId: number) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, { method: 'PATCH' });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || 'Failed to update order status.');
        return;
      }
      const nextStatus = data.status as OrderStatus;
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
      setStatusHistory((prev) => [...prev, data.statusEntry as OrderStatusEntry]);
    } catch {
      setApiError('Failed to update order status.');
    }
  };

  const showHeader = view !== 'landing' && view !== 'login' && view !== 'signup';
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const deliveryLabel = addresses.find((a) => a.user_id === currentUser?.id)?.address ?? 'Boutique Collection';
  const visibleOrders = currentUser ? orders.filter((o) => o.user_id === currentUser.id) : orders;

  return (
    <div className="min-h-screen pb-24 lg:pb-0 font-sans text-primary relative select-none">
      <div className="fixed inset-0 -z-10 bg-white" />
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-pastel-sage rounded-full blur-[120px] opacity-60" />
        <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-pastel-pink rounded-full blur-[100px] opacity-40" />
        <div className="absolute bottom-[10%] left-[20%] w-[35%] h-[35%] bg-pastel-blue rounded-full blur-[110px] opacity-50" />
      </div>

      {showHeader && (
        <Header
          view={view}
          currentUser={currentUser}
          cartCount={cartCount}
          hasSelectedRestaurant={selectedRestaurant !== null}
          onBackFromRestaurant={() => setSelectedRestaurant(null)}
          onNavigate={(nextView) => setView(nextView)}
          onOpenCart={() => setIsCartOpen(true)}
          onLogout={handleLogout}
        />
      )}

      <main className="max-w-7xl mx-auto px-6 py-8">
        {apiError && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs flex items-center justify-between">
            <span>{apiError}</span>
            <button onClick={() => void loadData()} className="underline font-bold">
              Retry
            </button>
          </div>
        )}

        {loading && view !== 'landing' ? (
          <p className="text-center text-stone-400 text-sm py-20">Connecting to MySQL...</p>
        ) : (
          <AnimatePresence mode="wait">
            {view === 'landing' && (
              <LandingView onEnter={() => setView('home')} onLoginClick={() => setView('login')} />
            )}

            {view === 'login' && (
              <LoginView error={loginError} onLogin={handleLogin} onNavigate={setView} />
            )}

            {view === 'signup' && <SignupView onSignup={handleSignup} onNavigate={setView} />}

            {view === 'home' && (
              <HomeView
                restaurants={restaurants}
                products={products}
                reviews={reviews}
                users={users}
                selectedRestaurant={selectedRestaurant}
                deliveryLabel={deliveryLabel}
                onSelectRestaurant={setSelectedRestaurant}
                onAddToCart={handleAddToCart}
              />
            )}

            {view === 'orders' && (
              <OrdersView
                orders={visibleOrders}
                payments={payments}
                statusHistory={statusHistory}
                addresses={addresses}
                onBrowseRestaurants={() => {
                  setSelectedRestaurant(null);
                  setView('home');
                }}
              />
            )}

            {view === 'profile' && (
              <ProfileView
                currentUser={currentUser}
                addresses={addresses}
                onAddAddress={handleAddAddress}
                onLogout={handleLogout}
                onSignInClick={() => setView('login')}
              />
            )}

            {view === 'admin' && (
              <AdminView
                orders={orders}
                users={users}
                reviews={reviews}
                onAdvanceOrderStatus={handleAdvanceOrderStatus}
              />
            )}
          </AnimatePresence>
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        orderPlaced={orderPlaced}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
