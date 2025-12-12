import type { Metadata } from "next"
import { Mail, MapPin } from "lucide-react"

import { links, profile } from "@/data/profile"
import { ContactForm } from "@/components/contact-form"
import { Container } from "@/components/container"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Contact",
  description: "Email and links to get in touch.",
}

export default function ContactPage() {
  return (
    <div className="bg-background">
      <Container className="py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Contact</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Best way to reach me is email. You can also find me on the links below.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5" />
                <div>
                  <div className="text-sm font-extrabold tracking-tight">Email</div>
                  <div className="mt-1 text-sm text-muted-foreground">{profile.email}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5" />
                <div>
                  <div className="text-sm font-extrabold tracking-tight">Location</div>
                  <div className="mt-1 text-sm text-muted-foreground">{profile.location}</div>
                </div>
              </div>
            </div>

            <Separator className="my-6 bg-black/15" />

            <div className="text-sm font-extrabold tracking-tight">Elsewhere</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {links
                .filter((l) => l.label !== "Email")
                .map((l) => (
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
          </div>

          <div className="rounded-3xl border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-lg font-extrabold tracking-tight">Send a message</div>
            <p className="mt-2 text-sm text-muted-foreground">
              This form opens your email client with a prefilled message (no backend required).
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
