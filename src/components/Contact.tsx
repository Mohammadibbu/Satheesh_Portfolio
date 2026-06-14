import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Linkedin,
  Github,
} from "lucide-react";
import { ProfileData, SiteConfig } from "../types";

interface ContactProps {
  profile: ProfileData;
  config: SiteConfig;
}

export function Contact({ profile, config }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Please enter your name.";

    if (!formData.email.trim()) {
      tempErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim())
      tempErrors.subject = "Please specify a subject.";
    if (!formData.message.trim())
      tempErrors.message = "Please type a brief message.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error if typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API posting
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Auto dismiss success mode after 6s
      setTimeout(() => setIsSuccess(false), 6000);
    }, 1500);
  };

  const contactCards = [
    {
      icon: <Mail className="text-indigo-600" size={18} />,
      label: "Email me",
      value: profile.email,
      href: `mailto:${profile.email}`,
      displayValue: profile.email,
    },
    {
      icon: <Phone className="text-indigo-600" size={18} />,
      label: "Call me",
      value: profile.phone,
      href: `tel:${profile.phone}`,
      displayValue: profile.phone,
    },
    {
      icon: <MapPin className="text-indigo-600" size={18} />,
      label: "Location",
      value: profile.location,
      href: undefined,
      displayValue: profile.location,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Visual Ambient Blur Accent */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-cyan-100/30 blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 md:w-2/3">
          <span className="text-xs font-semibold text-indigo-600 font-mono uppercase tracking-wider mb-2">
            Connect
          </span>
          <h2 className="text-slate-900 font-bold tracking-tight section-title-size">
            Contact Me
          </h2>
          <div className="w-16 h-1 bg-indigo-600 rounded mt-4" />
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Column Left: Contact Info (col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-slate-900 font-bold text-lg md:text-xl leading-snug">
              {config.contactHeading}
            </h3>

            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              {config.contactDescription}
            </p>

            <div className="space-y-4 pt-4">
              {contactCards.map((card, idx) => {
                const isClickable = !!card.href;
                const Component = isClickable ? "a" : "div";
                return (
                  <Component
                    key={idx}
                    href={card.href}
                    className={`flex items-start gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 transition-all ${
                      isClickable
                        ? "hover:bg-white hover:border-indigo-100 hover:shadow-sm cursor-pointer"
                        : "cursor-default"
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center">
                      {card.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {card.label}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 break-all mt-1">
                        {card.displayValue}
                      </span>
                    </div>
                  </Component>
                );
              })}
            </div>

            {/* Social icons loop */}
            <div className="flex items-center gap-3 pt-6">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-white hover:border-indigo-100 hover:shadow-sm transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white hover:border-slate-100 hover:shadow-sm transition-all"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Column Right: Interactive Validation Form (col-span-8) */}
          <div className="lg:col-span-8 bg-slate-50/50 border border-slate-150/80 rounded-3xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all ${
                      errors.name
                        ? "border-red-400"
                        : "border-slate-200 focus:border-indigo-500"
                    }`}
                    placeholder="Steve Jobs"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all ${
                      errors.email
                        ? "border-red-400"
                        : "border-slate-200 focus:border-indigo-500"
                    }`}
                    placeholder="steve@apple.com"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold text-slate-700"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all ${
                    errors.subject
                      ? "border-red-400"
                      : "border-slate-200 focus:border-indigo-500"
                  }`}
                  placeholder="Inquiry about React recruitment"
                />
                {errors.subject && (
                  <span className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold text-slate-700"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all resize-none ${
                    errors.message
                      ? "border-red-400"
                      : "border-slate-200 focus:border-indigo-500"
                  }`}
                  placeholder="Hi Satheesh! We love your MCA project credentials..."
                />
                {errors.message && (
                  <span className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Buttons / Success Alerts */}
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-2.5 text-xs font-medium"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-emerald-600 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="font-bold">
                        Thank you! Your message was submitted.
                      </p>
                      <p className="text-emerald-700 mt-0.5">
                        I'll get back to you within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.button
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-indigo-600 text-white text-xs hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm shadow-indigo-100 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
