import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const BRAND_COLORS: Record<string, string> = {
  claude: "#D97757",
  cloudflare: "#F38020",
  docker: "#2496ED",
  googlecalendar: "#4285F4",
  hubspot: "#FF7A59",
  langchain: "#1C3C3C",
  n8n: "#EA4B71",
  postgresql: "#4169E1",
  python: "#3776AB",
  supabase: "#3FCF8E",
  typescript: "#3178C6",
  whatsapp: "#25D366",
  openai: "#10A37F",
  livekit: "#1F8EED",
  nextdotjs: "currentColor",
  cursor: "currentColor",
  mcp: "#7C3AED",
  grok: "currentColor",
  elevenlabs: "currentColor",
};

export const logoColorVar = (slug: string, fallback = "var(--foreground)") =>
  ({ "--logo": BRAND_COLORS[slug] ?? fallback }) as CSSProperties;

export function Logo({ slug, className }: { slug: string; className?: string }) {
  const mask = `url(/logos/tools/${slug}.svg) center / contain no-repeat`;
  return (
    <span
      aria-hidden
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{ mask, WebkitMask: mask }}
    />
  );
}
