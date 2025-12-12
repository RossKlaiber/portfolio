import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, Mail } from "lucide-react"

import { profile, projects, experience, skills } from "@/data/profile"
import { Container } from "@/components/container"
import { ProjectCard } from "@/components/project-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3)

  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-semibold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <MapPin className="size-4" />
              <span>{profile.location}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Hi — I’m{" "}
              <span className="rounded-lg bg-black px-2 py-1 text-white">{profile.name}</span>.
            </h1>

            <p className="text-lg font-semibold text-black/90 sm:text-xl">{profile.headline}</p>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">{profile.summary}</p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-11 rounded-xl bg-black text-white hover:bg-black/90">
                <Link href="/projects">
                  View projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl border-2 border-black bg-white">
                <Link href="/contact">
                  <Mail className="size-4" />
                  Contact
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.flatMap((g) => g.items).slice(0, 10).map((s) => (
                <Badge key={s} variant="outline" className="border-black/25 text-black/80">
                  {s}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>Now building</span>
                  <span className="text-muted-foreground">CS • Projects • Internships</span>
                </div>
              </div>
              <Separator className="bg-black/15" />
              <div className="p-4">
                <div className="aspect-square overflow-hidden rounded-2xl border-2 border-black bg-muted">
                  <Image
                    src={profile.avatarUrl ?? "/placeholder-user.jpg"}
                    alt={`${profile.name} avatar`}
                    width={800}
                    height={800}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
                <div className="mt-4 grid gap-2 rounded-2xl border-2 border-black bg-white p-4">
                  <div className="text-sm font-extrabold tracking-tight">Quick facts</div>
                  <div className="text-sm text-muted-foreground">Email: {profile.email}</div>
                  <div className="text-sm text-muted-foreground">Location: {profile.location}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <section className="border-y-4 border-black bg-white">
        <Container className="py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Featured projects</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                A few builds I’m proud of. Each project page includes context, tradeoffs, and lessons learned.
              </p>
            </div>
            <Button asChild variant="outline" className="hidden border-2 border-black bg-white md:inline-flex">
              <Link href="/projects">All projects</Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Button asChild variant="outline" className="w-full border-2 border-black bg-white">
              <Link href="/projects">All projects</Link>
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Experience snapshot</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A quick timeline. Expand on the About page or open the resume PDF.
            </p>
            <div className="mt-6 grid gap-4">
              {experience.slice(0, 2).map((item) => (
                <div
                  key={`${item.company}-${item.title}`}
                  className="rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-extrabold tracking-tight">{item.title}</div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {item.start} — {item.end}
                    </div>
                  </div>
                  <div className="mt-1 text-sm font-semibold">{item.company}</div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {item.highlights.slice(0, 2).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-extrabold tracking-tight">What I’m looking for</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              I’m currently looking for internships / research opportunities in{" "}
              <span className="font-semibold text-black"><<<YOUR INTEREST AREAS>>></span> (TODO). If you think I’d be a
              good fit, I’d love to chat.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-11 rounded-xl bg-black text-white hover:bg-black/90">
                <Link href="/resume">View resume</Link>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl border-2 border-black bg-white">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
