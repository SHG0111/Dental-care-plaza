import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import Card from "./Card";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  image,
  category,
  author,
  date,
  readTime,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl">
      <Card className="h-full overflow-hidden group-hover:border-primary/30 transition-all" padding="none">
        <div className="relative h-48 md:h-56 bg-neutral overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute top-3 ltr:left-3 rtl:right-3 z-10 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/90 text-primary backdrop-blur-sm">
            {category}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {readTime}
            </span>
          </div>
          <h3 className="font-bold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-4">
            {excerpt}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-neutral-dark/50">
            <span className="text-xs text-text-muted">By {author}</span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read More
              <ArrowLeft className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform rtl:rotate-180" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
