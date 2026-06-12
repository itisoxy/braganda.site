import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import type { BlogPost } from "@/types/blog";

export const metadata = {
  title: "Blog | Braganda",
  description: "Insights on digital growth, marketing strategy, SEO, and building brands that scale.",
};

// Fallback posts for when Supabase has no data yet
const fallbackPosts: BlogPost[] = [
  {
    id: "1",
    title: "Why Your Website Is Killing Your Conversion Rate",
    slug: "website-killing-conversion-rate",
    excerpt: "Most business websites are built to look good, not to convert. Here's what we see in every audit — and how to fix it.",
    content: "",
    cover_image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    published_at: "2025-03-15T00:00:00Z",
    author: "Braganda Team",
    tags: ["conversion", "web design"],
  },
  {
    id: "2",
    title: "GEO Targeting: The SEO Strategy Most Businesses Ignore",
    slug: "geo-targeting-seo-strategy",
    excerpt: "Geographic optimisation is one of the most underutilised levers in local and regional digital marketing. Here's how to use it.",
    content: "",
    cover_image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    published_at: "2025-02-28T00:00:00Z",
    author: "Braganda Team",
    tags: ["SEO", "GEO"],
  },
  {
    id: "3",
    title: "How to Build a Paid Media Strategy That Actually Scales",
    slug: "paid-media-strategy-that-scales",
    excerpt: "Most ad campaigns plateau after the first few months. The problem isn't the budget — it's the system behind the spend.",
    content: "",
    cover_image_url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
    published_at: "2025-02-10T00:00:00Z",
    author: "Braganda Team",
    tags: ["paid ads", "strategy"],
  },
];

export default async function BlogPage() {
  let posts: BlogPost[] = [];

  try {
    posts = await getAllPosts();
  } catch {
    // Supabase not configured yet
  }

  if (posts.length === 0) {
    posts = fallbackPosts;
  }

  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Insights</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8">
            The Braganda<br />Blog<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            Practical insights on digital growth, marketing strategy, SEO, and building brands that scale.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="px-6 pb-16 bg-white">
          <div className="max-w-[1280px] mx-auto">
            <Link href={`/blog/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 border border-[#E5E5E5] hover:border-[#B12500] transition-colors">
              {featured.cover_image_url && (
                <div className="h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featured.cover_image_url}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-12 flex flex-col justify-between">
                <div>
                  <div className="flex gap-2 mb-4">
                    {featured.tags?.map((tag) => (
                      <span key={tag} className="bg-[#EFDED9] text-[#B12500] text-xs font-heading font-bold uppercase tracking-[1.4px] px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-heading font-bold text-3xl uppercase tracking-tight text-[#1B1B1B] mb-4 group-hover:text-[#B12500] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="font-body text-base text-[#737373] leading-relaxed">{featured.excerpt}</p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-body text-xs text-[#737373]">
                    {new Date(featured.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                  <span className="font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500]">Read Article →</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Post grid */}
      {rest.length > 0 && (
        <section className="py-16 px-6 bg-[#F3F3F3]">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-[#E5E5E5] hover:border-[#B12500] transition-colors flex flex-col"
                >
                  {post.cover_image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex gap-2 mb-3">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <span key={tag} className="bg-[#EFDED9] text-[#B12500] text-xs font-heading font-bold uppercase tracking-[1.4px] px-2 py-0.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-xl uppercase tracking-tight text-[#1B1B1B] mb-3 group-hover:text-[#B12500] transition-colors flex-1">
                      {post.title}
                    </h3>
                    <p className="font-body text-sm text-[#737373] leading-relaxed mb-6">{post.excerpt}</p>
                    <span className="font-body text-xs text-[#737373]">
                      {new Date(post.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
