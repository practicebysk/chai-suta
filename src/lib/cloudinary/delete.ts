/**
 * Deleting a Cloudinary asset requires a *signed* request (API key + API
 * secret), which must never be exposed to the browser. So the client just
 * calls our own server route (`/api/cloudinary/delete`), which holds the
 * secret and performs the signed call to Cloudinary's Admin API.
 *
 * This function is intentionally "best effort": if it fails (missing
 * server credentials, asset already deleted, network hiccup, etc.) it logs
 * a warning instead of throwing, so a failed image cleanup never blocks a
 * Firestore delete that already succeeded.
 */
export async function deleteImageFromCloudinary(publicId?: string | null): Promise<void> {
  if (!publicId) return;

  try {
    const res = await fetch("/api/cloudinary/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      console.warn("Cloudinary delete failed:", body?.error ?? res.statusText);
    }
  } catch (err) {
    // Non-fatal — the Firestore record is already gone; the orphaned
    // Cloudinary asset can be cleaned up later if needed.
    console.warn("Cloudinary delete request failed:", err);
  }
}