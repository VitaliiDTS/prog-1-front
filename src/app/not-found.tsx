import Link from "next/link";
import { StorkMessage } from "@/components/stork-message";

export default function NotFound() {
  return (
    <main className="page-container flex flex-1 flex-col pt-7 pb-18">
      <StorkMessage
        pose="look"
        title="We couldn’t find this page"
        action={
          <Link
            href="/"
            className="flex min-h-12 items-center rounded-2xl bg-accent px-5.5 font-semibold text-white hover:brightness-110"
          >
            Back to restaurants
          </Link>
        }
      >
        <p>The link may be old, or the restaurant has left Leleka.</p>
      </StorkMessage>
    </main>
  );
}
