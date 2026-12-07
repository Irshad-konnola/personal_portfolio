import type { Project } from "@/lib/projects";

export function Testimonial({
  quote,
  author,
  role,
}: NonNullable<Project["testimonial"]>) {
  return (
    <figure className="testimonial">
      <blockquote>{quote}</blockquote>
      <figcaption>
        <strong>{author}</strong>, {role}
      </figcaption>
    </figure>
  );
}
