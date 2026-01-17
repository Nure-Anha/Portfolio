import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Brand/Name Section */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black italic tracking-tighter text-white uppercase">
              Tamanna<span className="text-[#4988C4]">.</span>
            </h2>
            <p className="text-zinc-500 text-xs font-mono mt-2 tracking-widest uppercase">
              MERN Stack Developer
            </p>
          </div>

          {/* Social Links */}
          {/* <div className="flex gap-6">
            {[
              { icon: <Github size={20} />, link: "https://github.com/yourusername" },
              { icon: <Linkedin size={20} />, link: "https://linkedin.com/in/yourusername" },
              { icon: <Twitter size={20} />, link: "https://twitter.com/yourusername" }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, color: "#BDE8F5" }}
                className="text-zinc-500 transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div> */}

          {/* Scroll to Top */}
          {/* Enhanced Scroll to Top */}
<motion.button 
  onClick={scrollToTop}
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  whileHover={{ y: -5 }}
  whileTap={{ scale: 0.9 }}
  className="group relative flex flex-col items-center gap-3 transition-all"
>
  {/* The Pulsing Label */}
  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#4988C4] group-hover:text-[#BDE8F5] transition-colors">
    Back to top
  </span>

  {/* The Animated Circle */}
  <div className="relative">
    {/* Outer Glowing Ring Animation */}
    <motion.div 
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute inset-0 rounded-full bg-[#4988C4] blur-md"
    />
    
    {/* Main Button Circle */}
    <div className="relative p-4 rounded-full bg-black border-2 border-[#4988C4] text-white group-hover:bg-[#4988C4] group-hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(73,136,196,0.4)]">
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowUp size={20} strokeWidth={3} />
      </motion.div>
    </div>
  </div>
</motion.button>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-zinc-600 text-[10px] uppercase tracking-widest font-medium">
            © {currentYear} All Rights Reserved
          </p>
          
          <div className="flex gap-8">
            <span className="text-zinc-600 text-[10px] uppercase tracking-widest font-medium">
              Built with <span className="text-white">React</span> & <span className="text-white">Framer</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;