import { useState } from 'react';
import { Clock, MapPin, MessageSquare, Search, Star } from 'lucide-react';
import { motion } from 'motion/react';
import type { Product, Restaurant, Review, User } from '../types';

interface HomeViewProps {
  restaurants: Restaurant[];
  products: Product[];
  reviews: Review[];
  users: User[];
  selectedRestaurant: Restaurant | null;
  deliveryLabel: string;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onAddToCart: (product: Product, restaurantId: number) => void;
}

export function HomeView({
  restaurants,
  products,
  reviews,
  users,
  selectedRestaurant,
  deliveryLabel,
  onSelectRestaurant,
  onAddToCart,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    if (!query) return true;
    const matchesRestaurant =
      restaurant.name.toLowerCase().includes(query) || restaurant.tag.toLowerCase().includes(query);
    const matchesDish = products.some(
      (p) => p.restaurant_id === restaurant.id && p.name.toLowerCase().includes(query)
    );
    return matchesRestaurant || matchesDish;
  });

  if (!selectedRestaurant) {
    return (
      <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
        <div className="mb-20 pt-12 p-12 rounded-[3.5rem] bg-pastel-sage/20 border border-pastel-sage/30">
          <h2 className="text-serif text-6xl md:text-8xl text-primary mb-6 tracking-tight leading-none italic">
            Pure <span className="text-accent">Aesthetic</span>
          </h2>
          <p className="text-neutral-400 text-sm font-medium mb-12 tracking-wide flex items-center gap-2 opacity-80">
            <MapPin className="w-4 h-4 text-primary" /> Delivering to {deliveryLabel}
          </p>
          <div className="relative max-w-xl group">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300 group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants or dishes..."
              className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-primary/10 focus:outline-none focus:border-primary transition-all text-primary placeholder:text-neutral-300 font-medium text-lg"
            />
          </div>
        </div>

        <div className="flex justify-between items-center mb-12">
          <h3 className="text-sm font-bold text-stone-300 uppercase tracking-[0.3em]">Boutique Selection</h3>
        </div>

        {filteredRestaurants.length === 0 ? (
          <p className="text-stone-400 text-sm py-12 text-center">No restaurants matched &ldquo;{searchQuery}&rdquo;.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredRestaurants.map((restaurant) => (
              <motion.div
                key={restaurant.id}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => onSelectRestaurant(restaurant)}
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white mb-6 shadow-soft transition-shadow group-hover:shadow-xl border border-pastel-sage/30">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[10px] font-bold text-primary shadow-sm">
                    <Star className="w-3 h-3 fill-primary" />
                    <span>{restaurant.rating}</span>
                  </div>
                </div>

                <div className="px-2">
                  <h4 className="text-2xl text-primary mb-1 font-medium tracking-tight group-hover:opacity-80 transition-colors">
                    {restaurant.name}
                  </h4>
                  <p className="text-stone-400 text-[10px] font-bold tracking-widest mb-4 whitespace-nowrap overflow-hidden text-ellipsis uppercase">
                    <span className="bg-pastel-blue/40 px-3 py-1 rounded-full text-primary/70">{restaurant.tag}</span>
                  </p>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-stone-500 uppercase tracking-widest pt-4 border-t border-stone-100">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {restaurant.deliveryTime}
                    </span>
                    <span className="w-1 h-1 bg-stone-200 rounded-full" />
                    <span className="text-stone-300">Premium Choice</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    );
  }

  const menuItems = products.filter((p) => p.restaurant_id === selectedRestaurant.id);
  const restaurantReviews = reviews.filter((r) => r.restaurant_id === selectedRestaurant.id);

  return (
    <motion.div key={`restaurant-${selectedRestaurant.id}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="relative h-80 md:h-[500px] rounded-[3.5rem] overflow-hidden mb-20 shadow-soft">
        <img
          src={selectedRestaurant.image}
          alt={selectedRestaurant.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-10 md:p-20 text-white">
          <h2 className="text-serif text-6xl md:text-8xl mb-8 tracking-tight leading-none italic">
            {selectedRestaurant.name}
          </h2>
          <div className="flex flex-wrap items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em]">
            <span className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 font-bold uppercase tracking-widest text-[9px]">
              <Star className="w-3.5 h-3.5 fill-white text-white" />
              {selectedRestaurant.rating} Rating
            </span>
            <span>•</span>
            <span>{selectedRestaurant.tag}</span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> {selectedRestaurant.deliveryTime}
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-3xl font-medium mb-12 text-primary border-b border-pastel-sage/20 pb-8 tracking-tight">
        The Menu
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {menuItems.map((product) => (
          <div key={product.id} className="flex gap-10 items-center group">
            <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-[2.5rem] overflow-hidden bg-stone-100 shadow-soft">
              <img
                src={product.image}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                alt={product.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <h4 className="text-2xl text-primary font-medium tracking-tight">{product.name}</h4>
                <div className="w-1.5 h-1.5 bg-stone-200 rounded-full" />
                <span className="text-xl text-stone-400 font-light italic">₹{product.price}</span>
              </div>
              <p className="text-stone-400 text-sm font-light leading-relaxed line-clamp-2">{product.description}</p>
              <button
                onClick={() => onAddToCart(product, selectedRestaurant.id)}
                className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.4em] hover:text-primary transition-colors border-b border-stone-200 hover:border-primary pb-1"
              >
                Add to Selection
              </button>
            </div>
          </div>
        ))}
      </div>

      {restaurantReviews.length > 0 && (
        <section className="pt-8 border-t border-pastel-sage/20">
          <h3 className="text-2xl font-medium mb-8 text-primary tracking-tight flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-accent" /> Guest Reviews
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {restaurantReviews.map((review) => {
              const reviewer = users.find((u) => u.id === review.user_id);
              return (
                <div key={review.id} className="bg-white p-8 rounded-2xl border border-stone-100 shadow-soft space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">
                      {reviewer?.name ?? 'Guest'}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-primary">
                      <Star className="w-3.5 h-3.5 fill-primary" /> {review.rating}
                    </span>
                  </div>
                  <p className="text-sm text-stone-500 font-light leading-relaxed">{review.comment}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </motion.div>
  );
}
