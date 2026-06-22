import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/ui/BlogCard";
import Button from "@/components/ui/Button";
import { blogPosts } from "@/data/blog-posts";

export default function BlogSection() {
  const recent = blogPosts.slice(0, 3);

  return (
    <section className="section-padding bg-neutral" aria-labelledby="blog-heading">
      <div className="container-wide">
        <SectionHeader
          label="Our Blog"
          title="Dental Health Insights & Tips"
          description="Stay informed with the latest in dental care, treatment options, and oral health tips from our specialists."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {recent.map((post) => (
            <BlogCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              category={post.category}
              author={post.author}
              date={post.date}
              readTime={post.readTime}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/blog">
            <Button variant="outline" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
