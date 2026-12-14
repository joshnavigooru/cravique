export type UserRole = 'user' | 'admin' | 'guest';

export type View = 'landing' | 'login' | 'signup' | 'home' | 'orders' | 'profile' | 'admin';

export type OrderStatus = 'Placed' | 'Preparing' | 'In Transit' | 'Delivered';

export interface User {
  id: number;
  name: string;
  phone: string;
}

export interface Address {
  id: number;
  user_id: number;
  address: string;
}

export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  tag: string;
  deliveryTime: string;
  image: string;
}

export interface Product {
  id: number;
  restaurant_id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface Order {
  id: number;
  user_id: number;
  address_id: number;
  total_amount: number;
  order_date: string;
  status: OrderStatus;
}

export interface Payment {
  id: number;
  order_id: number;
  payment_method: string;
  payment_status: string;
}

export interface OrderStatusEntry {
  id: number;
  order_id: number;
  status: OrderStatus;
  updated_at: string;
}

export interface Review {
  id: number;
  user_id: number;
  restaurant_id: number;
  rating: number;
  comment: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
