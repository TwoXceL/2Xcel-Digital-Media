"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
];

export interface StickyContentLink {
  href?: string;
  text?: string;
  label?: string;
  className?: string;
  target?: string;
  rel?: string;
}

export interface StickyContentItem {
  heading?: string;
  paragraphs?: string[];
  paragraph?: string | string[];
  list?: string[];
  listItems?: string[];
  link?: StickyContentLink;
  href?: string;
  linkText?: string;
  cta?: string;
  image?: string;
  video?: string;
  alt?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
}

const defaultItems: StickyContentItem[] = [
  { 
    heading: "Discovery & Conversion Blueprint", 
    paragraph: "We audit customer acquisition metrics, dissect competitor positioning gaps, and draft wireframe wirepaths optimized for decisive action.", 
    list: ["Information architecture map", "User flow wireframes", "Copy framework documentation", "First draft revisions"], 
    link: { href: "#", text: "Days 1 to 4" }, 
    image: IMAGES[0] 
  },
  { 
    heading: "Custom Visual Architecture & UI", 
    paragraph: "We design visual layers tailored precisely to your brand guidelines, incorporating your preferred color palettes, typography, and interactive layouts.", 
    list: ["Full interactive UI design system", "Conversion copy finalized", "Asset and imagery production", "Second Draft Revisions"], 
    link: { href: "#", text: "Days 5 to 12" }, 
    image: IMAGES[1] 
  },
  { 
    heading: "Bespoke Web Build & Integrated CRM Engine", 
    paragraph: "We construct your custom web codebase with an intelligent, integrated CRM backend built directly into the platform. An autonomous research agent works behind the scenes to enrich incoming leads with verified company details and contact facts before your team even reaches out, scheduling follow-ups and routing inquiries with zero data collisions.", 
    list: [
      "Custom hand-coded web architecture",
      "Integrated intelligent CRM backend",
      "Autonomous lead research and fact enrichment",
      "Safe collision-free dispatch and instant team routing",
      "Secure private sandbox protecting customer communications"
    ], 
    link: { href: "#", text: "Days 13 to 21" }, 
    image: IMAGES[2] 
  },
  { 
    heading: "Testing & Official Launch", 
    paragraph: "We thoroughly test your website across all devices, set up your tracking tools to monitor visitor traffic, and officially launch your new site live.", 
    list: [
      "High-speed performance check",
      "Traffic and conversion tracking setup",
      "One-on-one training so you can easily manage your site",
      "Complete 30-day post-launch warranty and monitoring support"
    ], 
    link: { href: "#", text: "Days 22 to 25" }, 
    image: IMAGES[3] 
  },
];

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

const getParagraphs = (item: StickyContentItem) => {
  if (Array.isArray(item.paragraphs)) return item.paragraphs;
  if (Array.isArray(item.paragraph)) return item.paragraph;
  return item.paragraph ? [item.paragraph] : [];
};

const getListItems = (item: StickyContentItem) => {
  if (Array.isArray(item.list)) return item.list;
  if (Array.isArray(item.listItems)) return item.listItems;
  return [];
};

const getLink = (item: StickyContentItem): StickyContentLink | null => {
  if (item.link) return item.link;
  if (item.href) {
    return {
      href: item.href,
      text: item.linkText || item.cta || "Learn more",
    };
  }
  return null;
};

