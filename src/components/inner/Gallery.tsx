"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Screenshot grid + lightbox on the native <dialog> element (focus trapping,
// Escape to close and the backdrop come from the browser). Arrow keys browse.
export default function Gallery({
  images,
  labels,
}: {
  images: { src: string; alt: string }[];
  labels: { close: string; open: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);
  const current = images[index];

  return (
    <>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block w-full aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface-dark"
              aria-label={`${labels.open}: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        className="m-auto w-[min(1100px,calc(100vw-2rem))] max-h-[90vh] bg-transparent p-0 text-white backdrop:bg-black/85"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {current && (
          <div className="relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-dark">
              <Image src={current.src} alt={current.alt} fill sizes="1100px" className="object-contain" />
            </div>
            <p className="mt-3 text-center text-sm text-white/80">{current.alt} · {index + 1}/{images.length}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="absolute top-3 end-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 hover:bg-ink"
              aria-label={labels.close}
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous" className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 hover:bg-ink">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next" className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 hover:bg-ink">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
