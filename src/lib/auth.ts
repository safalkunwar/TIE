import { cookies } from "next/headers";
import { validSession } from "./session";

export async function requireAdmin() {
  return validSession((await cookies()).get("admin_token")?.value);
}

export async function assertAdmin() {
  if (!(await requireAdmin())) throw new Error("Admin sign-in required");
}
