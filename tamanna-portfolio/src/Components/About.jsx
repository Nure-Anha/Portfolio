


// import React from "react";
// import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
// import { Camera, MapPin, Coffee, Heart, Rocket } from "lucide-react";

// const About = () => {
//   // 1. Mouse Tilt Logic
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const mouseXSpring = useSpring(x);
//   const mouseYSpring = useSpring(y);
  
//   // Adjusted rotation for a subtle, professional feel
//   const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
//   const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     x.set((e.clientX - rect.left) / rect.width - 0.5);
//     y.set((e.clientY - rect.top) / rect.height - 0.5);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   const hobbies = [
//     { icon: <Camera size={22} />, label: "Photography", color: "#F472B6" },
//     { icon: <MapPin size={22} />, label: "Exploring", color: "#34D399" },
//     { icon: <Coffee size={22} />, label: "Cafe Hopping", color: "#FB923C" },
//     { icon: <Heart size={22} />, label: "Family Time", color: "#F87171" },
//   ];

//   return (
//     <section className="relative w-full bg-black py-24 px-6 md:px-12 overflow-hidden" id="about">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Section Heading */}
//         <div className="flex items-center gap-4 mb-16">
//           <div className="h-0.5 w-12 bg-[#4988C4]"></div>
//           <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase">
//             About <span className="text-[#BDE8F5]">Me</span>
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
//           {/* LEFT: The Programming Journey (Interactive Tilt Card) */}
//           <motion.div 
//             style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//             onMouseMove={handleMouseMove}
//             onMouseLeave={handleMouseLeave}
//             className="lg:col-span-7"
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="relative p-8 md:p-12 bg-zinc-950 border border-white/10 rounded-[2.5rem] transition-all duration-500 hover:border-[#BDE8F5] group hover:shadow-[0_0_50px_rgba(189,232,245,0.1)]">
              
//               <div className="flex items-center gap-4 mb-8">
//                 <div className="p-3 bg-[#BDE8F5]/10 rounded-2xl text-[#BDE8F5]">
//                   <Rocket size={32} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-white tracking-tight">How it all started...</h3>
//               </div>

//               <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
//                 <p>
//                   As a <span className="text-white font-semibold underline decoration-[#4988C4] decoration-2 underline-offset-4">CSE Student</span>, my path was paved with logic, but web development was where I found my spark. There's a unique power in seeing code instantly breathe life into a screen.
//                 </p>
//                 <p className="text-gray-400 leading-relaxed text-lg">I enjoy working on responsive, modern web applications using technologies like <span className="text-[#BDE8F5] font-bold">JavaScript</span> , <span className="text-[#BDE8F5] font-bold">React</span>, <span className="text-[#BDE8F5] font-bold">Node.js</span> , <span className="text-[#BDE8F5] font-bold">MongoDB</span> and <span className="text-[#BDE8F5] font-bold">Tailwind CSS</span>, with a strong focus on clean UI, smooth interactions, and user-friendly design.</p>
//                 <p>
//                   I thrive on turning a blank VS Code window into a digital experience. To me, coding is the perfect balance of <span className="text-white italic">rigorous logic</span> and <span className="text-white italic">visual elegance</span>.
//                 </p>
//               </div>

//               {/* Quote Block */}
//               <div className="mt-10 border-l-4 pl-6 py-4 bg-white/2 rounded-r-2xl border-r border-y border-white/5">
//                 <p className="text-lg italic text-gray-200 leading-relaxed">
//                   "I don't just build websites; I build digital environments that feel like home."
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//           {/* RIGHT: Bento Column */}
//           <div className="lg:col-span-5 flex flex-col gap-6">
            
