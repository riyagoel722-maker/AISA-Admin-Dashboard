import type { AuthorProfile } from "@/lib/author-profile";

export default function AuthorPhoto({ author, size }: { author: AuthorProfile; size: number }) {
  if (author.photo) {
    return <img className="author-photo" src={author.photo} alt={author.name} width={size} height={size} />;
  }
  const initials = author.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return <span className="author-photo" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{initials}</span>;
}
