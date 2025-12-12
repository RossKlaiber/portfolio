import Link from "next/link"

import { profile, links } from "@/data/profile"
import { Container } from "@/components/container"
import { Separator } from "@/components/ui/separator"

const footerNav = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
]

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-black bg-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-2">
            <div className="text-lg font-extrabold tracking-tight">{profile.name}</div>
            <p className="text-sm text-muted-foreground">{profile.headline}</p>
          </div>

          <div className="grid gap-2 text-sm">
            <div className="font-semibold">Pages</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {footerNav.map((item) => (
                <Link key={item.href} href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-2 text-sm">
            <div className="font-semibold">Links</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="underline-offset-4 hover:underline"
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-black/15" />
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </div>
      </Container>
    </footer>
  )
}

