import { Icons } from "@/components/icons";
import {
  Bot,
  HomeIcon,
  Mic,
  NotebookIcon,
  Plug,
  Workflow,
} from "lucide-react";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Nodejs } from "@/components/ui/svgs/nodejs";

export const DATA = {
  name: "Adham Mansour",
  initials: "AM",
  url: "https://adhammansour.com",
  location: "Alexandria, Egypt",
  locationLink: "https://www.google.com/maps/place/Alexandria,+Egypt",
  description:
    "Senior Software Engineer. I build AI agents, voice AI, and automations that do real work for businesses.",
  summary:
    "I'm Adham Mansour, a Senior Software Engineer based in Alexandria, Egypt. I've been in tech for about 7 years, and for the last 2 years I've focused on building AI agents and automation for businesses.\n\nRight now I'm CTO at [Ayra](https://ayra.cx), a white-label AI voice and chat platform that agencies run for their own clients. I also build my own products. [Jowab](https://jowab.ai) gives businesses in the Middle East an AI assistant that answers customers on WhatsApp, phone calls and DMs in Arabic and English. [PlugMCP](https://plugmcp.ai) is a directory where people and AI agents can find, test and install MCP servers.\n\nBefore that I shipped client work on [Upwork](https://www.upwork.com/freelancers/~017f599d472c338106), where I'm Top Rated with 69 jobs and $20K+ earned. I work in Arabic and English. I'm also studying Artificial Intelligence at the Faculty of Computers and Data Science, Alexandria University.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "AI Agents", icon: Bot },
    { name: "Voice AI", icon: Mic },
    { name: "MCP", icon: Plug },
    { name: "Automation", icon: Workflow },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Postgres", icon: Postgresql },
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
        url: "https://www.upwork.com/freelancers/~017f599d472c338106",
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
  stats: [
    { label: "Top Rated", value: "Upwork" },
    { label: "Jobs", value: "69" },
    { label: "Earned", value: "$20K+" },
    { label: "Client rating", value: "4.79" },
  ],
  testimonials: [
    {
      quote:
        "Adham is very hardworking and goes beove and beyond to make sure the project meets expectations. Very flexible and adaptable to any requirements as well. Highly recommend hiring him for any Web App projects!",
      source: "Upwork client",
    },
    {
      quote:
        "Great experience working with this developer, he quickly fixed our Elementor form and API integration issue. Communication was smooth, and everything was delivered as expected.",
      source: "Upwork client",
    },
  ],
  work: [
    {
      company: "Ayra",
      href: "https://ayra.cx",
      badges: ["CTO"],
      location: "Remote",
      title: "CTO, Lead Engineer",
      logoUrl: "/logos/ayra-logo.png",
      start: "Present",
      end: "",
      description:
        "Lead the tech for a multi-tenant, white-label AI voice and chat agent SaaS. Agencies use it as their own AI receptionist: calls, SMS, email, web chat and DMs in one inbox, with CRM integrations like GoHighLevel, HubSpot and Google Calendar.",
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
      href: "https://www.upwork.com/freelancers/~017f599d472c338106",
      badges: ["Top Rated"],
      location: "Remote",
      title: "Freelance Software Engineer",
      logoUrl: "/logos/github-demo55oo-avatar.png",
      start: "Nov 2021",
      end: "Present",
      description:
        "69 jobs, $20K+ earned, Top Rated. Early work was Android and web apps. Recent work is AI agents, voice AI, automations and CRM integrations for clients worldwide.",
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
      logoUrl: "",
      start: "Present",
      end: "2026/2027",
    },
  ],
  projects: [
    {
      title: "Jowab",
      href: "https://jowab.ai",
      dates: "2026 — Present",
      active: true,
      description:
        "An AI assistant that answers a business's customers on WhatsApp, phone calls, web chat and DMs, in Arabic and English, day and night. It updates orders, pulls invoices and books appointments.",
      technologies: [
        "AI Voice Agents",
        "WhatsApp",
        "Arabic + English",
        "Salla / Zoho / Foodics",
      ],
      links: [
        {
          type: "Website",
          href: "https://jowab.ai",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/jowab-home.png",
      video: "",
    },
    {
      title: "PlugMCP",
      href: "https://plugmcp.ai",
      dates: "Present",
      active: true,
      description:
        "A directory where people and AI agents find, test and install MCP servers. Teams can also build and host their own. OpenAI approved the Plug ChatGPT plugin in December 2026.",
      technologies: ["Next.js", "MCP", "TypeScript", "Open Source"],
      links: [
        {
          type: "Website",
          href: "https://plugmcp.ai",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/plugmcp-ai",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/plugmcp-home.png",
      video: "",
    },
    {
      title: "Ayra",
      href: "https://ayra.cx",
      dates: "Present",
      active: true,
      description:
        "White-label AI receptionist for local businesses. Answers calls day or night, qualifies leads, books appointments, and keeps texts, emails and DMs in one inbox. Built for agencies.",
      technologies: [
        "Voice AI",
        "White-label SaaS",
        "GoHighLevel",
        "CRM Integrations",
      ],
      links: [
        {
          type: "Website",
          href: "https://ayra.cx",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/ayra-home.png",
      video: "",
    },
    {
      title: "LeadSpeed",
      href: "https://getleadspeed.ai",
      dates: "Present",
      active: true,
      description:
        "AI receptionist for home service businesses. Picks up on the first ring in the company name, qualifies the job and books it on the calendar, 24/7.",
      technologies: ["Voice AI", "Vapi", "GoHighLevel", "Jobber"],
      links: [
        {
          type: "Website",
          href: "https://getleadspeed.ai",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/leadspeed-home.png",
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
        {
          type: "Website",
          href: "https://www.nudgly.io/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/nudgly-home.png",
      video: "",
    },
    {
      title: "Open-source MCP",
      href: "https://github.com/plugmcp-ai",
      dates: "Present",
      active: true,
      description:
        "plugmcp-mcp, plugmcp-framework, mindmap-mcp, and awesome-mcp-servers. Tools to search, build and ship MCP servers for Cursor, Claude and VS Code.",
      technologies: ["TypeScript", "MCP", "Open Source"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/plugmcp-ai",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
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
