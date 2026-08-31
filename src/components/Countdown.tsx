import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Countdown() {
  const [endTime, setEndTime] = useLocalStorage<number | null>('ecomart_sale_end', null);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isEnded, setIsEnded] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // If no end time exists or it's in the past, create a new one (2 hours from now)
    let target = endTime;
    const now = Date.now();
    const twoHours = 2 * 60 * 60 * 1000;
    
    if (!target || target < now) {
      target = now + twoHours;
      setEndTime(target);
    }

    const interval = setInterval(() => {
      const currentNow = Date.now();
      const distance = target! - currentNow;

      if (distance <= 0) {
        clearInterval(interval);
        setIsEnded(true);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        setProgress(0);
      } else {
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        setTimeLeft({ hours, minutes, seconds });
        setProgress((distance / twoHours) * 100);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime, setEndTime]);

  const pad = (num: number) => num.toString().padStart(2, '0');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-emerald-900 rounded-[30px] p-8 lg:px-10 lg:py-8 text-white card-shadow relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left flex flex-col">
            <h4 className="text-xl md:text-2xl font-bold mb-1 flex items-center justify-center md:justify-start gap-3">
              <Timer className="w-6 h-6 text-emerald-400" />
              Green Hour Sale
            </h4>
            <p className="text-emerald-200 text-sm">Sustainable choices, special prices.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6">
            {isEnded ? (
              <div className="text-xl font-bold bg-white/10 px-8 py-4 rounded-xl backdrop-blur-sm border border-emerald-500/20">
                Offer ended
              </div>
            ) : (
              <>
                <div className="flex gap-2 items-center">
                  <div className="timer-box w-14 h-14 rounded-xl flex items-center justify-center flex-col">
                    <span className="text-xl font-bold leading-none">{pad(timeLeft.hours)}</span>
                    <span className="text-[9px] uppercase opacity-60 mt-1">Hr</span>
                  </div>
                  <span className="text-2xl font-bold self-center opacity-40">:</span>
                  <div className="timer-box w-14 h-14 rounded-xl flex items-center justify-center flex-col">
                    <span className="text-xl font-bold leading-none">{pad(timeLeft.minutes)}</span>
                    <span className="text-[9px] uppercase opacity-60 mt-1">Min</span>
                  </div>
                  <span className="text-2xl font-bold self-center opacity-40">:</span>
                  <div className="timer-box w-14 h-14 rounded-xl flex items-center justify-center flex-col">
                    <span className="text-xl font-bold leading-none">{pad(timeLeft.seconds)}</span>
                    <span className="text-[9px] uppercase opacity-60 mt-1">Sec</span>
                  </div>
                </div>
                
                <div className="hidden md:block h-10 w-[1px] bg-emerald-700/50"></div>
                
                <div className="flex flex-col gap-2 w-full md:w-auto mt-4 md:mt-0 min-w-[200px]">
                  <div className="w-full h-2 bg-emerald-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-400 rounded-full"
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear", duration: 1 }}
                    />
                  </div>
                  <span className="text-[11px] text-emerald-300 font-medium text-center md:text-left">
                    Limited time offer running out
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
