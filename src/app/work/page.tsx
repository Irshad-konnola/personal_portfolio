import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Selected work",
  "Explore Irshad Konnola’s Tencio GMS gym management product, restaurant platform, and selected client websites.",
  "/work",
);
export default function Work() {
  return (
    <main id="main" className="container work-index">
      <div className="page-intro">
        <p className="eyebrow">THE WORK / PRODUCTS & PARTNERSHIPS</p>
        <h1>
          Ideas made
          <br />
          <em>real.</em>
        </h1>
        <p>
          A selection of products and client work. Each with a different
          problem, a particular set of constraints, and people at the other end.
        </p>
      </div>
      <h2 className="visually-hidden">Projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard project={p} key={p.slug} />
        ))}
      </div>
    </main>
  );
}
