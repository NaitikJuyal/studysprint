import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export const metadata: Metadata = { title: "Sign up" };

// Not wired up yet: the button only opens the demo dashboard.
// Registration with bcrypt is added in Week 6.
export default function RegisterPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-slate-900">Create your account</h1>
      <p className="mt-1 text-sm text-slate-600">
        Every new account is a student. Class representatives are made moderators later.
      </p>
      <form className="mt-6 space-y-4">
        <Field label="Full name" id="name" placeholder="Aarav Sharma" />
        <Field label="College email" id="email" type="email" placeholder="you@college.edu" />
        <Field label="Password" id="password" type="password" placeholder="At least 8 characters" />
        <Button href="/dashboard" className="w-full">
          Sign up
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-indigo-600 hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
