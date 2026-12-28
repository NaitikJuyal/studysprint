import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export const metadata: Metadata = { title: "Log in" };

// Not wired up yet: the button only opens the demo dashboard.
// JWT login is added in Week 6.
export default function LoginPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-slate-900">Log in</h1>
      <p className="mt-1 text-sm text-slate-600">Welcome back. Pick up where you left off.</p>
      <form className="mt-6 space-y-4">
        <Field label="College email" id="email" type="email" placeholder="you@college.edu" />
        <Field label="Password" id="password" type="password" placeholder="••••••••" />
        <Button href="/dashboard" className="w-full">
          Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        New here?{" "}
        <Link href="/register" className="font-medium text-indigo-600 hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
