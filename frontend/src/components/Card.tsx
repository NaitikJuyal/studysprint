import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  image?: { src: string; alt: string };
  action?: { label: string; href: string };
  meta?: ReactNode; // small extras such as a subject badge or counts
};

// Reusable content card for lists and grids: optional image on top,
// then title, description, extras and an optional action link.
export function Card({ title, description, image, action, meta }: CardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={400}
          height={200}
          unoptimized
          className="h-36 w-full bg-indigo-50 object-contain p-4"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{description}</p>
        {meta && <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">{meta}</div>}
        {action && (
          <Link href={action.href} className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
            {action.label} →
          </Link>
        )}
      </div>
    </article>
  );
}
