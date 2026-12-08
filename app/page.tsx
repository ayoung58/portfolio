import { Section } from "@/components/section";
import { navItems } from "@/data/site";

// Temporary stage-1 scaffold: each section is filled in by later stages.
export default function Home() {
  return (
    <>
      {navItems.map((n) => (
        <Section key={n.id} id={n.id} title={n.label} eyebrow="Placeholder">
          <p className="text-muted">Content for this section arrives in a later stage.</p>
          <div className="h-64" />
        </Section>
      ))}
    </>
  );
}
