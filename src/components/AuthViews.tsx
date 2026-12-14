import { useState, type FormEvent } from 'react';
import { ArrowRight, ChefHat, Lock, Phone, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import type { View } from '../types';

interface LandingViewProps {
  onEnter: () => void;
  onLoginClick: () => void;
}

export function LandingView({ onEnter, onLoginClick }: LandingViewProps) {
  return (
    <motion.div
      key="landing"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4"
    >
      <div className="relative mb-10 group">
        <div className="w-24 h-24 bg-primary rounded-[2rem] flex items-center justify-center text-white shadow-soft transition-all group-hover:rotate-6">
          <ChefHat className="w-12 h-12 stroke-[1.2]" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-pastel-pink rounded-full border-4 border-white flex items-center justify-center shadow-lg">
          <span className="text-sm font-bold text-white uppercase italic">C</span>
        </div>
      </div>
      <h2 className="text-[#a3a3a3] text-[10px] font-medium uppercase tracking-[0.6em] mb-6">Pastel Dream</h2>
      <h1 className="text-serif text-8xl md:text-[10rem] text-primary mb-8 tracking-tighter leading-none italic">
        Cravique
      </h1>
      <p className="max-w-sm text-neutral-400 font-light text-lg mb-12 leading-relaxed opacity-90">
        Culinary excellence, simplified.
      </p>
      <div className="flex flex-col sm:flex-row gap-8 items-center">
        <button
          onClick={onEnter}
          className="bg-pastel-mint text-primary px-14 py-5 rounded-full font-medium hover:bg-pastel-sage transition-all flex items-center gap-3 text-sm tracking-widest uppercase shadow-lg shadow-pastel-sage/20 group border border-primary/10"
        >
          Enter <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={onLoginClick}
          className="text-neutral-400 hover:text-primary transition-colors font-medium text-[10px] uppercase tracking-widest border-b border-transparent hover:border-primary pb-1"
        >
          Sign In
        </button>
      </div>
    </motion.div>
  );
}

interface LoginViewProps {
  error: string | null;
  onLogin: (identifier: string, password: string) => void;
  onNavigate: (view: View) => void;
}

export function LoginView({ error, onLogin, onNavigate }: LoginViewProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onLogin(identifier.trim(), password);
  };

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="min-h-[80vh] flex items-center justify-center"
    >
      <div className="w-full max-w-sm bg-pastel-mint/30 backdrop-blur-md p-12 rounded-[2.5rem] shadow-soft border border-pastel-mint/50">
        <div className="text-center mb-10">
          <h2 className="text-4xl text-serif italic mb-2 text-primary">Welcome Back</h2>
          <p className="text-neutral-400 font-medium text-[10px] uppercase tracking-widest leading-relaxed">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-primary/60 uppercase tracking-widest ml-4">
              Name or Phone
            </label>
            <div className="relative">
              <UserIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/50" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Joshnavi or 9876543210"
                className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-pastel-sage/20 focus:outline-none focus:border-primary transition-all font-medium text-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-primary/60 uppercase tracking-widest ml-4">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/50" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-pastel-sage/20 focus:outline-none focus:border-primary transition-all font-medium text-primary"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-500 text-center font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-primary text-white font-medium py-4 rounded-full hover:opacity-90 transition-all shadow-lg shadow-primary/5"
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-medium text-neutral-400">
          New client?{' '}
          <button
            onClick={() => onNavigate('signup')}
            className="text-primary underline underline-offset-4 font-bold transition-all hover:opacity-70"
          >
            Join Us
          </button>
        </p>
      </div>
    </motion.div>
  );
}

interface SignupViewProps {
  onSignup: (name: string, phone: string, password: string) => void;
  onNavigate: (view: View) => void;
}

export function SignupView({ onSignup, onNavigate }: SignupViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSignup(name.trim(), phone.trim(), password);
  };

  return (
    <motion.div
      key="signup"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-[80vh] flex items-center justify-center px-4"
    >
      <div className="w-full max-w-sm bg-pastel-pink/30 backdrop-blur-md p-12 rounded-[2.5rem] shadow-soft border border-pastel-pink/50">
        <div className="text-center mb-10">
          <h2 className="text-3xl text-serif italic mb-2 text-primary">Create Account</h2>
          <p className="text-neutral-400 font-medium text-[10px] uppercase tracking-widest">Join our community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative">
              <UserIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/50" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-primary/10 focus:outline-none focus:border-primary transition-all font-medium text-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest ml-1">Phone</label>
            <div className="relative">
              <Phone className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/50" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-pastel-sage/20 focus:outline-none focus:border-primary transition-all font-medium text-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary/60 uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/50" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-pastel-sage/20 focus:outline-none focus:border-primary transition-all font-medium text-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-medium py-4 rounded-full hover:opacity-90 transition-all mt-4 shadow-lg shadow-primary/5"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-medium text-neutral-400">
          Already a member?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-primary underline underline-offset-4 font-bold transition-all hover:opacity-70"
          >
            Sign In
          </button>
        </p>
      </div>
    </motion.div>
  );
}