//             {/* Top Card: Beyond Code */}
//             <motion.div 
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="p-8 bg-linear-to-br from-[#1C4D8D]/20 via-black to-black border border-white/10 rounded-4xl relative overflow-hidden"
//             >
//               <h3 className="text-xl font-black text-white mb-4 uppercase tracking-widest">
//                     Beyond <span className="text-[#4988C4]">the Code</span>
//                 </h3>
//               <p className="text-gray-400 leading-relaxed mb-6">
//                 When I'm not in front of a monitor, I enjoy getting my hands dirty with <span className="text-white font-bold">Dry clay</span>—turning raw imagination into handmade keyrings. I also love exploring new places, often with a camera in hand. Capturing the symmetry of 
//                 <span className="text-white font-bold"> historical architecture</span> and the warmth of a local cafe is my favorite way to recharge.
//               </p>
              
//               <div className="flex flex-wrap gap-2">
//                 {["Problem Solver", "Coffee Lover", "Visual Storyteller",].map((tag) => (
//                   <span key={tag} className="px-3 py-1 bg-[#BDE8F5]/5 border border-[#BDE8F5]/20 text-[#BDE8F5] text-[10px] font-black uppercase rounded-full tracking-tighter">
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Hobbies Grid */}
//             <div className="grid grid-cols-2 gap-4">
//               {hobbies.map((hobby, index) => (
//                 <motion.div 
//                   key={index}
//                   whileHover={{ y: -5 }}
//                   className="group relative p-6 bg-zinc-950 border border-white/5 rounded-3xl overflow-hidden flex flex-col items-center justify-center gap-3 transition-all"
//                 >
//                   <div 
//                     className="p-3 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
//                     style={{ color: hobby.color, backgroundColor: `${hobby.color}15` }}
//                   >
//                     {hobby.icon}
//                   </div>
//                   <span className="text-[10px] font-black text-gray-400 group-hover:text-white uppercase tracking-widest">
//                     {hobby.label}
//                   </span>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Bottom Quote Box */}
//             <div className="p-6 bg-white/3 border border-white/5 rounded-4xl flex items-center gap-4">
//               <div className="text-[#BDE8F5]">
//                 <Heart size={30} fill="currentColor" />
//               </div>
//               <p className="text-sm text-gray-400 italic leading-relaxed">
//                 "Sharing stories with my parents over tea keeps my world grounded."
//               </p>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;


import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Camera, MapPin, Coffee, Heart, Terminal, Sparkles, Utensils, Zap } from "lucide-react";

