import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Target, ShieldCheck } from 'lucide-react';
import { ProfileData, EducationItem } from '../types';
import { DynamicIcon } from './DynamicIcon';

interface AboutProps {
  profile: ProfileData;
  education: EducationItem[];
}

export function About({ profile, education }: AboutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 85, damping: 15 } 
    }
  };

  return (
    <section id="about" className="py-24 bg-slate-50/50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:w-2/3">
          <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">My Journey</span>
          <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
            About Me & Education
          </h2>
          <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
        </div>

        {/* Bento / Split Layout Grid */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
        >
          {/* Column Left: Text Bio (Col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Bio Card */}
            <motion.div 
              variants={itemVariants}
              className="glass-card rounded-3xl p-6 md:p-8 space-y-4 hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300"
            >
              <div className="flex items-center gap-2 text-indigo-600">
                <BookOpen size={20} className="stroke-indigo-600" />
                <span className="font-semibold text-xs font-mono uppercase tracking-wider">Professional Bio</span>
              </div>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {profile.aboutText}
              </p>
            </motion.div>

            {/* Career Objective Card */}
            <motion.div 
              variants={itemVariants} 
              className="glass-card rounded-3xl p-6 md:p-8 space-y-4 bg-slate-50/40 relative overflow-hidden"
            >
              {/* background decoration logo */}
              <div className="absolute right-4 bottom-4 text-indigo-100/30 -z-0">
                <Target size={120} />
              </div>
              
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2 text-indigo-600">
                  <Target size={20} className="stroke-indigo-600" />
                  <span className="font-semibold text-xs font-mono uppercase tracking-wider">Career Objective</span>
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed italic">
                  "{profile.careerObjective}"
                </p>
              </div>
            </motion.div>

            {/* Quick Facts Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.quickFacts.map((fact, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-card rounded-2xl p-4.5 flex items-start gap-3.5 hover:bg-white transition-colors border border-slate-100 shadow-sm"
                >
                  <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <DynamicIcon name={fact.icon} size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">{fact.label}</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-800 mt-1">{fact.value}</span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Column Right: Education Timeline (Col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-2 mb-2"
            >
              <GraduationCap className="text-indigo-600 animate-bounce" size={24} />
              <h3 className="text-slate-900 font-bold text-lg md:text-xl">Academic Milestones</h3>
            </motion.div>

            {/* Vertical timeline paths */}
            <div className="relative border-l-2 border-indigo-100 ml-4 pl-6 space-y-8 py-2">
              {education.map((edu, idx) => (
                <motion.div 
                  key={edu.id}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Timeline point bulb */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-indigo-600 flex items-center justify-center group-hover:scale-125 group-hover:bg-indigo-600 transition-all duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 group-hover:bg-white transition-colors" />
                  </span>

                  {/* Institution Details */}
                  <div className="glass-card rounded-2xl p-5 hover:border-indigo-200 transition-colors bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">
                        {edu.shortForm} • {edu.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-100/60 font-mono">
                        <ShieldCheck size={12} /> {edu.cgpa} CGPA
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-indigo-600 transition-colors">
                      {edu.degree}
                    </h4>
                    
                    <p className="text-xs font-medium text-slate-500 mt-1">
                      {edu.institution}
                    </p>

                    <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                      {edu.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 pl-3 border-l border-slate-100">
                      {edu.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="text-[11px] text-slate-400 list-none flex items-start gap-1">
                          <span className="text-indigo-500 mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </motion.div>
              ))}
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
