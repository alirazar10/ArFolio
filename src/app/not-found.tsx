import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="ground-madder">
      <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
        <h1 className="section-title">There&rsquo;s no page at this address</h1>
        <p className="mt-4 max-w-prose text-muted">
          The link may be old or mistyped. My projects and contact details are on the homepage.
        </p>
        <Link href="/" className="text-link mt-6 font-semibold">
          Go to the homepage
        </Link>
      </div>
    </div>
  );
}
