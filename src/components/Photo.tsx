import fs from "node:fs";
import path from "node:path";
import PhotoImage from "@/components/PhotoImage";

type Props = {
  photo: { src: string; alt: string };
  className?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  fallback?: React.ReactNode;
};

/* Shows a local photo when present, and falls back visibly if a remote image fails. */
export default function Photo({
  photo,
  className = "",
  sizes = "100vw",
  loading,
  fetchPriority,
  fallback,
}: Props) {
  const isRemote = /^https:\/\//.test(photo.src);
  const exists =
    isRemote ||
    fs.existsSync(path.join(process.cwd(), "public", photo.src));

  if (!exists) {
    if (fallback) return <>{fallback}</>;
    if (process.env.NODE_ENV === "production") return null;
    return (
      <div
        className={`flex items-center justify-center bg-silver-200 p-6 text-center text-sm text-ink-soft ${className}`}
      >
        Add a photo at public{photo.src}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-silver-200 ${className}`}>
      <PhotoImage
        key={photo.src}
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        unoptimized={isRemote}
      />
    </div>
  );
}