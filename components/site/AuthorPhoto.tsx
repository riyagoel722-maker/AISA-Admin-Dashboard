/** The author's photo, or their initials until there is one. */
export default function AuthorPhoto({ name, photo, size }: { name: string; photo?: string | null; size: number }) {
  if (photo) {
    return <img className="author-photo" src={photo} alt={name} width={size} height={size} />;
  }
  const initials = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return <span className="author-photo" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{initials}</span>;
}
