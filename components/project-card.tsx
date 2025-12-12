import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"

import type { Project } from "@/data/profile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="h-full rounded-2xl border-4 border-black bg-white p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-extrabold leading-snug tracking-tight">
            <Link href={`/projects/${project.slug}`} className="underline-offset-4 hover:underline">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{project.oneLiner}</p>
        </div>

        <div className="flex items-center gap-2">
          {project.links.github ? (
            <Button asChild variant="outline" size="icon-sm" aria-label="GitHub link">
              <a href={project.links.github} target="_blank" rel="noreferrer">
                <Github className="size-4" />
              </a>
            </Button>
          ) : null}
          {project.links.live ? (
            <Button asChild variant="outline" size="icon-sm" aria-label="Live site link">
              <a href={project.links.live} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" />
              </a>
            </Button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.slice(0, 6).map((t) => (
          <Badge key={t} variant="outline" className="border-black/30 text-black/80">
            {t}
          </Badge>
        ))}
      </div>

      <div className="mt-6">
        <Button asChild className="w-full rounded-xl bg-black text-white hover:bg-black/90">
          <Link href={`/projects/${project.slug}`}>View details</Link>
        </Button>
      </div>
    </div>
  )
}

