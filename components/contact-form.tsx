"use client"

import * as React from "react"
import { Copy, Send } from "lucide-react"

import { profile } from "@/data/profile"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [message, setMessage] = React.useState("")

  const toEmail = profile.email

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(toEmail)
      toast({ title: "Copied", description: toEmail })
    } catch {
      toast({
        title: "Copy failed",
        description: "Please copy the email address manually.",
        variant: "destructive",
      })
    }
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()

    const subject = `Portfolio message from ${name || "your site"}`
    const body = [`Name: ${name || "—"}`, `Email: ${email || "—"}`, "", message || ""].join("\n")
    const href = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = href
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-semibold">
            Name
          </label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-semibold">
            Email
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <Textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What would you like to talk about?"
          className="min-h-32"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="outline" className="border-2 border-black bg-white" onClick={copyEmail}>
          <Copy className="size-4" />
          Copy email
        </Button>
        <Button type="submit" className="rounded-xl bg-black text-white hover:bg-black/90">
          <Send className="size-4" />
          Send (opens email)
        </Button>
      </div>
    </form>
  )
}

