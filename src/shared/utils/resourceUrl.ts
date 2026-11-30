const MAX_RESOURCE_URL_LENGTH = 2048;

export function isSafeResourceUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > MAX_RESOURCE_URL_LENGTH) {
    return false;
  }
  if (!value.trim()) return true;

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function getGoogleDrivePreviewUrl(value: string) {
  if (!isSafeResourceUrl(value) || !value.trim()) return null;

  const url = new URL(value);
  if (url.hostname !== "drive.google.com") return null;

  url.pathname = url.pathname.replace(/\/view\/?$/, "/preview");
  url.search = "";
  url.hash = "";
  return url.toString();
}
