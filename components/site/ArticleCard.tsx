import Link from "next/link";
import { categoryName, formatDate, type BlogPost } from "@/lib/blog";

const Cal = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></svg>);
const Clock = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
const ArrowRight = () => (<svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>);

function Cover({ category, label }: { category: string; label: string }) {
  return (
    <div className={`cover cover--${category}`} role="img" aria-label={`${label} illustration`}>
      <div className="bg-grid bg-grid--dark" aria-hidden="true"></div>
      <svg className="cover-art" aria-hidden="true" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2">
          <circle cx="330" cy="40" r="90" /><circle cx="330" cy="40" r="140" />
          <path d="M0 180 H120 L160 140 H260" /><path d="M40 225 V200 H200" />
        </g>
        <g fill="#5cb6f0"><circle cx="160" cy="140" r="3.5" /><circle cx="260" cy="140" r="3.5" /><circle cx="200" cy="200" r="3.5" /></g>
      </svg>
      <div className="cover-icon">
        <span>
          <svg aria-hidden="true" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44" /></svg>
        </span>
      </div>
    </div>
  );
}

export default function ArticleCard({ post, headingTag = "h3" }: { post: BlogPost; headingTag?: "h3" | "h4" }) {
  const cat = post.categorySlug || "ai-tools-reviews";
  const name = categoryName(post.categorySlug);
  const H = headingTag;

  return (
    <li>
      <article className="article-card">
        {post.banner
          ? <div className="cover"><img src={post.banner.url} alt={post.banner.alt} loading="lazy" /></div>
          : <Cover category={cat} label={name} />}
        <div className="article-card-body">
          <div>
            <Link className="badge" href={`/blog?category=${cat}`}>{name}</Link>
          </div>
          <H>
            <Link className="stretched" href={`/blog/${post.slug}`}>{post.title}</Link>
          </H>
          {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
          <div className="card-foot">
            <div className="meta">
              <span><Cal /><time dateTime={post.published_at ?? ""}>{formatDate(post.published_at)}</time></span>
              <span><Clock />{post.reading_time ?? 1} min read</span>
            </div>
            <span className="read-more" aria-hidden="true">Read More <ArrowRight /></span>
          </div>
        </div>
      </article>
    </li>
  );
}
