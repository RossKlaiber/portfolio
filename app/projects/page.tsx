import Link from "next/link"
import type { Metadata } from "next"

import { projects } from "@/data/profile"
import { Container } from "@/components/container"
import { ProjectCard } from "@/components/project-card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects with write-ups and learnings.",
}

type SearchParams = Record<string, string | string[] | undefined>

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<SearchParams> | SearchParams
}) {
  const resolved = (await searchParams) ?? {}
  const rawTag = resolved.tag
  const selectedTag = Array.isArray(rawTag) ? rawTag[0] : rawTag

  const allTags = Array.from(new Set(projects.flatMap((p) => p.techStack))).sort((a, b) => a.localeCompare(b))
  const filtered = selectedTag ? projects.filter((p) => p.techStack.includes(selectedTag)) : projects

  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          A curated set of work with clear context and learnings. Filter by tech to find what you care about.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <Button
            asChild
            variant={selectedTag ? "outline" : "default"}
            className={selectedTag ? "border-2 border-black bg-white" : "bg-black text-white hover:bg-black/90"}
          >
            <Link href="/projects">All</Link>
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              asChild
              variant={selectedTag === tag ? "default" : "outline"}
              className={
                selectedTag === tag ? "bg-black text-white hover:bg-black/90" : "border-2 border-black bg-white"
              }
            >
              <Link href={`/projects?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border-4 border-black bg-white p-6 text-sm text-muted-foreground shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            No projects found for <span className="font-semibold text-black">{selectedTag}</span>.
          </div>
        ) : null}
      </Container>
    </div>
  )
}
