"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(json.error || "Could not send. Try email instead.");
        return;
      }
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
      setError("Could not send. Try email instead.");
    }
  }

  return (
    <div className="border rounded-xl p-8 sm:p-10 relative overflow-hidden">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden pointer-events-none">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Get in touch
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-balance">
            Building a voice agent, an MCP integration, or something that needs
            to work in Arabic and English? Send a note. I reply when I can. No
            sales pitches.
          </p>
          <p className="text-sm text-muted-foreground">
            <Link
              href={`mailto:${DATA.contact.email}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {DATA.contact.email}
            </Link>
            {" · "}
            <Link
              href={DATA.contact.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              WhatsApp {DATA.contact.whatsapp.display}
            </Link>
            {" · "}
            <Link
              href={DATA.contact.social.Upwork.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Book on Upwork
            </Link>
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="w-full max-w-md space-y-3 text-left"
          aria-label="Contact form"
        >
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              className="w-full h-11 px-3 rounded-lg border bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="w-full h-11 px-3 rounded-lg border bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder="What are you building?"
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm resize-y min-h-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button
            type="submit"
            disabled={status === "sending"}
            className="w-full h-11 cursor-pointer"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>
          {status === "ok" && (
            <p role="status" className="text-sm text-center text-muted-foreground">
              Sent. I&apos;ll get back to you.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm text-center text-destructive">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
