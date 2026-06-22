import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Button from "@/components/ui/Button";
import { blogPosts } from "@/data/blog-posts";

interface Props { params: Promise<{ slug: string; locale: string }> }

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, image: post.image, datePublished: post.date, author: { "@type": "Person", name: post.author }, publisher: { "@type": "Organization", name: "Plaza Dental Care" } }),
      }} />
      <article className="section-padding">
        <div className="container-wide max-w-3xl">
          <div className="mb-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors mb-6">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> Back to Blog
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-4">
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" aria-hidden="true" />{post.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" />{post.readTime}</span>
              <span className="flex items-center gap-1"><User className="h-4 w-4" aria-hidden="true" />{post.author}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">{post.title}</h1>
            <div className="flex flex-wrap gap-2">{post.tags.map((tag) => (
              <span key={tag} className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary/5 text-primary">{tag}</span>
            ))}</div>
          </div>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-neutral mb-10"><div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5" /></div>
          <div className="text-text-secondary leading-relaxed">{post.content}</div>
          <div className="mt-12 pt-8 border-t border-neutral-dark/50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div><p className="text-sm text-text-muted">Written by</p><p className="font-semibold text-text-primary">{post.author}</p></div>
              <Link href="/appointment"><Button>Book an Appointment</Button></Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
