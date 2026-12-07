import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { email, pageMeta } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Testimonial } from "@/components/testimonial";

export const metadata = pageMeta(
  "Freelance services",
  "Freelance services from Irshad Konnola: business applications, WhatsApp, payment and attendance integrations, and content-managed business websites.",
  "/services",
);

const services = [
  {
    title: "Business applications",
    text: "Software for daily operations such as memberships, menus, billing and bookings.",
    proof: "See Tencio GMS",
    href: "/work/altrex-gms",
  },
  {
    title: "Integrations & automation",
    text: "WhatsApp messages, payment links and attendance devices connected to your workflow.",
    proof: "See the gym integrations",
    href: "/work/altrex-gms#hardware",
  },
  {
    title: "Business websites",
    text: "Responsive websites with content you can update yourself and the basics of search visibility.",
    proof: "See MensClub",
    href: "/work/mensclub",
  },
];

const steps = [
  ["Understand", "We talk through how the work happens today."],
  ["Agree", "We agree on screens and a first-version scope before building."],
  ["Build", "You review progress and we adjust within that scope."],
  ["Launch", "I deploy it and we settle what support you need afterwards."],
];

export default function Services() {
  return (
    <main id="main" className="container">
      <div className="page-intro">
        <p className="eyebrow">Freelance, through Tencio</p>
        <h1>
          Software for the way
          <br />
          <em>your business works.</em>
        </h1>
        <p>
          Tell me the daily task that takes too long or goes wrong. We start
          there.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <section className="contact-option" key={service.title}>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <Link className="text-link" href={service.href}>
              {service.proof}
            </Link>
          </section>
        ))}
      </div>
      <section className="service-section" aria-labelledby="process-heading">
        <h2 id="process-heading">How we work</h2>
        <ol className="service-steps">
          {steps.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="service-section" aria-labelledby="words-heading">
        <h2 id="words-heading">In their words</h2>
        <div className="service-grid">
          {projects.map(
            (p) =>
              p.testimonial && <Testimonial key={p.slug} {...p.testimonial} />,
          )}
        </div>
      </section>
      <section className="service-section" aria-labelledby="inquiry-heading">
        <h2 id="inquiry-heading">Start a conversation</h2>
        <InquiryForm email={email} />
      </section>
    </main>
  );
}
