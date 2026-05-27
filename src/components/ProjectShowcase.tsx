import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS, Project } from "../data";
import { Maximize2, MapPin, Calendar, LayoutGrid, X, PlusCircle } from "lucide-react";

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { value: "all", label: "Show All" },
    { value: "turnkey", label: "Turnkey Villas" },
    { value: "kitchen", label: "Modular Cuisines" },
    { value: "wardrobe", label: "Closets & Wardrobes" },
    { value: "living", label: "Living Spaces" },
    { value: "bedroom", label: "Private Suites" },
  ];

  const filteredProjects = activeCategory === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Absolute decorative watermark logo */}
      <div className="absolute right-[-10%] top-[40%] text-[#2D6A6A]/3 font-serif text-[12vw] font-bold tracking-widest uppercase select-none pointer-events-none">
        PAIMAISH
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3 font-medium">
            Exquisite Showcases
          </span>
          <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
            Selected Turnkey Projects
          </h2>
          <div className="h-[1px] w-20 bg-[#C9A84C] mx-auto mb-6"></div>
          <p className="font-sans text-sm md:text-base text-[#1C1C1C]/70 leading-relaxed">
            Step inside our curated catalog of bespoke penthouses, modular kitchens, and signature master suites delivered in Gurugram NCR. Every detail represents hours of planning and raw artisan craft.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-semibold rounded-xs transition-all duration-500 focus:outline-none ${
                  isActive
                    ? "bg-[#2D6A6A] text-[#FAF8F5] shadow-md border-b-[2px] border-[#C9A84C]"
                    : "bg-transparent text-[#1C1C1C]/65 border border-dashed border-[#1C1C1C]/15 hover:border-[#2D6A6A]/40 hover:text-[#2D6A6A]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Bento/Card Grid (With Slow Animation transitions) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer overflow-hidden bg-white rounded-xs border border-[#2D6A6A]/5 hover:shadow-xl transition-all duration-500"
              >
                {/* Image Section */}
                <div className="aspect-[4/3] w-full relative overflow-hidden bg-stone-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                  {/* Absolute Accent tags on image */}
                  <span className="absolute top-4 left-4 bg-[#C9A84C] text-[#1C1C1C] px-3 py-1 rounded-xs font-sans text-[9px] uppercase tracking-widest font-bold">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Card Info Details */}
                <div className="p-6 relative">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#C9A84C] font-semibold uppercase tracking-widest mb-1 font-sans">
                    <MapPin className="w-3 h-3" />
                    <span>{project.location.split(",")[0]}</span>
                  </div>
                  
                  <h3 className="font-serif text-lg md:text-xl text-[#1C1C1C] font-semibold tracking-tight mb-2 group-hover:text-[#2D6A6A] transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="font-sans text-[12px] text-[#1C1C1C]/65 leading-relaxed line-clamp-2 mb-4">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-sans text-[#1C1C1C]/50 border-t border-dashed border-[#1C1C1C]/10 pt-4">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <LayoutGrid className="w-3.5 h-3.5" /> {project.size}
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" /> {project.duration}
                    </span>
                  </div>
                  
                  {/* Subtle hover icon cue */}
                  <div className="absolute right-6 top-6 bg-white/10 group-hover:bg-[#2D6A6A] rounded-full p-2 text-white opacity-0 group-hover:opacity-100 shrink-0 transform translate-y-3 group-hover:translate-y-0 transition-all duration-500 shadow-md">
                    <Maximize2 className="w-3.5 h-3.5 text-[#FAF8F5]" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Deep Dive Case Study Drawer Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-50 bg-[#1C1C1C]/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FAF8F5] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-sm border border-[#C9A84C]/25 text-[#1C1C1C] shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-4 top-4 z-10 bg-[#FAF8F5]/90 hover:bg-[#2D6A6A] hover:text-white rounded-full p-2.5 border border-[#1C1C1C]/10 transition-all duration-300 shadow-md focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Hero Showcase In Modal */}
                <div className="aspect-[16:9] w-full relative">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-[#1C1C1C]/30 to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-[#C9A84C] text-[#1C1C1C] px-3.5 py-1.5 rounded-xs font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
                      {selectedProject.categoryLabel}
                    </span>
                    <h2 className="font-serif text-2xl md:text-4xl font-semibold text-[#1C1C1C] md:text-white mt-4 drop-shadow-sm tracking-tight">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 md:p-10 space-y-8">
                  
                  {/* Grid details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-[#1C1C1C]/10">
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 block">Space Scale:</span>
                      <span className="font-sans font-bold text-[#2D6A6A] text-sm md:text-base mt-0.5 block">{selectedProject.size}</span>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 block">Completion:</span>
                      <span className="font-sans font-bold text-[#2D6A6A] text-sm md:text-base mt-0.5 block">{selectedProject.duration}</span>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 block">Site Location:</span>
                      <span className="font-sans font-bold text-[#2D6A6A] text-sm md:text-base mt-0.5 block">{selectedProject.location}</span>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-wider text-[#1C1C1C]/50 block">Status:</span>
                      <span className="font-sans font-bold text-amber-700 text-sm md:text-base mt-0.5 block uppercase tracking-widest text-[11px] font-semibold">100% Handed Over</span>
                    </div>
                  </div>

                  {/* Project Bio */}
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#1C1C1C] mb-3">
                      Design Narrative & Conception
                    </h4>
                    <p className="font-sans text-sm text-[#1C1C1C]/85 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Custom features checklists */}
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#2D6A6A] mb-4">
                      Interior Material Details & Execution
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProject.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-white border border-[#2D6A6A]/5 rounded-xs">
                          <PlusCircle className="w-4.5 h-4.5 text-[#C9A84C]" />
                          <span className="font-sans text-xs text-[#1C1C1C]/80 font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
