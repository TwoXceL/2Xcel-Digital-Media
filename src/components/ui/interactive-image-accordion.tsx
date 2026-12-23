import React, { useState } from "react";
import { 
  ArrowRightBoldDuotoneIcon, 
  AltArrowLeftBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon 
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";
import { motion } from "motion/react";
import { ServiceId } from "../../types";
import voiceAgentsImg from "../../assets/images/voice_agents_1789973989924.jpg";
import smartSitesImg from "../../assets/images/smart_sites_improved_1789974204762.jpg";
import socialMediaEngineImg from "../../assets/images/social_media_engine_1789974340115.jpg";
import automationWorkflowsImg from "../../assets/images/automation_workflows_diagonal_1789975100_1789975014187.jpg";
import customAgentsImg from "../../assets/images/custom_agents_v2_1789975400_1789975342133.jpg";
import digitalMediaImg from "../../assets/images/digital_media_v2_1789975600_1789975584140.jpg";
import marketingPlansImg from "../../assets/images/marketing_plans_v3_1789976000_1789975924060.jpg";
import businessIntelligenceImg from "../../assets/images/automation_workflows_1789974751752_1789974698435.jpg";

// --- Data for the image accordion ---
const accordionItems = [
  {
    id: 1,
    title: "Voice Agents",
    serviceId: "ai-agents" as ServiceId,
    imageUrl: voiceAgentsImg,
  },
  {
    id: 2,
    title: "Smart Sites",
    serviceId: "custom-web" as ServiceId,
    imageUrl: smartSitesImg,
  },
  {
    id: 3,
    title: "Social Media Management",
    serviceId: "social-distribution" as ServiceId,
    imageUrl: socialMediaEngineImg,
  },
  {
    id: 4,
    title: "Automation & Workflows",
    serviceId: "automations-workflows" as ServiceId,
    imageUrl: automationWorkflowsImg,
  },
  {
    id: 5,
    title: "Custom Agents",
    serviceId: "ai-agents" as ServiceId,
    imageUrl: customAgentsImg,
  },
  {
    id: 6,
    title: "Video & Media Management",
    serviceId: "ad-video" as ServiceId,
    imageUrl: digitalMediaImg,
  },
  {
    id: 7,
    title: "Marketing Plans",
    serviceId: "enterprise-strategy" as ServiceId,
    imageUrl: marketingPlansImg,
  },
  {
    id: 8,
    title: "Business Intelligence",
    serviceId: "business-intelligence" as ServiceId,
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
];

// --- Accordion Item Component ---
const AccordionItem = ({ item, index, isActive, onMouseEnter }: { item: any, index: number, isActive: boolean, onMouseEnter: () => void }) => {
  const isBusinessIntelligence = item.id === 8;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`
        relative h-[360px] sm:h-[400px] md:h-[450px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-in-out shrink-0 border border-white/10
        ${isActive 
          ? "w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] shadow-[0_0_30px_rgba(254,80,0,0.2)] border-[#FE5000]/50" 
          : "w-[42px] sm:w-[52px] md:w-[60px] lg:w-[68px] hover:border-white/30"
        }
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background Image with Brand Color Filter for Item 8 */}
      <motion.img
        src={item.imageUrl}
        alt={item.title}
        className={`absolute inset-0 w-full h-full object-cover ${
          isBusinessIntelligence
            ? "sepia-[0.85] hue-rotate-[315deg] saturate-[3.5] contrast-[1.25] brightness-[0.85]"
            : ""
        }`}
        animate={{
          scale: isActive ? 1.08 : 1,
        }}
        transition={{
          scale: { duration: 0.4, ease: "easeInOut" },
        }}
        onError={(e: any) => {
          e.target.onerror = null;
          e.target.src =
            "https://cdn.21st.dev/assets/mirror/20/202ffce6b7b0033fa5516a872cec215e4edbb8d25bc98a77988cfb950fffdb9e.svg";
        }}
      />

      {/* Brand Color Overlay specifically for Business Intelligence */}
      {isBusinessIntelligence && (
        <>
          <div className="absolute inset-0 bg-[#071D49]/60 mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#000000] via-[#071D49]/60 to-[#FE5000]/70 mix-blend-color-dodge pointer-events-none" />
        </>
      )}

      {/* Dark & Brand Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#071D49]/40 to-transparent pointer-events-none"></div>

      {/* Number Badge for inactive state */}
      {!isActive && (
        <span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-mono-code font-bold text-[#FE5000] bg-black/60 px-2 py-0.5 rounded-full border border-white/10">
          0{index + 1}
        </span>
      )}

      {/* Caption Text - Centered in image when active */}
      <div
        className={`
          absolute transition-all duration-300 ease-in-out
          ${
            isActive
              ? "inset-0 m-auto flex flex-col items-center justify-center text-center p-4 bg-black/60 backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl w-[85%] max-w-[320px] h-fit pointer-events-none"
              : "bottom-24 left-1/2 -translate-x-1/2 -rotate-90 origin-center text-slate-200 font-bold tracking-wider uppercase drop-shadow-md text-xs sm:text-sm whitespace-nowrap"
          }
        `}
      >
        <span className={isActive ? "text-lg sm:text-xl md:text-2xl font-bold font-heading text-white drop-shadow" : ""}>
          {item.title}
        </span>
        {isActive && (
          <span className="text-xs text-[#FE5000] font-semibold mt-1 flex items-center justify-center gap-1">
            Explore <SolarMotionIcon icon={ArrowRightBoldDuotoneIcon} size={14} />
          </span>
        )}
      </div>
    </motion.div>
  );
};

interface LandingAccordionItemProps {
  onOpenBooking?: () => void;
  onNavigateToService?: (serviceId: ServiceId) => void;
}

// --- Main App Component ---
export function LandingAccordionItem({ onOpenBooking, onNavigateToService }: LandingAccordionItemProps = {}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  const handleItemClick = (serviceId: ServiceId) => {
    if (onNavigateToService) {
      onNavigateToService(serviceId);
    }
  };

  return (
    <div className="bg-transparent font-sans">
      <section className="container mx-auto px-4 py-8 md:py-16">
        {/* Top Header: Centered layout giving maximum horizontal space to the accordion */}
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <h2 className="site-headline-h2 text-white">
            Engineered for Scale and Powered by Intelligence
          </h2>
          <p className="site-subheadline text-[#DFDFE3] max-w-2xl mx-auto mt-3">
            Explore the specialized digital systems we deploy to automate operations, engage customers 24/7, and accelerate business growth.
          </p>
          <div className="mt-5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => onOpenBooking ? onOpenBooking() : undefined}
              className="bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-bold px-7 py-3 rounded-xl shadow-[0_0_25px_-5px_rgba(254,80,0,0.4)] transition-all duration-300 cursor-pointer text-sm"
            >
              Call Now
            </button>
          </div>
        </div>

        {/* Full-Width Accordion & Showcase Container */}
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
          
          {/* MOBILE SHOWCASE CARD (md:hidden) */}
          <div className="w-full md:hidden mb-4">
            <div 
              onClick={() => handleItemClick(accordionItems[activeIndex].serviceId)}
              className="relative h-[270px] xs:h-[300px] w-full rounded-2xl overflow-hidden cursor-pointer border border-white/20 shadow-2xl group transition-all"
            >
              {/* Background Image */}
              <img
                src={accordionItems[activeIndex].imageUrl}
                alt={accordionItems[activeIndex].title}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  accordionItems[activeIndex].id === 8
                    ? "sepia-[0.85] hue-rotate-[315deg] saturate-[3.5] contrast-[1.25] brightness-[0.85]"
                    : ""
                }`}
                onError={(e: any) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://cdn.21st.dev/assets/mirror/20/202ffce6b7b0033fa5516a872cec215e4edbb8d25bc98a77988cfb950fffdb9e.svg";
                }}
              />

              {/* Overlays */}
              {accordionItems[activeIndex].id === 8 && (
                <>
                  <div className="absolute inset-0 bg-[#071D49]/60 mix-blend-multiply pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#000000] via-[#071D49]/60 to-[#FE5000]/70 mix-blend-color-dodge pointer-events-none" />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent pointer-events-none"></div>

              {/* Number & Service Tag */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#FE5000] text-black font-mono-code font-bold text-xs shadow-md">
                  0{activeIndex + 1}
                </span>
                <span className="text-[11px] font-mono-code text-white/90 bg-black/60 px-2 py-1 rounded-lg backdrop-blur-md border border-white/10">
                  Pillar 0{activeIndex + 1} of 08
                </span>
              </div>

              {/* Next/Prev Navigation Buttons */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev === 0 ? accordionItems.length - 1 : prev - 1));
                  }}
                  className="p-1.5 rounded-full bg-black/70 hover:bg-black text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                  aria-label="Previous service"
                >
                  <SolarMotionIcon icon={AltArrowLeftBoldDuotoneIcon} size={16} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev === accordionItems.length - 1 ? 0 : prev + 1));
                  }}
                  className="p-1.5 rounded-full bg-black/70 hover:bg-black text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                  aria-label="Next service"
                >
                  <SolarMotionIcon icon={AltArrowRightBoldDuotoneIcon} size={16} />
                </button>
              </div>

              {/* Centered Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/50 backdrop-blur-[2px]">
                <div className="bg-black/70 px-5 py-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center justify-center max-w-[85%]">
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white drop-shadow-md text-center">
                    {accordionItems[activeIndex].title}
                  </h3>
                  <p className="text-xs text-[#FE5000] font-semibold mt-1.5 flex items-center justify-center gap-1">
                    Tap to view service <SolarMotionIcon icon={ArrowRightBoldDuotoneIcon} size={14} />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DESKTOP / TABLET ACCORDION (hidden md:flex) */}
          <div className="hidden md:flex w-full overflow-x-auto pb-4 pt-2 px-1 scroll-smooth">
            <div className="flex flex-row items-center justify-center gap-2 md:gap-3 min-w-max mx-auto px-4">
              {accordionItems.map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => handleItemClick(item.serviceId)}
                  className="cursor-pointer"
                >
                  <AccordionItem
                    index={index}
                    item={item}
                    isActive={index === activeIndex}
                    onMouseEnter={() => handleItemHover(index)}
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default LandingAccordionItem;
