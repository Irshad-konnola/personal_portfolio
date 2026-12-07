import type { Metadata } from "next";
export const fullName = "Irshad Konnola";
export const siteUrl = (
  process.env.SITE_URL || "https://irshadkonnola.vercel.app"
).replace(/\/$/, "");
export const indexable =
  process.env.SITE_INDEXABLE === "true" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const email = "irshadkonnola.dev@gmail.com";
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const brandedTitle = title.includes(fullName)
    ? title
    : `${title} — ${fullName}`;
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Irshad Konnola — Software Engineer & Founder of Tencio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: fullName,
  alternateName: "Irshad K",
  url: siteUrl,
  jobTitle: "Full Stack Engineer",
  worksFor: { "@type": "Organization", name: "Ogera Ventures" },
  description:
    "Software engineer based in Kerala, India and founder of Tencio. Building SaaS products, business automation, and web experiences.",
  sameAs: [
    "https://github.com/Irshad-konnola",
    "https://www.linkedin.com/in/irshad-konnola-954516226",
  ],
  knowsAbout: [
    "Software engineering",
    "SaaS",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "LLM integration",
    "Docker",
  ],
  homeLocation: { "@type": "Place", name: "Kerala, India" },
};
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