const About = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
  };

  const hobbies = [
    { icon: <Sparkles size={22} />, label: "Clay Art", color: "#F472B6", bg: "from-pink-500/20" },
    { icon: <Camera size={22} />, label: "Photography", color: "#BDE8F5", bg: "from-cyan-500/20" },
    { icon: <Coffee size={22} />, label: "Cafes", color: "#FB923C", bg: "from-orange-500/20" },
    { icon: <MapPin size={22} />, label: "Exploring", color: "#34D399", bg: "from-emerald-500/20" },
  ];

  return (
    <section className="relative w-full bg-black py-20 px-6 md:px-12 overflow-hidden" id="about">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        {/* UPDATED: Floating Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            
            initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-4"
          >
            <span className="bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent">
              About
            </span>
            <span className="text-white block mt-2">Me</span>
          </motion.h2>
          
          <div className="flex items-center justify-center gap-2">
              <span className="h-[1px] w-12 bg-zinc-800"></span>
              <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">
                My Story & Passions
              </span>
              <span className="h-[1px] w-12 bg-zinc-800"></span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: The Programming Journey */}
          <motion.div 
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-7 perspective-1000"
          >
            <div className="relative p-8 md:p-12 bg-zinc-950/50 border border-white/10 rounded-[2.5rem] backdrop-blur-xl group hover:border-[#BDE8F5]/50 transition-all duration-700">
              
              {/* Creative Replacement for Rocket: The Pulsing Terminal */}
              <div className="relative mb-8 w-fit">
                <div className="absolute -inset-2 bg-[#BDE8F5]/20 blur-xl rounded-full group-hover:bg-[#BDE8F5]/40 transition-all"></div>
                <div className="relative p-4 bg-zinc-900 border border-white/10 rounded-2xl text-[#BDE8F5]">
                  <Terminal size={32} strokeWidth={2.5} />
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute bottom-4 right-3 w-1.5 h-4 bg-[#BDE8F5]"
                  />
                  <p className="text-lg font-bold tracking-tight">How it all started...</p>
                </div>
              </div>

              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                <p>
                  As a <span className="text-white font-semibold italic underline decoration-[#4988C4] underline-offset-4">CSE Student</span>, my path was paved with logic, but web development was where code became art. There's an addictive power in seeing a script instantly breathe life into a screen.
                </p>
                <p className="text-gray-400 leading-relaxed text-lg">I enjoy working on responsive, modern web applications using technologies like <span className="text-[#BDE8F5] font-bold">JavaScript</span> , <span className="text-[#BDE8F5] font-bold">React</span>, <span className="text-[#BDE8F5] font-bold">Node.js</span> , <span className="text-[#BDE8F5] font-bold">MongoDB</span> and <span className="text-[#BDE8F5] font-bold">Tailwind CSS</span>, with a strong focus on clean UI, smooth interactions, and user-friendly design.
                </p>

                <p>
                  To me, a blank VS Code window isn't empty—it's full of potential. I thrive on the balance between <span className="text-white font-medium">logical complexity</span> and <span className="text-white font-medium">visual elegance</span>.
                </p>
              </div>

              {/* Unique Interactive Quote */}
              <div className="mt-10 group/quote relative p-6 bg-gradient-to-r from-white/[0.03] to-transparent rounded-2xl border-l-4 border-[#4988C4]">
                <Zap size={14} className="absolute -top-2 -left-2 text-[#4988C4] group-hover/quote:scale-150 transition-transform" />
                <p className="text-lg italic text-gray-200">
                  "I don't just build websites; I build digital environments that feel like home."
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Personality & Hobbies */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Top Card: Lifestyle */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 bg-gradient-to-br from-[#1C4D8D]/20 via-zinc-950 to-zinc-950 border border-white/10 rounded-[2.5rem] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4988C4]/5 blur-3xl rounded-full"></div>
              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-widest">
                Beyond <span className="text-[#4988C4]">the Code</span>
                </h3>
              <p className="text-gray-400 leading-relaxed text-md mb-6">
                When the IDE closes, my creativity stays active. From shaping 
                <span className="text-white font-bold"> dry clay keyrings</span> to capturing the quiet symmetry of 
                <span className="text-white font-bold"> old architecture</span>, I find inspiration in the tangible world.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {["Visual Storyteller", "Coffee Lover", "Problem Solver"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 text-[#BDE8F5] text-[10px] font-bold uppercase rounded-lg tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* HOBBY CARDS: The "Glass-Glow" Grid */}
            <div className="grid grid-cols-2 gap-4">
              {hobbies.map((hobby, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative h-32 bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden flex flex-col items-center justify-center gap-2 transition-all"
                >
                  {/* Hover Color Spill */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${hobby.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <motion.div 
                    style={{ color: hobby.color }}
                    className="relative z-10 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12"
                  >
                    {hobby.icon}
                  </motion.div>
                  
                  <span className="relative z-10 text-[10px] font-black text-gray-500 group-hover:text-white uppercase tracking-widest transition-colors">
                    {hobby.label}
                  </span>

                  {/* Corner Accent */}
                  <div 
                    className="absolute top-2 right-2 w-1 h-1 rounded-full"
                    style={{ backgroundColor: hobby.color }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Bottom Quote: The "Grounded" Box */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-[#BDE8F5]/5 border border-[#BDE8F5]/10 rounded-[2rem] flex items-center gap-4 group"
            >
              <div className="relative">
                <Heart size={28} className="text-[#BDE8F5] group-hover:scale-125 transition-transform" fill="currentColor" />
                <motion.div 
                   animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="absolute inset-0 bg-[#BDE8F5] rounded-full blur-md"
                />
              </div>
              <p className="text-sm text-gray-400 italic leading-relaxed">
                "Sharing stories with my parents over tea keeps my world grounded and my inspiration high."
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
