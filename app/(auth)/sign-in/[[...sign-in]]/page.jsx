import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center gap-4">
      <SignIn />
      {/* Plain <a>, not <Link>: prefetching /demo would mint sign-in tokens. */}
      <a
        href="/demo"
        className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium shadow-xs transition-colors hover:bg-muted"
      >
        Just looking around? Try the demo account →
      </a>
    </div>
  );
}
