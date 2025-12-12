import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/container"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="bg-background">
      <Container className="py-20">
        <div className="rounded-3xl border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h1 className="text-3xl font-extrabold tracking-tight">Page not found</h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            The page you’re looking for doesn’t exist (or has moved).
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="rounded-xl bg-black text-white hover:bg-black/90">
              <Link href="/">
                Go home <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl border-2 border-black bg-white">
              <Link href="/projects">View projects</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}

