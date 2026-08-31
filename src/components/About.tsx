import { motion } from 'motion/react';
import { Leaf, Search, Globe } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            Shopping With <span className="text-emerald-600">Purpose</span>
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Ecomart is a concept sustainable marketplace built around a simple idea: everyday shopping can be better for people and the planet. We bring together products inspired by nature and made from renewable or plant-based materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800"
          >
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-6">
              <Leaf className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Better Materials</h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Products designed around natural and renewable materials, replacing fossil-fuel plastics with plant-based alternatives.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800"
          >
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-6">
              <Search className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Conscious Choices</h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Helping customers understand the impact behind everyday purchases with transparent sourcing and lifecycle information.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800"
          >
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Biodiversity</h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Supporting a future where nature and commerce can coexist, encouraging production that works with ecosystems, not against them.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
