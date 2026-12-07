import Link from "next/link";
import { email, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Contact",
  "Contact Irshad Konnola for software engineering opportunities, freelance projects, and product collaborations through Tencio.",
  "/contact",
);
export default function Contact() {
  return (
    <main id="main" className="container">
      <div className="page-intro">
        <p className="eyebrow">LET’S CONNECT</p>
        <h1>
          Good things start
          <br />
          <em>with a conversation.</em>
        </h1>
        <p>
          Tell me what you’re working on and where I can help. A little context
          goes a long way.
        </p>
      </div>
      <div className="contact-options">
        <section className="contact-option">
          <p className="eyebrow">TEAMS & OPPORTUNITIES</p>
          <h2>Let’s talk engineering.</h2>
          <p>
            I’m interested in full-stack engineering roles: remote, in Kerala,
            or in Bengaluru. Share your team, the role, and the product you’re
            building, especially where applications, integrations, and business
            workflows meet.
          </p>
          <a
            className="button button-light"
            href={`mailto:${email}?subject=${encodeURIComponent("Engineering opportunity")}`}
          >
            Discuss a role
          </a>
        </section>
        <section className="contact-option">
          <p className="eyebrow">CLIENTS & COLLABORATIONS</p>
          <h2>Have a product in mind?</h2>
          <p>
            Tell me about your business, what you need to build, and any
            timeline you have in mind. We can take it from there.
          </p>
          <a
            className="button button-outline"
            href={`mailto:${email}?subject=${encodeURIComponent("Let’s discuss a project")}`}
          >
            Discuss a project
          </a>{" "}
          <Link className="text-link" href="/services">
            See services
          </Link>
        </section>
      </div>
      <div className="direct-contact">
        <a href={`mailto:${email}`}>{email}</a>
        <p>
          Based in Kerala, India · Reach out by email or{" "}
          <a
            className="text-link"
            href="https://www.linkedin.com/in/irshad-konnola-954516226"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </main>
  );
}
