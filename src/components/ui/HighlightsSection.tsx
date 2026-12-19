import { motion } from 'framer-motion';
import { HIGHLIGHTS } from '../../data/profile';

export function HighlightsSection() {
  return (
    <section className="relative w-full px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="glass-panel rounded-3xl p-5 transition hover:border-white/20"
            >
              <span
                className="font-mono-tech text-[10px] uppercase tracking-[0.2em]"
                style={{ color: item.accent }}
              >
                {item.eyebrow}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
