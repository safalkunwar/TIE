"use server";

import { revalidatePath } from "next/cache";
import prisma from "./db";
import { assertAdmin } from "./auth";
import { isImageUrl, isVideoUrl, parsePhotos } from "@/components/admin/media";
import { redirect } from "next/navigation";

// General Country CRUD
export async function createCountry(formData: FormData) {
  await assertAdmin();
  const name = String(formData.get("name") || "").trim();
  const slug = name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) redirect("/admin/destinations/new?error=name");
  if (await prisma.country.findUnique({ where: { slug }, select: { id: true } })) {
    redirect("/admin/destinations/new?error=duplicate");
  }

  const country = await prisma.country.create({
    data: {
      name,
      slug,
      flag: formData.get("flag") as string || "🌍",
      tagline: formData.get("tagline") as string || "",
      tuition: formData.get("tuition") as string || "",
      intake: formData.get("intake") as string || "",
      language: formData.get("language") as string || "",
      workWhileStudying: formData.get("workWhileStudying") as string || "",
      postStudyWork: formData.get("postStudyWork") as string || "",
      scholarships: formData.get("scholarships") as string || "",
      visaPathway: formData.get("visaPathway") as string || "",
      image: formData.get("image") as string || "",
      accent: formData.get("accent") as string || "#000000",
      lat: formData.get("lat") ? parseFloat(formData.get("lat") as string) : null,
      lng: formData.get("lng") ? parseFloat(formData.get("lng") as string) : null,
      sortOrder: formData.get("sortOrder") ? parseInt(formData.get("sortOrder") as string) : 0,
      published: false, // The initial form only collects a name and a tagline.
    },
  });

  revalidatePath("/admin/destinations");
  revalidatePath("/admin/dashboard");
  return country;
}

export async function updateCountry(id: string, formData: FormData) {
  await assertAdmin();
  const image = String(formData.get("image") || "").trim();
  const previous = await prisma.country.findUniqueOrThrow({ where: { id }, select: { image: true, hero: { select: { id: true } } } });
  const country = await prisma.country.update({
    where: { id },
    data: {
      name: formData.get("name") as string,
      flag: formData.get("flag") as string,
      tagline: formData.get("tagline") as string,
      tuition: formData.get("tuition") as string,
      intake: formData.get("intake") as string,
      language: formData.get("language") as string,
      workWhileStudying: formData.get("workWhileStudying") as string,
      postStudyWork: formData.get("postStudyWork") as string,
      scholarships: formData.get("scholarships") as string,
      visaPathway: formData.get("visaPathway") as string,
      image,
      ...(previous.hero && previous.image !== image ? { hero: { update: { image } } } : {}),
      accent: formData.get("accent") as string,
      lat: formData.get("lat") ? parseFloat(formData.get("lat") as string) : null,
      lng: formData.get("lng") ? parseFloat(formData.get("lng") as string) : null,
      sortOrder: formData.get("sortOrder") ? parseInt(formData.get("sortOrder") as string) : 0,
      published: formData.get("published") === "true",
    },
  });

  refreshDestinations(country.slug);
}

export async function deleteCountry(id: string) {
  await assertAdmin();
  const country = await prisma.country.findUnique({ where: { id } });
  if (country) {
    await prisma.country.delete({ where: { id } });
    refreshDestinations(country.slug);
  }
}

function refreshDestinations(slug: string) {
  // The destination list also appears in site-wide navigation.
  revalidatePath("/", "layout");
  revalidatePath(`/country/${slug}`);
  revalidatePath("/sitemap.xml");
}

async function revalidateCountry(countryId: string) {
  const c = await prisma.country.findUnique({ where: { id: countryId } });
  revalidatePath(`/admin/destinations/${countryId}/edit`);
  if (c) {
    revalidatePath(`/country/${c.slug}`);
    revalidatePath("/");
  }
}

// Universities
export async function addUniversity(countryId: string, formData: FormData) {
  await assertAdmin();
  await prisma.university.create({
    data: {
      name: formData.get("name") as string,
      ranking: formData.get("ranking") as string || null,
      description: formData.get("description") as string || null,
      countryId,
    },
  });
  await revalidateCountry(countryId);
}

export async function deleteUniversity(id: string, countryId: string) {
  await assertAdmin();
  await prisma.university.delete({ where: { id, countryId } });
  await revalidateCountry(countryId);
}

// Scholarships
export async function addScholarship(countryId: string, formData: FormData) {
  await assertAdmin();
  await prisma.countryScholarship.create({
    data: {
      name: formData.get("name") as string,
      amount: formData.get("amount") as string || null,
      deadline: formData.get("deadline") as string || null,
      description: formData.get("description") as string || null,
      countryId,
    },
  });
  await revalidateCountry(countryId);
}

export async function deleteScholarship(id: string, countryId: string) {
  await assertAdmin();
  await prisma.countryScholarship.delete({ where: { id, countryId } });
  await revalidateCountry(countryId);
}

