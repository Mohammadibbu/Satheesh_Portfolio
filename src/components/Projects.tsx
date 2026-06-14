import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Github,
  ExternalLink,
  X,
  Compass,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { ProjectItem } from "../types";

interface ProjectsProps {
  projects: ProjectItem[];
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const categories = ["All", "AI", "Web Development", "Full Stack"];

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModalId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModalId]);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (proj) =>
            proj.category.toLowerCase() === selectedCategory.toLowerCase(),
        );

  const activeProject = projects.find((proj) => proj.id === activeModalId);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 16 },
    },
  };

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex flex-col md:w-2/3">
            <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">
              My Portfolios
            </span>
            <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
              Recent Projects
            </h2>
            <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
          </div>

          {/* Filtering Chips */}
          <div className="flex items-center gap-1.5 flex-wrap bg-slate-100 p-1 rounded-2xl border border-slate-200/40">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-1.5 text-xs font-semibold rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedCategory === cat
                    ? "text-indigo-600 bg-white shadow-sm font-bold border border-slate-200/20"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5% 0px" }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-150 shadow-sm hover:shadow-xl hover:border-indigo-100/70 transition-all duration-350 cursor-pointer h-full"
                onClick={() => setActiveModalId(project.id)}
              >
                {/* Product Image Frame */}
                <div className="aspect-16/10 overflow-hidden bg-slate-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  {/* Floating Category Tag */}
                  <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 text-[9px] font-mono font-bold uppercase rounded-lg bg-white/95 backdrop-blur shadow-sm text-indigo-600 border border-slate-100">
                    {project.category}
                  </span>
                </div>

                {/* Information Segment */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2.5 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Dev stacks & action */}
                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-semibold text-slate-500 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[10px] font-mono font-medium text-slate-400 px-2 py-1 bg-slate-50 rounded-lg">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold text-indigo-600 pt-4 border-t border-slate-50">
                      <span>Explore details</span>
                      <ChevronRight
                        size={15}
                        className="group-hover:translate-x-1.5 transition-transform"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay Rendered via Portal at document.body level */}
        {typeof window !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {activeModalId && activeProject && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 overflow-hidden">
                  {/* Dark backdrop element */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setActiveModalId(null)}
                    className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
                  />

                  {/* Central Card container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 15 }}
                    transition={{ type: "spring", duration: 0.4 }}
                    className="relative bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-y-auto border border-slate-200 flex flex-col shadow-2xl z-10"
                    style={{ scrollbarWidth: "none" }} // Standard alternative to no-scrollbar class
                  >
                    {/* Close Button top-right */}
                    <button
                      onClick={() => setActiveModalId(null)}
                      className="absolute right-5 top-5 p-2 rounded-full bg-white/90 backdrop-blur shadow hover:bg-slate-50 border border-slate-100 text-slate-600 hover:text-slate-900 transition-all z-20 cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X size={18} />
                    </button>

                    {/* Inner Banner Photo row */}
                    <div className="w-full h-64 md:h-80 relative overflow-hidden bg-slate-100 shrink-0">
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />

                      {/* Floating badge details */}
                      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between flex-wrap gap-4">
                        <div>
                          <span className="inline-block px-3 py-1 text-[9px] font-mono font-bold uppercase rounded-lg bg-indigo-600/90 text-white shadow-sm mb-2.5">
                            {activeProject.category}
                          </span>
                          <h3 className="text-white font-extrabold text-xl md:text-2xl leading-tight">
                            {activeProject.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Text explanation row */}
                    <div className="p-6 md:p-8 space-y-8 flex-1">
                      {/* Short & Long descriptions */}
                      <div className="space-y-4">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                          Project Summary
                        </h4>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                          {activeProject.longDescription ||
                            activeProject.description}
                        </p>
                      </div>

                      {/* Highlights Bullet Indicators */}
                      {activeProject.highlights &&
                        activeProject.highlights.length > 0 && (
                          <div className="space-y-4">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                              Key Project Achievements
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {activeProject.highlights.map(
                                (highlight, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100/50"
                                  >
                                    <CheckCircle2
                                      className="text-emerald-500 mt-0.5 flex-shrink-0"
                                      size={16}
                                    />
                                    <span className="text-xs text-slate-600 leading-normal">
                                      {highlight}
                                    </span>
                                  </div>
                                ),
                              )}
                            </div>
                          </div>
                        )}

                      {/* Key Features segment */}
                      {activeProject.features &&
                        activeProject.features.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                              Interactive Features
                            </h4>
                            <div className="space-y-2">
                              {activeProject.features.map((feat, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2.5 text-xs text-slate-500 pl-1"
                                >
                                  <span className="text-indigo-500 font-bold mt-0.5">
                                    •
                                  </span>
                                  <span>{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {/* Dev Stacks tech stack */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                          Tech Stack Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-semibold text-slate-600 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Link Buttons */}
                      <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
                        >
                          <Compass size={14} />
                          <span>Live Demo Link</span>
                          <ExternalLink size={12} />
                        </a>

                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                        >
                          <Github size={14} />
                          <span>GitHub Repository</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>,
            document.body,
          )}
      </div>
    </section>
  );
}
