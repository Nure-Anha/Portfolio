import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, ChevronRight, Layers, Lightbulb, Rocket } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "PawsNest - Pet Adoption & Product Marketplace",
    image: "/my_file/pawss.png",
    techStack: ["React" ,"Node.js", "Express.js", "FireBase",  "Tailwind CSS", "MongoDB", "Framer Motion"],
    description: "PawsNest is a pet adoption & product marketplace with authentication, dashboards, and CRUD features.",
    liveLink: "https://tamanna-b12a10-frontend-pawsnest.netlify.app/",
    githubClient: "https://github.com/Nure-Anha/Tamanna_B12A10",
    challenges: "Implementing real-time optimistic UI updates while maintaining database consistency was a major hurdle.",
    improvements: "Integration of AI-driven product recommendations and a multi-vendor dashboard system.",
    color: "#4988C4"
  },
  {
    id: 2,
    name: "KiddoLand-Kids Toy Marketplace",
    image: "/my_file/kid.png",
    techStack: ["JS", "React", "Tailwind CSS", "Firebase", "Framer Motion"],
    description: "KiddoLand is a modern kids toy marketplace with authentication, wishlist, and private routes.",
    liveLink: "tamanna-b12a09-kiddoland.netlify.app/",
    githubClient: "https://github.com/Nure-Anha/Tamanna_B12A09",
    challenges: "Implementing location-aware private routing and managing persistent wishlist state via localStorage across various components was a significant technical hurdle.",
    improvements: "Planning to migrate data to a MongoDB backend for cross-device persistence and integrating Stripe for actual payment processing.",
    color: "#BDE8F5"
  },
  {
    id: 3,
    name: "AppVibe - A Modern App Store Experience",
    image: "/my_file/app.png",
    techStack: ["React", "ReCharts", "Tailwind CSS", "js" , "JSON"],
    description: "AppVibe is a modern app store UI built with React featuring search, filters, charts, and install/uninstall functionality.",
    liveLink: "tamanna-b12a08-hero-apps.netlify.app/",
    githubClient: "https://github.com/Nure-Anha/Tamanna_B12A08",
    challenges: "Managing real-time UI synchronization with LocalStorage while transforming JSON data for responsive Recharts visualization was a core technical challenge.",
    improvements: "Future plans include migrating to a cloud-based database for cross-device syncing and implementing a live user-review submission system.",
    color: "#1C4D8D"
  }
];

const ProjectCard = ({ project, onOpen }) => (
  <motion.div
    layoutId={`card-${project.id}`}
    className="group relative bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden hover:border-[#4988C4]/50 transition-colors duration-500"
  >
    <div className="relative h-64 overflow-hidden">
      <motion.img 
        src={project.image} 
        alt={project.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
    </div>

    <div className="p-8">
      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#BDE8F5] transition-colors">
        {project.name}
      </h3>
      <button 
        onClick={() => onOpen(project)}
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#4988C4] hover:text-white transition-colors"
      >
        View Details <ChevronRight size={14} />
      </button>
    </div>
  </motion.div>
);

const DetailsModal = ({ project, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 backdrop-blur-xl bg-black/80"
  >
    <motion.div 
      layoutId={`card-${project.id}`}
      className="bg-[#0f0f0f] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 relative"
    >
      <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/5 rounded-full text-white hover:bg-white/10 z-10">
        <X size={20} />
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="h-64 lg:h-full">
          <img src={project.image} className="w-full h-full object-cover" alt={project.name} />
        </div>
        
        <div className="p-8 md:p-12">
          <h2 className="text-4xl font-black text-white italic mb-2 tracking-tighter uppercase">
            {project.name}
          </h2>
          
          <div className="flex flex-wrap gap-2 my-6">
            {project.techStack.map(tech => (
              <span key={tech} className="px-3 py-1 bg-[#4988C4]/10 border border-[#4988C4]/20 text-[#BDE8F5] rounded-full text-[10px] uppercase font-bold tracking-widest">
                {tech}
              </span>
            ))}
          </div>

          <p className="text-zinc-400 leading-relaxed mb-8">{project.description}</p>

          <div className="space-y-8">
            <div className="flex gap-4">
              <a href={project.liveLink} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold text-xs uppercase transition-transform hover:scale-105">
                Live Demo <ExternalLink size={14} />
              </a>
              <a href={project.githubClient} target="_blank" className="flex items-center gap-2 px-6 py-3 border border-white/10 text-white rounded-full font-bold text-xs uppercase transition-colors hover:bg-white/5">
                Client Repo <Github size={14} />
              </a>
            </div>

            <div className="grid gap-6 border-t border-white/5 pt-8">
              <div className="flex gap-4">
                <Layers className="text-[#4988C4] shrink-0" size={24} />
                <div>
                  <h4 className="text-white font-bold mb-1">Challenges Faced</h4>
                  <p className="text-zinc-500 text-sm">{project.challenges}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Rocket className="text-[#BDE8F5] shrink-0" size={24} />
                <div>
                  <h4 className="text-white font-bold mb-1">Future Plans</h4>
                  <p className="text-zinc-500 text-sm">{project.improvements}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="bg-black py-20 px-6" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
  <motion.h2 
    // The Floating Animation Logic
    initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
    className="text-6xl md:text-7xl font-black italic tracking-tighter uppercase mb-4"
  >
    <span className="bg-gradient-to-r from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] bg-clip-text text-transparent">
      Featured
    </span>
    <span className="text-white block mt-2">Projects</span>
  </motion.h2>

  {/* Optional: Add the matching mono-subtitle to keep the design consistent */}
  <div className="flex items-center justify-center gap-2">
    <span className="h-[1px] w-12 bg-zinc-800"></span>
    <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">
      Selected Works
    </span>
    <span className="h-[1px] w-12 bg-zinc-800"></span>
  </div>
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <DetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;