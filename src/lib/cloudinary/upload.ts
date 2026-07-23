import {
  CLOUDINARY_UPLOAD_PRESET,
  CLOUDINARY_UPLOAD_URL,
  assertCloudinaryConfigured,
} from "./config";

/** Shape of the data we keep after a successful Cloudinary upload. */
export interface CloudinaryUploadResult {
  /** Public, CDN-served HTTPS URL — this is what gets rendered in <Image>. */
  url: string;
  /** Cloudinary asset identifier — required later to delete the asset. */
  publicId: string;
}

/** Raw shape of Cloudinary's unsigned upload API response (only fields we use). */
interface CloudinaryUploadApiResponse {
  secure_url?: string;
  public_id?: string;
  error?: { message?: string };
}

/**
 * Upload a file to Cloudinary using an unsigned upload preset.
 * @param file    The File/Blob to upload.
 * @param folder  Cloudinary folder, e.g. "banners", "gallery", "brand".
 * @returns       The secure URL and public_id to persist in Firestore.
 */
export async function uploadImageToCloudinary(
  file: File,
  folder: string
): Promise<CloudinaryUploadResult> {
  assertCloudinaryConfigured();

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  if (folder) formData.append("folder", folder);

  let response: Response;
  try {
    response = await fetch(CLOUDINARY_UPLOAD_URL, {
      method: "POST",
      body: formData,
    });
  } catch (err) {
    console.error("Cloudinary upload network error:", err);
    throw new Error("Could not reach Cloudinary. Check your connection and try again.");
  }

  let data: CloudinaryUploadApiResponse;
  try {
    data = (await response.json()) as CloudinaryUploadApiResponse;
  } catch (err) {
    console.error("Cloudinary upload: invalid JSON response:", err);
    throw new Error("Cloudinary returned an unexpected response.");
  }

  if (!response.ok || !data.secure_url || !data.public_id) {
    console.error("Cloudinary upload failed:", data);
    throw new Error(data.error?.message || "Image upload to Cloudinary failed.");
  }

  return { url: data.secure_url, publicId: data.public_id };
}