const renderStickyContent = (item: StickyContentItem) => {
  const paragraphs = getParagraphs(item);
  const listItems = getListItems(item);
  const link = getLink(item);

  return (
    <div className="flex flex-col justify-center h-full w-full my-auto text-white max-w-xl pr-2">
      {link && (
        <span className="text-sm sm:text-base font-bold font-mono-code text-[#FE5000] mb-2 uppercase tracking-wider block">
          {link.text?.replace(/^(0[1-9]\s*\/\s*)/, '')}
        </span>
      )}

      {item.heading && (
        <h3 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white mb-4 leading-tight font-exo tracking-tight">
          {item.heading}
        </h3>
      )}

      {paragraphs.map((paragraph, paragraphIndex) => (
        <p key={`paragraph-${paragraphIndex}`} className="text-base sm:text-lg text-[#DFDFE3] leading-relaxed font-worksans font-normal mb-5">
          {paragraph}
        </p>
      ))}

      {listItems.length > 0 && (
        <div className="mt-1 space-y-2.5 p-4 rounded-xl bg-white/[0.03] border border-white/10">
          <span className="text-xs sm:text-sm font-bold text-white font-mono-code uppercase block tracking-wider">
            Deliverables:
          </span>
          <ul className="space-y-2 text-base sm:text-lg text-[#DFDFE3] font-worksans">
            {listItems.map((li, idx) => (
              <li key={idx} className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0" />
                <span>{li}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

interface StickyContentCompProps {
  items?: StickyContentItem[];
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  contentClassName?: string;
  imageClassName?: string;
  containerHeight?: string;
  bgColor?: string;
  contentEnterYPercent?: number;
  contentExitYPercent?: number;
  contentTransitionDuration?: number;
  contentDelay?: number;
  stepGap?: number;
  enableImageScaleFlow?: boolean;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

function StickyContentComp({
  items = [],
  className = "",
  leftClassName = "",
  rightClassName = "",
  contentClassName = "",
  imageClassName = "",
  containerHeight,
  bgColor,
  contentEnterYPercent = 12,
  contentExitYPercent = -12,
  contentTransitionDuration = 0.8,
  contentDelay = 0.28,
  stepGap = 2,
  enableImageScaleFlow = true,
  initialImageScale = 1.3,
  activeImageScale = 1.05,
  exitImageScale = 1,
}: StickyContentCompProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const contentRefsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current || !stickyRef.current || !items.length) {
      return;
    }

    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      const contents = contentRefsRef.current;
      const images = imageRefsRef.current;

      contents.forEach((content, index) => {
        if (!content) return;
        gsap.set(content, {
          autoAlpha: index === 0 ? 1 : 0,
          yPercent: index === 0 ? 0 : contentEnterYPercent,
          zIndex: items.length - index,
        });
      });

      images.forEach((image, index) => {
        if (!image) return;
        gsap.set(image, {
          autoAlpha: reducedMotion ? (index === 0 ? 1 : 0) : 1,
          zIndex: items.length - index,
          clipPath: "inset(0% 0% 0% 0%)",
          scale: reducedMotion
            ? 1
            : enableImageScaleFlow
              ? index === 0
                ? activeImageScale
                : initialImageScale
              : 1,
          transformOrigin: "center center",
        });
      });

      const totalTimelineDuration = Math.max(1, (items.length - 1) * stepGap);
      const snapValues =
        items.length > 1
          ? Array.from({ length: items.length }, (_, index) => index / (items.length - 1))
          : [0];
          
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          snap: (
            items.length > 1
              ? {
                  snapTo: snapValues,
                  duration: { min: 0.2, max: 0.5 },
                  ease: "power2.inOut",
                  delay: 0,
                  inertia: false,
                }
              : false
          ) as any,
        },
      });

      items.forEach((_, index) => {
        if (index === items.length - 1) {
          return;
        }

        const currentContent = contents[index];
        const nextContent = contents[index + 1];
        const currentImage = images[index];
        const nextImage = images[index + 1];
        const stepStart = index * stepGap;
        const nextContentStart =
          stepStart + contentTransitionDuration + contentDelay;

        if (currentContent) {
          timeline.to(
            currentContent,
            {
              autoAlpha: 0,
              yPercent: contentExitYPercent,
              duration: contentTransitionDuration,
              ease: "power2.inOut",
            },
            stepStart,
          );
        }

        if (nextContent) {
          timeline.fromTo(
            nextContent,
            {
              autoAlpha: 0,
              yPercent: contentEnterYPercent,
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: contentTransitionDuration,
              ease: "power2.inOut",
            },
            nextContentStart,
          );
        }

        if (currentImage) {
          timeline.to(
            currentImage,
            reducedMotion
              ? { autoAlpha: 0, duration: stepGap, ease: "none" }
              : {
                  clipPath: "inset(0% 0% 100% 0%)",
                  scale: enableImageScaleFlow ? exitImageScale : 1,
                  duration: stepGap,
                  ease: "none",
                },
            stepStart,
          );
        }

        if (nextImage) {
          if (reducedMotion) {
            timeline.to(
              nextImage,
              { autoAlpha: 1, duration: stepGap, ease: "none" },
              stepStart,
            );
          } else if (enableImageScaleFlow) {
            timeline.to(
              nextImage,
              {
                scale: activeImageScale,
                duration: stepGap,
                ease: "none",
              },
              stepStart,
            );
          }
        }
      });

      timeline.duration(totalTimelineDuration);
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, [
    items,
    contentEnterYPercent,
    contentExitYPercent,
    contentTransitionDuration,
    contentDelay,
    stepGap,
    enableImageScaleFlow,
    initialImageScale,
    activeImageScale,
    exitImageScale,
  ]);

  if (!items.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className={`flex w-full justify-between relative ${className}`}
      style={{
        height: containerHeight || `${items.length * 100}vh`,
        ...(bgColor ? { backgroundColor: bgColor } : null),
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen w-full items-center justify-between max-[1025px]:h-screen max-[1025px]:flex-col-reverse max-[1025px]:justify-center px-4 sm:px-8 lg:px-16"
      >
        <div
          className={`relative h-[45vh] sm:h-[60vh] lg:h-[70vh] w-full lg:w-[48%] flex items-center justify-center ${bgColor ? "" : "bg-[#000000]"} ${leftClassName}`}
          style={bgColor ? { backgroundColor: bgColor } : undefined}
        >
          {items.map((item, index) => (
            <div
              key={`content-${index}`}
              ref={(element) => {
                contentRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 h-full w-full flex flex-col justify-center opacity-0 ${contentClassName}`}
            >
              {renderStickyContent(item)}
            </div>
          ))}
        </div>

        <div
          className={`relative h-[45vh] sm:h-[60vh] lg:h-[70vh] w-full lg:w-[48%] overflow-hidden rounded-2xl border border-white/10 shadow-2xl ${rightClassName}`}
        >
          {items.map((item, index) => (
            <div
              key={`image-${index}`}
              ref={(element) => {
                imageRefsRef.current[index] = element;
              }}
              className={`absolute inset-0 h-full w-full opacity-0 ${imageClassName}`}
            >
              <img
                src={item.image}
                alt={item.alt || item.imageAlt || `sticky-image-${index + 1}`}
                className="h-full w-full object-cover"
                width={item.width || 1080}
                height={item.height || 1080}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface StickyContentWrapperProps {
  items?: StickyContentItem[];
  bgColor?: string;
  contentEnterYPercent?: number;
  contentTransitionDuration?: number;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

export default function StickyContentWrapper({
  items = defaultItems,
  bgColor,
  contentEnterYPercent = 2,
  contentTransitionDuration = 0.9,
  initialImageScale = 1.3,
  activeImageScale = 1.05,
  exitImageScale = 1,
}: StickyContentWrapperProps) {
  return (
    <StickyContentComp
      items={items}
      bgColor={bgColor}
      contentEnterYPercent={contentEnterYPercent}
      contentExitYPercent={-2}
      contentTransitionDuration={contentTransitionDuration}
      contentDelay={0.35}
      initialImageScale={initialImageScale}
      activeImageScale={activeImageScale}
      exitImageScale={exitImageScale}
    />
  );
}
