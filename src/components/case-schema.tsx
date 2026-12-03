import type { Project } from "@/lib/projects";
import { JsonLd, siteUrl } from "@/lib/site";

export function CaseSchema({ project }: { project: Project }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": `${siteUrl}/work/${project.slug}#work`,
            name: project.name,
            description: project.summary,
            url: `${siteUrl}/work/${project.slug}`,
            author: { "@id": `${siteUrl}/#person` },
            image: `${siteUrl}${project.image}`,
            about: project.stack.map((name) => ({ "@type": "Thing", name })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: "Work",
                item: `${siteUrl}/work`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: project.name,
                item: `${siteUrl}/work/${project.slug}`,
              },
            ],
          },
        ],
      }}
    />
  );
}
