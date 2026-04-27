import { motion } from "framer-motion";

const projects = [
  {
    tag: "Landing page",
    title: "Coaching brand redesign",
    meta: "Redesigned booking flow + copy",
    result: "↑ 3× leads in 6 weeks",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
  },
  {
    tag: "E-commerce",
    title: "Skincare brand launch",
    meta: "Full store built in 12 days",
    result: "↑ $40k revenue in month 1",
    img: "https://images.unsplash.com/photo-1522199710521-72d69614c702?w=800&q=80",
  },
  {
    tag: "Web app",
    title: "SaaS client portal",
    meta: "Dashboard + billing + auth",
    result: "↓ 80% support tickets",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Work() {
  return (
    <section
      id="work"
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
            Our work
          </p>

          <h2 className="font-display text-[clamp(28px,4vw,46px)] font-black mb-4">
            Real results, not just pretty designs
          </h2>

          <p className="text-[#9a9a9a] max-w-md mx-auto text-sm">
            Every project is built with one goal — generate measurable business
            results.
          </p>
        </motion.div>

        {/* Projects */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {projects.map((p, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group bg-[#0f0f0f] border border-[#1f1f1f] rounded-xl overflow-hidden hover:-translate-y-1 hover:border-[#c8f04c]/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay result */}
                <div className="absolute bottom-3 left-3 bg-[#c8f04c] text-black text-[11px] font-bold px-3 py-1 rounded-md shadow">
                  {p.result}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[.1em] text-[#c8f04c] mb-2">
                  {p.tag}
                </p>

                <h3 className="font-display text-[15px] font-semibold text-white mb-1">
                  {p.title}
                </h3>

                <p className="text-[#9a9a9a] text-[13px]">{p.meta}</p>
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
              Want results like these?
            </h3>

            <p className="text-[#555] text-sm mb-6">
              Let’s build a website that actually generates leads and sales for
              your business.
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
