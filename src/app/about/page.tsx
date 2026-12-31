import Link from "next/link";
import { pageMeta, JsonLd, person, siteUrl } from "@/lib/site";
export const metadata = pageMeta(
  "About",
  "Explore Irshad Konnola’s software engineering work across multi-tenant ERP, HRMS, Electron restaurant POS, web, mobile, and Tencio products.",
  "/about",
);
const skills = [
  {
    title: "Applications",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Electron",
      "React Native",
      "Vite",
      "Flutter",
      "Python (FastAPI)",
    ],
  },
  {
    title: "Data & integrations",
    items: [
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "Webhooks",
      "WebSockets",
      "Razorpay",
      "WhatsApp automation",
      "Hardware devices",
    ],
  },
  {
    title: "AI",
    items: ["Gemini API", "Groq API", "Llama", "LLM tool calling"],
  },
  {
    title: "Delivery & operations",
    items: ["Docker", "GitHub Actions", "Sentry"],
  },
  { title: "Currently practising", items: ["Jest", "Playwright"] },
];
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
          I’m Irshad Konnola, a product engineer based in Kerala, India, and the
          founder of Tencio.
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
            I work primarily with TypeScript, React, Next.js and
            Supabase/PostgreSQL. These are grouped by how I have used them.
          </p>
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className="skill-heading">{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="experience-section" id="experience">
        <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
        <h2 className="experience-title">Engineering within a product team.</h2>
        <div className="experience-row experience-row-detailed">
          <span>NOV 2026 — PRESENT</span>
          <div>
            <h3>Full Stack Engineer</h3>
            <p>Ogera Ventures</p>
            <div className="experience-detail">
              <h4>HRM and CRM software</h4>
              <p>
                Since November 2026, I have worked across the frontend, backend,
                database migrations and deployment of a multi-tenant CRM, using
                Next.js, FastAPI and PostgreSQL. A client with three branches
                uses it every day.
              </p>
              <ul>
                <li>
                  I built a shared WhatsApp inbox with live updates, media and
                  voice messages, chat assignment and private notes.
                </li>
                <li>
                  I built WhatsApp broadcasts with scheduling, retries for
                  failed messages, and checks that skip people who already
                  received the message.
                </li>
                <li>
                  I secured the webhooks with signature verification and blocked
                  duplicate messages.
                </li>
                <li>
                  I redesigned the field-team map, adding road routes and
                  distances.
                </li>
              </ul>
              <p>
                I also develop web and Flutter mobile features for a
                multi-tenant HRM product.
              </p>
              <p>
                I work with a senior Flutter developer, a backend developer, and
                HR colleagues.
              </p>
            </div>
          </div>
        </div>
        <div className="experience-row experience-row-detailed">
          <span>AUG 2025 — OCT 2026</span>
          <div>
            <h3>Software Engineer and Mobile App Developer</h3>
            <p>Nasscript Software Innovations</p>
            <div className="experience-detail">
              <h4>Multi-tenant ERP and restaurant POS</h4>
              <p>
                I worked on POS, inventory, and warehouse modules in a React and
                Vite ERP application, including receipt-printer integration
                across its web and Electron applications. Inventory and related
                sales and purchase workflows were delivered and used by
                businesses.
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
                  The team had about six people and the POS work covered four
                  tenants. I also built small REST APIs and database changes,
                  and dockerised the ERP project.
                </li>
                <li>
                  Receipt printing and adapting workflows for different tenant
                  business models were key engineering challenges in this work.
                </li>
              </ul>
              <p>
                I also built a tourism product, with a React admin panel and
                three React Native apps for users, drivers and supervisors, and
                CRM solutions with Strapi CMS.
              </p>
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
            <h3>Junior Software Engineer</h3>
            <p>
              Zlight Research · Customer and manager portals for service
              bookings, with real-time availability.
            </p>
          </div>
        </div>
        <div className="experience-row">
          <span>2018 — 2021</span>
          <div>
            <h3>B.Sc. Computer Science</h3>
            <p>University of Calicut · AWS Certified Cloud Practitioner</p>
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
            interested in product engineering work spanning applications, data,
            integrations, and ongoing operation.
          </p>
        </details>
        <details>
          <summary>Where are you based?</summary>
          <p>
            I’m based in Kerala, India. You can contact me about remote roles,
            roles in Kerala or Bengaluru, and product collaborations.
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
