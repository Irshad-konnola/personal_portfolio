"""Create a searchable resume aligned with the current portfolio content."""
from pathlib import Path
from shutil import copy2
import pymupdf
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "documents"
QA = ROOT / "tmp" / "pdfs" / "resume"
OUT.mkdir(parents=True, exist_ok=True)
QA.mkdir(parents=True, exist_ok=True)

for name, filename in [("Arial", "arial.ttf"), ("Arial-Bold", "arialbd.ttf")]:
    pdfmetrics.registerFont(TTFont(name, str(Path("C:/Windows/Fonts") / filename)))
pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold")
ink = colors.HexColor("#172332")
styles = {
    "name": ParagraphStyle("ResumeName", fontName="Arial-Bold", fontSize=21, leading=24, textColor=ink, spaceAfter=3),
    "title": ParagraphStyle("ResumeTitle", fontName="Arial-Bold", fontSize=11.5, leading=14, spaceAfter=4),
    "contact": ParagraphStyle("ResumeContact", fontName="Arial", fontSize=9, leading=12, spaceAfter=3),
    "body": ParagraphStyle("ResumeBody", fontName="Arial", fontSize=9.4, leading=11.4, spaceAfter=4),
    "section": ParagraphStyle("ResumeSection", fontName="Arial-Bold", fontSize=10, leading=13, textColor=ink, spaceBefore=6, spaceAfter=3, keepWithNext=True),
    "role": ParagraphStyle("ResumeRole", fontName="Arial-Bold", fontSize=9.4, leading=11.4, spaceBefore=3, spaceAfter=3, keepWithNext=True),
    "bullet": ParagraphStyle("ResumeBullet", fontName="Arial", fontSize=9.4, leading=11.4, leftIndent=10, firstLineIndent=-9, spaceAfter=3),
}
story = []
def p(text, style="body"):
    story.append(Paragraph(text, styles[style]))
def bullet(text):
    p("&#8226; " + text, "bullet")
def link(label, url):
    return f'<link href="{url}" color="#164e80">{label}</link>'

p("Irshad Konnola", "name")
p("Product Engineer", "title")
p("Malappuram, Kerala, India | +91 9072239599 | irshadkonnola.dev@gmail.com", "contact")
p(" | ".join([link("Portfolio", "https://irshadkonnola.vercel.app"), link("GitHub", "https://github.com/Irshad-konnola"), link("LinkedIn", "https://www.linkedin.com/in/irshad-konnola")]), "contact")

p("SUMMARY", "section")
p("Product engineer with 3+ years across web, desktop, and mobile, including ERP, restaurant POS, and current HRMS work. AWS Certified Cloud Practitioner. Founder of Tencio, building and operating gym and restaurant products. Experience in business workflows, hardware integrations, UI development, and product support.")

p("SKILLS", "section")
p("<b>Applications:</b> React, Vite, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Electron, React Native (Expo), Flutter")
p("<b>Data and integrations:</b> Supabase, PostgreSQL, Row Level Security, REST APIs, Sanity, Razorpay, Meta WhatsApp Business API, WebSockets, Hikvision devices")
p("<b>Engineering tools:</b> Redux Toolkit, TanStack Query, Git, GitHub Actions, Sentry, Docker")
p("<b>AI:</b> Gemini API, Groq API, LLM tool calling, Vercel AI SDK (including an AI project-outline generator on the Tencio website)")
p("<b>Currently practising:</b> Jest, React Testing Library, Playwright")

