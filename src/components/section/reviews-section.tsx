"use client";

import { useState } from "react";
import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span
      className="inline-flex gap-0.5 text-foreground"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3.5" aria-hidden>
          <path
            fill={i < count ? "currentColor" : "none"}
            stroke="currentColor"
            d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"
          />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll
    ? DATA.testimonials
    : DATA.testimonials.slice(0, 2);

  return (
    <div className="flex min-h-0 flex-col gap-y-5">
      <BlurFade delay={BLUR_FADE_DELAY * 7}>
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Reviews</h2>
            <p className="text-sm text-muted-foreground mt-1">
              What clients say after the work ships
            </p>
          </div>
          <Link
            href={DATA.upwork.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium inline-flex items-center gap-1 shrink-0 hover:underline"
          >
            View profile
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 7.5}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-4">
          <div className="flex items-center gap-4">
            <p className="text-4xl font-semibold tracking-tight">
              {DATA.upwork.rating}
            </p>
            <div>
              <Stars />
              <p className="mt-1 text-sm text-muted-foreground">
                {DATA.upwork.ratings} ratings · {DATA.upwork.jobSuccess} Job
                Success
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14a800]/10 px-2.5 py-1 text-xs font-semibold text-[#108a00] dark:text-[#5fd35a]">
            <Icons.upwork className="size-3.5" />
            Top Rated
          </span>
        </div>
      </BlurFade>
      <div className="grid gap-4 sm:grid-cols-2 mt-1">
        {visible.map((item, index) => (
          <BlurFade key={item.project} delay={BLUR_FADE_DELAY * 8 + index * 0.05}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border rounded-xl p-4 bg-card h-full flex flex-col transition-colors hover:bg-muted/40 group"
            >
              <div className="flex items-center justify-between">
                <Stars count={item.rating} />
                <Icons.upwork className="size-4 text-muted-foreground group-hover:text-[#14a800] transition-colors" />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mt-3 flex-1">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-3 text-xs border-t pt-3 flex items-end justify-between gap-2">
                <span>
                  <span className="font-medium">{item.name}</span>
                  <span className="block text-muted-foreground">
                    {item.project}
                  </span>
                </span>
                <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </footer>
            </a>
          </BlurFade>
        ))}
      </div>
      {DATA.testimonials.length > 2 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline cursor-pointer self-start"
        >
          {showAll ? "Show less" : "Show more reviews"}
          <ChevronDown
            className={cn(
              "size-4 transition-transform",
              showAll && "rotate-180"
            )}
          />
        </button>
      )}
      <Link
        href={DATA.upwork.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
      >
        Read every review on Upwork
        <ArrowUpRight className="size-3.5" />
      </Link>
    </div>
  );
}
