import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";
import { siteUrl, indexable, email, fullName } from "@/lib/site";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
// Public content is prerendered; native controls keep the main journey usable without JavaScript.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${fullName} — Full-Stack Engineer`,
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
  themeColor: "#f8faf9",
  colorScheme: "light",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header container">
          <Link className="wordmark" href="/" aria-label="Irshad K home">
            irshad<span className="brand-dot">.</span>
          </Link>
          <SiteNavigation />
        </header>
        {children}
        <footer className="site-footer container">
          <div>
            <Link className="wordmark" href="/">
              irshad<span className="brand-dot">.</span>
            </Link>
            <p>
              Full-Stack Engineer & Founder of Tencio.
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
            <Link href="/services">Services</Link>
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
