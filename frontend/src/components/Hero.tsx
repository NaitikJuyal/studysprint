import Image from "next/image";
import Link from "next/link";

type Cta = { label: string; href: string };

type HeroProps = {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  image?: { src: string; alt: string };
};

// Headline, subheadline, a primary call to action and an optional image.
// Text and image sit side by side on wide screens and stack on phones.
export function Hero({ eyebrow, headline, subheadline, primaryCta, secondaryCta, image }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2">
      <div className="text-center lg:text-left">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{headline}</h1>
        <p className="mt-5 text-lg text-slate-600">{subheadline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <Link
            href={primaryCta.href}
            className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={560}
          height={400}
          priority
          unoptimized
          className="mx-auto h-auto w-full max-w-lg"
        />
      )}
    </section>
  );
}
