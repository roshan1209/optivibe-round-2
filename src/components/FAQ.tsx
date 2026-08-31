import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What makes Ecomart different?",
    answer: "Ecomart focuses exclusively on products made from plant-based, renewable, or recycled materials. We prioritize transparency, showing you the environmental impact of every item."
  },
  {
    question: "Are Ecomart products plant-based?",
    answer: "Yes, the vast majority of our products are made from plant-based materials like bamboo, palm leaves, banana fiber, and hemp. Any non-plant components (like stainless steel in a mug) are carefully selected for durability and recyclability."
  },
  {
    question: "How does Ecomart calculate impact?",
    answer: "We use lifecycle assessments provided by our suppliers and independent environmental organizations to estimate the carbon and plastic offset of our products compared to traditional synthetic alternatives."
  },
  {
    question: "Do you offer free delivery?",
    answer: "Yes! We offer free delivery on all orders over ₹1,500. You can track your progress toward free delivery in your shopping cart."
  },
  {
    question: "Can I return a product?",
    answer: "Absolutely. We offer a 30-day return policy for unused items in their original packaging. We also offset the carbon emissions of all return shipping."
  },
  {
    question: "How are product ratings calculated?",
    answer: "Ratings are based on verified customer feedback. When you complete a checkout, you have the opportunity to rate the products you purchased using our leaf rating system (1 to 5 leaves)."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            Everything you need to know about shopping sustainably with Ecomart.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden bg-neutral-50 dark:bg-neutral-900/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-neutral-900 dark:text-white pr-8">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-neutral-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-neutral-600 dark:text-neutral-400">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
