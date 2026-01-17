import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, School, Award, FileText } from "lucide-react";

const educationData = [
  {
    type: "University",
    degree: "Bachelor of Science in Computer Science & Engineering",
    institution: "Green University of Bangladesh",
    duration: "2020 — 2025",
    result: "CGPA 3.18 / 4.00",
    description: "Focusing on Software Engineering, Data Structures, and Modern Web Architectures.",
    icon: <GraduationCap size={22} />,
  },
  {
    type: "College",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Motijheel Model College",
    duration: "2017 — 2019",
    result: "GPA 4.50 / 5.00",
    description: "Group: Science. Focused on Physics, Chemistry, Biology, and Higher Mathematics.",
    icon: <Award size={22} />,
  },
  {
    type: "School",
    degree: "Secondary School Certificate (SSC)",
    institution: "Badda Alatunnessa Higher Secondary School",
    duration: "2015 — 2017",
    result: "GPA 4.82 / 5.00",
    description: "Foundational Science studies with a focus on logic and analytical thinking.",
    icon: <School size={22} />,
  }
];

const EducationCard = ({ edu, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="relative group mb-10 w-full"
    >
      {/* The Gradient Border Wrapper */}
      <div className="relative p-[1px] rounded-2xl bg-white/5 transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-[#BDE8F5] group-hover:via-[#4988C4] group-hover:to-[#1C4D8D]">
        
        {/* Card Body */}
        <div className="relative bg-[#080808] rounded-[15px] p-6 md:p-10 overflow-hidden">
          {/* Subtle Corner Glow */}
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#4988C4]/10 blur-3xl group-hover:bg-[#BDE8F5]/20 transition-all duration-500" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Animated Icon Box */}
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-[#4988C4] blur-xl opacity-0 group-hover:opacity-40 transition-opacity" />
                <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-zinc-900 border border-white/10 text-[#BDE8F5] group-hover:scale-110 transition-transform duration-500">
                  {edu.icon}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold  leading-tight text-[#BDE8F5] transition-colors">
                  {edu.degree}
                </h3>
                <p className="text-zinc-500 font-medium mt-1 tracking-wide">{edu.institution}</p>
              </div>
            </div>

            {/* Floating Date Badge */}
            <div className="self-start md:self-center px-5 py-2 rounded-full bg-zinc-900/50 border border-white/10 text-zinc-400 font-mono text-xs flex items-center gap-2 whitespace-nowrap">
              <Calendar size={14} className="text-[#4988C4]" /> {edu.duration}
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <p className="md:col-span-2 text-zinc-400 text-sm md:text-base leading-relaxed">
              {edu.description}
            </p>
            <div className="flex md:justify-end">
              <div className="inline-flex flex-col items-center md:items-end px-6 py-3 rounded-xl bg-zinc-900/80 border border-white/5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#BDE8F5] mb-1">Result achieved</span>
                <span className="text-white font-black font-mono text-lg">{edu.result}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Education = () => {
  return (
    <section className="relative bg-black py-20 px-6 overflow-hidden" id="education">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#1C4D8D10_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* CENTERED HEADER SECTION */}
        <div className="text-center mb-32 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-12 h-1 bg-gradient-to-r from-transparent via-[#4988C4] to-transparent mb-8"
          />
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.85]"
          >
            <span className="bg-linear-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent block">
              Academic
            </span>
            <span className="text-white block mt-2">History</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-zinc-500 font-mono text-xs uppercase tracking-[0.5em] mt-8"
          >
            Learning Path & Achievements
          </motion.p>
        </div>

        {/* Education Stack */}
        <div className="flex flex-col items-center">
          {educationData.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
        </div>

        {/* Footer Action */}
        {/* <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex flex-col items-center gap-6"
        >
          <div className="h-px w-20 bg-zinc-800" />
          <button className="group relative flex items-center gap-3 px-10 py-4 bg-transparent border border-white/10 rounded-full overflow-hidden transition-all hover:border-[#4988C4]">
             <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
             <FileText size={18} className="text-[#BDE8F5]" />
             <span className="text-white font-bold uppercase text-[10px] tracking-[0.3em]">Download Transcript</span>
          </button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Education;