"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

// Ensure plugins are registered safely once
if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

export interface TextBlockAnimationProps {
  children: React.ReactNode;
  animateOnScroll?: boolean;
  isActive?: boolean; // Control animation trigger when inside sticky/slider views
  delay?: number;
  blockColor?: string;
  stagger?: number; // Smooth stagger interval
  duration?: number; // Snappy speed
  className?: string;
}

export default function TextBlockAnimation({
  children,
  animateOnScroll = true,
  isActive,
  delay = 0,
  blockColor = "#199FF8",
  stagger = 0.04,
  duration = 0.32,
  className = "",
}: TextBlockAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const blocksRef = useRef<HTMLElement[]>([]);
  const linesRef = useRef<HTMLElement[]>([]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // 1. Setup SplitText
      const split = new SplitText(containerRef.current, {
        type: "lines",
        linesClass: "block-line-parent",
      });

      const lines = split.lines;
      linesRef.current = lines as HTMLElement[];
      const blocks: HTMLElement[] = [];
      blocksRef.current = blocks;

      // 2. Wrap lines and inject the block revealer
      lines.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "text-block-wrapper";
        wrapper.style.position = "relative";
        wrapper.style.display = "block";
        wrapper.style.overflow = "hidden";

        const block = document.createElement("div");
        block.className = "text-block-revealer";
        block.style.position = "absolute";
        block.style.top = "0";
        block.style.left = "0";
        block.style.width = "100%";
        block.style.height = "100%";
        block.style.backgroundColor = blockColor;
        block.style.zIndex = "2";
        block.style.transform = "scaleX(0)";
        block.style.transformOrigin = "left center";
        block.style.display = "none"; // Hide initially so it can never block text

        if (line.parentNode) {
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
          wrapper.appendChild(block);
        }

        // Keep text visible by default (failsafe)
        gsap.set(line, { opacity: 1 });
        blocks.push(block);
      });

      // 3. Create Master Timeline
      const useScrollTrigger = animateOnScroll && isActive === undefined;

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
        scrollTrigger: useScrollTrigger
          ? {
              trigger: containerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
              fastScrollEnd: true,
              preventOverlaps: true,
            }
          : null,
        delay: delay,
        onStart: () => {
          // Show blocks when animation starts
          blocks.forEach((b) => {
            b.style.display = "block";
          });
        },
        onComplete: () => {
          // Fail-safe guarantee: text is 100% visible and revealer blocks are removed/hidden
          gsap.set(lines, { opacity: 1 });
          blocks.forEach((b) => {
            b.style.display = "none";
            b.style.transform = "scaleX(0)";
          });
        },
      });

      tlRef.current = tl;

      // 4. Build Clean Synchronized Per-Line Wipe:
      lines.forEach((line, i) => {
        const block = blocks[i];
        if (!block) return;
        const lineOffset = i * stagger;

        // Stage A: Block appears and wipes in from left across the line
        tl.set(block, { display: "block", scaleX: 0, transformOrigin: "left center" }, lineOffset)
          .set(line, { opacity: 0 }, lineOffset)
          .to(block, {
            scaleX: 1,
            duration: duration,
            ease: "power2.inOut",
          }, lineOffset)
          // Stage B: Unveil text behind the fully covering block
          .set(line, { opacity: 1 }, lineOffset + duration)
          // Stage C: Block wipes out toward the right
          .set(block, { transformOrigin: "right center" }, lineOffset + duration)
          .to(block, {
            scaleX: 0,
            duration: duration,
            ease: "power2.inOut",
          }, lineOffset + duration)
          // Stage D: Hide block completely
          .set(block, { display: "none" }, lineOffset + duration * 2);
      });

      // If active or no external active control, play
      if (isActive || (isActive === undefined && !useScrollTrigger)) {
        tl.play();
      }

      return () => {
        tl.kill();
        blocks.forEach((b) => b.remove());
        lines.forEach((line) => {
          gsap.set(line, { opacity: 1 });
          const wrapper = line.parentElement;
          if (wrapper && wrapper.classList.contains("text-block-wrapper") && wrapper.parentElement) {
            wrapper.parentElement.insertBefore(line, wrapper);
            wrapper.remove();
          }
        });
        split.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [animateOnScroll, delay, blockColor, stagger, duration],
    }
  );

  // Replay or reset cleanly when active state changes
  useEffect(() => {
    if (isActive !== undefined && tlRef.current) {
      if (isActive) {
        tlRef.current.restart();
      } else {
        tlRef.current.pause(0);
        // Ensure blocks are completely hidden and text stays visible
        blocksRef.current.forEach((b) => {
          b.style.display = "none";
          b.style.transform = "scaleX(0)";
        });
        linesRef.current.forEach((l) => {
          l.style.opacity = "1";
        });
      }
    }
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      style={{ position: "relative" }}
    >
      {children}
    </div>
  );
}
