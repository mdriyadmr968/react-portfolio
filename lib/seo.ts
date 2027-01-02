import { projects, siteConfig, skillCategories } from "@/lib/data";

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return siteConfig.website.replace(/\/+$/, "");
}

export function buildJsonLd() {
  const siteUrl = getSiteUrl();
  const allSkills = skillCategories.flatMap((cat) => cat.skills);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        url: siteUrl,
        email: `mailto:${siteConfig.email}`,
        jobTitle: siteConfig.role,
        description: siteConfig.heroSummary,
        worksFor: {
          "@type": "Organization",
          name: "XPONENT InfoSystem (Pvt) Ltd",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Port City International University",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chattogram",
          addressCountry: "BD",
        },
        sameAs: [
          siteConfig.socials.github,
          siteConfig.socials.linkedin,
          siteConfig.socials.twitter,
          siteConfig.upworkUrl,
        ],
        knowsAbout: allSkills,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${siteConfig.name} — Portfolio`,
        description: siteConfig.heroSummary,
        inLanguage: "en-US",
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Selected Software Engineering Works",
        itemListElement: projects.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: project.category,
            description: project.description,
            url: project.liveUrl || project.githubUrl || siteUrl,
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      },
    ],
  };
}
