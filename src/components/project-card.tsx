import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-${project.color}`}>
      <Link
        className="project-image"
        href={`/work/${project.slug}`}
        aria-label={`Read the ${project.name} case study`}
      >
        <div className={`screen screen-${project.slug}`}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth ?? 1500}
            height={project.imageHeight ?? 950}
            sizes={
              project.slug === "tencio-menu-hub"
                ? "(max-width: 700px) 35vw, 20vw"
                : "(max-width: 700px) 90vw, 45vw"
            }
          />
        </div>
      </Link>
      <div className="project-description">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h3>
            <Link href={`/work/${project.slug}`}>{project.name}</Link>
          </h3>
          <p>{project.summary}</p>
        </div>
      </div>
      <p className="project-stack">{project.stack.slice(0, 3).join(" · ")}</p>
    </article>
  );
}
