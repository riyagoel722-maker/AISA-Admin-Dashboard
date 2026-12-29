import Link from "next/link";
import type { AuthorProfile } from "@/lib/author-profile";
import AuthorPhoto from "./AuthorPhoto";

/** Shown under every article by a writer who has a profile. */
export default function AuthorBio({ author }: { author: AuthorProfile }) {
  return (
    <aside className="author-bio" aria-label="About the author">
      <AuthorPhoto author={author} size={80} />
      <div>
        <p className="author-bio-name">{author.name}</p>
        <p className="author-bio-role">{author.role}</p>
        <p>{author.shortBio}</p>
        <Link className="text-link" href="/about">More about {author.name}</Link>
      </div>
    </aside>
  );
}
