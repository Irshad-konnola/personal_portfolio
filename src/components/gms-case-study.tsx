import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { CaseSchema } from "@/components/case-schema";

const chapters = [
  ["brief", "The brief"],
  ["architecture", "Architecture"],
  ["hardware", "Hardware change"],
  ["automation", "Daily operations"],
  ["constraints", "Operating constraints"],
  ["outcomes", "Results & next steps"],
] as const;

export function GmsCaseStudy({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  return (
    <main id="main" className="gms-case">
      <CaseSchema project={project} />
      <header className="case-opening container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/work">Work</Link>
          <span>/</span>
          <span aria-current="page">Tencio GMS</span>
        </nav>
        <div className="case-opening-grid">
          <div>
            <p className="eyebrow">Tencio GMS · Product engineering</p>
            <h1>
              From client meetings
              <br />
              <em>to the gym floor.</em>
            </h1>
          </div>
          <p>
            A changed attendance device, a tight hosting budget, and a product
            built around a gym’s daily work.
          </p>
        </div>
        <dl className="case-meta">
          <div>
            <dt>My responsibility</dt>
            <dd>Sole developer & product owner</dd>
          </div>
          <div>
            <dt>First live deployment</dt>
            <dd>Altrex Fitness · Malappuram</dd>
          </div>
          <div>
            <dt>Technology</dt>
            <dd>Next.js · TypeScript · Supabase · Razorpay</dd>
          </div>
        </dl>
      </header>

      <section
        className="case-overview container"
        aria-labelledby="overview-heading"
      >
        <div className="case-overview-copy">
          <p className="eyebrow">The short version</p>
          <h2 id="overview-heading">
            One product.
            <br />
            <em>A real gym’s operations.</em>
          </h2>
          <p>
            I built Tencio GMS from client conversations through deployment and
            ongoing support. Altrex needed face-recognition attendance,
            membership follow-ups and personal-training tracking in one
            application.
          </p>
          <p>
            When the planned attendance hardware changed from eSSL to Hikvision,
            I revised the integration and connected it through a background
            agent on the gym’s PC. After launch, I also reduced unnecessary
            hardware requests when hosting limits became a constraint.
          </p>
          <div className="case-overview-actions">
            <a className="button button-primary" href="#story">
              Explore the engineering story
            </a>
            <a
              className="text-link"
              href={project.live!}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit app · login required
            </a>
          </div>
        </div>
        <figure className="case-overview-visual">
          <div className="case-record-count">
            <strong>239</strong>
            <span>
              registered member records
              <br />
              in the supplied customer snapshot
            </span>
          </div>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1500}
            height={676}
            sizes="(max-width: 900px) 90vw, 50vw"
            preload
          />
          <figcaption>
            The first deployment uses Altrex’s branding. Personal details and
            revenue are redacted.{" "}
            <a href={project.image} target="_blank" rel="noopener noreferrer">
              Open full-size dashboard
            </a>
            .
          </figcaption>
        </figure>
      </section>

      <div className="case-reading container" id="story">
        <aside className="chapter-navigation">
          <nav aria-label="Case study chapters">
            <p className="eyebrow">Inside the project</p>
            {chapters.map(([id, label]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <article className="engineering-story">
          <section id="brief" className="story-chapter">
            <p className="eyebrow">Requirements & scope</p>
            <h2>
              The first job was
              <br />
              understanding the gym.
            </h2>
            <p>
              My friends and I initially approached My Health, an established
              gym in Malappuram, to understand its management needs. During
              those conversations, a senior trainer told us about Altrex
              Fitness, the premium gym they were opening. That became the first
              deployment for Tencio GMS.
            </p>
            <p>
              Face recognition and WhatsApp automation were the priorities. I
              developed the interface through client meetings, and at the third
              meeting the client agreed on the UI and feature scope. My friends
              joined the client conversations; I handled development.
            </p>
            <div className="decision-note">
              <h3>A smaller first release</h3>
              <p>
                We removed a separate staff-management module because the gym’s
                team consisted of trainers and did not need it. Owner and staff
                access roles remained part of the application.
              </p>
            </div>
            <p>
              Those meetings helped me focus on attendance, renewals and
              follow-ups. The product needed to fit the way the owner and
              trainers worked each day.
            </p>
          </section>

          <section id="architecture" className="story-chapter">
            <p className="eyebrow">System overview</p>
            <h2>How the pieces connect.</h2>
            <p>
              A Next.js application hosted on Netlify stores its data in
              Supabase PostgreSQL. Attendance arrives through the gym PC, shown
              in the next section. Payments and reminders follow their own
              paths.
            </p>
            <figure className="workflow-figure">
              <figcaption>Payments</figcaption>
              <ol className="workflow-lane">
                <li>
                  <span>In the application</span>
                  <strong>Razorpay payment link</strong>
                </li>
                <li>
                  <span>At Razorpay</span>
                  <strong>Member pays</strong>
                </li>
                <li>
                  <span>Back in the application</span>
                  <strong>Verified webhook</strong>
                </li>
              </ol>
            </figure>
            <figure className="workflow-figure">
              <figcaption>Scheduled reminders</figcaption>
              <ol className="workflow-lane">
                <li>
                  <span>GitHub Actions</span>
                  <strong>Daily schedule</strong>
                </li>
                <li>
                  <span>In the application</span>
                  <strong>Protected job route</strong>
                </li>
                <li>
                  <span>WhatsApp Cloud API</span>
                  <strong>Member message</strong>
                </li>
              </ol>
            </figure>
          </section>

          <section id="hardware" className="story-chapter">
            <p className="eyebrow">Hardware integration</p>
            <h2>
              The device changed.
              <br />
              <em>The integration had to adapt.</em>
            </h2>
            <p>
              The original plan used an eSSL device. The client later chose
              Hikvision, and the hardware team could not provide clear
              integration details. My first integration attempt did not work. I
              revised the integration and got attendance syncing with the
              application.
            </p>
            <p>
              The deployment uses a background agent on a gym PC connected to
              the same local network as the device. The agent starts
              automatically with the PC. This approach avoided adding a
              dedicated integration server at launch, but it depends on that PC
              being powered on and connected.
            </p>
            <figure className="workflow-figure">
              <figcaption>Attendance workflow</figcaption>
              <ol className="workflow-lane">
                <li>
                  <span>At the entrance</span>
                  <strong>Hikvision device</strong>
                </li>
                <li>
                  <span>On the local network</span>
                  <strong>Gym PC & sync agent</strong>
                </li>
                <li>
                  <span>In the application</span>
                  <strong>Attendance records</strong>
                </li>
              </ol>
              <p>
                The PC is part of the operating setup. If the connection is
                interrupted, attendance syncs once it is connected again.
              </p>
            </figure>
            <p>
              The device change was a reminder that integration work includes
              hardware decisions and vendor communication, as well as the
              application itself. Getting the first connection working also left
              a separate question to address: how reliably it behaves when a
              dependency is unavailable.
            </p>
          </section>

          <section id="automation" className="story-chapter">
            <p className="eyebrow">Daily operations</p>
            <h2>
              Connect the work
              <br />
              <em>around a membership.</em>
            </h2>
            <p>
              Staff register members. The system then supports face-recognition
              attendance, membership reminders, recurring WhatsApp communication
              and personal-training session tracking. Razorpay payment links
              support the payment workflow.
            </p>
            <p>
              I configured more than ten WhatsApp message templates for the
              gym’s workflows. Staff can check the connection status in the
              WhatsApp module rather than treating the integration as something
              completely invisible.
            </p>
            <figure className="story-screenshot">
              <Image
                src="/projects/tencio-gms-members.webp"
                alt="Membership filters, plans and remaining days in Tencio GMS, with personal details redacted"
                width={1500}
                height={675}
                sizes="(max-width: 760px) 90vw, 850px"
              />
              <figcaption>
                Member management connects membership state, plans and remaining
                time. Counts represent the supplied snapshot and can change.{" "}
                <a
                  href="/projects/tencio-gms-members.webp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open full-size member screen
                </a>
                .
              </figcaption>
            </figure>
            <details className="workflow-details">
              <summary>Follow the membership workflow</summary>
              <ol>
                <li>
                  <strong>Registration:</strong> staff add the member and
                  membership information.
                </li>
                <li>
                  <strong>Attendance:</strong> the device integration brings
                  check-ins into the application.
                </li>
                <li>
                  <strong>Personal training:</strong> sessions are recorded for
                  tracking.
                </li>
                <li>
                  <strong>Membership follow-up:</strong> scheduled WhatsApp
                  messages support reminders around membership expiry.
                </li>
              </ol>
              <p>
                Attendance syncing and membership reminders are separate
                workflows; a check-in is not presented here as the trigger for a
                renewal reminder.
              </p>
            </details>
            <p>
              The aim was to reduce the need to check every membership and send
              each reminder manually. This is an observed workflow change,
              rather than a measured percentage reduction in administrative
              work.
            </p>
          </section>

          <section id="constraints" className="story-chapter">
            <p className="eyebrow">Budget & operation</p>
            <h2>
              Launch constraints
              <br />
              continued after launch.
            </h2>
            <p>
              The new gym wanted to avoid an additional recurring server bill at
              the start. I moved the hosting approach to Netlify and used the
              local sync agent for the device connection. That decision kept the
              initial setup within the client’s budget while making the local PC
              an operational dependency.
            </p>
            <div className="incident-note">
              <h3>When hardware traffic hit a limit</h3>
              <p>
                After release, excessive requests from the hardware integration
                ran into hosting limits. I optimized the integration to reduce
                unnecessary requests. There is no recorded before-and-after
                request count, so I do not attach a numerical improvement to
                that change.
              </p>
            </div>
            <p>
              I set up Sentry to capture application errors. GitHub Actions runs
              type checking, linting and a build on changes, and triggers the
              daily status and reminder jobs.
            </p>
            <p>
              Today the offer is a one-time implementation. For another gym, the
              intended approach is a separate deployment using the customer’s
              accounts and credentials. Keeping one maintained codebase and
              making updates, configuration and migrations repeatable will
              matter as additional deployments are added.
            </p>
          </section>

          <section id="outcomes" className="story-chapter">
            <p className="eyebrow">What the deployment establishes</p>
            <h2>
              Working in one gym.
              <br />
              <em>Learning from real use.</em>
            </h2>
            <ul className="case-list">
              <li>
                Altrex Fitness is the first live deployment. The supplied
                snapshot contains 239 registered member records; this is not a
                monthly active user count.
              </li>
              <li>
                Attendance and personal-training sessions are recorded in the
                application.
              </li>
              <li>
                WhatsApp automation supports expiry reminders and recurring
                follow-ups without staff composing each message individually.
              </li>
            </ul>
            <p>
              Further inquiries are early interest, rather than additional
              customers. Shared multi-tenancy and the companion mobile
              application remain future directions.
            </p>
            <div className="next-steps">
              <h3>The next engineering priorities</h3>
              <ul>
                <li>Verify that backups can be restored.</li>
                <li>
                  Test and document recovery after PC, network or provider
                  outages.
                </li>
                <li>
                  Make customer onboarding and updates repeatable across
                  deployments.
                </li>
              </ul>
            </div>
            <blockquote>
              The owner’s questions were about the gym’s daily work. Listening
              to those questions helped me decide what the product needed to do.
            </blockquote>
          </section>
          <div className="story-end">
            <p>Built and written by Irshad Konnola.</p>
            <Link className="button button-primary" href="/contact">
              Discuss an engineering opportunity
            </Link>
          </div>
        </article>
      </div>
      <div className="container">
        <Link href={`/work/${next.slug}`} className="next-project">
          <div>
            <p className="eyebrow">Another product story</p>
            <h2>{next.name}</h2>
            <p>{next.summary}</p>
          </div>
          <span className="button button-outline">Explore the project</span>
        </Link>
      </div>
    </main>
  );
}
