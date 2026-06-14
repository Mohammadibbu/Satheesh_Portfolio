import { motion } from 'motion/react';
import { Sparkles, Layers, Cpu } from 'lucide-react';
import { SkillCategory } from '../types';
import { DynamicIcon } from './DynamicIcon';

interface SkillsProps {
  skills: SkillCategory[];
}

export function Skills({ skills }: SkillsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:w-2/3">
          <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">My Toolbox</span>
          <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
            Skills & Expertise
          </h2>
          <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
        </div>

        {/* Categories Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
        >
          {skills.map((categoryObj, idx) => (
            <motion.div
              key={categoryObj.category}
              variants={itemVariants}
              className="glass-card rounded-3xl p-6 hover:shadow-xl hover:shadow-indigo-50/20 hover:border-indigo-150 transition-all duration-350 flex flex-col justify-between"
            >
              <div>
                {/* Category Header Badge */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                      <Cpu size={16} />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight">{categoryObj.category}</h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-indigo-500 bg-indigo-50/50 px-2 py-0.5 rounded-md">
                    {categoryObj.skills.length} Items
                  </span>
                </div>

                {/* Skill Pills Container */}
                <div className="flex flex-wrap gap-2.5">
                  {categoryObj.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-indigo-100 hover:shadow-sm cursor-default transition-all duration-300"
                    >
                      {/* Dynamic technology logo */}
                      <div className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                        <DynamicIcon name={skill.icon} size={15} />
                      </div>
                      
                      {/* Technical Name */}
                      <span className="text-xs font-semibold text-slate-700 font-sans group-hover:text-slate-900">
                        {skill.name}
                      </span>
                      
                      {/* Level Tag floating on hover */}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-950 text-white font-mono text-[9px] px-1.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap">
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative accent for modern design */}
              <div className="mt-8 pt-4 border-t border-slate-50/50 flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-mono">
                <Sparkles size={10} className="text-indigo-400" />
                <span>Production Ready Standards</span>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
