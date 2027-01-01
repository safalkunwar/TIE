import prisma from "@/lib/db";
import { updateVideoTestimonial } from "@/lib/actions";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import VideoForm from "@/components/admin/VideoForm";

export const dynamic = "force-dynamic";

export default async function EditVideoTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: recordId } = await params;
  const token = await requireAdmin();
  if (!token) {
    redirect("/admin");
  }

  const videoTestimonial = await prisma.videoTestimonial.findUnique({
    where: { id: recordId },
  });

  if (!videoTestimonial) {
    notFound();
  }

  async function action(formData: FormData) {
    "use server";
    await updateVideoTestimonial(recordId, formData);
    redirect("/admin/video-testimonials");
  }

  return <VideoForm action={action} video={videoTestimonial} />;
}
