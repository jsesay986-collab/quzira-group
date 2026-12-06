"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  label: string;
  hero?: boolean;
};

export default function PricingImage({
  src,
  alt,
  label,
  hero = false,
}: Props) {
  const [failed, setFailed] = useState(false);
  const containerClass = hero
    ? "absolute inset-0"
    : "relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(8,21,47,.14)]";

  if (failed) {
    return (
      <div
        className={`${containerClass} grid place-items-center bg-gradient-to-br from-navy-950 via-brand to-teal p-8 text-center text-white`}
        role="img"
        aria-label={alt}
      >
        {!hero && (
          <span className="max-w-xs font-serif text-2xl font-semibold md:text-3xl">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={hero ? "100vw" : "(max-width: 1023px) 100vw, 50vw"}
        className="object-cover"
        onError={() => setFailed(true)}
        {...(hero ? { preload: true } : { loading: "lazy" as const })}
      />
    </div>
  );
}
