import { education, links, profile } from "@/data/profile"

function isValidEmail(value: string) {
  return value.includes("@") && !value.includes("<") && !value.includes(">")
}

export function PersonJsonLd() {
  const sameAs = links.map((l) => l.href).filter((href) => href.startsWith("http"))
  const alumniOf = education[0]?.school
  const email = isValidEmail(profile.email) ? `mailto:${profile.email}` : undefined

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.website,
    ...(email ? { email } : {}),
    jobTitle: profile.headline,
    homeLocation: profile.location,
    ...(alumniOf
      ? {
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: alumniOf,
          },
        }
      : {}),
    sameAs,
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}

