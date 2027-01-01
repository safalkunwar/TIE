import type { MetadataRoute } from "next";
import prisma from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const countries = await prisma.country.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });
  const site = SITE_URL;
  return [
    ...["", "/services", "/test-prep", "/book"].map(path => ({ url: site + path })),
    ...countries.map(({slug, updatedAt}) => ({ url: site + "/country/" + slug, lastModified: updatedAt })),
  ];
}
