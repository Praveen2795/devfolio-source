import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { subscribeToNewsletter, isValidEmail } from '../services/emailService';

interface NewsletterProps {
  title?: string;
  subTitle?: string;
  compact?: boolean;
}

const Newsletter: React.FC<NewsletterProps> = ({ 
  title = "Stay Ahead of the Curve", 
  subTitle = "Join 5,000+ engineers getting weekly insights on Large Language Models, Agentic Workflows, and AI Architecture.",
  compact = false
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    if (!isValidEmail(email)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    
    try {
      const success = await subscribeToNewsletter(email);
      if (success) {
        setStatus('success');
        setEmail('');
        // Reset status after 3 seconds
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className={`${compact ? 'py-12' : 'py-20'} px-6 w-full`}>
      <div className="container mx-auto max-w-4xl">
        {/* Removed opacity-0 to ensure visibility. The animation will still handle the fade-in. */}
        <div className="relative rounded-3xl p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 animate-gradient-x animate-fade-in-up">
          <div className="bg-[#020617] rounded-[22px] p-8 md:p-12 text-center relative overflow-hidden">
            {/* Decorative background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1/2 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <h2 className={`${compact ? 'text-2xl' : 'text-3xl md:text-4xl'} font-bold text-white mb-4`}>{title}</h2>
              <p className="text-slate-400 mb-8 max-w-xl mx-auto text-lg">
                {subTitle}
              </p>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  disabled={status === 'success' || status === 'loading'}
                  className={`flex-1 bg-slate-900/80 border rounded-xl px-6 py-4 text-white outline-none transition-all placeholder:text-slate-500 ${
                    status === 'error' 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                />
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className={`px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg min-w-[160px] ${
                    status === 'success'
                      ? 'bg-green-500 text-white'
                      : 'bg-white text-darker hover:bg-slate-200'
                  }`}
                >
                  {status === 'loading' ? (
                    'Joining...'
                  ) : status === 'success' ? (
                    <>
                      Joined <CheckCircle size={18} />
                    </>
                  ) : (
                    <>
                      Subscribe <Send size={18} className="text-primary" />
                    </>
                  )}
                </button>
              </form>
              
              {status === 'error' && (
                <p className="text-red-400 text-sm mt-3 flex items-center justify-center gap-1 animate-pulse">
                  <AlertCircle size={14} /> Please enter a valid email address.
                </p>
              )}
              
              <p className="text-xs text-slate-500 mt-4">
                No spam. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;