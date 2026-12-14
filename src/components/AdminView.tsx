import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import type { Order, Review, User } from '../types';

interface AdminViewProps {
  orders: Order[];
  users: User[];
  reviews: Review[];
  onAdvanceOrderStatus: (orderId: number) => void;
}

export function AdminView({ orders, users, reviews, onAdvanceOrderStatus }: AdminViewProps) {
  const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);
  const activeOrders = orders.filter((o) => o.status !== 'Delivered').length;
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '—';

  const stats = [
    { label: 'Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}` },
    { label: 'Active Orders', value: String(activeOrders) },
    { label: 'Users', value: String(users.length) },
    { label: 'Service Rating', value: averageRating },
  ];

  return (
    <motion.div
      key="admin"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="flex justify-between items-center mb-12 pt-8">
        <h2 className="text-4xl text-serif italic text-primary border-b border-pastel-sage/20 pb-2">Dashboard</h2>
        <div className="text-stone-300 text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> System Administrator
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-10 border border-pastel-sage/30 rounded-2xl space-y-4 shadow-soft">
            <p className="text-neutral-400 text-[9px] font-bold uppercase tracking-[0.4em] leading-none mb-4">
              {stat.label}
            </p>
            <p className="text-primary text-3xl font-light italic text-serif">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-8 pt-12">
        <h3 className="text-sm font-bold text-stone-300 uppercase tracking-[0.3em]">Orders</h3>
        <div className="border border-stone-100 bg-white">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-8 border-b border-stone-100 flex justify-between items-center hover:bg-stone-50 transition-colors"
            >
              <div className="flex gap-12 items-center">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">ID #{order.id}</p>
                <p className="text-xl text-primary font-medium italic text-serif">₹{order.total_amount}</p>
                <span className="text-[10px] font-medium text-stone-400 uppercase tracking-widest bg-stone-100 px-3 py-1 rounded-full">
                  {order.status}
                </span>
              </div>
              {order.status !== 'Delivered' ? (
                <button
                  onClick={() => onAdvanceOrderStatus(order.id)}
                  className="text-[9px] font-bold text-stone-400 uppercase tracking-[0.3em] hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
                >
                  Advance Status
                </button>
              ) : (
                <span className="text-[9px] font-bold text-stone-300 uppercase tracking-[0.3em]">Completed</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
