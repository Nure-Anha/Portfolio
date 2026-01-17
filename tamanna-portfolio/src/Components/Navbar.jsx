import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";

const navLinks = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const navRef = useRef(null);
  const hireBtnRef = useRef(null);

  // Scroll detection for the "Island" effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Magnetic effect for the Hire Me button
  const handleMagnetic = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = hireBtnRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    gsap.to(hireBtnRef.current, { x, y, duration: 0.4, ease: "power2.out" });
  };

  const resetMagnetic = () => {
    gsap.to(hireBtnRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <div className="fixed top-0 left-0 w-full z-[100] flex justify-center pt-6 px-6 pointer-events-none">
      <motion.nav
        ref={navRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`
          pointer-events-auto flex items-center justify-between px-6 py-2.5 rounded-2xl border transition-all duration-500
          ${scrolled 
            ? "w-full max-w-5xl bg-black/80 backdrop-blur-2xl border-white/10 shadow-[0_20px_50px_rgba(15,40,84,0.3)]" 
            : "w-full max-w-6xl bg-transparent border-transparent"
          }
        `}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="relative p-2 bg-gradient-to-br from-[#0F2854] to-[#1C4D8D] rounded-lg border border-[#4988C4]/30 group-hover:rotate-[360deg] transition-transform duration-700">
            <Code2 size={20} className="text-[#BDE8F5]" />
          </div>
          <span className="text-lg font-black tracking-tighter text-white uppercase">
            TAMANNA<span className="bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent">.DEV</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              onClick={() => setActive(link.title)}
              className={`relative px-5 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 group
                ${active === link.title ? "text-white" : "text-white/40 hover:text-white/80"}`}
            >
              {active === link.title && (
                <motion.span
                  layoutId="active-nav-pill"
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-blue-400/20 to-indigo-500/10 rounded-full border border-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-blue-400 shadow-[0_0_10px_#60a5fa] transition-all duration-500 
                ${active === link.title ? "w-1/2 opacity-100" : "w-0 opacity-0 group-hover:w-1/3 group-hover:opacity-50"}`} 
              />
              <span className="relative z-10">{link.title}</span>
            </a>
          ))}
        </div>

        {/* Action Button Area */}
        <div className="flex items-center gap-4">
          <motion.a
            ref={hireBtnRef}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
            href="#contact"
            className="relative hidden sm:flex items-center justify-center group pointer-events-auto"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] blur-xl rounded-xl"
            />
            <div className="absolute inset-[-2px] rounded-xl bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] animate-spin-slow" />
            <div className="relative px-7 py-3 bg-[#050505] text-white rounded-[10px] text-[11px] font-black tracking-[0.2em] flex items-center gap-2 overflow-hidden transition-colors group-hover:bg-transparent">
              <motion.div
                animate={{ x: ['-150%', '150%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              />
              <span className="relative z-10">HIRE ME</span>
              <ArrowUpRight size={14} className="relative z-10 group-hover:rotate-45 transition-transform duration-300" />
            </div>
          </motion.a>

          <button onClick={() => setIsOpen(true)} className="md:hidden p-2.5 text-[#BDE8F5] bg-[#BDE8F5]/5 border border-[#BDE8F5]/10 rounded-xl">
            <Menu size={20} />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center overflow-hidden"
            >
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
              
              <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 p-3 bg-white/5 border border-white/10 rounded-full text-white hover:rotate-90 transition-transform duration-500">
                <X size={28} />
              </button>

              <div className="flex flex-col items-center gap-6">
                {navLinks.map((link, i) => (
                  <motion.a key={link.title} href={link.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    onClick={() => { setActive(link.title); setIsOpen(false); }}
                    className="group relative flex items-center gap-4"
                  >
                    <span className="text-blue-500/40 font-mono text-sm group-hover:text-blue-400">0{i + 1}</span>
                    <span className={`text-5xl md:text-7xl font-black italic tracking-tighter uppercase transition-all duration-500
                      ${active === link.title ? "text-white" : "text-white/20 hover:text-white/60 hover:pl-4"}`}>
                      {link.title}
                    </span>
                    {active === link.title && <motion.div layoutId="mobile-active-dot" className="w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_15px_#60a5fa]" />}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
};

export default Navbar;