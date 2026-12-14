import { useState, type FormEvent } from 'react';
import { Plus, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import type { Address, User } from '../types';

interface ProfileViewProps {
  currentUser: User | null;
  addresses: Address[];
  onAddAddress: (address: string) => void;
  onLogout: () => void;
  onSignInClick: () => void;
}

export function ProfileView({
  currentUser,
  addresses,
  onAddAddress,
  onLogout,
  onSignInClick,
}: ProfileViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newAddress, setNewAddress] = useState('');

  if (!currentUser) {
    return (
      <motion.div
        key="profile-guest"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto bg-white p-12 rounded-[2rem] border border-stone-100 shadow-soft text-center space-y-6 mt-12"
      >
        <h2 className="text-serif text-3xl italic text-primary">Guest Session</h2>
        <p className="text-sm text-stone-400">Sign in to view your profile and saved delivery addresses.</p>
        <button
          onClick={onSignInClick}
          className="bg-primary text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all"
        >
          Sign In
        </button>
      </motion.div>
    );
  }

  const userAddresses = addresses.filter((a) => a.user_id === currentUser.id);

  const handleSaveAddress = (e: FormEvent) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    onAddAddress(newAddress.trim());
    setNewAddress('');
    setIsAdding(false);
  };

  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8"
    >
      <div className="space-y-12">
        <div className="bg-white p-12 border border-pastel-mint/30 rounded-[2rem] shadow-soft bg-gradient-to-br from-white to-pastel-mint/5">
          <div className="w-32 h-32 bg-white rounded-full mx-auto mb-10 overflow-hidden flex items-center justify-center text-primary/30 text-4xl font-light italic text-serif border-4 border-pastel-mint/20 shadow-inner">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-serif text-3xl font-light italic mb-2 text-primary border-b border-pastel-sage/20 pb-4">
            {currentUser.name}
          </h2>
          <div className="space-y-6 pt-6">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest block">User ID</span>
              <span className="font-medium text-stone-600 text-sm block">#{currentUser.id}</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest block">Contact</span>
              <span className="font-medium text-stone-600 text-sm block">+91 {currentUser.phone}</span>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full bg-primary text-white p-5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-primary/5"
        >
          Sign Out
        </button>
      </div>

      <div className="lg:col-span-2 space-y-16">
        <div className="space-y-10">
          <h3 className="text-serif text-2xl italic flex items-center gap-5 pb-6 border-b border-stone-200">
            Saved Locations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-200 border border-stone-200">
            {userAddresses.map((addr, index) => (
              <div key={addr.id} className="bg-white p-10 hover:bg-stone-50 transition-colors">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest">
                    Address {index + 1}
                  </h4>
                  <Settings className="w-3.5 h-3.5 text-stone-300" />
                </div>
                <p className="text-xs font-light text-stone-500 leading-relaxed opacity-80 uppercase tracking-wide">
                  {addr.address}
                </p>
              </div>
            ))}

            {isAdding ? (
              <form onSubmit={handleSaveAddress} className="bg-white p-8 space-y-4">
                <input
                  type="text"
                  required
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="Full delivery address"
                  className="w-full py-2 border-b border-stone-200 text-xs focus:outline-none focus:border-primary"
                />
                <div className="flex gap-4 pt-2">
                  <button
                    type="submit"
                    className="text-[10px] font-bold text-primary uppercase tracking-widest border-b border-primary"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="text-[10px] font-bold text-stone-400 uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsAdding(true)}
                className="bg-stone-50 p-10 flex flex-col items-center justify-center text-stone-300 cursor-pointer hover:bg-white hover:text-primary transition-all"
              >
                <Plus className="w-8 h-8 mb-4 stroke-1" />
                <p className="text-[9px] font-bold uppercase tracking-[0.3em]">New Address</p>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-10">
          <h3 className="text-serif text-2xl italic flex items-center gap-5 pb-6 border-b border-stone-200">
            Payment &amp; Security
          </h3>
          <div className="bg-white p-12 border border-stone-100 shadow-soft">
            <div className="flex justify-between items-center">
              <div className="flex gap-10 items-center">
                <div className="w-16 h-10 border border-stone-200 flex items-center justify-center text-stone-300 font-bold text-xs tracking-tighter italic">
                  UPI
                </div>
                <div>
                  <p className="text-md font-medium text-primary tracking-[0.2em] mb-1">Default Method</p>
                  <p className="text-[9px] text-stone-300 font-bold tracking-widest uppercase">Instant Checkout</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest border border-stone-200 px-4 py-1.5 rounded-full">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
