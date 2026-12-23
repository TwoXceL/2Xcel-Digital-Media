import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  X,
  Play,
  ExternalLink
} from 'lucide-react';
import { AltArrowRightBoldDuotoneIcon } from '@solar-icons/react';

export interface WorkProject {
  id: string;
  title: string;
  url: string;
  category: 'web' | 'video';
  categoryLabel: string;
  description: string;
  image: string;
  client?: string;
  youtubeId?: string;
  youtubeUrl?: string;
  isShort?: boolean;
}

export const OurWorkShowcase: React.FC<{
  onOpenBooking: () => void;
  theme?: 'dark' | 'light';
  className?: string;
  onModalStateChange?: (isOpen: boolean) => void;
}> = ({ onOpenBooking, theme = 'dark', className = '', onModalStateChange }) => {
  // Showcase projects combining custom websites and official 2XceL video ads
  const projects: WorkProject[] = [
    {
      id: 'proj-yt-1',
      title: 'HIGH-ROAS CREATIVES',
      url: 'youtube.com/shorts/xpkBqs8zRSw',
      youtubeId: 'xpkBqs8zRSw',
      youtubeUrl: 'https://youtube.com/shorts/xpkBqs8zRSw?si=SyWh-q42ZhUMOW5v',
      isShort: true,
      category: 'video',
      categoryLabel: 'Vertical Video Ad',
      description: 'Turning everyday customer problems into scroll-stopping direct-response video hooks.',
      image: 'https://img.youtube.com/vi/xpkBqs8zRSw/maxresdefault.jpg',
      client: '2XceL Creative Production'
    },
    {
      id: 'proj-yt-2',
      title: 'METRICOOL SAAS AD',
      url: 'youtube.com/shorts/zzKzUVswlWM',
      youtubeId: 'zzKzUVswlWM',
      youtubeUrl: 'https://youtube.com/shorts/zzKzUVswlWM?si=wjovMMlH3XhRhKUJ',
      isShort: true,
      category: 'video',
      categoryLabel: 'SaaS Product Creative',
      description: 'High-tempo software walkthrough and dynamic motion graphics designed for user signups.',
      image: 'https://img.youtube.com/vi/zzKzUVswlWM/maxresdefault.jpg',
      client: 'Metricool Product Showcase'
    },
    {
      id: 'proj-yt-3',
      title: 'ATLAS KEY CO.',
      url: 'youtube.com/shorts/QosuUuX9fjI',
      youtubeId: 'QosuUuX9fjI',
      youtubeUrl: 'https://youtube.com/shorts/QosuUuX9fjI?si=PlgseNVH8H242fH3',
      isShort: true,
      category: 'video',
      categoryLabel: 'Paid Social Creative',
      description: 'Client spotlight commercial showcasing local craft to capture high-intent buyers.',
      image: 'https://img.youtube.com/vi/QosuUuX9fjI/maxresdefault.jpg',
      client: 'Atlas Key Co.'
    },
    {
      id: 'proj-yt-4',
      title: 'HIGH-TICKET ACQUISITION',
      url: 'youtube.com/shorts/9bSBNpvCGA4',
      youtubeId: '9bSBNpvCGA4',
      youtubeUrl: 'https://youtube.com/shorts/9bSBNpvCGA4?si=zl7JMeIPf8A4FlsA',
      isShort: true,
      category: 'video',
      categoryLabel: 'Authority Video Ad',
      description: 'Strategic breakdown video ad on positioning and closing high-ticket service clients.',
      image: 'https://img.youtube.com/vi/9bSBNpvCGA4/maxresdefault.jpg',
      client: '2XceL Growth Strategy'
    },
    {
      id: 'proj-yt-5',
      title: 'DUCT TAPE TO DIAMONDS',
      url: 'youtu.be/YIgguLO6FY4',
      youtubeId: 'YIgguLO6FY4',
      youtubeUrl: 'https://youtu.be/YIgguLO6FY4?si=qWJaX4QacjURaors',
      isShort: false,
      category: 'video',
      categoryLabel: 'Brand Story Ad',
      description: 'Widescreen commercial illustrating the transformation from duct-tape tools to revenue engines.',
      image: 'https://img.youtube.com/vi/YIgguLO6FY4/maxresdefault.jpg',
      client: '2XceL Brand Commercial'
    },
    {
      id: 'proj-web-1',
      title: 'APEX WELLNESS',
      url: 'apexwellness.com',
      category: 'web',
      categoryLabel: 'Custom Website',
      description: 'Sub-second booking website that captures online clinic appointments with speed.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      client: 'Apex Wellness Group'
    },
    {
      id: 'proj-web-2',
      title: 'SUMMIT CONTRACTING',
      url: 'summitcontracting.com',
      category: 'web',
      categoryLabel: 'Custom Website',
      description: 'Commercial builder website with instant bid intake and direct CRM lead routing.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
      client: 'Summit Commercial Contracting'
    },
    {
      id: 'proj-web-3',
      title: 'NOVA DENTAL',
      url: 'novadentalstudio.com',
      category: 'web',
      categoryLabel: 'Custom Website',
      description: 'Cosmetic dental website with 60-second virtual consultation and calendar booking.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      client: 'Nova Aesthetic Dental'
    },
    {
      id: 'proj-web-4',
      title: 'HORIZON LOGISTICS',
      url: 'horizonfreight.io',
      category: 'web',
      categoryLabel: 'Custom Website',
      description: 'Live freight quote calculator connected directly to dispatch operations and sales.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      client: 'Horizon Freight International'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  // Sync modal state with outer page lock and document body dataset
  useEffect(() => {
    const isOpen = Boolean(selectedProject);
    onModalStateChange?.(isOpen);
    if (isOpen) {
      document.body.dataset.videoModalOpen = 'true';
    } else {
      delete document.body.dataset.videoModalOpen;
    }
    return () => {
      delete document.body.dataset.videoModalOpen;
    };
  }, [selectedProject, onModalStateChange]);

  // Close preview modal on Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const handleModalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleModalKeyDown);
    return () => window.removeEventListener('keydown', handleModalKeyDown);
  }, [selectedProject]);

  const filteredProjects = projects;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, filteredProjects.length]);

  // Subtle dynamic gradient shift palettes keyed to carousel index
  const stageGradientPalettes = [
    {
      dark: 'radial-gradient(circle at 28% 35%, rgba(254, 80, 0, 0.22) 0%, rgba(7, 29, 73, 0.55) 42%, transparent 75%), radial-gradient(circle at 75% 68%, rgba(0, 176, 255, 0.20) 0%, transparent 65%)',
      light: 'radial-gradient(circle at 28% 35%, rgba(254, 80, 0, 0.14) 0%, rgba(56, 189, 248, 0.16) 45%, transparent 75%), radial-gradient(circle at 75% 68%, rgba(7, 29, 73, 0.10) 0%, transparent 65%)',
    },
    {
      dark: 'radial-gradient(circle at 72% 32%, rgba(0, 176, 255, 0.24) 0%, rgba(7, 29, 73, 0.58) 44%, transparent 75%), radial-gradient(circle at 24% 70%, rgba(254, 80, 0, 0.18) 0%, transparent 65%)',
      light: 'radial-gradient(circle at 72% 32%, rgba(0, 176, 255, 0.18) 0%, rgba(7, 29, 73, 0.10) 45%, transparent 75%), radial-gradient(circle at 24% 70%, rgba(254, 80, 0, 0.13) 0%, transparent 65%)',
    },
    {
      dark: 'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.22) 0%, rgba(7, 29, 73, 0.62) 46%, transparent 76%), radial-gradient(circle at 50% 82%, rgba(254, 80, 0, 0.22) 0%, transparent 66%)',
      light: 'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.18) 0%, rgba(254, 80, 0, 0.12) 48%, transparent 76%), radial-gradient(circle at 50% 82%, rgba(7, 29, 73, 0.10) 0%, transparent 66%)',
    },
  ];
  const activePalette = stageGradientPalettes[currentIndex % stageGradientPalettes.length];

  return (
    <div className={`relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center space-y-4 sm:space-y-5 select-none ${className}`}>
      
      {/* SECTION HEADER: 3-Word Headline & Formatted Centered Sub-Headline */}
      <div className="flex flex-col items-center text-center space-y-2 px-4 sm:px-6">
        <h2 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold font-exo text-white tracking-normal leading-none [text-wrap:balance]">
          Featured Client Work
        </h2>
        <p className="text-lg sm:text-xl lg:text-[21px] text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto text-center [text-wrap:balance]">
          Custom websites and video ad campaigns built to turn visitors into booked clients.
        </p>
      </div>

      {/* 3D COVERFLOW PERSPECTIVE CAROUSEL STAGE */}
      <div className="relative w-full py-2 flex items-center justify-center overflow-visible min-h-[500px] sm:min-h-[560px] lg:min-h-[600px]">
        
        {/* Navigation Arrow Left */}
        <button
          onClick={handlePrev}
          aria-label="Previous project"
          className="absolute left-2 sm:left-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 bg-black/70 hover:bg-[#FE5000] hover:text-black hover:border-[#FE5000] text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xl shadow-2xl hover:scale-110 active:scale-95 duration-200"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Navigation Arrow Right */}
        <button
          onClick={handleNext}
          aria-label="Next project"
          className="absolute right-2 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 bg-black/70 hover:bg-[#FE5000] hover:text-black hover:border-[#FE5000] text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xl shadow-2xl hover:scale-110 active:scale-95 duration-200"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* 3D Cards Track */}
        <div className="relative w-full max-w-6xl h-[500px] sm:h-[560px] lg:h-[600px] flex items-center justify-center">
          {filteredProjects.map((project, idx) => {
            const total = filteredProjects.length;
            let offset = idx - currentIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isFarLeft = offset === -2;
            const isFarRight = offset === 2;
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            let translateX = '0%';
            let scale = 1;
            let zIndex = 30;
            let opacity = 1;

            if (isCenter) {
              translateX = '0%';
              scale = 1;
              zIndex = 30;
              opacity = 1;
            } else if (isLeft) {
              translateX = '-65%';
              scale = 0.85;
              zIndex = 20;
              opacity = 0.48;
            } else if (isRight) {
              translateX = '65%';
              scale = 0.85;
              zIndex = 20;
              opacity = 0.48;
            } else if (isFarLeft) {
              translateX = '-125%';
              scale = 0.72;
              zIndex = 10;
              opacity = 0.2;
            } else if (isFarRight) {
              translateX = '125%';
              scale = 0.72;
              zIndex = 10;
              opacity = 0.2;
            }

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (!isCenter) {
                    setCurrentIndex(idx);
                  } else {
                    setSelectedProject(project);
                  }
                }}
                style={{
                  transform: `translateX(${translateX}) scale(${scale})`,
                  zIndex,
                  opacity
                }}
                className={`our-work-card group absolute top-0 w-[310px] sm:w-[380px] md:w-[415px] h-[500px] sm:h-[560px] lg:h-[600px] rounded-3xl overflow-hidden border border-white/20 bg-slate-950 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-500 ease-out flex flex-col justify-end cursor-pointer ${
                  isCenter ? 'ring-1 ring-white/30 hover:border-[#FE5000]/70' : 'hover:opacity-75'
                }`}
              >
                {/* BACKGROUND IMAGE SCREENSHOT WITH CLEAN VIGNETTE */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.08] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/88 via-45% to-black/25 pointer-events-none" />

                  {/* Single Center Action Button (Play Video or View Website) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isCenter) {
                        setSelectedProject(project);
                      } else {
                        setCurrentIndex(idx);
                      }
                    }}
                    aria-label={project.category === 'video' ? `Play ${project.title}` : `View ${project.title}`}
                    className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/75 hover:bg-[#FE5000] text-white hover:text-black border border-white/30 hover:border-[#FE5000] backdrop-blur-md flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group/btn"
                  >
                    {project.category === 'video' ? (
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1 transition-transform group-hover/btn:scale-110" />
                    ) : (
                      <AltArrowRightBoldDuotoneIcon size={30} className="transition-transform group-hover/btn:scale-110 group-hover/btn:translate-x-0.5" />
                    )}
                  </button>
                </div>

                {/* CARD BOTTOM CONTENT: Name of company/ad, URL in middle, brief description */}
                <div className="relative z-10 p-6 sm:p-8 flex flex-col items-center text-center space-y-3 pb-8">
                  
                  {/* NAME OF THE COMPANY / AD */}
                  <h3 className="our-work-card-title text-2xl sm:text-3xl font-extrabold font-exo text-[#38BDF8] tracking-normal leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                    {project.title}
                  </h3>

                  {/* URL IN THE MIDDLE */}
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-[1.5px] bg-[#FE5000]" />
                    <span className="our-work-card-url text-[#FE5000] font-mono text-[17px] font-bold tracking-wider truncate max-w-[280px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                      {project.url}
                    </span>
                    <span className="w-4 h-[1.5px] bg-[#FE5000]" />
                  </div>

                  {/* BRIEF LITTLE DESCRIPTION */}
                  <p className="our-work-card-desc text-[18px] text-[#BAE6FD] font-medium leading-relaxed max-w-xs drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {project.description}
                  </p>

                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* PROJECT PREVIEW MODAL */}
      {selectedProject && (
        <div 
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn"
        >
          <div 
            data-modal-scroll="true"
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-3xl bg-slate-950 border border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6 text-white"
          >
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-white/10 pb-5">
              <div className="space-y-1">
                <h3 className="text-2xl sm:text-4xl font-bold font-exo text-white">
                  {selectedProject.title}
                </h3>
                <div className="text-[17px] text-[#FE5000] font-mono font-bold">
                  {selectedProject.url}
                </div>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Media Player or Screenshot Preview */}
            {selectedProject.youtubeId ? (
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl">
                {selectedProject.isShort ? (
                  <div className="w-full max-w-sm aspect-[9/16] mx-auto py-2">
                    <iframe
                      src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0`}
                      title={selectedProject.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full rounded-xl border border-white/10"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0`}
                      title={selectedProject.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full rounded-xl border border-white/10"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="relative w-full h-[320px] sm:h-[440px] rounded-2xl overflow-hidden border border-white/15 bg-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div className="text-[17px] font-mono text-white/90 bg-black/60 px-4 py-2 rounded-xl backdrop-blur-md border border-white/20">
                    {selectedProject.client || selectedProject.title}
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <h4 className="text-[17px] font-bold uppercase tracking-wider text-[#FE5000] font-mono">
                Project Overview
              </h4>
              <p className="text-[18px] text-slate-200 leading-relaxed font-normal">
                {selectedProject.description}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
              {selectedProject.youtubeUrl ? (
                <a
                  href={selectedProject.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-[17px] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-5 h-5 text-cyan-400" />
                </a>
              ) : (
                <div />
              )}

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-[17px] transition-all cursor-pointer"
                >
                  <span>Close Preview</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenBooking();
                  }}
                  className="btn-glossy-navy w-full sm:w-auto px-7 py-3.5 rounded-full text-white font-bold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Schedule Call</span>
                  <AltArrowRightBoldDuotoneIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
