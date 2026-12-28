import type { Role } from "@/lib/types";

export type NavItem = {
  href: string;
  label: string;
  roles?: Role[]; // empty means every signed-in user
};

export const appNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/deadlines", label: "Deadlines" },
  { href: "/planner", label: "Study planner" },
  { href: "/notes", label: "Notes and revision" },
  { href: "/forum", label: "Doubt forum" },
  { href: "/moderation", label: "Moderation", roles: ["moderator"] },
];
