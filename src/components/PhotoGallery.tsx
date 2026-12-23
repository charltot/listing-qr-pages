"use client";

import { useEffect, useRef, useState } from "react";
import type { ListingPhoto } from "@/lib/listings";

export function PhotoGallery({ photos }: { photos: ListingPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const photo = photos[index];

  function go(next: number) {
    const total = photos.length;
    setIndex((next + total) % total);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") setIndex((current) => (current + 1) % photos.length);
      if (event.key === "ArrowLeft") setIndex((current) => (current - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  if (!photo) return null;

  return (
    <section id="photos" className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <h2 className="serif text-3xl text-charcoal">Photos</h2>
        <p className="text-sm text-muted">
          {index + 1} of {photos.length}
        </p>
      </div>

      <div
        className="relative overflow-hidden rounded-3xl bg-charcoal"
        onTouchStart={(event) => {
          startX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (startX.current == null) return;
          const delta = event.changedTouches[0].clientX - startX.current;
          if (delta > 40) go(index - 1);
          if (delta < -40) go(index + 1);
          startX.current = null;
        }}
      >
        <button
          type="button"
          className="block w-full"
          onClick={() => setOpen(true)}
          aria-label="Open photo full screen"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} className="aspect-[3/2] w-full object-cover" />
        </button>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-3">
          <button type="button" className="btn btn-ghost bg-white/90" onClick={() => go(index - 1)}>
            Previous
          </button>
          <button type="button" className="btn btn-ghost bg-white/90" onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {photos.map((item, photoIndex) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setIndex(photoIndex)}
            className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border ${
              photoIndex === index ? "border-gold" : "border-transparent"
            }`}
            aria-label={item.alt}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95 p-4 text-white">
          <div className="flex items-center justify-between">
            <p>
              {index + 1} / {photos.length}
            </p>
            <button type="button" className="btn btn-ghost border-white/30 text-white" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <div
            className="flex flex-1 items-center justify-center"
            onTouchStart={(event) => {
              startX.current = event.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (startX.current == null) return;
              const delta = event.changedTouches[0].clientX - startX.current;
              if (delta > 40) go(index - 1);
              if (delta < -40) go(index + 1);
              startX.current = null;
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} className="max-h-[78vh] w-full object-contain" />
          </div>
          <div className="flex justify-between gap-3">
            <button type="button" className="btn btn-ghost border-white/30 text-white" onClick={() => go(index - 1)}>
              Previous
            </button>
            <button type="button" className="btn btn-ghost border-white/30 text-white" onClick={() => go(index + 1)}>
              Next
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
