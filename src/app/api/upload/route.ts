import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { promises as fs } from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const formats = new Map([
  ["video/mp4", { type: "video", ext: "mp4", signature: "66747970", offset: 4 }],
  ["video/quicktime", { type: "video", ext: "mov", signature: "66747970", offset: 4 }],
  ["video/webm", { type: "video", ext: "webm", signature: "1a45dfa3", offset: 0 }],
  ["image/jpeg", { type: "photo", ext: "jpg", signature: "ffd8ff", offset: 0 }],
  ["image/png", { type: "photo", ext: "png", signature: "89504e470d0a1a0a", offset: 0 }],
  ["image/gif", { type: "photo", ext: "gif", signature: "47494638", offset: 0 }],
  ["image/webp", { type: "photo", ext: "webp", signature: "57454250", offset: 8 }],
]);

export async function POST(req: NextRequest) {
  const token = await requireAdmin();
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (req.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Open the admin site to upload media." }, { status: 403 });
  }
  if (Number(req.headers.get("content-length")) > MAX_FILE_SIZE + 1024 * 1024) {
    return NextResponse.json({ error: "Choose a file under 50 MB." }, { status: 413 });
  }
  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");
  if (!(file instanceof File) || !file.size) {
    return NextResponse.json({ error: "Choose a non-empty file." }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "Choose a file under 50 MB." }, { status: 413 });
  }
  const format = formats.get(file.type);
  if (!format || format.type !== (formData?.get("type") ?? "video")) {
    return NextResponse.json({ error: "Unsupported format for this field." }, { status: 400 });
  }

  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const header = Buffer.from(format.signature, "hex");
    if (bytes.length < 16 || !bytes.subarray(format.offset, format.offset + header.length).equals(header)) {
      return NextResponse.json({ error: "The file contents do not match its format." }, { status: 400 });
    }
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${crypto.randomUUID()}.${format.ext}`;
    const filepath = path.join(UPLOAD_DIR, filename);
    await fs.writeFile(filepath, bytes, { flag: "wx" });

    const url = `/uploads/${filename}`;

    return NextResponse.json({ url, filename, size: file.size, type: file.type });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
