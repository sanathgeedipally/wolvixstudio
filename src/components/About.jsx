import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-white text-black py-20 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-[11px] uppercase tracking-[.14em] text-[#666] mb-3">
            About us
          </p>

          <h2 className="font-display text-[clamp(26px,4vw,40px)] font-black mb-4">
            We build websites that actually work
          </h2>

          <p className="text-[#555] text-sm max-w-lg mx-auto">
            We’re a small team focused on one thing — building websites that
            generate real business results.
          </p>
        </motion.div>

        {/* Core Points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 text-left"
        >
          <div className="bg-[#f7f7f7] border border-[#e5e5e5] rounded-xl p-5">
            <h3 className="font-semibold text-[14px] mb-2">
              No fluff, just results
            </h3>
            <p className="text-[13px] text-[#555]">
              Every decision is based on what improves conversions — not trends
              or opinions.
            </p>
          </div>

          <div className="bg-[#f7f7f7] border border-[#e5e5e5] rounded-xl p-5">
            <h3 className="font-semibold text-[14px] mb-2">
              Small team, focused work
            </h3>
            <p className="text-[13px] text-[#555]">
              You work directly with us — no layers, no miscommunication.
            </p>
          </div>

          <div className="bg-[#f7f7f7] border border-[#e5e5e5] rounded-xl p-5">
            <h3 className="font-semibold text-[14px] mb-2">Built for speed</h3>
            <p className="text-[13px] text-[#555]">
              Most projects go live within 14 days — without compromising
              quality.
            </p>
          </div>
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-[13px] text-[#666]"
        >
          No big agency overhead. Just focused execution.
        </motion.p>
      </div>
    </section>
  );
}
