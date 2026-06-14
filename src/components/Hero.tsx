import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Atom,
  Terminal,
  Database,
  Sparkles,
  MapPin,
} from "lucide-react";
import { ProfileData } from "../types";

interface HeroProps {
  profile: ProfileData;
}

export function Hero({ profile }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const floatingBadges = [
    {
      icon: <Atom className="text-cyan-500" size={18} />,
      label: "React.js",
      position: "top-[10%] left-[5%] md:left-[12%]",
      delay: 0,
    },
    {
      icon: <Terminal className="text-yellow-500" size={18} />,
      label: "Python",
      position: "bottom-[15%] left-[8%] md:left-[5%]",
      delay: 1,
    },
    {
      icon: <Database className="text-indigo-500" size={18} />,
      label: "SQL ",
      position: "top-[35%] right-[2%] md:right-[5%]",
      delay: 2,
    },
    {
      icon: <Sparkles className="text-purple-500" size={16} />,
      label: "Data Analyst",
      position: "bottom-[30%] right-[10%] md:right-[15%]",
      delay: 3,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-white selection:bg-indigo-500/10"
    >
      {/* Premium Apple-Stripe Style Glowing Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[-10%] w-[350px] h-[350px] rounded-full bg-indigo-200/40 blur-[90px] animate-blob-slow-1" />
        <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-cyan-200/40 blur-[100px] animate-blob-slow-2" />
        <div className="absolute top-[40%] left-[45%] w-[300px] h-[300px] rounded-full bg-purple-200/30 blur-[85px] animate-blob-slow-3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left: Text Contents */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header Tag / Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 self-start mb-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              Available for Full-Time Roles
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/50">
              <MapPin size={10} /> Chennai, IN
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-slate-900 font-extrabold tracking-tight hero-title-size"
          >
            {profile.heroTitle}{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent block mt-1">
              {profile.role}
            </span>
          </motion.h1>

          {/* Subtitle Tagline */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-slate-800 font-semibold text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            {profile.heroSubtitle}
          </motion.p>

          {/* Main Description */}
          <motion.p
            variants={itemVariants}
            className="mt-3 text-slate-500 text-sm md:text-base max-w-xl leading-relaxed"
          >
            {profile.description}
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 self-start w-full sm:w-auto"
          >
            <a
              href={profile.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-semibold bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-md shadow-indigo-600/10 text-sm cursor-pointer"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-semibold bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors text-sm cursor-pointer"
            >
              <Mail size={16} />
              <span>Contact me</span>
            </a>
          </motion.div>

          {/* Statistics Block */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {profile.statistics.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-slate-900 to-indigo-900 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-400 font-medium font-mono uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Immersive Picture frame + dynamic items */}
        <div className="lg:col-span-5 relative flex items-center justify-center select-none mt-6 lg:mt-0">
          {/* Main frame layout container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 18,
              delay: 0.2,
            }}
            className="relative w-72 h-72 sm:w-85 sm:h-85 flex items-center justify-center"
          >
            {/* Back decorative ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rotate-6 scale-[1.05] filter blur-[2px] border border-slate-100" />

            {/* Real photo block glass card */}
            <div className="absolute inset-0 rounded-3xl bg-slate-50 overflow-hidden border border-slate-100 shadow-xl shadow-slate-100 p-2.5">
              <div className="h-full w-full rounded-2xl overflow-hidden bg-slate-200 relative group">
                <img
                  src={profile.profileImage}
                  referrerPolicy="no-referrer"
                  alt={profile.name}
                  className="w-full h-full object-cover object-[center_20%] grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60 pointer-events-none" />

                {/* Floating identity label */}
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/80 backdrop-blur-md rounded-xl border border-white/50 flex items-center justify-between pointer-events-none">
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs">
                      {profile.name}
                    </h4>
                    <p className="text-[10px] text-indigo-600 font-mono mt-0.5">
                      Chennai, India
                    </p>
                  </div>
                  <div className="px-2 py-1 bg-indigo-600 text-white font-mono text-[9px] rounded uppercase font-bold">
                    MCA '25
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating tech pill badges */}
          {floatingBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.8 + badge.delay * 0.15,
                duration: 0.6,
              }}
              className={`absolute ${badge.position} z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-slate-100 rounded-full px-3.5 py-1.5 shadow-sm hover:scale-105 hover:bg-white transition-all`}
            >
              {badge.icon}
              <span className="text-xs font-semibold text-slate-700 font-sans">
                {badge.label}
              </span>
            </motion.div>
          ))}

          {/* Minimal Accent Circles */}
          <div className="absolute -bottom-8 -left-8 w-16 h-16 rounded-full border-4 border-dashed border-indigo-150 animate-spin-slow opacity-30 pointer-events-none" />
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-indigo-50 rounded-lg -rotate-12 opacity-80 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
