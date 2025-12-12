import type { Metadata } from "next"

import { profile, education, experience, links, skills } from "@/data/profile"
import { Container } from "@/components/container"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "About",
  description: "Background, education, and experience.",
}

export default function AboutPage() {
  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{profile.summary}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-sm font-extrabold tracking-tight">Location</div>
            <div className="mt-2 text-sm text-muted-foreground">{profile.location}</div>
          </div>
          <div className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-sm font-extrabold tracking-tight">Email</div>
            <div className="mt-2 text-sm text-muted-foreground">{profile.email}</div>
          </div>
          <div className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-sm font-extrabold tracking-tight">Website</div>
            <div className="mt-2 text-sm text-muted-foreground">{profile.website}</div>
          </div>
        </div>

        <Separator className="my-12 bg-black/15" />

        <div className="grid gap-10 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight">Education</h2>
            <div className="mt-6 grid gap-4">
              {education.map((e) => (
                <div
                  key={`${e.school}-${e.degree}`}
                  className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-extrabold tracking-tight">{e.school}</div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {e.start} — {e.end}
                    </div>
                  </div>
                  <div className="mt-1 text-sm font-semibold">{e.degree}</div>
                  {e.highlights?.length ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold tracking-tight">Experience</h2>
            <div className="mt-6 grid gap-4">
              {experience.map((x) => (
                <div
                  key={`${x.company}-${x.title}`}
                  className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-extrabold tracking-tight">{x.title}</div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {x.start} — {x.end}
                    </div>
                  </div>
                  <div className="mt-1 text-sm font-semibold">{x.company}</div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {x.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <Separator className="my-12 bg-black/15" />

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight">Skills</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="text-sm font-extrabold tracking-tight">{group.label}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <Badge key={s} variant="outline" className="border-black/25 text-black/80">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator className="my-12 bg-black/15" />

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight">Links</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl border-2 border-black bg-white px-4 py-2 text-sm font-semibold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] underline-offset-4 hover:underline"
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>
        </section>
      </Container>
    </div>
  )
}
