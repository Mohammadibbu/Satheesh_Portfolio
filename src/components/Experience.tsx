import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award, ArrowUpRight, Calendar, Building, Landmark } from 'lucide-react';
import { ExperienceItem, EducationItem, AchievementItem } from '../types';

interface ExperienceProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

export function Experience({ experience, education, achievements }: ExperienceProps) {
  // Convert separate JSON lists to a single combined, sorted timeline
  interface UnifiedTimelineItem {
    id: string;
    type: 'internship' | 'education' | 'certification';
    title: string;
    subtitle: string;
    duration: string;
    description: string;
    bullets: string[];
    certificateLink?: string;
    sortOrder: number; // Higher is more recent
  }

  const timelineItems: UnifiedTimelineItem[] = [
    // Internships
    ...experience.map(item => ({
      id: item.id,
      type: 'internship' as const,
      title: item.position,
      subtitle: item.company,
      duration: item.duration,
      description: item.description,
      bullets: item.responsibilities,
      certificateLink: item.certificateLink,
      sortOrder: 202503 // March 2025
    })),
    // Education
    ...education.map((item, idx) => ({
      id: item.id,
      type: 'education' as const,
      title: item.degree,
      subtitle: item.institution,
      duration: item.duration,
      description: item.description,
      bullets: item.highlights,
      certificateLink: undefined,
      sortOrder: idx === 0 ? 202501 : 202301 // MCA is 2025, BCA is 2023
    })),
    // Certifications
    ...achievements.map((item, idx) => ({
      id: item.id,
      type: 'certification' as const,
      title: item.title,
      subtitle: item.issuer,
      duration: item.completion,
      description: item.description,
      bullets: [],
      certificateLink: item.certificateLink,
      sortOrder: idx === 1 ? 202405 : 202302 // UI/UX is May 2024, Front-End is Jan 2023
    }))
  ];

  // Sort by sortOrder desc (newest first)
  const sortedTimeline = timelineItems.sort((a, b) => b.sortOrder - a.sortOrder);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.18 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', stiffness: 90, damping: 15 } 
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'internship':
        return <Briefcase size={16} className="text-indigo-600" />;
      case 'education':
        return <GraduationCap size={16} className="text-secondary" />;
      case 'certification':
        return <Award size={16} className="text-purple-600" />;
      default:
        return <Briefcase size={16} className="text-slate-600" />;
    }
  };

  const getBadgeColors = (type: string) => {
    switch (type) {
      case 'internship':
        return 'bg-indigo-50 text-indigo-600 border-indigo-100/80';
      case 'education':
        return 'bg-cyan-50 text-cyan-600 border-cyan-100/80';
      case 'certification':
        return 'bg-purple-50 text-purple-600 border-purple-100/80';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <section id="experience" className="py-24 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:w-2/3">
          <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">My History</span>
          <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
            Experience & Timeline
          </h2>
          <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
        </div>

        {/* Timeline Path Center-Left align */}
        <motion.div 
          className="relative max-w-4xl mr-auto pl-4 md:pl-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5% 0px' }}
        >
          {/* Main vertical line decoration */}
          <div className="absolute left-[20px] md:left-[36px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500" />

          {/* Timeline Cards loop */}
          <div className="space-y-12">
            {sortedTimeline.map((item, idx) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants} 
                className="relative flex flex-col md:flex-row gap-6 md:gap-10 pl-8 md:pl-12"
              >
                {/* Timeline Icon Node Bulb */}
                <div className="absolute left-[-16px] md:left-0 top-1.5 w-[38px] h-[38px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm z-10 transition-colors group-hover:border-indigo-500 md:translate-x-[18px]">
                  {getIcon(item.type)}
                </div>

                {/* Content Card */}
                <div className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-100/80 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border ${getBadgeColors(item.type)}`}>
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <Calendar size={12} /> {item.duration}
                    </span>
                  </div>

                  <h3 className="text-slate-900 font-bold text-lg md:text-xl tracking-tight">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1.5 font-medium">
                    {item.type === 'education' ? <Landmark size={14} /> : <Building size={14} />}
                    <span>{item.subtitle}</span>
                  </div>

                  <p className="text-slate-650 text-xs md:text-sm leading-relaxed mt-4">
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2 pl-4 border-l border-slate-100">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="text-xs text-slate-500 list-none flex items-start gap-2">
                          <span className="text-indigo-500 mt-0.5 font-bold">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Dynamic Certificate Download Button */}
                  {item.certificateLink && (
                    <div className="mt-6 pt-5 border-t border-slate-50">
                      <a
                        href={item.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm shadow-indigo-100 cursor-pointer"
                      >
                        <span>
                          {item.type === 'internship' ? 'View Internship Certificate' : 'View Certification'}
                        </span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  )}
                </div>

              </motion.div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
