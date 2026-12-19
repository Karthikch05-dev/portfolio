import { motion } from 'framer-motion';
import { HIGHLIGHTS } from '../../data/profile';

export function HighlightsSection() {
  return (
    <section className="relative w-full bg-transparent px-6 py-12 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="bg-[#050507] p-6"
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#ff3b1d]">
                {item.eyebrow}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
