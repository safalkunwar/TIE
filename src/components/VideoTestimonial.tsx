"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { parsePhotos, isImageUrl } from "./admin/media";

export type VideoTestimonial = {
  id: string;
  name: string;
  personType: "student" | "parent";
  country: string;
  university?: string;
  result?: string;
  quote?: string;
  videoUrl: string;
  thumbnailUrl: string;
  photos?: string | null;
  featured: boolean;
  displayOrder: number;
  published: boolean;
};

export default function VideoTestimonials({ videos = [] }: { videos?: VideoTestimonial[] }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<VideoTestimonial | null>(null);
  const [photo, setPhoto] = useState(0);
  const [failed, setFailed] = useState(false);
  const published = videos.filter(v => v.published)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.displayOrder - b.displayOrder);
  if (!published.length) return null;
  const photos = parsePhotos(active?.photos ?? null).filter(isImageUrl);
  const move = (step: number) => setPhoto(i => (i + step + photos.length) % photos.length);

  return (
    <section id="video-testimonials" className="container-x py-12">
      <h2 className="mb-6 font-display text-3xl font-bold text-ocean-deep">Hear from students and families</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {published.map(story => (
          <button key={story.id} type="button" aria-haspopup="dialog"
            className="group overflow-hidden rounded-3xl border border-blue-100 bg-white text-left shadow-sm hover:shadow-md"
            aria-label={"Play " + story.name + "’s video"}
            onClick={() => {
              setFailed(false);
              setPhoto(0);
              setActive(story);
              modal.current?.showModal();
            }}>
            <span className="relative grid aspect-video place-items-center bg-ocean-deep">
              <Image src={story.thumbnailUrl} alt="" fill sizes="(max-width:640px) 94vw, 400px" className="object-cover" />
              <span className="relative grid size-14 place-items-center rounded-full bg-white text-ocean shadow-lg group-hover:text-blue-800"><Play fill="currentColor" size={21} /></span>
            </span>
            <span className="block p-5">
              <strong className="block font-display text-lg text-ocean-deep">{story.name}</strong>
              <span className="mt-1 block text-sm text-slate-600">{[story.university, story.country, story.result].filter(Boolean).join(" · ")}</span>
              {story.quote && <span className="mt-2 block text-sm text-slate-700">“{story.quote}”</span>}
            </span>
          </button>
        ))}
      </div>
      <dialog ref={modal} data-lenis-prevent aria-label="Video testimonial"
        className="m-auto max-h-[90dvh] w-[94vw] max-w-3xl overscroll-contain rounded-2xl bg-slate-950 text-white backdrop:bg-slate-950/80"
        onClick={e => { if (e.currentTarget === e.target) modal.current?.close(); }}
        onClose={() => setActive(null)}>
        <div className="sticky top-0 z-10 flex items-center justify-between bg-slate-950 px-4 py-2">
          <strong>{active?.name}</strong>
          <button type="button" aria-label="Close video" className="grid size-11 place-items-center" onClick={() => modal.current?.close()}><X /></button>
        </div>
        {active && (failed ? <p role="alert" className="p-6">This video is currently unavailable.</p> :
          <video src={active.videoUrl} poster={active.thumbnailUrl} controls autoPlay playsInline
            onError={() => setFailed(true)} className="max-h-[65dvh] w-full bg-black" />)}
        {photos.length > 0 && (
          <div className="p-4">
            <div className="relative h-44"><Image src={photos[photo]} alt={"Photo " + (photo + 1) + " of " + photos.length} fill sizes="720px" className="object-contain" /></div>
            {photos.length > 1 && <div className="mt-3 flex items-center justify-center gap-5">
              <button type="button" aria-label="Previous photo" className="grid size-11 place-items-center" onClick={() => move(-1)}><ChevronLeft /></button>
              <span aria-live="polite">{photo + 1} / {photos.length}</span>
              <button type="button" aria-label="Next photo" className="grid size-11 place-items-center" onClick={() => move(1)}><ChevronRight /></button>
            </div>}
          </div>
        )}
      </dialog>
    </section>
  );
}
