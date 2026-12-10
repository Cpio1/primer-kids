import Image from "next/image";
import type { Photo as PhotoData } from "@/lib/images";
import { asset } from "@/lib/asset";

/** Локальная фотография из public/images (заранее оптимизирована в WebP). */
export function Photo({
  photo,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  fill = true,
}: {
  photo: PhotoData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  return fill ? (
    <Image src={asset(photo.src)} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />
  ) : (
    <Image src={asset(photo.src)} alt={alt} width={photo.w} height={photo.h} sizes={sizes} priority={priority} className={className} />
  );
}
