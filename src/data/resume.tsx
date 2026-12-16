import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

const UPWORK_URL = "https://www.upwork.com/freelancers/~017f599d472c338106";

export const DATA = {
  name: "Adham Mansour",
  initials: "AM",
  url: "https://adhammansour.com",
  location: "Alexandria, Egypt",
  locationLink: "https://www.google.com/maps/place/Alexandria,+Egypt",
  description:
    "AI systems architect and CTO. I design and build AI agents, voice AI, MCP servers and self-hosted automation that do real work for businesses.",
  summary:
    "I've been writing software for about 7 years. The first few were Android apps and web platforms for clients on Upwork. The last 2 years have been almost entirely AI agents: phone bots, WhatsApp assistants, Grok and OpenAI bots, and the plumbing that lets them actually do things.\n\nMost of my work now is architecture. I decide where the agent lives, which models and tools it gets, how it talks to the CRM, and what happens when something fails. A lot of that runs on self-hosted n8n I set up and customize for clients, and on OpenClaw installs that keep agents running on a Mac Mini or a VPS around the clock.\n\nRight now I'm CTO at [Ayra](https://ayra.cx), a white-label AI receptionist that agencies resell — including voice AI for healthcare clinics and software companies in Canada. On the side I run [Jowab](https://jowab.ai) for the Gulf and Egypt, and [PlugMCP](https://plugmcp.ai), a directory for MCP servers that OpenAI approved as a ChatGPT plugin. I'm also finishing an AI degree at Alexandria University.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Grok", logo: "grok" },
    { name: "OpenAI", logo: "openai" },
    { name: "Claude", logo: "claude" },
    { name: "MCP", logo: "mcp" },
    { name: "n8n", logo: "n8n" },
    { name: "LangChain", logo: "langchain" },
    { name: "ElevenLabs", logo: "elevenlabs" },
    { name: "LiveKit", logo: "livekit" },
    { name: "Vapi", logo: "" },
    { name: "Retell AI", logo: "" },
    { name: "HubSpot", logo: "hubspot" },
    { name: "WhatsApp", logo: "whatsapp" },
    { name: "Cursor", logo: "cursor" },
    { name: "Next.js", logo: "nextdotjs" },
    { name: "TypeScript", logo: "typescript" },
    { name: "Python", logo: "python" },
    { name: "Supabase", logo: "supabase" },
    { name: "Postgres", logo: "postgresql" },
    { name: "Docker", logo: "docker" },
    { name: "Cloudflare", logo: "cloudflare" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "hello@adhammansour.com",
    personalEmail: "adhammansour886@gmail.com",
    tel: "+201554791188",
    whatsapp: {
      display: "+20 15 54791188",
      url: "https://wa.me/201554791188",
    },
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/demo55oo",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/adham-mansour-299b40201/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/adhamai_dev",
        icon: Icons.x,
        navbar: true,
      },
      Upwork: {
        name: "Upwork",
        url: UPWORK_URL,
        icon: Icons.upwork,
        navbar: true,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/201554791188",
        icon: Icons.whatsapp,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:hello@adhammansour.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  upwork: {
    url: UPWORK_URL,
    title: "CTO & AI Consultant | AI Agents, Automation, Voice AI",
    jobSuccess: "100%",
    rating: "4.79",
    ratings: 45,
    jobs: 69,
    earned: "$20K+",
    since: "Nov 2021",
  },
  testimonials: [
    {
      quote:
        "Adham is very hardworking and goes beove and beyond to make sure the project meets expectations. Very flexible and adaptable to any requirements as well. Highly recommend hiring him for any Web App projects!",
      source: "Upwork client · Dealer Auction Platform",
    },
    {
      quote:
        "Great experience working with this developer—he quickly fixed our Elementor form and API integration issue. Communication was smooth, and everything was delivered as expected.",
      source: "Steven W. · Upwork",
    },
  ],
  work: [
    {
      company: "Ayra",
      href: "https://ayra.cx",
      badges: ["CTO", "Healthcare, Canada"],
      location: "Remote",
      title: "CTO, Lead Engineer",
      logoUrl: "/logos/ayra-logo.png",
      start: "Present",
      end: "",
      description:
        "Architect the voice agents behind a white-label AI receptionist. Through Ayra I build AI voice agents for healthcare clinics and software companies in Canada, plus SMS, email and DMs in one inbox, with GoHighLevel, HubSpot and Google Calendar.",
    },
    {
      company: "Jowab",
      href: "https://jowab.ai",
      badges: ["Founder"],
      location: "Egypt / Remote",
      title: "Founder, Lead Engineer",
      logoUrl: "/logos/jowab-mark.png",
      start: "2026",
      end: "Present",
      description:
        "Building bilingual Arabic and English AI agents for businesses in the Middle East. One agent across WhatsApp, calls, web chat and DMs that can update orders, pull invoices and book appointments via Salla, Zoho, Foodics and calendars.",
    },
    {
      company: "PlugMCP",
      href: "https://plugmcp.ai",
      badges: ["Founder"],
      location: "Remote",
      title: "Founder",
      logoUrl: "/logos/plugmcp-icon.svg",
      start: "Present",
      end: "",
      description:
        "MCP server directory and hosting so people and AI agents can find, test and install the tools that connect assistants like Claude and Cursor to apps and data. The Plug ChatGPT plugin was approved by OpenAI in December 2026.",
    },
    {
      company: "Upwork",
      href: UPWORK_URL,
      badges: ["Top Rated"],
      location: "Remote",
      title: "Freelance Software Engineer",
      logoUrl: "/logos/upwork.svg",
      start: "Nov 2021",
      end: "Present",
      description:
        "Started with Android and web apps. These days it's Arabic voice ordering bots, call summaries into CRMs, and GoHighLevel + Vapi setups for clients worldwide.",
    },
    {
      company: "Nudgly",
      href: "https://www.nudgly.io/",
      badges: [],
      location: "Remote",
      title: "AI Agent Engineer",
      logoUrl: "/logos/nudgly-icon.png",
      start: "Past",
      end: "Oct 2026",
      description:
        "Worked on a personal AI assistant that handles email, calendar and meetings, and asks before it acts. Left in October 2026.",
    },
  ],
  education: [
    {
      school: "Faculty of Computers and Data Science, Alexandria University",
      href: "https://alexu.edu.eg",
      degree: "Artificial Intelligence · GPA 3.4",
      logoUrl: "/logos/alexandria-university.png",
      start: "Present",
      end: "2026/2027",
    },
  ],
  projects: [
    {
      title: "PlugMCP",
      href: "https://plugmcp.ai",
      dates: "Present",
      active: true,
      description:
        "Search 114,000+ MCP servers and agent skills, install them into Cursor, Claude or VS Code in one click, or host your own. OpenAI approved the Plug plugin in December 2026.",
      technologies: ["Next.js", "MCP", "TypeScript", "Open Source"],
      links: [
        { type: "Website", href: "https://plugmcp.ai", icon: <Icons.globe className="size-3" /> },
        { type: "GitHub", href: "https://github.com/plugmcp-ai", icon: <Icons.github className="size-3" /> },
      ],
      image: "/projects/plugmcp-home.png",
      video: "",
    },
    {
      title: "Jowab",
      href: "https://jowab.ai",
      dates: "2026 — Present",
      active: true,
      description:
        "An AI assistant that answers a business's customers on WhatsApp, phone calls, web chat and DMs, in Arabic and English. Clients go live in about 7 days.",
      technologies: ["AI Voice Agents", "WhatsApp", "Arabic + English", "Salla / Zoho / Foodics"],
      links: [
        { type: "Website", href: "https://jowab.ai", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/jowab-home.png",
      video: "",
    },
    {
      title: "Ayra",
      href: "https://ayra.cx",
      dates: "Present",
      active: true,
      description:
        "White-label AI receptionist for local businesses, including healthcare voice AI in Canada. Answers calls, qualifies leads, books appointments.",
      technologies: ["Voice AI", "Healthcare, Canada", "White-label SaaS", "GoHighLevel"],
      links: [
        { type: "Website", href: "https://ayra.cx", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/ayra-home.png",
      video: "",
    },
    {
      title: "Mahartufl",
      href: "https://play.google.com/store/apps/details?id=com.maharattufl.maharatufl",
      dates: "100K+ downloads",
      active: true,
      description:
        "An Arabic app that helps parents and speech therapists improve children's speech. 100K+ downloads on Google Play.",
      technologies: ["Flutter", "Django", "OpenCV", "OpenAI"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.maharattufl.maharatufl",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "LeadSpeed",
      href: "https://getleadspeed.ai",
      dates: "Present",
      active: true,
      description:
        "AI receptionist for home service businesses. Picks up on the first ring, qualifies the job and books it on the calendar, 24/7.",
      technologies: ["Voice AI", "Vapi", "GoHighLevel", "Jobber"],
      links: [
        { type: "Website", href: "https://getleadspeed.ai", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/leadspeed-home.png",
      video: "",
    },
    {
      title: "Arabic voice ordering bot",
      href: "",
      dates: "Upwork · Active",
      active: true,
      description:
        "An AI phone bot that takes restaurant orders over the phone in Arabic.",
      technologies: ["Voice AI", "Arabic", "Phone calls"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Serpple",
      href: "https://serpple.com/",
      dates: "Upwork",
      active: true,
      description: "An SEO rank tracker, running on AWS Lambda and GCP.",
      technologies: ["Django", "React", "AWS Lambda", "Selenium"],
      links: [
        { type: "Website", href: "https://serpple.com/", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/serpple.jpg",
      video: "",
    },
    {
      title: "Nudgly",
      href: "https://www.nudgly.io/",
      dates: "Past work",
      active: false,
      description:
        "Personal AI assistant for email, calendar and meetings. Drafts mail, moves meetings, sends briefings, and asks before it acts.",
      technologies: ["AI Agents", "Gmail", "Calendar", "SaaS"],
      links: [
        { type: "Website", href: "https://www.nudgly.io/", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/nudgly-home.png",
      video: "",
    },
  ],
  hackathons: [] as {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    links: { title: string; href: string; icon: React.ReactNode }[];
    win?: string;
    mlh?: string;
  }[],
} as const;
