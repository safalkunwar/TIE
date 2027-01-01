// Shared checks for editor fields and saved media.
function mediaPath(value: string) {
  if (!value.trim() || /[\s\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function isVideoUrl(value: string) {
  return mediaPath(value) && /\.(mp4|webm|mov)$/i.test(value.split(/[?#]/, 1)[0]);
}

export function isImageUrl(value: string) {
  return mediaPath(value) && (value.startsWith("/") ||
    /^https:\/\/(images\.pexels\.com|images\.unsplash\.com|plus\.unsplash\.com|scontent\.fpkr1-1\.fna\.fbcdn\.net|scontent\.fna\.fbcdn\.net)\//i.test(value));
}

export function parsePhotos(value: string | null) {
  if (!value || value === "[]") return [];
  let photos: unknown = value.split(",");
  if (value.trim().startsWith("[")) {
    try { photos = JSON.parse(value); } catch { return []; }
  }
  return Array.isArray(photos) ? photos.filter((url): url is string => typeof url === "string")
    .map(url => url.trim()).filter(url => !!url && url !== "[]") : [];
}
