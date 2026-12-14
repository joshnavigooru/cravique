import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import type { Address, Order, OrderStatusEntry, Payment } from '../types';

interface OrdersViewProps {
  orders: Order[];
  payments: Payment[];
  statusHistory: OrderStatusEntry[];
  addresses: Address[];
  onBrowseRestaurants: () => void;
}

export function OrdersView({
  orders,
  payments,
  statusHistory,
  addresses,
  onBrowseRestaurants,
}: OrdersViewProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  return (
    <motion.div
      key="orders"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-16"
    >
      <h2 className="text-serif text-5xl text-primary italic tracking-tight border-b border-stone-200 pb-12">
        Your Orders
      </h2>

      {orders.length === 0 ? (
        <div className="bg-white p-14 border border-stone-100 shadow-soft text-center space-y-6">
          <p className="text-stone-400 text-sm">No orders placed yet.</p>
          <button
            onClick={onBrowseRestaurants}
            className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] border-b border-primary pb-1"
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const payment = payments.find((p) => p.order_id === order.id);
            const address = addresses.find((a) => a.id === order.address_id);
            const timeline = statusHistory.filter((entry) => entry.order_id === order.id);
            const isExpanded = expandedOrderId === order.id;

            return (
              <div
                key={order.id}
                className="bg-white p-10 md:p-14 border border-stone-100 hover:bg-stone-50/50 transition-colors shadow-soft space-y-6"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                  <div className="flex gap-12 items-center">
                    <p className="text-[9px] font-bold text-stone-300 uppercase tracking-[0.4em]">Ref #{order.id}</p>
                    <div>
                      <h3 className="text-3xl text-primary font-light italic text-serif mb-3">₹{order.total_amount}</h3>
                      <div className="flex flex-wrap items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
                        <span className={order.status === 'Delivered' ? 'text-stone-400' : 'text-primary'}>
                          Status • {order.status}
                        </span>
                        <span className="text-stone-300">{order.order_date}</span>
                        {payment && (
                          <span className="flex items-center gap-1.5 text-stone-400">
                            <CreditCard className="w-3.5 h-3.5" /> {payment.payment_method} ({payment.payment_status})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                    className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.3em] hover:text-primary transition-colors border-b border-stone-200 hover:border-primary pb-1"
                  >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </button>
                </div>

                {isExpanded && (
                  <div className="pt-6 border-t border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-500">
                    <div>
                      <p className="text-[10px] font-bold text-stone-300 uppercase tracking-widest mb-2">
                        Delivery Address
                      </p>
                      <p>{address ? address.address : 'Standard Delivery'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-stone-300 uppercase tracking-widest mb-2">
                        Status History
                      </p>
                      {timeline.length > 0 ? (
                        <ul className="space-y-1">
                          {timeline.map((step) => (
                            <li key={step.id} className="flex justify-between">
                              <span className="font-medium text-primary">{step.status}</span>
                              <span className="text-stone-400">{step.updated_at}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-stone-400">Current status: {order.status}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
