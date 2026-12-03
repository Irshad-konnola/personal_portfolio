"""Build the reusable Tencio GMS case study and its copyable text edition."""
from pathlib import Path
from html import escape
import re

import pymupdf
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak, Table, TableStyle, KeepTogether
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "documents"
QA = ROOT / "tmp" / "pdfs" / "tencio-gms-case-study"
OUT.mkdir(parents=True, exist_ok=True)
QA.mkdir(parents=True, exist_ok=True)

for face, filename in [("Arial", "arial.ttf"), ("Arial-Bold", "arialbd.ttf"), ("Arial-Italic", "ariali.ttf")]:
    pdfmetrics.registerFont(TTFont(face, str(Path("C:/Windows/Fonts") / filename)))
pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold", italic="Arial-Italic", boldItalic="Arial-Bold")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="CaseTitle", fontName="Arial-Bold", fontSize=28, leading=33, textColor=colors.black, spaceAfter=12))
styles.add(ParagraphStyle(name="CaseSubtitle", fontName="Arial", fontSize=12, leading=17, textColor=colors.HexColor("#424a55"), spaceAfter=16))
styles.add(ParagraphStyle(name="CaseBody", fontName="Arial", fontSize=11, leading=16, textColor=colors.HexColor("#20252b"), spaceAfter=10, alignment=TA_LEFT))
styles.add(ParagraphStyle(name="CaseHeading", fontName="Arial-Bold", fontSize=15, leading=20, textColor=colors.black, spaceBefore=15, spaceAfter=9, keepWithNext=True))
styles.add(ParagraphStyle(name="CaseSmall", fontName="Arial", fontSize=9, leading=13, textColor=colors.HexColor("#4f5865"), spaceAfter=10))
styles.add(ParagraphStyle(name="CaseBullet", fontName="Arial", fontSize=11, leading=16, textColor=colors.HexColor("#20252b"), leftIndent=13, firstLineIndent=-10, spaceAfter=8))

story = []
plain = []

def p(text, style="CaseBody"):
    story.append(Paragraph(text, styles[style]))
    plain.append(re.sub("<[^>]+>", "", text).replace("&amp;", "&"))
    plain.append("")

def heading(text):
    p(text, "CaseHeading")

def bullet(text):
    p("- " + text, "CaseBullet")

def new_page(title):
    story.append(PageBreak())
    plain.append("\n" + "=" * 65 + "\n")
    p(title, "CaseTitle")

def screenshot(filename, caption):
    path = ROOT / "public" / "projects" / filename
    from PIL import Image as PILImage
    with PILImage.open(path) as im:
        width, height = im.size
    image = Image(str(path), width=504, height=504 * height / width)
    image.hAlign = "LEFT"
    story.append(Spacer(1, 8))
    story.append(KeepTogether([image, Spacer(1, 7), Paragraph(caption, styles["CaseSmall"])]))
    plain.extend(["[Product screenshot] " + caption, ""])

def connection_diagram():
    d = Drawing(504, 102)
    labels = [("Hikvision device", "Gym network"), ("Local sync agent", "Gym PC"), ("Tencio GMS", "Hosted application"), ("Supabase", "Database")]
    for i, lines in enumerate(labels):
        x = i * 130
        d.add(Rect(x, 35, 112, 55, fillColor=colors.HexColor("#f4f6f8"), strokeColor=colors.HexColor("#b8c1cc"), strokeWidth=.7))
        d.add(String(x + 56, 66, lines[0], fontName="Arial-Bold", fontSize=9, textAnchor="middle"))
        d.add(String(x + 56, 49, lines[1], fontName="Arial", fontSize=8, textAnchor="middle"))
        if i < 3:
            d.add(Line(x + 113, 62, x + 126, 62, strokeColor=colors.HexColor("#64748b")))
            d.add(Polygon([x+126,62,x+122,65,x+122,59], fillColor=colors.HexColor("#64748b"), strokeColor=None))
    d.add(String(0, 13, "The application also connects payment and WhatsApp workflows.", fontName="Arial", fontSize=9))
    story.append(d)
    plain.extend(["Functional flow: Hikvision device -> sync agent on gym PC -> hosted Tencio GMS application -> Supabase database.", "The application also connects payment and WhatsApp workflows.", ""])

