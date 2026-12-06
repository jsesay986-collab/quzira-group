"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  unoptimized: boolean;
};

export default function PhotoImage({
  src,
  alt,
  sizes,
  loading,
  fetchPriority,
  unoptimized,
}: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-silver-200 p-6 text-center text-sm text-ink-soft"
        role="img"
        aria-label={alt}
      >
        {alt}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      unoptimized={unoptimized}
      className="object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
