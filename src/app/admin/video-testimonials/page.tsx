import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import DeleteButton from "@/components/admin/DeleteButton";
import { isImageUrl, isVideoUrl, parsePhotos } from "@/components/admin/media";
import prisma from "@/lib/db";
import { deleteVideoTestimonial, moveVideoTestimonial, toggleVideoFeatured, toggleVideoVisibility } from "@/lib/actions";
import { assertAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const control = "rounded-md border bg-white px-3 py-2 text-xs font-semibold text-ocean hover:bg-sky-50 disabled:opacity-30";

export default async function AdminVideoTestimonialsPage() {
  await assertAdmin();
  const videos = await prisma.videoTestimonial.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  return (
    <AdminLayout>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">All videos ({videos.length})</h2>
        <Link href="/admin/video-testimonials/new" className="rounded-lg bg-ocean px-4 py-3 text-sm font-semibold text-white">Add video</Link>
      </div>
      <ul className="divide-y rounded-xl border bg-white shadow-sm">
        {videos.map((v, index) => {
          const valid = isVideoUrl(v.videoUrl) && isImageUrl(v.thumbnailUrl) && parsePhotos(v.photos).every(isImageUrl);
          return (
            <li key={v.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <strong>{index + 1}. {v.name}</strong>
                <p className="mt-1 text-sm capitalize text-gray-600">{v.personType} · {v.published && valid ? "Published" : "Hidden"}{v.featured && " · Featured"}</p>
                {!valid && <p className="mt-1 text-sm text-amber-800">Add a valid video and thumbnail before publishing.</p>}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {videos.length > 1 && ([-1, 1] as const).map(direction => (
                  <form key={direction} action={moveVideoTestimonial.bind(null, v.id, direction)}>
                    <button type="submit" className={control} disabled={!videos[index + direction]}
                      aria-label={`Move ${v.name} ${direction < 0 ? "up" : "down"}`}>
                      {direction < 0 ? <ArrowUp size={16}/> : <ArrowDown size={16}/>}
                    </button>
                  </form>
                ))}
                <form action={toggleVideoFeatured.bind(null, v.id, !v.featured)}>
                  <button type="submit" className={control}>{v.featured ? "Unfeature" : "Feature"}</button>
                </form>
                {(valid || v.published) && <form action={toggleVideoVisibility.bind(null, v.id, !v.published)}>
                  <button type="submit" className={control}>{v.published ? "Move to draft" : "Publish"}</button>
                </form>}
                <Link href={`/admin/video-testimonials/${v.id}/edit`} className={control}>Edit</Link>
                <form action={deleteVideoTestimonial.bind(null, v.id)}>
                  <DeleteButton message={`Delete the video testimonial for ${v.name}?`} />
                </form>
              </div>
            </li>
          );
        })}
        {!videos.length && <li className="p-5 text-gray-500">No video testimonials yet.</li>}
      </ul>
    </AdminLayout>
  );
}
