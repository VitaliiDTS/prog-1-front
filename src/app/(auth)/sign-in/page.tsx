import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth-card";
import { SignInForm } from "@/components/sign-in-form";
import { safeNextPath } from "@/lib/next-path";
import { currentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({
  searchParams,
}: PageProps<"/sign-in">) {
  const next = safeNextPath((await searchParams).next);
  const user = await currentUser();
  if (user !== null) {
    redirect(next ?? "/");
  }

  return (
    <AuthCard
      title="Welcome back"
      intro="Sign in to order, track your delivery and collect points."
      panelTitle="The stork remembers you"
      panelText="Your order history and favourite restaurants are waiting."
      footer={
        <>
          New to Leleka?{" "}
          <Link
            href={
              next === undefined
                ? "/sign-up"
                : `/sign-up?next=${encodeURIComponent(next)}`
            }
            className="font-semibold text-accent-strong"
          >
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm next={next} />
    </AuthCard>
  );
}
