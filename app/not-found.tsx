import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-mesh bg-noise">
      <div className="container-section py-32 text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-green-400">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white md:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-navy-200">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" variant="primary" withArrow>
            Back to Home
          </Button>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 text-sm font-semibold text-navy-100 hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
