"use client";

import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";

export default function ServicesSection() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">What I can help you with</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Architecture, agents, MCP, and the automation that keeps them running.
        </p>
      </div>
      <Accordion type="single" collapsible defaultValue="0">
        {DATA.services.map((s, i) => (
          <AccordionItem key={s.title} value={String(i)}>
            <AccordionTrigger className="cursor-pointer py-4 text-base font-medium hover:no-underline sm:text-lg [&[data-state=open]_svg]:rotate-45">
              <span>
                {i + 1}. {s.title}
              </span>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#14a800]/10 text-[#14a800]">
                <Plus className="size-4 transition-transform duration-200" />
              </span>
            </AccordionTrigger>
            <AccordionContent className="max-w-xl pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {s.body}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
