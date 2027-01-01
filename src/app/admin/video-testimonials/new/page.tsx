import { assertAdmin } from "@/lib/auth";
import { addVideoTestimonial } from "@/lib/actions";
import VideoForm from "@/components/admin/VideoForm";
import { redirect } from "next/navigation";

export default async function NewVideoTestimonialPage() {
  await assertAdmin();
  async function action(formData: FormData) {
    "use server";
    await addVideoTestimonial(formData);
    redirect("/admin/video-testimonials");
  }

  return <VideoForm action={action} />;
}
