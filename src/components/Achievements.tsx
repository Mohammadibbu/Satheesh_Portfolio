import { motion } from 'motion/react';
import { Award, ArrowUpRight, Calendar, Bookmark, ShieldCheck, Inbox } from 'lucide-react';
import { AchievementItem } from '../types';

interface AchievementsProps {
  achievements: AchievementItem[];
}

export function Achievements({ achievements }: AchievementsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.12 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 90, damping: 15 } 
    }
  };

  return (
    <section id="achievements" className="py-24 bg-slate-50/50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:w-2/3">
          <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">Qualifications</span>
          <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
            Achievements & Certifications
          </h2>
          <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
        </div>

        {/* Credentials Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5% 0px' }}
        >
          {achievements.map((ach) => (
            <motion.div
              key={ach.id}
              variants={itemVariants}
              className="glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between bg-white relative overflow-hidden group hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/30 transition-all duration-350"
            >
              {/* Back decoration element */}
              <div className="absolute right-0 top-0 text-slate-100/40 translate-x-4 -translate-y-4 group-hover:scale-110 group-hover:text-indigo-50/40 transition-all duration-500">
                <Award size={160} />
              </div>

              <div className="relative z-10 space-y-4">
                {/* Upper Metadata badges */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-mono font-bold uppercase rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100/70">
                    <ShieldCheck size={12} /> Certified Credential
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                    <Calendar size={12} /> {ach.completion}
                  </span>
                </div>

                {/* Core Title and description */}
                <div className="space-y-2">
                  <h3 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                    {ach.title}
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500 font-mono">
                    Issued by: <span className="font-bold text-slate-700">{ach.issuer}</span>
                  </p>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed pt-2">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* View Certificate CTA Link button */}
              {ach.certificateLink && (
                <div className="relative z-10 mt-8 pt-5 border-t border-slate-50">
                  <a
                    href={ach.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-slate-950 transition-colors shadow-sm cursor-pointer"
                  >
                    <span>View Official Certificate</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              )}

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
