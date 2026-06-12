import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getAllPosts } from "@/lib/blog";

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  let post;
  try {
    post = await getPostBySlug(params.slug);
  } catch {
    post = null;
  }

  if (!post) notFound();

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-white">
        <div className="max-w-[800px] mx-auto">
          <Link href="/blog" className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#B12500] mb-8 inline-flex items-center gap-2 hover:gap-3 transition-all">
            ← Back to Blog
          </Link>
          <div className="flex gap-2 mt-6 mb-4">
            {post.tags?.map((tag) => (
              <span key={tag} className="bg-[#EFDED9] text-[#B12500] text-xs font-heading font-bold uppercase tracking-[1.4px] px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-heading font-bold text-[48px] md:text-[64px] leading-[1] tracking-[-3px] text-[#1B1B1B] mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 font-body text-sm text-[#737373]">
            <span>{post.author}</span>
            <span>·</span>
            <span>{new Date(post.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>
        </div>
      </section>

      {/* Cover image */}
      {post.cover_image_url && (
        <div className="px-6 mb-16">
          <div className="max-w-[1280px] mx-auto">
            <img
              src={post.cover_image_url}
              alt={post.title}
              className="w-full h-[480px] object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-[800px] mx-auto">
          <div
            className="prose prose-lg font-body text-[#1B1B1B] max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content || `<p>${post.excerpt}</p>` }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#EFDED9]">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
            Ready to Apply This?
          </h2>
          <p className="font-body text-lg text-[#737373] mb-8">
            Get a free audit of your current digital presence — no obligation, no pitch.
          </p>
          <Link
            href="/audit"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Get Your Free Audit
          </Link>
        </div>
      </section>
    </>
  );
}
