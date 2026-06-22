import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl font-bold text-primary/20 mb-6">404</div>
        <h1 className="text-3xl font-bold text-text-primary mb-4">Page Not Found</h1>
        <p className="text-text-secondary mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button leftIcon={<Home className="h-5 w-5" aria-hidden="true" />}>
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" leftIcon={<ArrowLeft className="h-5 w-5" aria-hidden="true" />}>
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
