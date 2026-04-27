import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef();

  const navItems = ["Services", "Work", "Process", "About"];

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) =>
        document.getElementById(item.toLowerCase()),
      );

      const current = sections.find((sec) => {
        if (!sec) return false;
        const rect = sec.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });

      if (current) setActive(current.id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`sticky top-0 z-50 border-b ${
        scrolled
          ? "bg-[rgba(13,13,13,0.92)] backdrop-blur-md border-[#1a1a1a] shadow-md"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-19 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display font-black text-lg tracking-tight text-white"
        >
          <img src="./logoo.png" alt="" className="w-25 h-auto"/><span className="text-[#c8f04c]"></span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                className={`text-sm transition-colors ${
                  active === id ? "text-white" : "text-[#bbb] hover:text-white"
                }`}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="bg-[#c8f04c] text-black text-sm font-semibold px-5 py-2.5 rounded-md hover:scale-[1.05] active:scale-[0.97] transition-all shadow"
          >
            Get My Free Audit →
          </a>
        </div>

        {/* Mobile CTA + Menu */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#contact"
            className="bg-[#c8f04c] text-black text-xs font-semibold px-3 py-2 rounded-md"
          >
            Get Free Audit
          </a>

          <button onClick={() => setOpen(!open)} className="text-white">
            <div className="space-y-1">
              <span className="block w-6 h-[2px] bg-white"></span>
              <span className="block w-6 h-[2px] bg-white"></span>
              <span className="block w-6 h-[2px] bg-white"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 z-40"
            />

            {/* Menu */}
            <motion.div
              ref={menuRef}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="fixed top-0 left-0 w-full bg-[#0d0d0d] border-b border-[#1a1a1a] z-50"
            >
              <div className="flex flex-col px-6 py-6 gap-5">
                {/* TOP BAR (ADD CLOSE BUTTON HERE) */}
                <div className="flex justify-between items-center">
                  <span className="font-display text-white font-bold">
                    Menu
                  </span>

                  <button
                    onClick={() => setOpen(false)}
                    className="text-white text-xl"
                  >
                    ✕
                  </button>
                </div>

                {/* Links */}
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="text-[#ccc] text-sm hover:text-white"
                  >
                    {item}
                  </a>
                ))}

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 bg-[#c8f04c] text-black text-sm font-semibold px-4 py-3 rounded-md text-center"
                >
                  Get My Free Audit →
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
