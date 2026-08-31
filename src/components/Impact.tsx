import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Leaf, Droplets, TreePine, Recycle, Users, Sprout } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2 }: { end: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / (duration * 1000), 1);
        
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCount(Math.floor(easeProgress * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export function Impact() {
  const stats = [
    {
      label: "estimated carbon impact avoided",
      value: 12480,
      unit: "kg",
      title: "Carbon Footprint",
      icon: <Droplets className="w-6 h-6 text-emerald-600" />
    },
    {
      label: "plastic alternatives supported",
      value: 8920,
      unit: "kg",
      title: "Plastic Reduced",
      icon: <Recycle className="w-6 h-6 text-emerald-600" />
    },
    {
      label: "nature-positive initiatives",
      value: 4280,
      unit: "",
      title: "Trees Supported",
      icon: <TreePine className="w-6 h-6 text-emerald-600" />
    },
    {
      label: "eco-friendly products purchased",
      value: 15000,
      unit: "+",
      title: "Sustainable Products",
      icon: <Leaf className="w-6 h-6 text-emerald-600" />
    },
    {
      label: "people making greener choices",
      value: 6500,
      unit: "+",
      title: "Customers",
      icon: <Users className="w-6 h-6 text-emerald-600" />
    },
    {
      label: "plant-based materials used",
      value: 24800,
      unit: "kg",
      title: "Natural Materials",
      icon: <Sprout className="w-6 h-6 text-emerald-600" />
    }
  ];

  return (
    <section id="impact" className="py-24 bg-neutral-50 dark:bg-neutral-900 border-y border-neutral-200/50 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            Small Choices. <br className="hidden md:block" />
            <span className="text-emerald-600">Collective Impact.</span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Every sustainable purchase contributes to a larger movement. Together, our customers help reduce waste, support natural materials, and encourage biodiversity-friendly production.
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-4 italic">
            *Demo/sample impact data for conceptual purposes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 p-8 rounded-3xl shadow-sm border border-neutral-100 dark:border-neutral-700/50 hover:border-emerald-200 dark:hover:border-emerald-800 transition-colors"
            >
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-6">
                {stat.icon}
              </div>
              <h3 className="text-lg font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                {stat.title}
              </h3>
              <div className="text-4xl font-extrabold text-neutral-900 dark:text-white mb-2 flex items-baseline">
                <AnimatedCounter end={stat.value} />
                <span className="text-xl ml-1">{stat.unit}</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
