import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { pageMeta, JsonLd, siteUrl } from "@/lib/site";
import { Testimonial } from "@/components/testimonial";
import { GmsCaseStudy } from "@/components/gms-case-study";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return p ? pageMeta(p.name, p.description ?? p.summary, `/work/${slug}`) : {};
}
export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  if (p.slug === "altrex-gms") return <GmsCaseStudy project={p} next={next} />;
  return (
    <main id="main" className="container">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              "@id": `${siteUrl}/work/${p.slug}#work`,
              name: p.name,
              description: p.summary,
              url: `${siteUrl}/work/${p.slug}`,
              author: { "@id": `${siteUrl}/#person` },
              image: `${siteUrl}${p.image}`,
              about: p.stack.map((name) => ({ "@type": "Thing", name })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: siteUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Work",
                  item: `${siteUrl}/work`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: p.name,
                  item: `${siteUrl}/work/${p.slug}`,
                },
              ],
            },
          ],
        }}
      />
      <div className="page-intro">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/work">Work</Link>
          <span>/</span>
          <span aria-current="page">{p.name}</span>
        </nav>
        <p className="eyebrow">
          {p.category} / {p.name.toUpperCase()}
        </p>
        <h1>{p.heading}</h1>
        <p>{p.summary}</p>
      </div>
      <dl className="case-meta">
        <div>
          <dt>PROJECT</dt>
          <dd>{p.name}</dd>
        </div>
        <div>
          <dt>MY ROLE</dt>
          <dd>{p.role}</dd>
        </div>
        <div>
          <dt>BUILT WITH</dt>
          <dd>{p.stack.join(" / ")}</dd>
        </div>
      </dl>
      {p.facts && (
        <dl className="case-facts">
          {p.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div
        className={`case-image ${p.slug === "tencio-menu-hub" ? "case-menu" : ""}`}
      >
        <Image
          src={p.image}
          alt={p.imageAlt}
          width={p.imageWidth ?? 1500}
          height={p.imageHeight ?? 950}
          sizes="(max-width: 760px) 90vw, 1100px"
          preload
        />
      </div>
      {p.imageCaption && <p className="case-caption">{p.imageCaption}</p>}
      <div className="case-body">
        <aside className="case-aside">
          <p className="eyebrow">THE PROJECT STORY</p>
          <p>
            Written by Irshad Konnola
            <br />
            Full-Stack Engineer
          </p>
          {p.repo && (
            <a
              className="text-link"
              href={`https://github.com/Irshad-konnola/${p.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View repository
            </a>
          )}
        </aside>
        <article className="case-copy">
          <h2>The problem behind the product.</h2>
          <p>{p.context}</p>
          {p.approach.map((a) => (
            <section key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </section>
          ))}
          {p.outcomes && (
            <section>
              <h3>What changed in daily operation</h3>
              <ul className="case-list">
                {p.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
          )}
          {p.nextSteps && (
            <section>
              <h3>What I am building toward</h3>
              <p>These are next steps, separate from the current deployment.</p>
              <ul className="case-list">
                {p.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>
          )}
          <blockquote>{p.takeaway}</blockquote>
          {p.testimonial && <Testimonial {...p.testimonial} />}
          <div className="case-links">
            {p.live && (
              <a
                className="button button-light"
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live website
              </a>
            )}
            <Link className="button button-outline" href="/contact">
              {p.category.startsWith("COMPANY")
                ? "Discuss an engineering role"
                : "Discuss a similar project"}
            </Link>
          </div>
        </article>
      </div>
      {p.gallery && (
        <section className="case-gallery" aria-label="Product screenshots">
          {p.gallery.map((shot) => (
            <figure key={shot.image}>
              <Image
                src={shot.image}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 760px) 90vw, 1100px"
              />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}
      <Link href={`/work/${next.slug}`} className="next-project">
        <div>
          <p className="eyebrow">NEXT PROJECT</p>
          <h2>{next.name}</h2>
        </div>
      </Link>
    </main>
  );
}
