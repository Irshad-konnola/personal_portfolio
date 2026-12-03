import Link from "next/link";
import { pageMeta, JsonLd, person, siteUrl } from "@/lib/site";
export const metadata = pageMeta(
  "About",
  "Explore Irshad Konnola’s software engineering work across multi-tenant ERP, HRMS, Electron restaurant POS, web, mobile, and Tencio products.",
  "/about",
);
export default function About() {
  return (
    <main id="main" className="container">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${siteUrl}/about`,
          mainEntity: person,
        }}
      />
      <div className="page-intro">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h1>
          Curious by nature.
          <br />
          <em>Engineer by practice.</em>
        </h1>
        <p>
          I’m Irshad Konnola, a software engineer based in Kerala, India, and
          the founder of Tencio.
        </p>
      </div>
      <div className="prose-grid">
        <div>
          <h2>
            I like understanding
            <br />
            how the pieces fit.
          </h2>
          <p>
            My work spans SaaS platforms, business automation, and
            customer-facing websites. I enjoy the point where an interface meets
            the real world: a payment, an attendance device, a restaurant table,
            or a business workflow.
          </p>
          <p>
            Through Tencio, I own product development from client conversations
            to deployment and ongoing support. I am the sole developer of Tencio
            GMS, first deployed at Altrex Fitness. That work includes a local
            attendance-device integration, WhatsApp automation, and the
            practical constraints of running software for a new business.
          </p>
          <Link className="text-link" href="/work">
            Explore selected work
          </Link>
        </div>
        <div>
          <h2>Tools follow the problem.</h2>
          <p>
            I work primarily with React, Next.js, TypeScript, and
            Supabase/PostgreSQL. My experience also includes Electron desktop
            clients, React Native mobile applications, and integrations with
            external APIs and devices. My current HRMS work also involves
            Flutter, with a focus on UI enhancements and quality assurance.
          </p>
          <div className="skill-tags">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Astro",
              "Supabase",
              "PostgreSQL",
              "Electron",
              "React Native",
              "Flutter",
              "Vite",
              "REST APIs",
              "Sanity",
            ].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>
      <section className="experience-section" id="experience">
        <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
        <h2 className="experience-title">Engineering within a product team.</h2>
        <div className="experience-row experience-row-detailed">
          <span>NOV 2026 — PRESENT</span>
          <div>
            <h3>Full-Stack Developer & Flutter Developer</h3>
            <p>Ogera Ventures</p>
            <div className="experience-detail">
              <h4>Flutter and Next.js application development</h4>
              <p>
                Since 10 November 2026, I have contributed UI enhancements and
                quality assurance to a multi-tenant HRMS application across web
                and mobile. The product is currently in its testing phase.
              </p>
              <p>
                I am expanding my Flutter experience while collaborating with a
                senior Flutter developer, a backend developer, and HR colleagues
                on the application.
              </p>
            </div>
          </div>
        </div>
        <div className="experience-row experience-row-detailed">
          <span>AUG 2025 — AUG 2026</span>
          <div>
            <h3>
              Software Engineer <span>Frontend</span>
            </h3>
            <p>Nasscript Software Innovations</p>
            <div className="experience-detail">
              <h4>Multi-tenant ERP and restaurant POS</h4>
              <p>
                I worked on POS, inventory, and warehouse modules in a React and
                Vite ERP application, including receipt-printer integration
                across its web and Electron applications. The ERP remains in
                development, with inventory and related sales and purchase
                workflows delivered and in use.
              </p>
              <ul>
                <li>
                  The delivered workflows were used by businesses including
                  chocolate and date wholesalers and vehicle spare-parts
                  businesses in Qatar and Saudi Arabia.
                </li>
                <li>
                  I also worked on the ERP’s Electron-based restaurant POS,
                  covering menus, kitchen order tickets (KOT), and billing.
                </li>
                <li>
                  Receipt printing and adapting workflows for different tenant
                  business models were key engineering challenges in this work.
                </li>
              </ul>
              <p>
                I collaborated with a Django backend developer, QA, marketing
                and HR colleagues, and junior developers.
              </p>
            </div>
          </div>
        </div>
        <div className="experience-row">
          <span>JUL 2023 — JUL 2025</span>
          <div>
            <h3>
              Junior Software Engineer <span>Frontend</span>
            </h3>
            <p>
              Zlight Research · Booking interfaces and real-time availability.
            </p>
          </div>
        </div>
        <div className="experience-row">
          <span>2018 — 2021</span>
          <div>
            <h3>B.Sc. Computer Science</h3>
            <p>University of Calicut</p>
          </div>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-outline"
        >
          Read my resume
        </a>
      </section>
      <section className="faq">
        <h2>A few useful answers.</h2>
        <details>
          <summary>What kind of engineering work do you do?</summary>
          <p>
            I build SaaS products, business integrations, and web experiences,
            with experience delivering web, desktop, and mobile interfaces.
            Selected projects include Tencio GMS and Tencio Menu Hub. I am
            interested in software and product engineering work spanning
            applications, data, integrations, and ongoing operation.
          </p>
        </details>
        <details>
          <summary>Where are you based?</summary>
          <p>
            I’m based in Kerala, India. You can contact me to discuss remote
            engineering opportunities and product collaborations.
          </p>
        </details>
        <details>
          <summary>Do you work with clients?</summary>
          <p>
            Yes. I do freelance work and founded Tencio, a digital product and
            technology agency. <Link href="/contact">Get in touch</Link> to
            discuss your project.
          </p>
        </details>
      </section>
    </main>
  );
}
