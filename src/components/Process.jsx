import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery call",
    desc: "We understand your business, goals, and what’s not working. No fluff, just clarity.",
    time: "Day 1",
  },
  {
    num: "02",
    title: "Strategy + scope",
    desc: "You get a clear plan, timeline, and fixed quote. No surprises later.",
    time: "Day 2–3",
  },
  {
    num: "03",
    title: "Build + review",
    desc: "We build fast and share progress. You give feedback once — we handle the rest.",
    time: "Day 4–12",
  },
  {
    num: "04",
    title: "Launch + handoff",
    desc: "We deploy, test everything, and hand it over. You own it fully.",
    time: "Day 13–14",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Process() {
  return (
    <section
      id="process"
      className="relative border-b border-[#1a1a1a] py-24 px-6 bg-[#0d0d0d]"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-[11px] uppercase tracking-[.14em] text-[#c8f04c] mb-3">
            How it works
          </p>

          <h2 className="font-display text-[clamp(28px,4vw,46px)] font-black mb-4">
            From idea to live in 14 days
          </h2>

          <p className="text-[#9a9a9a] max-w-md mx-auto text-sm">
            A simple, predictable process — no delays, no confusion.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6"
        >
          {steps.map((s, i) => (
            <motion.div
              key={i}
              variants={item}
              className="relative bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl p-7 hover:border-[#c8f04c]/40 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Number */}
              <div className="text-[#c8f04c] font-display text-[14px] font-bold mb-3">
                Step {s.num}
              </div>

              {/* Title */}
              <h3 className="font-display text-[16px] font-semibold text-white mb-2">
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-[#9a9a9a] text-[13px] leading-relaxed mb-4">
                {s.desc}
              </p>

              {/* Time badge */}
              <span className="inline-block text-[11px] bg-[#111] border border-[#2a2a2a] text-[#aaa] px-3 py-1 rounded-full">
                {s.time}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Line + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-[#888] text-sm mb-6">
            No long contracts. No back-and-forth chaos. Just a clear process that works.
          </p>

          <a
            href="#contact"
            className="inline-block bg-[#c8f04c] text-black font-semibold px-6 py-3 rounded-md hover:scale-[1.05] active:scale-[0.95] transition-all"
          >
            Start your project →
          </a>
        </motion.div>
      </div>
    </section>
  );
}