// FAQs
export async function addFAQ(countryId: string, formData: FormData) {
  await assertAdmin();
  await prisma.fAQ.create({
    data: {
      question: formData.get("question") as string,
      answer: formData.get("answer") as string,
      countryId,
    },
  });
  await revalidateCountry(countryId);
}

export async function deleteFAQ(id: string, countryId: string) {
  await assertAdmin();
  await prisma.fAQ.delete({ where: { id, countryId } });
  await revalidateCountry(countryId);
}

// Testimonials
export async function addTestimonial(countryId: string, formData: FormData) {
  await assertAdmin();
  const avatar = String(formData.get("avatar") || "").trim();
  const sourceUrl = (formData.get("sourceUrl") as string || "").trim();
  await prisma.testimonial.create({
    data: {
      studentName: formData.get("studentName") as string,
      quote: formData.get("quote") as string,
      avatar: isImageUrl(avatar) ? avatar : null,
      visaGranted: formData.get("visaGranted") === "on",
      sourceUrl: /^https?:\/\//.test(sourceUrl) ? sourceUrl : null,
      countryId,
    },
  });
  await revalidateCountry(countryId);
}

export async function setTestimonialVisaStatus(id: string, countryId: string, visaGranted: boolean) {
  await assertAdmin();
  await prisma.testimonial.updateMany({ where: { id, countryId }, data: { visaGranted } });
  await revalidateCountry(countryId);
}

export async function deleteTestimonial(id: string, countryId: string) {
  await assertAdmin();
  await prisma.testimonial.delete({ where: { id, countryId } });
  await revalidateCountry(countryId);
}

// Prisma generates fAQ for the FAQ model. Keep row operations scoped to their country.
export async function toggleVisibility(
  countryId: string,
  table: "university" | "countryScholarship" | "faq" | "testimonial",
  id: string,
  published: boolean,
) {
  await assertAdmin();
  const changes = { where: { id, countryId }, data: { published } };
  switch (table) {
    case "university": await prisma.university.update(changes); break;
    case "countryScholarship": await prisma.countryScholarship.update(changes); break;
    case "faq": await prisma.fAQ.update(changes); break;
    case "testimonial": await prisma.testimonial.update(changes); break;
    default: throw new Error("Invalid content type");
  }
  await revalidateCountry(countryId);
}

// Video testimonials
function videoFields(formData: FormData) {
  const field = (key: string) => String(formData.get(key) || "").trim();
  const videoUrl = field("videoUrl");
  const thumbnailUrl = field("thumbnailUrl");
  const photos = parsePhotos(field("photos"));
  const validMedia = isVideoUrl(videoUrl) && isImageUrl(thumbnailUrl) && photos.every(isImageUrl);
  return {
    name: field("name"),
    personType: field("personType") === "parent" ? "parent" : "student",
    country: field("country") || null,
    university: field("university") || null,
    result: field("result") || null,
    quote: field("quote") || null,
    videoUrl, thumbnailUrl,
    photos: JSON.stringify(photos),
    featured: field("featured") === "on",
    displayOrder: Number(field("displayOrder")) || 0,
    published: validMedia && field("published") === "on",
  };
}

function refreshVideos() {
  revalidatePath("/admin/video-testimonials");
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

export async function addVideoTestimonial(formData: FormData) {
  await assertAdmin();
  await prisma.videoTestimonial.create({ data: videoFields(formData) });
  refreshVideos();
}

export async function updateVideoTestimonial(id: string, formData: FormData) {
  await assertAdmin();
  await prisma.videoTestimonial.update({ where: { id }, data: videoFields(formData) });
  refreshVideos();
}

export async function deleteVideoTestimonial(id: string) {
  await assertAdmin();
  await prisma.videoTestimonial.delete({ where: { id } });
  refreshVideos();
}

export async function toggleVideoFeatured(id: string, featured: boolean) {
  await assertAdmin();
  await prisma.videoTestimonial.update({ where: { id }, data: { featured } });
  refreshVideos();
}

export async function moveVideoTestimonial(id: string, direction: -1 | 1) {
  await assertAdmin();
  await prisma.$transaction(async (db) => {
    const videos = await db.videoTestimonial.findMany({
      select: { id: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    const index = videos.findIndex(video => video.id === id);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= videos.length) return;
    [videos[index], videos[target]] = [videos[target], videos[index]];
    for (const [displayOrder, video] of videos.entries()) {
      await db.videoTestimonial.update({ where: { id: video.id }, data: { displayOrder } });
    }
  });
  refreshVideos();
}

export async function toggleVideoVisibility(id: string, published: boolean) {
  await assertAdmin();
  const video = await prisma.videoTestimonial.findUniqueOrThrow({ where: { id } });
  if (published && (!isVideoUrl(video.videoUrl) || !isImageUrl(video.thumbnailUrl) || !parsePhotos(video.photos).every(isImageUrl))) {
    redirect("/admin/video-testimonials/" + id + "/edit");
  }
  await prisma.videoTestimonial.update({ where: { id }, data: { published } });
  refreshVideos();
}
