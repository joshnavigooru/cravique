import { ArrowLeft, ChefHat, LogIn, LogOut, ShoppingCart, User as UserIcon } from 'lucide-react';
import type { User, View } from '../types';

interface HeaderProps {
  view: View;
  currentUser: User | null;
  cartCount: number;
  hasSelectedRestaurant: boolean;
  onBackFromRestaurant: () => void;
  onNavigate: (view: View) => void;
  onOpenCart: () => void;
  onLogout: () => void;
}

export function Header({
  view,
  currentUser,
  cartCount,
  hasSelectedRestaurant,
  onBackFromRestaurant,
  onNavigate,
  onOpenCart,
  onLogout,
}: HeaderProps) {
  const goHome = () => {
    onBackFromRestaurant();
    onNavigate('home');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-pastel-sage/20">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {view === 'home' && hasSelectedRestaurant && (
            <button
              onClick={onBackFromRestaurant}
              aria-label="Back to restaurants"
              className="p-2 -ml-2 rounded-xl hover:bg-stone-100 transition-colors text-primary"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center gap-3 cursor-pointer group" onClick={goHome}>
            <div className="relative">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-soft transition-all group-hover:rotate-6 group-hover:scale-105">
                <ChefHat className="w-7 h-7 stroke-[1.2]" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-pastel-pink rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                <span className="text-[8px] font-bold text-white uppercase italic">C</span>
              </div>
            </div>
            <h1 className="text-xl font-medium tracking-tight text-serif text-primary">Cravique</h1>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-stone-500 font-medium text-xs">
          <button
            onClick={goHome}
            className={`transition-colors ${view === 'home' ? 'text-primary' : 'text-stone-400 hover:text-primary'}`}
          >
            Discover
          </button>
          <button
            onClick={() => onNavigate('orders')}
            className={`transition-colors ${view === 'orders' ? 'text-primary' : 'text-stone-400 hover:text-primary'}`}
          >
            Orders
          </button>
          <button
            onClick={() => onNavigate('admin')}
            className={`transition-colors ${view === 'admin' ? 'text-primary' : 'text-stone-400 hover:text-primary'}`}
          >
            Dashboard
          </button>
        </nav>

        <div className="flex items-center gap-5">
          <button
            aria-label="Open cart"
            className="relative p-2 hover:bg-stone-100 rounded-full transition-colors"
            onClick={onOpenCart}
          >
            <ShoppingCart className="w-5 h-5 text-stone-800" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-stone-900 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <div className="relative group py-1">
            <div className="w-8 h-8 rounded-full cursor-pointer overflow-hidden bg-stone-200 flex items-center justify-center text-stone-600 font-medium text-xs">
              {currentUser ? currentUser.name.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
            </div>

            <div className="absolute right-0 top-9 w-40 pt-1 hidden group-hover:block">
              <div className="bg-white border border-stone-200 rounded-xl shadow-lg p-1">
                {currentUser ? (
                  <>
                    <button
                      onClick={() => onNavigate('profile')}
                      className="w-full text-left p-2.5 hover:bg-stone-50 rounded-lg text-stone-600 flex items-center gap-3 text-xs font-medium transition-colors"
                    >
                      <UserIcon className="w-4 h-4" /> Profile
                    </button>
                    <button
                      onClick={onLogout}
                      className="w-full text-left p-2.5 hover:bg-stone-50 rounded-lg text-rose-500 flex items-center gap-3 text-xs font-medium transition-colors border-t border-stone-100 mt-1"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => onNavigate('login')}
                    className="w-full text-left p-2.5 hover:bg-stone-50 rounded-lg text-stone-600 flex items-center gap-3 text-xs font-medium transition-colors"
                  >
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