p("Tencio GMS Product Engineering Case Study", "CaseTitle")
p("Irshad Konnola\nSoftware Engineer and Founder of Tencio".replace("\n", "<br/>"), "CaseSubtitle")
p("I built Tencio GMS to manage gym memberships, attendance, payments, and communication. Its first live deployment is at Altrex Fitness in Malappuram, Kerala. I handled the complete development and continue supporting the product; my friends joined the client conversations.")
p("The project began with a local gym's requirements and changed as we learned more about the customer, its hardware, and its budget. The most demanding work involved adapting the attendance integration, automating recurring communication, and reducing unnecessary requests after release.")
facts = [("Product", "Tencio GMS"), ("Live customer", "Altrex Fitness in Malappuram"), ("Member records", "239 registered members at the documented snapshot"), ("My role", "Sole developer and product owner"), ("Current offer", "One-time implementation")]
for label, value in facts:
    p(f"<b>{label}</b>  {value}", "CaseBody")
screenshot("tencio-gms-dashboard.webp", "Owner dashboard in the Altrex Fitness deployment. Personal details and the revenue total are redacted. The member figure is a registration count, not a monthly active user measure.")

new_page("How the project began")
heading("Meeting the customer")
p("My friends and I approached My Health, an established gym in Malappuram, about gym management software. We gathered requirements before I built an initial interface model. During the discussions, a senior trainer told us that they were opening Altrex Fitness, a new premium gym.")
p("That changed the immediate target for the project. Altrex's main priorities were face-recognition attendance and WhatsApp automation. I developed the UI around those needs and refined it through the meetings. At the third meeting, the client agreed on the interface and feature scope, and I began the first version.")
heading("Defining the first release")
p("The operational needs included attendance records, payment tracking, and consistent member follow-ups. We removed a separate staff management module because the team consisted of trainers and did not need that functionality at launch. Owner and staff logins remained part of the application's access model; these are separate from the removed management module.")
heading("Taking responsibility for development")
p("I handled the complete development of the application, including the interface, integrations, deployment, and ongoing support. My friends helped with client communication and attended the conversations with the gym. I own the product and intend to offer it to additional gyms under Tencio.")
p("The product is currently offered as a one-time implementation. Altrex is the only live deployment described here. Other conversations represent early interest, rather than additional customers or confirmed rollouts.")
heading("Listening to the workflow")
p("The meetings taught me that the owner cared most about a working daily process. I needed to listen to the operational question, find a practical solution, and explain it clearly. The interface mattered through how well it helped the gym complete its tasks.")

new_page("Integrating the gym hardware")
heading("Adapting to a change in device")
p("The initial plan was to use an eSSL attendance device. The client later changed to Hikvision, and the hardware team could not provide clear integration details. My first attempt did not work. I revised the integration and got attendance syncing with the application.")
p("This was the hardest part of the project for me because the application depended on hardware selected outside my development process. I had to work through incomplete information and validate the integration against the gym's actual setup.")
heading("Running the connection locally")
p("I installed a background sync agent on a gym PC on the same network as the attendance device. The agent starts automatically when the PC starts. This allowed the gym to connect its local hardware without paying for a dedicated integration server at launch.")
connection_diagram()
p("The local-PC dependency is part of the current operating model: the PC must be powered on and connected for the agent to run. Automatic startup is not the same as continuous operation while the PC is off. Recovery of events collected during downtime needs to be verified separately.", "CaseSmall")
heading("Connecting membership workflows")
p("Staff register members in the application. Face-recognition attendance and recurring reminders then support everyday operation. I configured more than ten WhatsApp templates for communication workflows. The application also includes Razorpay payment links and personal-training session tracking.")
p("Owner and staff accounts provide different access. A WhatsApp module shows connection status. Connection visibility helps staff identify a disconnected service; it does not by itself demonstrate delivery of every message.")

new_page("Operating the first deployment")
heading("Choosing hosting within the launch budget")
p("The new gym wanted to avoid an additional recurring server bill. Before release, I revisited whether the intended hosting plan suited a commercial deployment and moved the hosting approach to Netlify. The local sync agent was another part of keeping the launch setup within that budget.")
p("After release, the hardware integration generated excessive requests and ran into platform limits. I optimized the integration to reduce unnecessary requests. I have not recorded a measured before-and-after request count, so I describe the change without a performance percentage.")
heading("Changes in daily operation")
p("Altrex had 239 registered member records in the documented snapshot. Staff still perform registration, while expiry reminders and recurring follow-ups are automated through WhatsApp. Attendance and personal-training sessions are recorded in the system.")
p("The clearest benefit is a more consistent workflow: staff do not need to manually check and send every expiry reminder, and training sessions can be tracked. These are operational observations. I have not measured a percentage reduction in work or an improvement in revenue.")
screenshot("tencio-gms-members.webp", "Member management in the Altrex deployment. Names and contact details are redacted. Active, expiring, and expired counts refer to different states and may change between screenshots.")

