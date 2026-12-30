import Link from "next/link";
import { getAuthorProfile } from "@/lib/author-profile";
import AuthorPhoto from "./AuthorPhoto";

/** Shown under every article. A writer without a profile gets their name only, never someone else's description. */
export default function AuthorBio({ name }: { name: string }) {
  const profile = getAuthorProfile(name);
  return (
    <aside className="author-bio" aria-label="About the author">
      <AuthorPhoto name={name} photo={profile?.photo} size={80} />
      <div>
        <p className="author-bio-label">Written by</p>
        <p className="author-bio-name">{name}</p>
        {profile && (
          <>
            <p className="author-bio-role">{profile.role}</p>
            <p>{profile.shortBio}</p>
            <Link className="text-link" href="/about">More about {name}</Link>
          </>
        )}
      </div>
    </aside>
  );
}