p("EXPERIENCE", "section")
p("Full Stack Engineer | Ogera Ventures | Nov 2026 - Present", "role")
bullet("Full-stack and Flutter development on HRM and CRM software: Flutter screens and user flows for a multi-tenant HRM product, web features in Next.js, and end-to-end testing before release.")
p("Junior Software Engineer (Frontend) | Nasscript Software Innovations | Aug 2025 - Aug 2026", "role")
bullet("Contributed React/Vite inventory, sales, purchase, and warehouse workflows. Delivered modules were used by wholesalers and vehicle spare-parts businesses in Qatar and Saudi Arabia.")
bullet("Built restaurant POS menus, kitchen order tickets (KOT), and billing for four tenants in a team of about six; integrated receipt printing across web and Electron.")
bullet("Dockerised the ERP project. Collaborated with Django backend developers, QA, and junior developers.")
bullet("Also built domain-resolved storefront interfaces and a React Native (Expo) van-sales application.")
bullet("Built a tourism product (React admin panel and three React Native apps) and CRM solutions with Strapi CMS.")
p("Junior Software Engineer (Frontend) | Zlight Research Pvt Ltd | Jul 2023 - Jul 2025", "role")
bullet("One of two frontend developers on Zearch (Next.js/TypeScript), a service booking product with customer and manager portals: WebSocket availability updates, booking synchronization, and validated forms.")
bullet("Integrated Python REST APIs, added code splitting, and took on SEO work.")

p("PRODUCTS AND CLIENT WORK", "section")
p("Tencio GMS | Sole developer and product owner | " + link("Altrex deployment", "https://altrex-gms.netlify.app"), "role")
bullet("Built and operate gym management software first deployed at Altrex Fitness. The documented customer snapshot contains 239 registered member records.")
bullet("Adapted attendance integration from a planned eSSL device to Hikvision; installed a background sync agent on a gym PC with automatic startup.")
bullet("Implemented WhatsApp workflows using 10+ templates, Razorpay payment links, and personal-training session tracking. Reduced unnecessary hardware requests after hosting limits were reached.")
p("Tencio Menu Hub | Multi-tenant restaurant platform | " + link("Live platform", "https://tencio-menu-hub.vercel.app"), "role")
bullet("Built a Next.js and Supabase menu and billing platform for Chil Chai Cafe and Kolar Kitchen, with configurable client features, branding, and workflows.")
bullet("Implemented real-time stock updates, table QR codes, waiter-call push notifications, staff PIN access, and invoice export.")
p("Nadan AI | Prototype built for a friend | " + link("Live demo", "https://nadan-ai.vercel.app"), "role")
bullet("Calorie logging from English, Malayalam, or Manglish text using Gemini tool calling, streaming replies, and PostgreSQL storage.")
p("Selected client websites", "role")
bullet(link("Bloom Space Interiors", "https://bloomspacedesign.com") + " and " + link("MensClub Malappuram", "https://www.mensclubstore.in") + ": Next.js and Sanity websites with managed content, technical SEO, and client-specific integrations.")

p("EDUCATION AND CERTIFICATION", "section")
p("B.Sc. Computer Science | University of Calicut | 2018 - 2021<br/>AWS Certified Cloud Practitioner (CLF-C02)")

output = OUT / "Irshad-Konnola-Resume.pdf"
doc = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=36, rightMargin=36, topMargin=29, bottomMargin=29,
                        title="Irshad Konnola Software Engineer Resume", author="Irshad Konnola")
doc.build(story)
review = pymupdf.open(output)
print("Pages", len(review))
assert len(review) == 1, "Review the resume density before replacing the public version"
text = review[0].get_text()
for phrase in ["Product Engineer", "Tencio GMS", "239 registered member records", "10+ templates", "Ogera Ventures", "Nov 2026 - Present", "Aug 2025 - Aug 2026"]:
    assert phrase in text, phrase
assert "automated backups" not in text
assert "Nasscript Software Innovations | Aug 2025 - Present" not in text
assert len(review[0].get_links()) == 8
review[0].get_pixmap(matrix=pymupdf.Matrix(1.8, 1.8)).save(QA / "page-1.png")
original = ROOT / "public" / "resume.pdf"
backup = QA / "resume-before-alignment.pdf"
if not backup.exists():
    copy2(original, backup)
print(output)
print("Review the rendered page before copying it to public/resume.pdf")
