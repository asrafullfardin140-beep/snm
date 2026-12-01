import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected SnM projects by industry and by service: millwork, epoxy and resin, fabrication, installation and interior fit-outs.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main>
      <section className="s" style={{ paddingTop: 80, paddingBottom: 48 }}>
        <div className="w" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="meta" style={{ color: "var(--accent)" }}>
            Selected work
          </span>
          <h1 className="d1" style={{ maxWidth: 900 }}>
            Made once, for real <span className="sf">rooms.</span>
          </h1>
          <p className="lede" style={{ color: "var(--ink-2)" }}>
            Browse by industry or by what we did. Photos marked <em>Sample</em> are placeholders until SnM&rsquo;s own project photos are added.
          </p>
        </div>
      </section>
      <ProjectsGallery />
    </main>
  );
}
