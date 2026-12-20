import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth-card";
import { SignUpForm } from "@/components/sign-up-form";
import { safeNextPath } from "@/lib/next-path";
import { currentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Create an account" };

export default async function SignUpPage({
  searchParams,
}: PageProps<"/sign-up">) {
  const next = safeNextPath((await searchParams).next);
  const user = await currentUser();
  if (user !== null) {
    redirect(next ?? "/");
  }

  return (
    <AuthCard
      title="Create your account"
      intro="One account for orders, tracking and bonus points."
      panelTitle="Ready for take-off"
      panelText="We only ask for what the kitchen and the courier need."
      footer={
        <>
          Already with us?{" "}
          <Link
            href={
              next === undefined
                ? "/sign-in"
                : `/sign-in?next=${encodeURIComponent(next)}`
            }
            className="font-semibold text-accent-strong"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm next={next} />
    </AuthCard>
  );
}
