import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

type Props = {
  photo: { src: string; alt: string };
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: React.ReactNode;
};

/* Shows a photo from /public if the file exists.
   If it does not: shows `fallback` when given, a grey helper box in
   development, and nothing on the live site. */
export default function Photo({
  photo,
  className = "",
  sizes = "100vw",
  priority = false,
  fallback,
}: Props) {
  const isRemote = /^https:\/\//.test(photo.src);
  const exists = isRemote || fs.existsSync(path.join(process.cwd(), "public", photo.src));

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
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}