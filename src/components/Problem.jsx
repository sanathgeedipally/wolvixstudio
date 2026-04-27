import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const problems = [
  "Your website looks good but brings zero leads",
  "Visitors come… but no one converts",
  "Slow load times are killing your traffic",
  "Your competitors are getting your customers",
  "You rely only on referrals (no system)",
  "Your current site feels outdated and generic",
];

export default function Problem() {
  return (
    <section className="bg-white text-black py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="text-[11px] uppercase tracking-[.14em] text-[#888] mb-3">
            The reality
          </p>

          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-black mb-4">
            Most websites don’t make money
          </h2>

          <p className="text-[#555] max-w-md mx-auto text-sm">
            And if you're facing any of these — you're leaving money on the
            table.
          </p>
        </motion.div>

        {/* Problem List */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {problems.map((p, i) => (
            <motion.div
              key={i}
              variants={item}
              className="bg-[#f7f7f7] border border-[#e5e5e5] rounded-xl p-6 flex items-start gap-3"
            >
              <span className="text-red-500 font-bold text-lg">✕</span>
              <p className="text-[14px] text-[#333]">{p}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Transition to Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="font-display text-[20px] font-semibold mb-3">
            This is exactly what we fix.
          </h3>

          <a
            href="#services"
            className="inline-block bg-black text-white px-6 py-3 rounded-md font-semibold hover:scale-[1.05] transition-all"
          >
            See how we fix it →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
