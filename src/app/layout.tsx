import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { siteUrl, indexable, email, fullName } from "@/lib/site";
import "./globals.css";
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
// Public content is prerendered; native controls keep the main journey usable without JavaScript.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${fullName} — Software Engineer & Product Builder`,
    template: `%s — ${fullName}`,
  },
  description:
    "Software engineer and founder of Tencio, based in Kerala, India. Explore SaaS products, business automation, and selected client work.",
  robots: { index: indexable, follow: true },
  applicationName: "Irshad K Portfolio",
  creator: fullName,
  authors: [{ name: fullName, url: siteUrl }],
  openGraph: { siteName: fullName, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: "#f5f8f0",
  colorScheme: "light",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${space.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header container">
          <Link className="wordmark" href="/" aria-label="Irshad K home">
            irshad<span className="brand-dot">.</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/work">Work</Link>
            <Link href="/about#experience">Experience</Link>
            <Link href="/about">About</Link>
            <Link href="/contact" className="mobile-contact">
              Contact
            </Link>
          </nav>
          <Link href="/contact" className="nav-contact">
            Let’s talk
          </Link>
        </header>
        {children}
        <footer className="site-footer container">
          <div>
            <Link className="wordmark" href="/">
              irshad<span className="brand-dot">.</span>
            </Link>
            <p>
              Software Engineer & Founder of Tencio.
              <br />
              Kerala, India.
            </p>
          </div>
          <div className="footer-links">
            <a
              href="https://github.com/Irshad-konnola"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/irshad-konnola-954516226"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <Link href="/tencio">Tencio</Link>
            <a href={`mailto:${email}`}>Email</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Irshad Konnola</span>
            <a href="#main">Back to top</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