new_page("Delivery model and next steps")
heading("One product with customer deployments")
p("Tencio GMS is the product name. Altrex Fitness is the first customer deployment and uses the gym's branding. The core scope was designed to be useful to other gyms rather than restricted to Altrex.")
p("For a new gym, my intended near-term model is a separate deployment using the customer's own platform accounts and credentials. Shared multi-tenancy was considered initially and remains a future direction. It should not be presented as a proven capability of the current deployment.")
heading("Making additional deployments maintainable")
p("My intended next step is a repeatable deployment process around one maintained codebase, with configuration for each gym. Separate deployments can provide resource separation, but they still require access control, migration management, monitoring, and a backup process. Keeping independent code copies in sync would add maintenance work.")
heading("Priorities for the next stage")
bullet("Establish a repeatable backup process and verify restoration in a separate environment. Backup readiness remains work to complete.")
bullet("Document and test device restart, connectivity loss, duplicate events, and payment-event recovery behavior before claiming those guarantees.")
bullet("Make customer onboarding, configuration, migrations, and updates repeatable across separately deployed gyms.")
bullet("Explore shared multi-tenancy with company domains and subdomains, followed by a companion mobile application for exercise tracking and follow-ups.")
heading("What this experience changed for me")
p("I learned that product ownership includes the decisions around the code: what to remove from the first release, how to work with a changed device, and how to respond when the live deployment reaches a platform limit. I want to keep building software that I can understand, support, and improve through actual customer use.")

new_page("Reusable professional copy")
heading("Professional headline")
p("Software Engineer and Product Builder | Founder of Tencio")
heading("Short professional introduction")
p("I am Irshad Konnola, a software engineer and founder of Tencio based in Kerala, India. My work spans business applications, integrations, and customer-facing products across web, desktop, and mobile. I build and operate Tencio GMS, first deployed at Altrex Fitness, and work on products such as Tencio Menu Hub. I am interested in engineering roles where I can take responsibility from understanding a problem through implementation and ongoing operation.")
heading("Short project description")
p("Tencio GMS is gym management software with its first live deployment at Altrex Fitness in Malappuram. I was the sole developer, taking the product from client meetings through deployment and ongoing support. The system connects memberships, Hikvision attendance hardware, WhatsApp communication, payment links, and personal-training session tracking. The documented deployment snapshot contains 239 registered member records.")
heading("Resume project bullets")
bullet("Built and operate Tencio GMS, first deployed at Altrex Fitness with 239 registered member records in the documented snapshot; owned development, integration, deployment, and support.")
bullet("Adapted attendance integration from a planned eSSL device to Hikvision and deployed a background sync agent on a gym PC with automatic startup.")
bullet("Implemented WhatsApp communication using more than ten templates, alongside membership workflows, Razorpay payment links, and personal-training session tracking.")
bullet("Reduced unnecessary hardware integration requests after platform limits were reached; no measured reduction percentage is claimed.")
heading("Project links")
p('<link href="https://github.com/Irshad-konnola/altrex-gms" color="#174a7e">Source repository</link>  |  <link href="https://altrex-gms.netlify.app" color="#174a7e">Altrex deployment with login required</link>', "CaseSmall")
plain.extend(["Source repository: https://github.com/Irshad-konnola/altrex-gms", "Altrex deployment with login required: https://altrex-gms.netlify.app", ""])
p("Case study prepared on 21 November 2026. Adoption and workflow observations are reported by the product owner; the member count refers to the supplied snapshot, whose capture date is not recorded.", "CaseSmall")

pdf_path = OUT / "Tencio-GMS-Product-Engineering-Case-Study.pdf"
text_path = OUT / "Tencio-GMS-Product-Engineering-Case-Study.txt"
doc = SimpleDocTemplate(str(pdf_path), pagesize=letter, leftMargin=54, rightMargin=54, topMargin=43, bottomMargin=44,
                        title="Tencio GMS Product Engineering Case Study", author="Irshad Konnola", subject="Product development and first customer deployment at Altrex Fitness")

def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Arial", 8)
    canvas.setFillColor(colors.HexColor("#647080"))
    canvas.drawString(54, 25, "Tencio GMS  |  Irshad Konnola")
    canvas.drawRightString(558, 25, str(doc.page))
    canvas.restoreState()

doc.build(story, onFirstPage=footer, onLaterPages=footer)
text_path.write_text("\n".join(plain), encoding="utf-8")
pdf = pymupdf.open(pdf_path)
print("PDF pages", len(pdf))
for i, page in enumerate(pdf):
    page.get_pixmap(matrix=pymupdf.Matrix(1.4, 1.4)).save(QA / f"page-{i+1}.png")
    print("Page", i+1, "words", len(page.get_text().split()))
    assert page.get_text().strip(), f"Empty page {i+1}"
assert len(pdf) == 6, f"Unexpected pagination: {len(pdf)}"
print(pdf_path)
print(text_path)
