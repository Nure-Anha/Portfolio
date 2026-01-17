import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Download, Github, Linkedin, Mail, Facebook } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#000000] flex items-center justify-center py-24 px-6 md:px-12 overflow-hidden">
      
      {/* Background Cold Glows */}
      <div className="absolute top-[10%] left-[10%] w-100 h-100 bg-[#0F2854]/30 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[10%] right-[10%] w-87.5 h-87.5 bg-[#1C4D8D]/20 blur-[100px] rounded-full -z-10" />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Side: Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-1.5 rounded-full border border-[#4988C4]/20 bg-[#0F2854]/30 mb-8"
          >
            <span className="text-[10px] font-bold tracking-[0.4em] text-[#BDE8F5] uppercase">
              Welcome to my digital space
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tighter mb-4">
            HELLO, I'M <br />
            <span className="bg-linear-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent">Nure Anha Tamanna</span>
          </h1>

          <div className="text-xl md:text-3xl font-bold text-[#4988C4] min-h-10 mb-8 flex items-center gap-2">
            <span>A</span>
            <span className="bg-linear-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent italic">
              <Typewriter
                options={{
                  strings: ["MERN Stack Developer.", "Frontend Specialist.", "UI/UX Enthusiast."],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                  delay: 80,
                }}
              />
            </span>
          </div>

          <p className="text-gray-400 text-lg max-w-md leading-relaxed mb-10 font-medium">
            Turning complex problems into elegant, <span className="text-white">high-performance</span> digital solutions with a modern tech stack.
          </p>

          <div className="flex items-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(189,232,245,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#BDE8F5] text-[#0F2854] font-black text-xs rounded-full tracking-widest flex items-center gap-2 transition-all shadow-[0_10px_30px_rgba(189,232,245,0.2)]"
            >
              DOWNLOAD RESUME <Download size={16} />
            </motion.button>
            
            <div className="flex items-center gap-4">
              <a href="https://github.com/Nure-Anha" target="blank" className="text-gray-500 hover:text-[#BDE8F5] transition-colors"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/nure-anha-41892a1b8/" className="text-gray-500 hover:text-[#BDE8F5] transition-colors" target="blank"><Linkedin size={20} /></a>
              <a href="https://www.facebook.com/handi.ercel.77/" target="blank" className="text-gray-500 hover:text-[#BDE8F5] transition-colors"><Facebook size={20}/></a>
            </div>
          </div>
        </div>

        {/* Right Side: Organic Shape with Hover Highlight */}
        <div className="flex justify-center lg:justify-center relative">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-64 h-64 md:w-85 md:h-85 group cursor-crosshair"
          >
            {/* The Main Organic Photo Mask */}
            <motion.div 
                animate={{ 
                    borderRadius: [
                        "60% 40% 30% 70% / 60% 30% 70% 40%",
                        "30% 60% 70% 40% / 50% 60% 30% 60%",
                        "60% 40% 30% 70% / 60% 30% 70% 40%"
                    ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full bg-[#080808] border-2 border-[#BDE8F5]/20 overflow-hidden z-10 
                           group-hover:border-[#BDE8F5] group-hover:shadow-[0_0_50px_rgba(189,232,245,0.3)] 
                           transition-all duration-500 ease-out"
            >
              <img 
                src="/my_file/anha.png" 
                alt="Tamanna" 
                className="w-full h-full object-cover  transition-all duration-700 group-hover:scale-110"
              />
            </motion.div>

            {/* Floating Colorful Tech Icons */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              
              {/* React Icon */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-2 bg-[#0A0A0A]/90 border border-[#61DAFB]/30 p-2 rounded-full shadow-[0_0_15px_rgba(97,218,251,0.2)]"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" className="w-6 h-6 md:w-8 md:h-8" />
              </motion.div>

              {/* JS Icon */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/2 -left-10 bg-[#0A0A0A]/90 border border-[#F7DF1E]/30 p-2 rounded-full shadow-[0_0_15px_rgba(247,223,30,0.2)]"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" alt="JS" className="w-6 h-6 md:w-8 md:h-8 rounded-sm" />
              </motion.div>

              {/* Node.js Icon */}
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-6 left-10 bg-[#0A0A0A]/90 border border-[#68A063]/30 p-2 rounded-full shadow-[0_0_15px_rgba(104,160,99,0.2)]"
              >
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" alt="NodeJS" className="w-6 h-6 md:w-8 md:h-8" />
              </motion.div>

              {/* Tailwind Icon */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-10 -right-8 bg-[#0A0A0A]/90 border border-[#06B6D4]/30 p-2 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" alt="Tailwind" className="w-6 h-6 md:w-8 md:h-8" />
              </motion.div>

              {/* MongoDB Icon */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-6 left-12 bg-[#0A0A0A]/90 border border-[#47A248]/30 p-2 rounded-full shadow-[0_0_15px_rgba(71,162,72,0.2)]"
              >
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-6 h-6 md:w-8 md:h-8" />
              </motion.div>

            </div>

            {/* Glowing Pulse Behind Everything */}
            <div className="absolute inset-0 bg-[#4988C4]/5 blur-3xl rounded-full -z-10 animate-pulse" />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;