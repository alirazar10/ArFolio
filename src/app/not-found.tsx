import type { Metadata } from "next";
import Link from "next/link";
import WovenPanel from "@/components/libs/wovenPanel";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="ground-madder">
      <div className="shell grid min-h-[70vh] content-center items-center gap-10 py-20 lg:grid-cols-[1fr_30rem] lg:gap-20">
        <div>
          <h1 className="section-title">This thread was cut</h1>
          <p className="mt-4 max-w-prose text-muted">
            There&rsquo;s no page at this address. The link may be old or mistyped. My projects and
            contact details are on the homepage.
          </p>
          <Link href="/" className="text-link mt-6 inline-block font-semibold">
            Go to the homepage
          </Link>
        </div>
        <WovenPanel slug="not-found" className="aspect-[4/3] w-full max-w-md lg:max-w-none" />
      </div>
    </div>
  );
}
