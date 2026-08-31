import { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Send } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Subscription() {
  const [isSubscribed, setIsSubscribed] = useLocalStorage('ecomart_subscription', false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setIsSubscribed(true);
      setEmail('');
    }, 800);
  };

  if (isSubscribed) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-3xl p-8 lg:p-16 text-center border border-emerald-100 dark:border-emerald-800/50">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Leaf className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">You're part of the Green Change!</h2>
          <p className="text-neutral-600 dark:text-neutral-300 max-w-lg mx-auto">
            Thank you for subscribing. We'll keep you updated on sustainable product releases and biodiversity stories.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-neutral-50 dark:bg-neutral-900 rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12 border border-neutral-200/50 dark:border-neutral-800 overflow-hidden relative">
        {/* Decorative elements */}
        <Leaf className="absolute -top-10 -right-10 w-48 h-48 text-emerald-500/10 dark:text-emerald-900/30 rotate-45" />
        <Leaf className="absolute -bottom-10 -left-10 w-48 h-48 text-emerald-500/10 dark:text-emerald-900/30 -rotate-12" />

        <div className="flex-1 text-center lg:text-left relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Be Part of the Green Change
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto lg:mx-0">
            Subscribe to Ecomart for sustainable product updates, eco-friendly tips, biodiversity stories, and new ways to make everyday choices better for the planet.
          </p>
        </div>

        <div className="flex-1 w-full max-w-md relative z-10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus('idle');
                }}
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-full bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-white shadow-sm pr-16 transition-all"
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-2 bottom-2 aspect-square bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center transition-colors disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                    <Leaf className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <Send className="w-5 h-5 ml-1" />
                )}
              </button>
            </div>
            {status === 'error' && (
              <p className="text-red-500 text-sm px-4">{errorMessage}</p>
            )}
            <p className="text-xs text-neutral-500 dark:text-neutral-500 px-4 text-center lg:text-left">
              By subscribing, you agree to our Privacy Policy. We respect your inbox.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
