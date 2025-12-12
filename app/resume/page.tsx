import Link from "next/link"
import type { Metadata } from "next"
import { Download, ExternalLink } from "lucide-react"

import { education, experience } from "@/data/profile"
import { Container } from "@/components/container"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Resume",
  description: "Download the resume PDF and view it inline.",
}

export default function ResumePage() {
  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Resume</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Download the PDF or view it inline. Replace <code className="font-mono">public/resume.pdf</code> with your
          actual resume.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="rounded-xl bg-black text-white hover:bg-black/90">
            <a href="/resume.pdf" download>
              <Download className="size-4" />
              Download PDF
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-xl border-2 border-black bg-white">
            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" />
              Open in new tab
            </a>
          </Button>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <object data="/resume.pdf" type="application/pdf" className="h-[75vh] w-full">
            <div className="p-6">
              <div className="text-lg font-extrabold tracking-tight">Preview unavailable</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Your browser can’t embed PDFs here. Use the download button above, or open the resume in a new tab.
              </p>

              <Separator className="my-6 bg-black/15" />

              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <div className="text-sm font-extrabold tracking-tight">Education (preview)</div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {education.map((e) => (
                      <li key={`${e.school}-${e.degree}`}>
                        {e.school} — {e.degree} ({e.start}–{e.end})
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-sm font-extrabold tracking-tight">Experience (preview)</div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {experience.map((x) => (
                      <li key={`${x.company}-${x.title}`}>
                        {x.title} @ {x.company} ({x.start}–{x.end})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="rounded-xl bg-black text-white hover:bg-black/90">
                  <Link href="/contact">Contact me</Link>
                </Button>
              </div>
            </div>
          </object>
        </div>
      </Container>
    </div>
  )
}
