"use client";

import { useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import type { VideoTestimonial } from "@prisma/client";
import { isImageUrl, isVideoUrl, parsePhotos } from "./media";

const field = "mt-1.5 block w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 sm:text-sm";

function SaveButton({ uploading }: { uploading: boolean }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending || uploading}
    className="w-full rounded-lg bg-ocean px-5 py-3 text-sm font-semibold text-white hover:bg-ocean-deep disabled:opacity-60">
    {uploading ? "Uploading media…" : pending ? "Saving…" : "Save testimonial"}
  </button>;
}

export default function VideoForm({ video, action }: {
  video?: VideoTestimonial;
  action: (data: FormData) => Promise<void>;
}) {
  const [media, setMedia] = useState({ videoUrl: video?.videoUrl ?? "", thumbnailUrl: video?.thumbnailUrl ?? "" });
  const [photos, setPhotos] = useState(parsePhotos(video?.photos ?? null).join(", "));
  const [uploading, setUploading] = useState<keyof typeof media | null>(null);
  const [notice, setNotice] = useState("");
  const [published, setPublished] = useState(video?.published ?? false);
  const invalidVideo = !isVideoUrl(media.videoUrl.trim());
  const invalidThumbnail = !isImageUrl(media.thumbnailUrl.trim());
  const invalidPhotos = !parsePhotos(photos).every(isImageUrl);
  const invalidMedia = invalidVideo || invalidThumbnail || invalidPhotos;

  async function upload(event: ChangeEvent<HTMLInputElement>, key: keyof typeof media) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = "";
    if (file.size > 50 * 1024 * 1024) return setNotice("Choose a file under 50 MB.");
    const data = new FormData();
    data.set("type", key === "videoUrl" ? "video" : "photo");
    data.set("file", file);
    setUploading(key);
    setNotice("");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: data });
      if (response.status === 401) return setNotice("Your session has expired. Sign in again to upload.");
      const result = await response.json();
      if (!response.ok || !result.url) return setNotice(result.error || "Upload failed. Please try again.");
      setMedia(previous => ({ ...previous, [key]: result.url }));
      setNotice("Upload complete. Save the testimonial to link this file.");
    } catch {
      setNotice("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(null);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
        <Link href="/admin/video-testimonials" className="text-sm font-medium text-ocean">← Video testimonials</Link>
        <h1 className="mt-4 text-2xl font-bold">{video ? "Edit video testimonial" : "Add video testimonial"}</h1>
        <form className="mt-6 space-y-5 text-sm font-medium text-gray-700" action={action}
          onSubmit={event => {
            if (uploading || (invalidMedia && published)) {
              event.preventDefault();
              setNotice(uploading ? "Wait for the upload to finish." : "Check the media fields before publishing, or save as a draft.");
            }
          }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Name<input className={field} name="name" required pattern=".*\S.*" defaultValue={video?.name} /></label>
            <label>Speaker<select className={field} name="personType" defaultValue={video?.personType ?? "student"}>
              <option value="student">Student</option><option value="parent">Parent</option>
            </select></label>
            <label>Destination<input className={field} name="country" defaultValue={video?.country ?? ""} /></label>
            <label>University<input className={field} name="university" defaultValue={video?.university ?? ""} /></label>
          </div>
          <label className="block">Result or status<input className={field} name="result" defaultValue={video?.result ?? ""} /></label>
          <label className="block">Quote<textarea name="quote" rows={3} defaultValue={video?.quote ?? ""} className={field} /></label>
          <fieldset className="space-y-4 rounded-xl bg-sky-50 p-4">
            <legend className="font-semibold">Media</legend>
            <p className="text-xs leading-5">Upload approved public files only. Each file is available by URL immediately, even for drafts. Maximum 50 MB per file.</p>
            {(["videoUrl", "thumbnailUrl"] as const).map(key => {
              const isVideo = key === "videoUrl";
              const label = isVideo ? "Video" : "Thumbnail";
              return <div key={key} className="min-w-0">
                <label>{label} path or HTTPS link
                  <input name={key} value={media[key]} className={field} type="text" required={published}
                    disabled={uploading === key} placeholder={isVideo ? "/gallery/story.mp4" : "/gallery/portrait.jpg"}
                    onChange={event => setMedia({ ...media, [key]: event.target.value })}/>
                </label>
                <input type="file" aria-label={"Upload " + label.toLowerCase()}
                  className="mt-2 w-full min-w-0 text-xs file:mr-2 file:rounded-md file:border-0 file:bg-ocean file:px-3 file:py-2 file:text-white"
                  disabled={!!uploading}
                  accept={isVideo ? "video/mp4,video/webm,video/quicktime" : "image/jpeg,image/png,image/gif,image/webp"}
                  onChange={event => upload(event, key)} />
                {media[key] && (isVideo ? invalidVideo : invalidThumbnail) && (
                  <p className="mt-2 text-xs text-red-700">{isVideo ? "Use a direct MP4, WebM or MOV link." : "Upload the thumbnail or use a supported image host."}</p>
                )}
              </div>;
            })}
            <label className="block">Additional photo paths or links, separated by commas
              <textarea name="photos" rows={2} value={photos} onChange={event => setPhotos(event.target.value)} className={field}/>
            </label>
            {invalidPhotos && <p className="text-xs text-red-700">Check the additional photo links before publishing.</p>}
          </fieldset>
          <div className="flex flex-wrap items-center gap-5">
            <label className="w-32">Display order<input className={field} name="displayOrder" type="number" min={-2147483648} max={2147483647} defaultValue={video?.displayOrder ?? 0} /></label>
            <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="featured" defaultChecked={video?.featured} /> Featured</label>
            <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="published" checked={published} onChange={e => setPublished(e.target.checked)} /> Published</label>
          </div>
          {published && invalidMedia && <p className="text-amber-800">A playable video and thumbnail are required to publish. Clear Published to save a draft.</p>}
          <p role="status" className="text-sm">{notice}</p>
          <SaveButton uploading={!!uploading} />
        </form>
      </div>
    </main>
  );
}
