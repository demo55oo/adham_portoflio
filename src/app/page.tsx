import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import HireSection from "@/components/section/hire-section";
import ServicesSection from "@/components/section/services-section";
import ReviewsSection from "@/components/section/reviews-section";
import { ArrowUpRight } from "lucide-react";
import { Icons } from "@/components/icons";
import { allPosts } from "content-collections";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  const posts = [...allPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 3}>
                <div className="pt-2 flex flex-wrap gap-2">
                  <Link
                    href={DATA.upwork.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground"
                  >
                    Hire me on Upwork
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link
                    href={DATA.contact.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border bg-background px-4 text-sm font-medium hover:bg-muted"
                  >
                    Book a call
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link
                    href={DATA.contact.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#25D366]/50 bg-background px-4 text-sm font-medium text-foreground hover:bg-[#25D366]/10"
                  >
                    <Icons.whatsapp className="size-3.5 text-[#25D366]" />
                    WhatsApp me
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage
                  alt={DATA.name}
                  src={DATA.avatarUrl}
                  className="object-cover"
                />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Experience</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Open a role for what I did there.
            </p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="upwork">
        <ReviewsSection />
      </section>

      <section id="hire">
        <BlurFade delay={BLUR_FADE_DELAY * 8.5}>
          <HireSection />
        </BlurFade>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1.5">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill.name} delay={BLUR_FADE_DELAY * 10 + id * 0.03}>
                <div className="border bg-background border-border rounded-lg h-7 w-fit px-2 flex items-center gap-1.5">
                  {skill.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/logos/tools/${skill.logo}.svg`}
                      alt=""
                      className="size-3 object-contain"
                    />
                  ) : (
                    <span className="size-3 rounded bg-muted text-[9px] font-medium flex items-center justify-center text-muted-foreground">
                      {skill.name[0]}
                    </span>
                  )}
                  <span className="text-foreground text-xs font-medium">
                    {skill.name}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="github">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold">GitHub</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
            <a
              href={DATA.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border rounded-xl p-4 bg-card hover:bg-muted/40 transition-colors group"
            >
              <span className="flex size-12 items-center justify-center rounded-full border bg-white text-foreground shadow-sm">
                <Icons.github className="size-6" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold leading-none flex items-center gap-1.5">
                  @{DATA.github.username}
                  <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {DATA.github.bio} · on GitHub since {DATA.github.since}
                </p>
                <p className="text-xs text-muted-foreground mt-2 tabular-nums">
                  {DATA.github.repos} public repos · {DATA.github.followers}{" "}
                  followers
                </p>
              </div>
            </a>
          </BlurFade>
        </div>
      </section>

      <section id="blog">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="flex items-end justify-between gap-3">
              <h2 className="text-xl font-bold">Blog</h2>
              <Link
                href="/blog"
                className="text-sm font-medium inline-flex items-center gap-1"
              >
                All posts
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </BlurFade>
          <ul className="divide-y border-y">
            {posts.map((post, index) => (
              <BlurFade
                key={post._meta.path}
                delay={BLUR_FADE_DELAY * 13.5 + index * 0.05}
              >
                <li>
                  <Link
                    href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`}
                    className="group flex items-start justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="mt-1 block font-medium group-hover:underline">
                        {post.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">
                        {post.summary}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-5 size-4 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              </BlurFade>
            ))}
          </ul>
        </div>
      </section>

      <section id="services">
        <BlurFade delay={BLUR_FADE_DELAY * 14.5}>
          <ServicesSection />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
