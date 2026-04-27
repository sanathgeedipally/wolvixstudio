import useParallax from "../hooks/useParallax";
import useScrollReveal from "../hooks/useScrollReveal";
import { motion } from "framer-motion";

export default function Hero() {
  const bgRef = useParallax(0.35, "up");
  const contentRef = useScrollReveal();

  return (
    <section className="relative overflow-hidden border-b border-[#1a1a1a] min-h-[92vh] flex items-center">
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80')] bg-cover bg-center"
        style={{ transform: "scale(1.15)" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/85 via-[#0d0d0d]/80 to-[#0d0d0d]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full grid md:grid-cols-[1.5fr_1fr] gap-10 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Glow */}
          <div className="absolute -inset-2 bg-[#c8f04c]/10 blur-2xl rounded-2xl" />

          {/* Card */}
          <div className="relative bg-white/95 backdrop-blur-md text-black rounded-2xl p-8 md:p-10 shadow-xl">
            <div className="text-[11px] uppercase tracking-[.14em] text-[#4a4a4a] mb-4">
              Websites for agencies & businesses
            </div>

            <h1 className="font-display text-[clamp(36px,5vw,56px)] font-black leading-[1.1] tracking-tight mb-5">
              We build websites that
              <br />
              <span className="text-black">bring you clients</span>
            </h1>

            <p className="text-[#555] text-[15px] md:text-[16px] leading-relaxed max-w-[600px] mb-7">
              High-converting landing pages and e-commerce stores designed to
              turn visitors into paying customers.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#contact"
                className="bg-black text-white font-semibold text-[14px] px-6 py-3 rounded-md hover:scale-[1.05] active:scale-[0.95] transition-all shadow-md"
              >
                Get Free Website Audit →
              </a>

              <a
                href="#work"
                className="text-[#444] text-[14px] hover:text-black transition-colors"
              >
                View our work →
              </a>
            </div>

            <p className="text-[12px] text-[#777] mt-3">
              No pressure. Just a quick audit to improve your conversions.
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE (VERY IMPORTANT) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden md:block"
        >
          <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-4 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80"
              alt="Website preview"
              className="rounded-md"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
