import Image from "next/image";
import Link from "next/link";
import { ProductPreview } from "@/components/product-preview";
import { JsonLd, person, siteUrl, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Irshad Konnola — Full-Stack Engineer",
  "Full-stack engineer in Kerala working with TypeScript, Next.js and PostgreSQL: gym and restaurant products, POS, hardware, WhatsApp and AI integrations.",
  "/",
);

export default function Home() {
  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            person,
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              url: siteUrl,
              name: "Irshad Konnola — Full-Stack Engineer",
              publisher: { "@id": `${siteUrl}/#person` },
            },
          ],
        }}
      />
      <section className="hero container" aria-labelledby="hero-heading">
        <div className="hero-topline">
          <p>Full-stack engineer & founder</p>
          <p>Kerala, India</p>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hello">Hello, I’m Irshad Konnola.</p>
            <h1 id="hero-heading">
              Full-stack software <br />
              for <em>real businesses.</em>
            </h1>
            <p className="hero-summary">
              I’m a full-stack engineer working with TypeScript, React, Next.js
              and PostgreSQL: business software, hardware and WhatsApp
              integrations, and AI features.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/work">
                Explore my work
              </Link>
              <a
                className="button button-outline"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View resume
              </a>
            </div>
            <p className="hero-evidence">
              3+ years building business software · AWS Certified Cloud
              Practitioner
            </p>
          </div>
          <ProductPreview />
        </div>
        <div className="capabilities" aria-label="Areas of experience">
          <span>Business applications</span>
          <span>Hardware, WhatsApp & AI integrations</span>
          <span>Web, desktop & mobile</span>
        </div>
      </section>

      <section
        className="selected-section container"
        id="selected"
        aria-labelledby="selected-heading"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="selected-heading">
              Built around
              <br />
              <em>real needs.</em>
            </h2>
          </div>
          <p className="section-intro">
            Products I build and operate, alongside engineering within product
            teams.
          </p>
        </div>
        <article className="flagship-project">
          <div className="flagship-copy">
            <p className="eyebrow">Tencio GMS · Live product</p>
            <h3>
              From client meetings
              <br />
              to the gym floor.
            </h3>
            <p>
              A gym needed face-recognition attendance and consistent
              follow-ups. I built the product, adapted the hardware integration,
              and stayed involved after launch.
            </p>
            <dl className="flagship-facts">
              <div>
                <dt>My role</dt>
                <dd>Sole developer & product owner</dd>
              </div>
              <div>
                <dt>First deployment</dt>
                <dd>Altrex Fitness · Malappuram</dd>
              </div>
            </dl>
            <Link className="button button-primary" href="/work/altrex-gms">
              Explore the case study
            </Link>
          </div>
          <figure className="flagship-visual">
            <div className="product-stamp">
              <strong>239</strong>
              <span>
                registered member records
                <br />
                in the documented snapshot
              </span>
            </div>
            <Image
              src="/projects/tencio-gms-members.webp"
              alt="Tencio GMS member management with membership filters and plans, with names and contact details redacted"
              width={1500}
              height={675}
              sizes="(max-width: 900px) 90vw, 52vw"
            />
            <figcaption>Real deployment. Personal details redacted.</figcaption>
          </figure>
        </article>
        <div className="secondary-work">
          <article className="menu-project">
            <div className="menu-project-copy">
              <p className="eyebrow">Tencio Menu Hub · Product development</p>
              <h3>
                A menu for
                <br />
                <em>what’s here today.</em>
              </h3>
              <p>
                A café visit became a product for changing menus and table
                service. Getting customers to notice the QR code became the next
                challenge.
              </p>
              <Link className="text-link" href="/work/tencio-menu-hub">
                Read the Menu Hub story
              </Link>
            </div>
            <div className="menu-project-visual">
              <Image
                src="/projects/menu.webp"
                alt="The customer-facing Tencio Menu Hub menu"
                width={580}
                height={1100}
                sizes="(max-width: 600px) 58vw, 24vw"
              />
            </div>
          </article>
          <article className="erp-project">
            <p className="eyebrow">Company work · Selected contributions</p>
            <h3>
              At the counter.
              <br />
              In the warehouse.
            </h3>
            <div
              className="pos-illustration"
              role="img"
              aria-label="Workflow illustration: menus, kitchen tickets and billing"
            >
              <span>Menu</span>
              <span>Kitchen ticket</span>
              <span>Receipt</span>
            </div>
            <p>
              ERP inventory and sales workflows, receipt-printer integration
              across web and Electron, and restaurant POS modules.
            </p>
            <p className="project-note">
              Nasscript Software Innovations · React, Vite, Electron
            </p>
            <Link className="text-link" href="/work/restaurant-pos">
              Read the restaurant POS story
            </Link>
          </article>
        </div>
        <div className="more-work">
          <p>
            Also: <Link href="/work/nadan-ai">Nadan AI</Link>, an LLM calorie
            logging prototype, <Link href="/work/zearch">Zearch</Link> booking
            portals, and websites for retail and interior design businesses.
          </p>
          <Link className="text-link" href="/work">
            Browse all selected work
          </Link>
        </div>
      </section>

      <section
        className="experience-section container"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Professional experience</p>
            <h2 id="experience-heading">
              Building with
              <br />
              <em>product teams.</em>
            </h2>
          </div>
          <Link className="text-link" href="/about#experience">
            Experience in detail
          </Link>
        </div>
        <div className="experience-row">
          <span>Nov 2026 — present</span>
          <div>
            <h3>Full Stack Engineer</h3>
            <p>Ogera Ventures</p>
          </div>
          <p>
            UI enhancements and QA for a web and mobile HRMS, currently in
            testing.
          </p>
        </div>
        <div className="experience-row">
          <span>Aug 2025 — Aug 2026</span>
          <div>
            <h3>
              Software Engineer <span>Frontend</span>
            </h3>
            <p>Nasscript Software Innovations</p>
          </div>
          <p>
            Restaurant POS, ERP inventory and sales, and hardware integrations
            across web and Electron, in a team of about six.
          </p>
        </div>
        <div className="experience-row">
          <span>Jul 2023 — Jul 2025</span>
          <div>
            <h3>
              Junior Software Engineer <span>Frontend</span>
            </h3>
            <p>Zlight Research</p>
          </div>
          <p>
            Customer and manager portals for auditorium, parking and other
            service bookings, with real-time availability.
          </p>
        </div>
      </section>

      <section
        className="founder-note container"
        aria-labelledby="founder-heading"
      >
        <div className="founder-mark" aria-hidden="true">
          t<span>.</span>
        </div>
        <div>
          <p className="eyebrow">Founder of Tencio</p>
          <h2 id="founder-heading">
            It starts with
            <br />
            paying attention.
          </h2>
          <p>
            The idea for Menu Hub started while I was sitting in a café, getting
            up to ask what was available. Through Tencio, I turn observations
            like that into products and client work.
          </p>
          <Link className="text-link" href="/tencio">
            The Tencio chapter
          </Link>
        </div>
      </section>

      <section className="contact-banner container">
        <div>
          <p className="eyebrow">Teams, products & possibilities</p>
          <h2>
            Let’s build
            <br />
            <em>something useful.</em>
          </h2>
          <p>
            A team to join, a product to develop, or an integration to figure
            out.
          </p>
        </div>
        <Link className="button button-lime" href="/contact">
          Let’s talk engineering
        </Link>
      </section>
    </main>
  );
}
