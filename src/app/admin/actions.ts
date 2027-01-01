"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";
import { adminSecret, issueSession, sessionSeconds } from "@/lib/session";

const digest = (value: string) => createHash("sha256").update(value).digest();

export async function loginAdmin(formData: FormData) {
  const password = formData.get("password");
  const secret = adminSecret();
  if (!secret || typeof password !== "string" || !timingSafeEqual(digest(password), digest(secret))) {
    return { error: "Sign-in failed. Check your password or contact the site administrator." };
  }
  (await cookies()).set("admin_token", await issueSession(secret), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    maxAge: sessionSeconds, path: "/",
  });
  redirect("/admin/dashboard");
}

export async function logoutAdmin() {
  (await cookies()).delete("admin_token");
  redirect("/admin");
}
