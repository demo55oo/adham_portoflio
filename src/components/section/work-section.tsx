/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, Sparkle } from "lucide-react";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <span className="flex size-11 items-center justify-center rounded-full border bg-muted text-sm font-semibold text-muted-foreground">
        {alt[0]}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-11 rounded-full border bg-white object-contain p-1.5"
      onError={() => setImageError(true)}
    />
  );
}

function dateLabel(start: string, end: string) {
  if (start && end) return `${start} – ${end}`;
  if (end) return end;
  if (start) return `Since ${start}`;
  return "";
}

export default function WorkSection() {
  return (
    <div className="space-y-3">
      <Accordion type="single" collapsible className="w-full space-y-3">
        {DATA.work.map((work) => (
          <AccordionItem
            key={work.company}
            value={work.company}
            className="rounded-xl border bg-card px-4 border-b-0"
          >
            <AccordionTrigger className="group hover:no-underline py-4 cursor-pointer [&>svg]:hidden">
              <div className="flex w-full items-center gap-3 text-left">
                <LogoImage src={work.logoUrl} alt={work.company} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-muted-foreground">{work.company}</p>
                  <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                    {work.title}
                  </h3>
                </div>
                <span className="hidden sm:inline text-xs text-muted-foreground tabular-nums shrink-0">
                  {dateLabel(work.start, work.end)}
                </span>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4 pt-0">
              <div className="space-y-2.5 pl-14 text-sm">
                <p className="sm:hidden text-xs text-muted-foreground">
                  {dateLabel(work.start, work.end)}
                </p>
                {work.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {work.badges.map((badge) => (
                      <span
                        key={badge}
                        className={
                          badge === "Current"
                            ? "rounded-full bg-[#14a800]/10 px-2 py-0.5 text-xs font-medium text-[#108a00] dark:text-[#5fd35a]"
                            : "rounded-full bg-muted px-2 py-0.5 text-xs text-foreground"
                        }
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
                <p className="flex items-start gap-2 font-medium text-foreground">
                  <Sparkle className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                  {work.highlight}
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  {work.description}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {DATA.education.map((edu) => (
        <a
          key={edu.school}
          href={edu.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/40"
        >
          <img
            src={edu.logoUrl}
            alt=""
            className="size-11 rounded-full border bg-white object-contain p-1"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground">{edu.school}</p>
            <h3 className="text-base font-semibold tracking-tight">
              {edu.degree}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {edu.start ? `${edu.start} – ${edu.end}` : edu.end}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
