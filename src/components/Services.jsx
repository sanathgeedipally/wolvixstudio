import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Landing pages",
    desc: "One page. One goal. Built to convert traffic into leads or sales — fast and distraction-free.",
    tags: ["Lead gen", "Ad campaigns", "High conversion"],
  },
  {
    num: "02",
    title: "E-commerce stores",
    desc: "Fast, clean, and optimized stores designed to turn visitors into paying customers.",
    tags: ["Shopify", "Custom builds", "Mobile-first"],
  },
  {
    num: "03",
    title: "Website redesigns",
    desc: "We audit your current site and fix what’s costing you leads, speed, and conversions.",
    tags: ["CRO", "Performance", "UX fixes"],
  },
  {
    num: "04",
    title: "Business websites",
    desc: "Professional multi-page websites built for credibility, SEO, and long-term growth.",
    tags: ["SEO-ready", "CMS", "Scalable"],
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

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-[#1a1a1a] py-24 px-6 bg-[#0d0d0d]"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #c8f04c 1px, transparent 0)",
          backgroundSize: "40px 40px",
          transform: "scale(1.15)",
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-[11px] uppercase tracking-[.14em] text-[#c8f04c] mb-3">
            What we do
          </p>

          <h2 className="font-display text-[clamp(28px,4vw,46px)] font-black tracking-tight mb-4">
            Websites built to generate results
          </h2>

          <p className="text-[#9a9a9a] max-w-lg mx-auto text-sm leading-relaxed">
            We focus only on what actually drives leads and sales — no fluff, no
            unnecessary features.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={item}
              className="relative group bg-[#0f0f0f] p-8 rounded-xl border border-[#1f1f1f] hover:border-[#c8f04c]/40 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-xl bg-[#c8f04c]/0 group-hover:bg-[#c8f04c]/5 transition-all duration-300 pointer-events-none" />

              <div className="relative z-10">
                <div className="font-display text-[11px] text-[#c8f04c] mb-4 tracking-wider">
                  {s.num}
                </div>

                <h3 className="font-display text-[18px] font-semibold mb-3 text-white">
                  {s.title}
                </h3>

                <p className="text-[#9a9a9a] text-[14px] leading-relaxed mb-5">
                  {s.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] text-[#aaa] border border-[#2a2a2a] bg-[#111] rounded-full px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-white/95 text-black px-8 py-10 rounded-2xl shadow-xl max-w-xl">
            <h3 className="font-display text-[20px] font-semibold mb-3">
              Not sure what you need?
            </h3>

            <p className="text-[#555] text-sm mb-6">
              We’ll audit your website and show exactly what’s stopping you from
              getting more leads.
            </p>

            <a
              href="#contact"
              className="inline-block bg-black text-white font-semibold px-6 py-3 rounded-md hover:scale-[1.05] active:scale-[0.95] transition-all"
            >
              Get Free Website Audit →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
