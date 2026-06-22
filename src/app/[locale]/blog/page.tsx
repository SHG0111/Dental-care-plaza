import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/ui/BlogCard";
import CTASection from "@/components/ui/CTASection";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Dental Blog",
  description: "Stay informed with the latest dental health tips, treatment guides, and insights from Plaza Dental Care specialists.",
};

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Our Blog" title="Dental Health Insights & Tips" description="Stay informed with expert advice on dental treatments, oral hygiene, and the latest in dental care." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} slug={post.slug} title={post.title} excerpt={post.excerpt} image={post.image} category={post.category} author={post.author} date={post.date} readTime={post.readTime} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Have a Dental Question?" description="Our team is here to provide personalized answers." primaryCta={{ text: "Contact Us", href: "/contact" }} secondaryCta={{ text: "Book Appointment", href: "/appointment" }} />
    </>
  );
}
