import Link from "next/link"
import { Mail } from "lucide-react"

import { profile } from "@/data/profile"
import { Container } from "@/components/container"
import { MobileNav, type NavItem } from "@/components/mobile-nav"
import { Button } from "@/components/ui/button"

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <Container className="py-5">
        <nav className="flex items-center justify-between gap-4 rounded-2xl border-4 border-black bg-white px-4 py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-black">
              <span className="size-5 rounded-full bg-white" aria-hidden />
            </span>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight">{profile.name}</div>
              <div className="hidden text-xs font-medium text-muted-foreground sm:block">{profile.location}</div>
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-black/90 hover:text-black"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden h-10 rounded-lg bg-black px-4 text-white hover:bg-black/90 md:inline-flex">
              <Link href="/contact">
                <Mail className="size-4" />
                Contact
              </Link>
            </Button>
            <div className="md:hidden">
              <MobileNav items={navItems} />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  )
}

