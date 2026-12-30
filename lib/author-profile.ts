/**
 * The person behind the site, shown in the bio under each article and on /about.
 * Every word here is public: only put in facts the owner has confirmed.
 */
export interface AuthorProfile {
  name: string;
  /** Other spellings saved on posts that mean the same person. */
  aliases: string[];
  role: string;
  /** One or two sentences, shown under every article. */
  shortBio: string;
  /** Paragraphs for the About page. */
  background: string[];
  /** Square image under /public, e.g. "/assets/images/author/name.jpg". Initials are shown until it is set. */
  photo: string | null;
  /** Public profiles (LinkedIn, GitHub), also given to search engines as sameAs. */
  links: { label: string; url: string }[];
}

export const SITE_AUTHOR: AuthorProfile = {
  name: "Riya",
  aliases: ["Riya"],
  role: "Developer who builds automations",
  shortBio: "Riya is a developer who builds automations, and writes AISA's articles on AI tools and business automation.",
  background: ["Riya is a developer who builds automations. AISA is where Riya writes about AI tools, new models and automating everyday work."],
  photo: null,
  links: [],
};

const normalise = (name: string) => name.trim().toLowerCase();

/** The profile for a name saved on a post. A guest writer's name has no profile, so gets no description. */
export function getAuthorProfile(name: string): AuthorProfile | null {
  const known = [SITE_AUTHOR.name, ...SITE_AUTHOR.aliases].map(normalise);
  return known.includes(normalise(name)) ? SITE_AUTHOR : null;
}

/** The name to show for a post. No name, or an alias, means the site's own author. */
export function displayAuthor(saved?: string | null): string {
  if (!saved?.trim()) return SITE_AUTHOR.name;
  return getAuthorProfile(saved)?.name ?? saved;
}

/** schema.org Person for an author name. */
export function authorJsonLd(name: string, siteUrl: string) {
  const profile = getAuthorProfile(name);
  if (!profile) return { "@type": "Person", name };
  return {
    "@type": "Person",
    "@id": `${siteUrl}/about#author`,
    name: profile.name,
    url: `${siteUrl}/about`,
    jobTitle: profile.role,
    description: profile.shortBio,
    ...(profile.photo && { image: `${siteUrl}${profile.photo}` }),
    ...(profile.links.length > 0 && { sameAs: profile.links.map((l) => l.url) }),
  };
}
