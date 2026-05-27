"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  name: string;
  images: string[];
}

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="grid gap-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
        <Image src={selectedImage} alt={name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={`relative aspect-square overflow-hidden rounded-md border bg-slate-100 ${
              selectedImage === image ? "border-brand-600 ring-2 ring-brand-100" : "border-slate-200"
            }`}
            aria-label={`Xem ảnh ${name}`}
          >
            <Image src={image} alt={name} fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
