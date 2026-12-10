"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { entriesByTopic } from "@/data/nav-catalog";
import { topics, type Topic } from "@/data/topics";
import { site } from "@/data/site";
import { sections } from "@/data/layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navSections = sections.filter((s) => s.inNav);
const sectionIds = navSections.map((s) => s.id);
const catalog = entriesByTopic();

function useActiveSection() {
  const [active, setActive] = useState<string>(sectionIds[0]);
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
}

function SectionLinks({
  active,
  expanded,
  onNavigate,
}: {
  active: string;
  expanded: boolean;
  onNavigate?: (id: string, e: React.MouseEvent) => void;
}) {
  return (
    <ul className="flex flex-col gap-0.5 px-2">
      {navSections.map((s) => {
        const isActive = active === s.id;
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              title={expanded ? undefined : s.label}
              aria-current={isActive ? "true" : undefined}
              onClick={onNavigate ? (e) => onNavigate(s.id, e) : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg pl-[0.85rem] pr-3 transition-colors duration-300 hover:bg-surface-2",
                isActive ? "text-foreground" : "text-muted hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "block shrink-0 rounded-full ring-2 ring-background transition-all duration-300",
                  isActive
                    ? "h-4 w-1.5 bg-gradient-to-b from-accent-from to-accent-to shadow-[0_0_10px_var(--glow)]"
                    : "size-2 bg-muted ring-muted/40",
                )}
              />
              <span className={cn("whitespace-nowrap text-sm transition-opacity duration-300", expanded ? "opacity-100" : "opacity-0")}>
                {s.label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function CategoryMenu({
  expanded,
  openTopic,
  setOpenTopic,
  onItemClick,
}: {
  expanded: boolean;
  openTopic: Topic | null;
  setOpenTopic: (t: Topic | null) => void;
  onItemClick?: (hash: string) => void;
}) {
  if (!expanded) return null;

  return (
    <div className="mt-5 border-t border-border/60 px-2 pt-4">
      <p className="mb-2 px-2 font-mono text-[11px] uppercase tracking-widest text-muted">Categories</p>
      <ul className="flex flex-col gap-1">
        {topics.map((topic) => {
          const items = catalog[topic];
          const isOpen = openTopic === topic;
          return (
            <li key={topic}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenTopic(isOpen ? null : topic)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2",
                  isOpen ? "text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      "size-2 shrink-0 rounded-full transition-colors",
                      isOpen ? "bg-gradient-to-br from-accent-from to-accent-to" : "bg-muted",
                    )}
                  />
                  {topic}
                </span>
                <ChevronDown className={cn("size-4 shrink-0 transition-transform duration-300", isOpen && "rotate-180")} aria-hidden />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    {items.length === 0 ? (
                      <li className="px-5 py-2 text-xs text-muted">No items tagged yet.</li>
                    ) : (
                      items.map((item) => (
                        <li key={`${topic}-${item.anchor}`}>
                          <a
                            href={item.anchor}
                            onClick={(e) => {
                              if (onItemClick) {
                                e.preventDefault();
                                onItemClick(item.anchor);
                              }
                            }}
                            className="block rounded-md py-1.5 pl-8 pr-3 text-xs leading-snug text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                          >
                            <span className="font-mono text-[10px] uppercase tracking-wide text-accent-text/80">
                              {item.kind === "project" ? "Project" : item.kind === "experience" ? "Experience" : "Cert"}
                            </span>
                            <span className="mt-0.5 block">{item.label}</span>
                          </a>
                        </li>
                      ))
                    )}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const active = useActiveSection();
  const [drawer, setDrawer] = useState(false);
  const [openTopic, setOpenTopic] = useState<Topic | null>(null);

  const goSection = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setDrawer(false);
    window.setTimeout(() => scrollToHash(`#${id}`), 350);
  };

  const goItem = (hash: string) => {
    setDrawer(false);
    window.setTimeout(() => scrollToHash(hash), 350);
  };

  return (
    <>
      <aside
        aria-label="Site navigation"
        className="fixed inset-y-0 left-0 z-40 hidden w-[var(--sidebar-w)] flex-col overflow-y-auto overflow-x-hidden border-r border-border/60 bg-background/90 backdrop-blur-md transition-[width] duration-300 lg:flex"
      >
        <div className="flex h-14 shrink-0 items-center gap-2 px-2.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <PanelLeftClose /> : <PanelLeftOpen />}
          </Button>
          <a
            href="#about"
            tabIndex={open ? 0 : -1}
            className={cn("whitespace-nowrap text-sm font-semibold tracking-tight transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
          >
            {site.name}
          </a>
        </div>

        <nav aria-label="Page sections" className="mt-1">
          <SectionLinks active={active} expanded={open} />
        </nav>

        <nav aria-label="Categories" className="flex-1 pb-4">
          <CategoryMenu expanded={open} openTopic={openTopic} setOpenTopic={setOpenTopic} />
        </nav>
      </aside>

      <Dialog.Root open={drawer} onOpenChange={setDrawer}>
        <Dialog.Trigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label="Open navigation menu"
            className="fixed left-3 top-3 z-40 bg-background/80 backdrop-blur lg:hidden"
          >
            <Menu />
          </Button>
        </Dialog.Trigger>
        <AnimatePresence>
          {drawer && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount>
                <motion.div
                  className="fixed inset-y-0 left-0 z-50 flex w-[min(24rem,92vw)] flex-col overflow-y-auto border-r border-border bg-background shadow-2xl"
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex h-14 shrink-0 items-center justify-between px-4">
                    <Dialog.Title className="text-sm font-semibold tracking-tight">{site.name}</Dialog.Title>
                    <Dialog.Close asChild>
                      <Button variant="ghost" size="icon" aria-label="Close navigation menu">
                        <X />
                      </Button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="sr-only">Jump to a section or an item by category.</Dialog.Description>
                  <nav aria-label="Page sections">
                    <SectionLinks active={active} expanded onNavigate={goSection} />
                  </nav>
                  <nav aria-label="Categories">
                    <CategoryMenu expanded openTopic={openTopic} setOpenTopic={setOpenTopic} onItemClick={goItem} />
                  </nav>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}