"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { heroConfig } from "@/data/layout";
import { Github, Linkedin } from "@/components/icons";
import { HeroPortrait } from "@/components/hero-portrait";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(50), { stiffness: 80, damping: 20 });
  const y = useSpring(useMotionValue(35), { stiffness: 80, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${x}% ${y}%, var(--glow), transparent 70%)`;

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || !heroConfig.cursorGlow || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width) * 100);
    y.set(((e.clientY - r.top) / r.height) * 100);
  }

  const item = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease, delay: 0.08 * i },
  });

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      onPointerMove={onPointerMove}
      className="relative flex min-h-[calc(100svh-var(--nav-height))] items-center overflow-hidden"
    >
      {heroConfig.cursorGlow && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: glow }} />
      )}

      <div className="page-x relative mx-auto w-full max-w-content py-16">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          <div className="min-w-0 flex-1">
            <motion.p {...item(0)} className="mb-5 font-mono text-xs uppercase tracking-widest text-accent-text">
              Hi, I&apos;m
            </motion.p>
            <motion.h1
              id="hero-heading"
              {...item(1)}
              className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
            >
              {site.name}
            </motion.h1>
            <motion.p {...item(2)} className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground sm:text-2xl">
              {site.taglineLead}
              <span className="text-gradient mt-1 block">{site.taglineHighlight}</span>
            </motion.p>
            <motion.p {...item(3)} className="mt-5 max-w-xl text-base text-muted sm:text-lg">
              {site.intro}
            </motion.p>

            <motion.div {...item(4)} className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="primary">
                <a href={site.links.github} target="_blank" rel="noopener noreferrer">
                  <Github /> GitHub
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin /> LinkedIn
                </a>
              </Button>
            </motion.div>

            <motion.a
              {...item(5)}
              href="#featured"
              aria-label="Scroll to featured project"
              className="mt-16 inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-foreground"
            >
              Scroll
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="size-4" />
              </motion.span>
            </motion.a>
          </div>

          <motion.div {...item(1)} className="mx-auto lg:mx-0 lg:order-last">
            <HeroPortrait className="size-48 sm:size-56 lg:size-64" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}