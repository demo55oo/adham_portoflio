/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

type Project = (typeof DATA.projects)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} homepage`}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="size-full bg-muted" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.technologies.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-3">
            <img
              src={project.logo}
              alt=""
              className="size-9 rounded-lg border bg-background object-contain p-1"
            />
            <div className="text-sm leading-tight">
              <p className="font-medium">{project.title}</p>
              <p className="text-muted-foreground">{project.role}</p>
            </div>
          </div>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
                project.title === "Ayra"
                  ? "bg-foreground text-background border-foreground hover:opacity-90"
                  : "bg-background hover:bg-muted"
              )}
            >
              Visit
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                My Projects
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Recent work
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed text-balance text-center max-w-xl">
              Voice agents, bilingual chat agents, MCP tools, and products I
              still run.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-[800px] mx-auto">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              className="h-full"
            >
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>

        <div className="max-w-[800px] mx-auto w-full">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-medium">
            <Icons.upwork className="size-5 text-[#14a800]" />
            More from my Upwork portfolio
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {(showMore ? DATA.moreProjects : DATA.moreProjects.slice(0, 4)).map(
              (p) => {
                const body = (
                  <>
                    <p className="flex items-center justify-between gap-2 font-medium">
                      {p.title}
                      {p.href ? (
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-[#14a800]" />
                      ) : null}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                );
                const cls =
                  "group block h-full rounded-xl border bg-card p-4 transition-colors hover:border-[#14a800]/40";
                return (
                  <li key={p.title}>
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              }
            )}
          </ul>
          {DATA.moreProjects.length > 4 && (
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className={cn(
                "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#14a800] hover:underline cursor-pointer"
              )}
            >
              {showMore ? "Show less" : "Show more"}
              <ChevronDown
                className={cn(
                  "size-4 transition-transform",
                  showMore && "rotate-180"
                )}
              />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
