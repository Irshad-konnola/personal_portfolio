export type Project = {
  slug: string;
  name: string;
  category: string;
  heading: string;
  summary: string;
  description?: string;
  testimonial?: { quote: string; author: string; role: string };
  color: string;
  image: string;
  live?: string;
  repo?: string;
  stack: string[];
  role: string;
  context: string;
  approach: { title: string; text: string }[];
  takeaway: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption?: string;
  facts?: { label: string; value: string }[];
  outcomes?: string[];
  gallery?: {
    image: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  nextSteps?: string[];
};
export const projects: Project[] = [
  {
    slug: "altrex-gms",
    name: "Tencio GMS",
    category: "PRODUCT ENGINEERING / TENCIO",
    heading: "From client meetings to the gym floor.",
    summary:
      "Gym management software built and operated by me, with its first live deployment at Altrex Fitness in Malappuram.",
    color: "lime",
    image: "/projects/tencio-gms-dashboard.webp",
    imageAlt:
      "Tencio GMS owner dashboard at Altrex Fitness, with personal details and revenue redacted",
    imageWidth: 1500,
    imageHeight: 676,
    imageCaption:
      "The Altrex Fitness deployment, using the gym’s branding. Personal details and the revenue total are redacted.",
    live: "https://altrex-gms.netlify.app",
    stack: ["Next.js", "TypeScript", "Supabase", "Razorpay"],
    role: "Sole developer & product owner",
    facts: [
      { label: "LIVE DEPLOYMENT", value: "Altrex Fitness · Malappuram" },
      { label: "REGISTERED MEMBERS", value: "239 in the customer snapshot" },
      { label: "DELIVERY MODEL", value: "One-time implementation" },
      {
        label: "MY RESPONSIBILITY",
        value: "Development, integration & support",
      },
    ],
    context:
      "My friends and I approached My Health, an established gym in Malappuram, to understand its management needs. During those conversations, a senior trainer introduced a new premium gym they were opening: Altrex Fitness. Face recognition and WhatsApp automation became the priorities. I built Tencio GMS around those requirements; my friends joined the client conversations, and I handled the complete development.",
    approach: [
      {
        title: "Agreeing on what the first version needed",
        text: "I developed the interface through client meetings. At the third meeting, the client agreed on the UI and feature scope. We removed a separate staff management module because the gym’s team consisted of trainers and did not need it. The owner needed a dependable daily workflow, and those conversations helped me decide what to build first.",
      },
      {
        title: "Adapting when the attendance hardware changed",
        text: "The original plan used an eSSL device, but the client later chose Hikvision. The hardware team could not provide clear integration details, and my first integration attempt did not work. I revised the integration and got attendance syncing. A background agent runs on a gym PC on the same local network and starts automatically with the PC. This setup depends on that PC being powered on and connected.",
      },
      {
        title: "Automating the work around a membership",
        text: "Staff still register members. Face-recognition attendance, membership reminders, and recurring communication then run through the system. I configured more than ten WhatsApp message templates for the gym’s workflows, alongside Razorpay payment links and personal-training session tracking. Owner and staff logins provide different access, and the WhatsApp module shows connection status.",
      },
      {
        title: "Working within the gym’s hosting budget",
        text: "The client wanted to avoid an additional recurring server bill at launch. I moved the hosting approach to Netlify and used the local sync agent instead of a dedicated server for the device integration. After release, excessive requests from the hardware integration ran into platform limits. I optimized the integration to reduce unnecessary requests. I do not have a measured before-and-after request count to report.",
      },
      {
        title: "Growing a product from one deployment",
        text: "Tencio GMS is the product; Altrex Fitness is its first live customer deployment. The current offer is a one-time implementation. For another gym, my intended approach is a separate deployment using the customer’s own accounts and credentials. Shared multi-tenancy remains a future direction. Keeping one maintained codebase and a repeatable deployment process will matter as more gyms join.",
      },
    ],
    takeaway:
      "The client conversations taught me to listen to the workflow first. The owner needed attendance, renewals, and follow-ups to work reliably; explaining the technology mattered less than making those tasks dependable.",
    outcomes: [
      "One live gym deployment, with 239 registered member records in the documented snapshot. This is a registration count, not a monthly active user metric.",
      "Expiry reminders and follow-ups run through WhatsApp automation, reducing the need for staff to check and send each reminder manually.",
      "Attendance and personal-training sessions are recorded in the system. These are observed workflow improvements; no percentage reduction in administrative work has been measured.",
    ],
    gallery: [
      {
        image: "/projects/tencio-gms-members.webp",
        alt: "Altrex Fitness member management showing membership filters, plans, and remaining days, with names and contact details redacted",
        caption:
          "Member management in the customer deployment. Registered, active, and expiring counts describe different states and can change over time.",
        width: 1500,
        height: 675,
      },
    ],
    nextSteps: [
      "Verify that backups can be restored.",
      "Make onboarding and updates repeatable across separately deployed gyms.",
      "Explore shared multi-tenancy with custom domains and subdomains.",
      "Develop a companion mobile experience for exercise tracking and follow-ups.",
    ],
  },
  {
    slug: "restaurant-pos",
    name: "Restaurant POS",
    category: "COMPANY WORK / NASSCRIPT",
    heading: "From the menu to the printed receipt.",
    summary:
      "Restaurant point of sale within a multi-tenant ERP: menus, kitchen tickets, billing and hardware integration.",
    color: "stone",
    image: "/projects/pos-flow.svg",
    imageAlt:
      "Diagram of the POS workflow from menu to kitchen ticket to receipt",
    imageWidth: 900,
    imageHeight: 580,
    imageCaption:
      "A workflow illustration. The employer’s screens and source code are not published.",
    stack: ["React", "Vite", "Electron", "Docker"],
    role: "Software engineer in a team of about six",
    context:
      "At Nasscript Software Innovations I built restaurant POS features inside the company’s ERP, which served web and Electron desktop clients. The POS work covered four tenants.",
    approach: [
      {
        title: "The order workflow",
        text: "I worked on menus, kitchen order tickets (KOT) and billing.",
      },
      {
        title: "Working with hardware",
        text: "I handled hardware integrations, including electronic receipt printers, across the web and Electron applications.",
      },
      {
        title: "The hardest part: one interface, different tenants",
        text: "The most difficult work was the UI for different tenants, especially on a very small electronic POS billing machine. A layout that works on a desktop does not simply fit that screen.",
      },
      {
        title: "Shipping the ERP",
        text: "I dockerised the ERP project. I collaborated with a Django backend developer, QA and other colleagues.",
      },
    ],
    takeaway:
      "A point of sale has to fit the counter it runs on: the printer and the desktop client matter as much as the screen.",
  },
  {
    slug: "zearch",
    name: "Zearch",
    category: "COMPANY WORK / ZLIGHT RESEARCH",
    heading: "Booking a space, seeing what’s free.",
    summary:
      "A service booking product for auditoriums, parking slots and more, with customer and manager portals.",
    color: "stone",
    image: "/projects/booking-flow.svg",
    imageAlt:
      "Diagram of customer and manager portals sharing live availability",
    imageWidth: 900,
    imageHeight: 580,
    imageCaption:
      "A workflow illustration. The employer’s screens and source code are not published.",
    stack: ["Next.js", "TypeScript", "WebSockets", "REST APIs"],
    role: "One of two developers on the web portals",
    context:
      "Zearch let customers book services such as auditoriums and parking slots, while managers handled them from a separate portal. At Zlight Research, two of us shared the work on its Next.js and TypeScript frontend.",
    approach: [
      {
        title: "Two portals, one availability picture",
        text: "I built booking interfaces for the customer and manager sides, with WebSocket availability updates and booking synchronization.",
      },
      {
        title: "Connecting to the backend",
        text: "I integrated Python REST APIs and built accessible interfaces with validated forms.",
      },
      {
        title: "Page weight and search",
        text: "I added code splitting and also took on SEO work.",
      },
    ],
    takeaway:
      "In a booking product, what the screen says is available has to keep up with what other people are booking.",
  },
  {
    slug: "nadan-ai",
    testimonial: {
      quote:
        "… I pitched the concept to Tencio, and they brought Nadan AI to life flawlessly. Having a fast, intuitive AI fitness companion is a game-changer. …",
      author: "Harif",
      role: "Medical Representative & Fitness Enthusiast",
    },
    name: "Nadan AI",
    category: "BUILT FOR A FRIEND / AI",
    heading: "Log a meal the way you’d say it.",
    summary:
      "A calorie logging prototype that takes English, Malayalam or Manglish and saves an LLM’s estimate.",
    color: "stone",
    image: "/projects/nadan-ai.png",
    imageAlt: "Nadan AI calorie logging web application",
    imageWidth: 900,
    imageHeight: 540,
    live: "https://nadan-ai.vercel.app",
    repo: "nadan-ai",
    stack: ["Next.js", "Gemini", "Vercel AI SDK", "PostgreSQL"],
    role: "Developer",
    context:
      "Food in Kerala is often described in Malayalam or Manglish. I built Nadan AI to a friend’s requirement: a prototype that accepts a sentence about what you ate and records an estimate of calories and protein.",
    approach: [
      {
        title: "Tool calling instead of parsing replies",
        text: "The model calls a food-logging tool with defined fields: the original text, an English translation, calories and protein. The server then saves them.",
      },
      {
        title: "Streaming and storage",
        text: "Replies stream through the Vercel AI SDK. Entries and daily totals are stored in PostgreSQL on Neon using Drizzle.",
      },
    ],
    takeaway:
      "An LLM estimate is a starting point, not a measurement. Checking its accuracy is the next piece of work.",
    nextSteps: [
      "Add sign-in so each person has a separate log.",
      "Build a test set of local dishes and measure estimate errors.",
      "Limit request rates and validate input on the server.",
    ],
  },
  {
    slug: "tencio-menu-hub",
    name: "Tencio Menu Hub",
    category: "SAAS / TENCIO",
    heading: "A menu for what’s available today.",
    summary:
      "A café visit prompted a digital menu for changing daily snacks, with live availability and table-service workflows.",
    color: "peach",
    image: "/projects/menu.webp",
    imageAlt: "Tencio Menu Hub mobile restaurant menu interface",
    imageWidth: 580,
    imageHeight: 1100,
    live: "https://tencio-menu-hub.vercel.app",
    repo: "tencio-menu-hub",
    stack: ["Next.js", "Supabase", "Web Push", "Realtime"],
    role: "Founder & product engineer",
    context:
      "During a café visit, I wanted to order from my table, but there was no menu. The tea and snack selection varied, and I had to go to the counter to ask staff what items were called and how much they cost. I experienced the problem as a customer before approaching the owner with a digital-menu idea.",
    approach: [
      {
        title: "Starting with a customer’s frustration",
        text: "The café’s snacks changed from day to day, making a fixed menu difficult to maintain. I wanted customers to see the current selection and prices while seated. The owner was not interested in the idea initially, but later agreed to it. That conversation became the starting point for Menu Hub.",
      },
      {
        title: "A platform with room for differences",
        text: "The platform organizes restaurant-specific menus, branding, and features. Client configurations support different needs, including table service and billing workflows.",
      },
      {
        title: "Keeping the menu current",
        text: "Supabase Realtime connects changes in item availability to active menu views. QR codes give customers a direct route to the relevant table experience.",
      },
      {
        title: "Closing the service loop",
        text: "Web Push notifications support waiter calls and bill requests. The experience connects the customer-facing menu with staff actions, extending the product beyond displaying dishes.",
      },
      {
        title: "Discovering a problem outside the application",
        text: "At the café, the owner chose a small, customized QR-code design. Customers often did not notice it, and the digital menu saw limited use. The sign has not been changed yet. I plan to revisit its visibility and placement during the café’s planned renovation, then observe whether customers find and use the menu more easily.",
      },
    ],
    takeaway:
      "A customer has to notice the menu before any of its features can help. This deployment taught me to consider the printed QR code and the café setting as part of the product experience.",
    nextSteps: [
      "During the café’s planned renovation, work with the owner to test a larger, more visible QR sign with a clear explanation that it opens the menu.",
      "Observe whether seated customers notice the sign and can reach the current menu without asking staff for help.",
      "Compare usage after any placement or design change before claiming an improvement in adoption.",
    ],
  },
  {
    slug: "bloom-space",
    testimonial: {
      quote:
        "Working with Tencio was a seamless experience. … They delivered a high-performance, premium website that beautifully showcases our portfolio and has significantly elevated our brand.",
      author: "Jiyad",
      role: "Director, Bloomspace Interiors",
    },
    name: "Bloom Space",
    category: "CLIENT WORK / UAE",
    heading: "A digital space for physical spaces.",
    summary:
      "A considered digital showroom for an Abu Dhabi interior design business.",
    description:
      "Case study: a Next.js and Sanity website for an Abu Dhabi interior design business, with managed content and Snap Pixel tracking.",
    color: "stone",
    image: "/projects/bloom.webp",
    imageAlt: "Bloom Space interior design website with architectural imagery",
    imageWidth: 1500,
    imageHeight: 680,
    live: "https://bloomspacedesign.com",
    repo: "bloomspace-web",
    stack: ["Next.js", "Sanity", "Motion", "Tailwind CSS"],
    role: "Website engineering & client delivery",
    context:
      "An interior design business needs its work to do the talking. I built Bloom Space’s website around project imagery and a content workflow the business can maintain.",
    approach: [
      {
        title: "Making the work the centerpiece",
        text: "The website presents interior design services and project imagery through a responsive, editorial interface. The visual hierarchy leads visitors from the work to a project inquiry.",
      },
      {
        title: "Giving the client control",
        text: "Sanity separates the website presentation from managed content. This lets the business maintain its content without requiring a code change for every update.",
      },
      {
        title: "Supporting the marketing workflow",
        text: "Snap Pixel integration supports the client’s Snapchat advertising workflow. Tracking implementation is part of the delivery; campaign performance is a separate business measure.",
      },
    ],
    takeaway:
      "Client delivery brings design, content ownership, and business workflows together. The result needs to remain useful after the initial handoff.",
  },
  {
    slug: "mensclub",
    name: "MensClub",
    category: "CLIENT WORK / RETAIL",
    heading: "A local business, thoughtfully online.",
    summary:
      "A storefront and content workflow for a menswear business in Malappuram.",
    description:
      "Case study: a Next.js and Sanity storefront for a Malappuram menswear business, with owner-managed offers and local SEO.",
    color: "stone",
    image: "/projects/mensclub.webp",
    imageAlt: "MensClub retail website showing clothing collections",
    imageWidth: 1500,
    imageHeight: 682,
    live: "https://www.mensclubstore.in",
    repo: "mensclub",
    stack: ["Next.js", "Sanity", "Tailwind CSS"],
    role: "Website engineering & launch",
    context:
      "MensClub needed a web presence that presents its clothing collections and gives the owner a way to update offers. I built a responsive website with managed content and technical SEO.",
    approach: [
      {
        title: "Content the owner can maintain",
        text: "A Sanity content workflow supports offer updates without editing application code.",
      },
      {
        title: "Making the business discoverable",
        text: "Metadata, a sitemap, and LocalBusiness structured data describe the business and its website to search engines.",
      },
    ],
    takeaway:
      "A useful business website connects the visitor’s needs with a practical maintenance workflow for the owner.",
  },
];
