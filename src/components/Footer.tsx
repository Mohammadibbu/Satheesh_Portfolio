import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, Linkedin, Github, Mail } from "lucide-react";
import { ProfileData, SiteConfig } from "../types";

interface FooterProps {
  profile: ProfileData;
  config: SiteConfig;
}

export function Footer({ profile, config }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const handleScroll = () => {
      if (!isMounted) return;
      setShowScrollTop(window.scrollY > 400);
    };

    // Use passive listener to drastically optimize scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      isMounted = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-150/60 py-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 text-center md:text-left">
        {/* Left: Brand Identity */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2..5 justify-center md:justify-start">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs select-none">
              {profile.name.charAt(0)}
            </div>
            <span className="font-bold text-slate-800 text-sm tracking-tight">
              {profile.name}
            </span>
          </div>
          <p className="text-slate-400 text-[10px] font-mono uppercase tracking-widest pl-0.5">
            Data Analyst | MCA Graduate
          </p>
        </div>

        {/* Center: Message & Copyright */}
        <div className="flex flex-col gap-1.5 text-center md:max-w-md">
          <p className="text-slate-500 text-xs leading-relaxed">
            {config.footer.message}
          </p>
          <p className="text-slate-400 text-[11px] font-sans">
            {config.footer.copyright}
          </p>
        </div>

        {/* Right: Social anchors */}
        <nav className="flex items-center gap-3" aria-label="Social links">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 hover:scale-105"
            title="LinkedIn Profile"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-400 transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 hover:scale-105"
            title="GitHub Profile"
          >
            <Github size={15} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 hover:scale-105"
            title="Send Email"
          >
            <Mail size={15} />
          </a>
        </nav>
      </div>

      {/* Floating back to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={handleScrollTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-slate-900/95 backdrop-blur-xs border border-slate-800 text-white hover:bg-indigo-600 transition-colors duration-200 shadow-xl shadow-slate-950/10 hover:scale-105 cursor-pointer outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Back to top"
          >
            <ChevronUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
