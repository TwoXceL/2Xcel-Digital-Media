import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  { name: 'Vapi', url: 'https://vapi.ai', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20M12 2l4 4-4 4M12 2l-4 4 4 4" /></svg> },
  { name: 'System.io', url: 'https://systeme.io/?sa=sa0270666726c9e930e8b0a62550a0c6adfd68658a', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg> },
  { name: 'Zapier', url: 'https://zapier.com', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M13.5 2L3 14h7v8l10.5-12h-7z" /></svg> },
  { name: 'Postiz', url: 'https://postiz.com', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg> },
  { name: 'Higgsfield', url: 'https://higgsfield.ai?fpr=2xcel', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2l10 10-10 10L2 12 12 2z" /></svg> },
  { name: 'Veed', url: 'https://veed.io', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M22 12l-10 7-10-7 10-7 10 7z" /></svg> },
  { name: 'Zeely', url: 'https://zeely.app', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2L2 19h20L12 2z" /></svg> },
  { name: 'Claude', url: 'https://claude.ai', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2L2 22h20L12 2z" /></svg> },
  { name: 'Google AI Studio', url: 'https://aistudio.google.com', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" /></svg> },
  { name: 'Gemini', url: 'https://gemini.google.com', icon: <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" /></svg> },
];

export const LogoMarquee = () => {
  return (
    <div className="relative w-full overflow-hidden bg-[#071D49]/40 py-8 border-b border-white/10">
      {/* Gradients */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[#000000] to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[#000000] to-transparent z-10" />

      <motion.div
        className="flex items-center gap-12 px-6"
        initial={{ x: 0 }}
        animate={{ x: '-50%' }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {[...logos, ...logos].map((logo, i) => (
          <a
            key={i}
            href={logo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors duration-200 shrink-0"
          >
            {logo.icon}
            <span className="text-sm font-semibold whitespace-nowrap">{logo.name}</span>
          </a>
        ))}
      </motion.div>
    </div>
  );
};
