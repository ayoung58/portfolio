"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/types";
import { ProjectMedia } from "@/components/project-media";
import { ProjectLinks } from "@/components/project-links";
import { TagList } from "@/components/tag-list";
import { Button } from "@/components/ui/button";

const isTodo = (s: string) => s.startsWith("TODO");

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-7">
      <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-text">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Text({ children }: { children: string }) {
  return (
    <p
      className={isTodo(children) ? "italic text-muted" : "text-foreground/90"}
    >
      {children}
    </p>
  );
}

/** Radix Dialog gives us focus trap, Esc to close, scroll lock and aria wiring; Framer Motion animates it. */
export function ProjectModal({
  project,
  onClose,
  returnFocusTo,
}: {
  project: Project | null;
  onClose: () => void;
  returnFocusTo: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Dialog.Root open={!!project} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
              <Dialog.Content
                asChild
                forceMount
                onCloseAutoFocus={(e) => {
                  e.preventDefault();
                  returnFocusTo.current?.focus();
                }}
              >
                <motion.div
                  className="pointer-events-auto relative max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[var(--radius-card)] border border-border bg-surface shadow-2xl sm:rounded-[var(--radius-card)]"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Dialog.Close asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Close project details"
                      className="absolute right-3 top-3 z-10 bg-background/80 backdrop-blur"
                    >
                      <X />
                    </Button>
                  </Dialog.Close>

                  {!project.hideMedia && (
                    <div className="space-y-px">
                      {(project.images.length ? project.images : [null]).map(
                        (img, i) => (
                          <ProjectMedia
                            key={img?.src ?? "placeholder"}
                            project={{ ...project, images: img ? [img] : [] }}
                            priority={i === 0}
                            sizes="(min-width: 768px) 768px, 100vw"
                            className="aspect-[16/9] sm:aspect-[2/1]"
                          />
                        ),
                      )}
                    </div>
                  )}

                  <div
                    className={
                      project.hideMedia
                        ? "p-6 pt-14 sm:p-9 sm:pt-14"
                        : "p-6 sm:p-9"
                    }
                  >
                    <ul
                      aria-label="Categories"
                      className="mb-3 flex flex-wrap gap-2"
                    >
                      {project.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-border px-2.5 py-0.5 text-xs text-accent-text"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Dialog.Title className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {project.title}
                    </Dialog.Title>
                    {project.period && (
                      <p className="mt-1 font-mono text-xs text-muted">
                        {project.period}
                      </p>
                    )}
                    <Dialog.Description className="mt-4 text-muted">
                      {project.longDescription}
                    </Dialog.Description>

                    {project.writeup && (
                      <>
                        <Block title="Problem">
                          <Text>{project.writeup.problem}</Text>
                        </Block>
                        <Block title="What I built">
                          <ul className="list-disc space-y-2 pl-5 marker:text-accent-text">
                            {project.writeup.built.map((b) => (
                              <li key={b} className="text-foreground/90">
                                {b}
                              </li>
                            ))}
                          </ul>
                        </Block>
                      </>
                    )}
                    <Block title="Stack">
                      <TagList items={project.tech} />
                    </Block>
                    {project.writeup && (
                      <Block title="Outcome">
                        <Text>{project.writeup.outcome}</Text>
                      </Block>
                    )}

                    {(project.links.demo || project.links.github) && (
                      <div className="mt-8">
                        <ProjectLinks links={project.links} />
                      </div>
                    )}
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
