import Link from "next/link";
import { pageMeta, JsonLd, siteUrl } from "@/lib/site";
export const metadata = pageMeta(
  "Tencio — the founder chapter",
  "Irshad Konnola founded Tencio, a digital product and technology agency. Explore the founder story and Tencio Menu Hub.",
  "/tencio",
);
export default function Tencio() {
  return (
    <main id="main" className="container">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Tencio",
          url: "https://tencio.vercel.app",
          founder: { "@id": `${siteUrl}/#person` },
          description:
            "A digital product and technology agency founded by Irshad Konnola.",
        }}
      />
      <div className="page-intro">
        <p className="eyebrow">THE FOUNDER CHAPTER</p>
        <h1>
          Independent ideas.
          <br />
          <em>Real-world ambition.</em>
        </h1>
        <p>
          I founded Tencio to build useful digital products and help businesses
          turn their needs into working software.
        </p>
      </div>
      <div className="prose-grid">
        <div className="tencio-art" aria-hidden="true">
          <div className="tencio-symbol">
            t<span>.</span>
          </div>
          <span>TENCIO / DIGITAL PRODUCT & TECHNOLOGY</span>
        </div>
        <div>
          <h2>
            A place to build
            <br />
            with intention.
          </h2>
          <p>
            Tencio brings together client delivery and product development. The
            starting point is a business problem, and the work is turning it
            into something people can use.
          </p>
          <p>
            Tencio GMS connects gym memberships, attendance hardware, payments,
            and WhatsApp workflows. Altrex Fitness in Malappuram is its first
            live deployment. Tencio Menu Hub brings the same attention to
            restaurant menus, availability, and table service.
          </p>
          <div className="case-links">
            <Link className="text-link" href="/work/altrex-gms">
              Explore Tencio GMS
            </Link>
            <a
              className="button button-light"
              href="https://tencio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Tencio
            </a>
            <Link className="text-link" href="/work/tencio-menu-hub">
              Explore Menu Hub
            </Link>
          </div>
        </div>
      </div>
      <section className="service-section" aria-labelledby="blueprint-heading">
        <h2 id="blueprint-heading">An AI project outline</h2>
        <p>
          The Tencio website has a blueprint generator. A visitor describes an
          idea, answers a few questions, and receives an outline with
          architecture, first-phase scope, timeline and next steps. It streams
          replies through the Vercel AI SDK, using Groq-hosted models with
          Gemini as a fallback.
        </p>
      </section>
      <section className="contact-banner">
        <p className="eyebrow">HAVE A BUSINESS PROBLEM TO SOLVE?</p>
        <h2>
          Let’s build
          <br />
          <em>something useful.</em>
        </h2>
        <Link className="button button-light" href="/contact">
          Start a conversation
        </Link>
      </section>
    </main>
  );
}
