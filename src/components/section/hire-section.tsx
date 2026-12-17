import {
  ArrowUpRight,
  CalendarClock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { DATA } from "@/data/resume";

const OPTIONS = [
  {
    icon: ShieldCheck,
    title: "Hire through Upwork",
    body: "Fixed price or hourly, with Upwork escrow.",
    href: DATA.upwork.url,
    cta: "View profile",
  },
  {
    icon: CalendarClock,
    title: "Book a call",
    body: "Talk through your agent before committing.",
    href: DATA.contact.calendly,
    cta: "Calendly",
  },
  {
    icon: MessageCircle,
    title: "Message me directly",
    body: "Quick question or partnership.",
    href: DATA.contact.whatsapp.url,
    cta: "WhatsApp",
  },
];

export default function HireSection() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">No agency, just me building it</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Pick how you want to work. You deal with me directly.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-4">
        <p className="inline-flex self-start items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
          <span className="size-1.5 rounded-full bg-[#14a800]" />
          Available for work
        </p>
        <ul className="mt-2 divide-y">
          {OPTIONS.map(({ icon: Icon, title, body, href, cta }) => (
            <li key={title} className="flex items-start gap-3 py-3">
              <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{body}</p>
              </div>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors hover:bg-muted"
              >
                {cta}
                <ArrowUpRight className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
