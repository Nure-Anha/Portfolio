import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const contacts = [
    {
      id: 1,
      name: "Gmail",
      link: "mailto:nureanha99@gmail.com",
      brandColor: "#EA4335",
      delay: 0, // for staggered float
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12" fill="currentColor">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.147C21.69 2.279 24 3.434 24 5.457z" />
        </svg>
      ),
    },
    {
      id: 2,
      name: "Call",
      link: "tel:+8801836349141",
      brandColor: "#4988C4",
      delay: 0.2,
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.82 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      ),
    },
    {
      id: 3,
      name: "WhatsApp",
      link: "https://wa.me/8801836349141",
      brandColor: "#25D366",
      delay: 0.4,
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.675 1.439 5.662 1.439h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-black py-20 flex flex-col items-center justify-center overflow-hidden" id="contact">
      
      {/* Dynamic Heading */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-4">
          <span className="bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent">Get</span>
          <span className="text-white block mt-2">Connected</span>
        </h2>
        <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-12 bg-zinc-800"></span>
            <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Reach out anytime</span>
            <span className="h-[1px] w-12 bg-zinc-800"></span>
        </div>
      </motion.div>

      {/* Floating Icon Grid */}
      <div className="flex gap-10 md:gap-20">
        {contacts.map((app) => (
          <div key={app.id} className="flex flex-col items-center gap-5">
            <motion.a
              href={app.link}
              target="_blank"
              rel="noreferrer"
              // The Floating Animation
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: app.delay
              }}
              whileHover={{ scale: 1.1, rotate: 5, y: -20 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center text-white cursor-pointer group"
              style={{
                backgroundColor: app.brandColor,
                borderRadius: "24%", // iOS Squircle radius
                boxShadow: `0 20px 50px ${app.brandColor}44`,
              }}
            >
              {/* Gloss Layer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-[24%] pointer-events-none" />
              
              {/* Icon Content */}
              <div className="z-10 transition-transform group-hover:drop-shadow-lg">
                {app.icon}
              </div>

              {/* Outer Pulse Effect */}
              <div className={`absolute inset-0 rounded-[24%] border-2 border-white/20 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`} />
            </motion.a>
            
            <motion.span 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               className="text-zinc-600 text-[11px] font-bold tracking-widest uppercase"
            >
              {app.name}
            </motion.span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Contact;