import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#0d0d0d] py-24 px-6">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[11px] uppercase tracking-[.14em] text-[#c8f04c] mb-3">
            Get started
          </p>

          <h2 className="font-display text-[clamp(30px,4vw,46px)] font-black text-white mb-4">
            Let’s build a website that brings you clients
          </h2>

          <p className="text-[#9a9a9a] text-sm mb-6 max-w-md">
            Book a free audit — we’ll show exactly what’s stopping your website
            from generating leads and how to fix it.
          </p>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/919948431075"
            target="_blank"
            className="inline-block bg-[#25D366] text-black font-semibold px-6 py-3 rounded-md hover:scale-[1.05] transition-all mb-4"
          >
            Chat on WhatsApp →
          </a>

          <p className="text-[#666] text-xs">
            Quick reply. No spam. No pressure.
          </p>
        </motion.div>

        {/* RIGHT SIDE (FORM CARD) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white text-black rounded-2xl p-8 shadow-xl"
        >
          <h3 className="font-display text-[18px] font-semibold mb-4">
            Get your free website audit
          </h3>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your name"
              className="border border-[#ddd] rounded-md px-4 py-3 text-sm outline-none focus:border-black"
            />

            <input
              type="tel"
              placeholder="Phone number"
              className="border border-[#ddd] rounded-md px-4 py-3 text-sm outline-none focus:border-black"
            />

            <button
              type="submit"
              className="bg-black text-white font-semibold py-3 rounded-md hover:scale-[1.03] transition-all"
            >
              Request Audit →
            </button>
          </form>

          <p className="text-[11px] text-[#777] mt-3">
            We’ll get back within 24 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
