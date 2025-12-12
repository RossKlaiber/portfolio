import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowLeft, ExternalLink, Github, Link2 } from "lucide-react"

import { projects } from "@/data/profile"
import { Container } from "@/components/container"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string }
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}

  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.oneLiner,
      url: `/projects/${project.slug}`,
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string }
}) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)

  if (!project) notFound()

  const links = [
    project.links.github ? { label: "GitHub", href: project.links.github, icon: Github } : null,
    project.links.live ? { label: "Live", href: project.links.live, icon: ExternalLink } : null,
    project.links.demo ? { label: "Demo", href: project.links.demo, icon: Link2 } : null,
    project.links.writeup ? { label: "Write-up", href: project.links.writeup, icon: Link2 } : null,
  ].filter(Boolean) as Array<{ label: string; href: string; icon: typeof Github }>

  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col gap-6">
          <div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
              <ArrowLeft className="size-4" />
              Back to projects
            </Link>
          </div>

          <div className="rounded-3xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{project.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">{project.oneLiner}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <Badge key={t} variant="outline" className="border-black/25 text-black/80">
                  <Link href={`/projects?tag=${encodeURIComponent(t)}`} className="hover:underline">
                    {t}
                  </Link>
                </Badge>
              ))}
            </div>

            {links.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {links.map((l) => (
                  <Button key={l.href} asChild variant="outline" className="border-2 border-black bg-white">
                    <a href={l.href} target="_blank" rel="noreferrer">
                      <l.icon className="size-4" />
                      {l.label}
                    </a>
                  </Button>
                ))}
              </div>
            ) : null}
          </div>

          {project.screenshots?.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  className="overflow-hidden rounded-3xl border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="aspect-video bg-muted">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={1200}
                      height={675}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="rounded-3xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="grid gap-8">
              <section>
                <h2 className="text-xl font-extrabold tracking-tight">Overview</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base">{project.description}</p>
              </section>

              <Separator className="bg-black/15" />

              <section>
                <h2 className="text-xl font-extrabold tracking-tight">What I built</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground sm:text-base">
                  {project.whatIBuilt.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </section>

              <Separator className="bg-black/15" />

              <section>
                <h2 className="text-xl font-extrabold tracking-tight">Tech</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <Badge key={t} variant="outline" className="border-black/25 text-black/80">
                      {t}
                    </Badge>
                  ))}
                </div>
              </section>

              <Separator className="bg-black/15" />

              <section>
                <h2 className="text-xl font-extrabold tracking-tight">Challenges</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground sm:text-base">
                  {project.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>

              <Separator className="bg-black/15" />

              <section>
                <h2 className="text-xl font-extrabold tracking-tight">Links</h2>
                {links.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {links.map((l) => (
                      <Button key={l.href} asChild className="rounded-xl bg-black text-white hover:bg-black/90">
                        <a href={l.href} target="_blank" rel="noreferrer">
                          <l.icon className="size-4" />
                          {l.label}
                        </a>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">No links provided yet (TODO).</p>
                )}
              </section>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
