import { Icons } from "@/components/icons";
import { HomeIcon, Mail, NotebookIcon } from "lucide-react";

const UPWORK_URL = "https://www.upwork.com/freelancers/~017f599d472c338106";

export const DATA = {
  name: "Adham Mansour",
  initials: "AM",
  url: "https://adhammansour.com",
  location: "Alexandria, Egypt",
  locationLink: "https://www.google.com/maps/place/Alexandria,+Egypt",
  role: "CTO @ Ayra · AI Voice Agents, MCP & n8n",
  description:
    "I love building things that actually ship — AI agents, voice bots, MCP tools, and the messy integrations that make them useful in the real world.",
  summary:
    "I've been coding for about 7 years and I still get excited every time something goes from idea to production. These days I'm CTO at [Ayra](https://ayra.cx), where I lead the voice and chat agents that answer calls and book appointments for businesses.\n\nI also build my own products: [Jowab](https://jowab.ai) for Arabic + English customer agents in the Gulf, and [PlugMCP](https://plugmcp.ai) so people (and agents) can find and host MCP servers. Before that I freelanced on Upwork, shipped SaaS at Koodera, and cut my teeth writing Python scrapers at Serpple.\n\nI care about systems people actually use — not demos. Top Rated on Upwork. Studying AI at Alexandria University, and still happiest when I'm building.",
  avatarUrl: "/me.jpg",
  github: {
    url: "https://github.com/demo55oo",
    username: "demo55oo",
    name: "Adham mansour",
    bio: "Software Engineer",
    repos: 55,
    followers: 11,
    since: "2021",
  },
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
    { href: "/#contact", icon: Mail, label: "Contact" },
  ],
  contact: {
    email: "hello@adhammansour.com",
    personalEmail: "adhammansour886@gmail.com",
    tel: "+201554791188",
    whatsapp: {
      display: "+20 15 54791188",
      url: "https://wa.me/201554791188",
    },
    calendly: "https://calendly.com/team-jowab/30min",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/demo55oo",
        icon: Icons.github,
        navbar: false,
        hoverClass: "hover:text-foreground",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/adham-mansour-299b40201/",
        icon: Icons.linkedin,
        navbar: true,
        hoverClass: "hover:text-[#0A66C2]",
      },
      X: {
        name: "X",
        url: "https://x.com/adhamai_dev",
        icon: Icons.x,
        navbar: false,
        hoverClass: "hover:text-foreground",
      },
      Upwork: {
        name: "Upwork",
        url: UPWORK_URL,
        icon: Icons.upwork,
        navbar: true,
        hoverClass: "hover:text-[#14a800]",
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/201554791188",
        icon: Icons.whatsapp,
        navbar: true,
        hoverClass: "hover:text-[#25D366]",
      },
      email: {
        name: "Send Email",
        url: "mailto:hello@adhammansour.com",
        icon: Icons.email,
        navbar: false,
        hoverClass: "hover:text-foreground",
      },
    },
  },
  upwork: {
    url: UPWORK_URL,
    consultation:
      "https://www.upwork.com/services/consultation/development-it-adham-2113313327072644740",
    title: "CTO & AI Consultant | AI Agents, Automation, Voice AI",
    jobSuccess: "100%",
    rating: "4.6",
    ratings: 46,
    since: "Nov 2021",
  },
  testimonials: [
    {
      quote:
        "Great experience working with this developer—he quickly fixed our Elementor form and API integration issue. Communication was smooth, and everything was delivered as expected.",
      name: "Ethan",
      project: "API Integration & Elementor Form Fix",
      rating: 5,
      href: UPWORK_URL,
    },
    {
      quote:
        "Adham went above and beyond to communicate and help plan my project. He felt like a true member of my team while helping my vision come true. I would highly recommend him.",
      name: "Upwork client",
      project: "GoHighLevel + Vapi.ai Automation Specialist",
      rating: 5,
      href: UPWORK_URL,
    },
    {
      quote:
        "Adham is very hardworking and goes beove and beyond to make sure the project meets expectations. Very flexible and adaptable to any requirements as well. Highly recommend hiring him for any Web App projects!",
      name: "Upwork client",
      project: "Dealer Auction Platform",
      rating: 5,
      href: UPWORK_URL,
    },
    {
      quote:
        "Highly recommend - went above and beyond to get the task done correctly.",
      name: "Upwork client",
      project: "RingCentral call summaries to Apollo CRM",
      rating: 5,
      href: UPWORK_URL,
    },
  ],
  work: [
    {
      company: "AYRA AI",
      href: "https://ayra.cx",
      badges: ["Current", "Full-time", "Remote"],
      location: "Remote",
      title: "Chief Technology Officer",
      logoUrl: "/logos/ayra-icon.png",
      start: "Jan 2025",
      end: "Present",
      highlight: "I own the tech behind the AI receptionist",
      description:
        "I design and ship the voice agents that answer the phone, qualify leads, and book appointments — plus the chat side on SMS, email, and DMs. A lot of my time goes into making the agents reliable with CRMs and calendars (GoHighLevel, HubSpot, Jobber) so agencies can resell Ayra without me babysitting every install.",
    },
    {
      company: "Jowab",
      href: "https://jowab.ai",
      badges: ["Founder"],
      location: "Egypt / Remote",
      title: "Founder",
      logoUrl: "/logos/jowab-mark.png",
      start: "2026",
      end: "Present",
      highlight: "I built the product I wished clients already had",
      description:
        "I started Jowab because Gulf businesses kept asking for the same thing: one agent that speaks their dialect on WhatsApp and calls, and can actually update orders and book appointments. I still write a lot of the agent logic and integrations (Salla, Zoho, Foodics) myself — from signed contract to live agent in about a week.",
    },
    {
      company: "Koodera",
      href: "https://www.facebook.com/koodera.eg/",
      badges: ["Full-time", "Hybrid"],
      location: "Alexandria, Egypt",
      title: "Software Developer",
      logoUrl: "/logos/koodera.png",
      start: "Jun 2024",
      end: "May 2025",
      highlight: "I shipped SaaS features end to end",
      description:
        "At Koodera I worked on real client SaaS — web apps, APIs, and the kind of product polish that only shows up when you're in the room with the team. Hybrid in Alexandria. I learned a lot about shipping with other engineers, not just alone on freelance gigs.",
    },
    {
      company: "Upwork",
      href: UPWORK_URL,
      badges: ["Top Rated"],
      location: "Alexandria, Egypt · Remote",
      title: "Software Developer",
      logoUrl: "/logos/upwork.svg",
      start: "May 2022",
      end: "Mar 2024",
      highlight: "I went from proposals to Top Rated by shipping",
      description:
        "This is where I stopped sending CVs and started building for clients directly. Web apps, SaaS, then more AI and automation as that became the work I loved. Dozens of projects, a lot of late nights, and the Top Rated badge that still means a lot to me.",
    },
    {
      company: "Serpple",
      href: "https://serpple.com/",
      badges: ["Full-time", "Remote"],
      location: "Cairo, Egypt · Remote",
      title: "Python Developer",
      logoUrl: "/logos/serpple.png",
      start: "Feb 2021",
      end: "Feb 2022",
      highlight: "I kept the rank tracker crawling and fast",
      description:
        "My first full-time remote role. I wrote Python services for Serpple's SEO rank tracker — scrapers, pipelines, AWS Lambda and GCP jobs. It's where I learned to care about reliability when a cron job failing at 3am actually mattered.",
    },
  ],
  education: [
    {
      school: "Alexandria University",
      href: "https://alexu.edu.eg",
      degree: "Bachelor's degree, Artificial Intelligence · GPA 3.4",
      logoUrl: "/logos/alexandria-university.png",
      start: "Jan 2023",
      end: "Mar 2026",
    },
  ],
  projects: [
    {
      title: "PlugMCP",
      href: "https://plugmcp.ai",
      dates: "Present",
      role: "Founder",
      logo: "/logos/plugmcp-icon.svg",
      active: true,
      description:
        "I got tired of digging through GitHub for MCP servers, so I built a directory to find, test and host them. OpenAI approved the Plug ChatGPT plugin.",
      technologies: ["Next.js", "MCP", "TypeScript", "Open Source"],
      links: [
        { type: "Website", href: "https://plugmcp.ai", icon: <Icons.globe className="size-3" /> },
        { type: "GitHub", href: "https://github.com/plugmcp-ai", icon: <Icons.github className="size-3" /> },
      ],
      image: "/projects/plugmcp-home.png",
      video: "",
    },
    {
      title: "Ayra",
      href: "https://ayra.cx",
      dates: "Present",
      role: "CTO",
      logo: "/logos/ayra-icon.png",
      active: true,
      description:
        "The AI receptionist I help run every day — answers calls, books appointments, and keeps SMS, email and DMs in one place for agencies and clinics.",
      technologies: ["Voice AI", "Healthcare, Canada", "White-label SaaS", "GoHighLevel"],
      links: [
        { type: "Website", href: "https://ayra.cx", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/ayra-home.png",
      video: "",
    },
    {
      title: "Nudgly",
      href: "https://www.nudgly.io/",
      dates: "Past work",
      role: "AI Agent Engineer",
      logo: "/logos/nudgly-icon.png",
      active: false,
      description:
        "A personal AI assistant for email and calendar that asks before it acts. I worked on the agent that drafts mail, moves meetings and sends briefings.",
      technologies: ["AI Agents", "Gmail", "Calendar", "SaaS"],
      links: [
        { type: "Website", href: "https://www.nudgly.io/", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/nudgly-home.png",
      video: "",
    },
    {
      title: "Mahartufl",
      href: "https://play.google.com/store/apps/details?id=com.maharattufl.maharatufl",
      dates: "100K+ downloads",
      role: "Builder",
      logo: "/logos/mahartufl.png",
      active: true,
      description:
        "An Arabic app I helped build for parents and speech therapists — practice speech with kids. Over 100K downloads on Google Play.",
      technologies: ["Flutter", "Django", "OpenCV", "OpenAI"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.maharattufl.maharatufl",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/mahartufl-home.png",
      video: "",
    },
    {
      title: "Jowab",
      href: "https://jowab.ai",
      dates: "2026 — Present",
      role: "Founder, Lead Engineer",
      logo: "/logos/jowab-mark.png",
      active: true,
      description:
        "My bilingual agent product for Gulf and Egypt businesses — WhatsApp, calls and DMs, live in about 7 days.",
      technologies: ["AI Voice Agents", "WhatsApp", "Arabic + English", "Salla / Zoho / Foodics"],
      links: [
        { type: "Website", href: "https://jowab.ai", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/jowab-home.png",
      video: "",
    },
    {
      title: "LeadSpeed",
      href: "https://getleadspeed.ai",
      dates: "Present",
      role: "Builder",
      logo: "/logos/leadspeed-icon.svg",
      active: true,
      description:
        "AI receptionist for home service businesses. Picks up on the first ring, qualifies the job and books it on the calendar, 24/7.",
      technologies: ["Voice AI", "Vapi", "Home services", "Jobber / GHL"],
      links: [
        { type: "Website", href: "https://getleadspeed.ai", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/projects/leadspeed-home.png",
      video: "",
    },
  ],
  moreProjects: [
    {
      title: "Arabic voice ordering bot for restaurants",
      href: "",
      tags: ["Voice AI", "Arabic", "Phone calls"],
      description: "An AI phone bot that takes restaurant orders over the phone in Arabic.",
    },
    {
      title: "RingCentral call summaries to Apollo CRM",
      href: "",
      tags: ["RingCentral", "Apollo", "Automation"],
      description:
        "AI notes and summaries for every RingCentral call, pushed into Apollo CRM, plus a daily follow-up summary.",
    },
    {
      title: "OpenClaw agent on a Mac Mini",
      href: "",
      tags: ["OpenClaw", "VPS", "Automation"],
      description:
        "An always-on AI system on a Mac Mini and a VPS that runs tasks, controls workflows and plugs into outside tools for content generation.",
    },
    {
      title: "Serpple",
      href: "https://serpple.com/",
      tags: ["Django", "React", "AWS Lambda", "Selenium"],
      description: "An SEO rank tracker, running on AWS Lambda and GCP.",
    },
    {
      title: "Vidscale",
      href: "https://www.vidscale.io/",
      tags: ["React", "Django", "Python"],
      description: "Personalized videos for sales prospecting.",
    },
    {
      title: "Animade",
      href: "",
      tags: ["React", "Django", "LangChain", "Kubernetes"],
      description: "A SaaS for creating and selling digital art with AI image generation.",
    },
    {
      title: "Colouring Books AI",
      href: "",
      tags: ["React", "Tailwind", "Django"],
      description: "An AI coloring book generator.",
    },
    {
      title: "Plan B",
      href: "",
      tags: ["Marketplace"],
      description: "A freelancing platform for the Kuwaiti market.",
    },
  ],
  services: [
    {
      title: "AI systems architecture",
      body: "Before any code: which agents you need, which models and tools they get, where your data lives, and how it all fails safely. You get a plan your team can build on, or I build it.",
    },
    {
      title: "AI voice agents",
      body: "Phone agents that answer, qualify and book. Built on Vapi, Retell or ElevenLabs with Twilio, and wired into your CRM and calendar so the booking actually lands.",
    },
    {
      title: "WhatsApp and chat agents",
      body: "Arabic and English agents for WhatsApp, web chat, Instagram and Messenger that can look up orders, send invoices and hand off to a human when they should.",
    },
    {
      title: "MCP servers and integrations",
      body: "Connect Claude, Cursor or ChatGPT to your own tools and data. I build, host and test MCP servers, including voice-friendly ones with short answers and hard timeouts.",
    },
    {
      title: "Self-hosted n8n and automation",
      body: "Custom self-hosted n8n on your own server, plus GoHighLevel and CRM workflows. Call summaries pushed into the CRM, follow-ups that send themselves, data that stops living in five tabs.",
    },
    {
      title: "OpenClaw and always-on agents",
      body: "OpenClaw installs on a Mac Mini or a VPS, plus Grok and OpenAI bots, set up to run tasks and workflows on their own and plug into the tools you already use.",
    },
    {
      title: "SaaS products",
      body: "Next.js, TypeScript and Supabase builds, from a first version you can demo to a multi-tenant product agencies can resell.",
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
