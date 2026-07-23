import { NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Deletes a Cloudinary asset by public_id.
 *
 * Cloudinary's destroy endpoint requires a signed request, so this route
 * runs server-side only and uses CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET
 * (server-only env vars — do NOT prefix with NEXT_PUBLIC_).
 *
 * If those secrets aren't configured, the route responds with a clear
 * (non-500) error so callers can treat deletion as best-effort.
 */
export async function POST(request: Request) {
  try {
    const { publicId } = (await request.json()) as { publicId?: string };

    if (!publicId || typeof publicId !== "string") {
      return NextResponse.json({ error: "publicId is required" }, { status: 400 });
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json(
        {
          error:
            "Cloudinary deletion is not configured on the server. Set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.",
        },
        { status: 501 }
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);
    // Cloudinary signature: sha1 of sorted params + api_secret (no encoding).
    const paramsToSign = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

    const form = new URLSearchParams();
    form.append("public_id", publicId);
    form.append("timestamp", String(timestamp));
    form.append("api_key", apiKey);
    form.append("signature", signature);

    const cloudinaryRes = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
      }
    );

    const data = await cloudinaryRes.json();

    if (!cloudinaryRes.ok || (data.result !== "ok" && data.result !== "not found")) {
      return NextResponse.json(
        { error: data.error?.message || "Cloudinary failed to delete the asset." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, result: data.result });
  } catch (err) {
    console.error("Cloudinary delete route error:", err);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}