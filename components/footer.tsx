import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="page-x mx-auto flex max-w-content flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {site.copyrightYear} {site.name}
        </p>
        <p>Built with Next.js, Tailwind CSS and Framer Motion</p>
      </div>
    </footer>
  );
}
