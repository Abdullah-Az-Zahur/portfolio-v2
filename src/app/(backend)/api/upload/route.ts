import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import cloudinary from "@/lib/cloudinary/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const contentLength = Number(request.headers.get("content-length"));
  if (contentLength > 5 * 1024 * 1024 + 64 * 1024) {
    return NextResponse.json(
      { message: "Upload requests must be 5 MB or smaller." },
      { status: 413 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { message: "Upload a valid multipart form." },
      { status: 400 },
    );
  }

  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { message: "Please upload an image file." },
      { status: 400 },
    );
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json(
      { message: "Images must be 5 MB or smaller." },
      { status: 400 },
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const contentType = getImageContentType(buffer);
    if (!contentType || contentType !== file.type) {
      return NextResponse.json(
        { message: "Upload a valid PNG, JPEG, or WebP image." },
        { status: 400 },
      );
    }

    const result = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const upload = cloudinary.uploader.upload_stream(
          { folder: "portfolio-v2/projects", resource_type: "image" },
          (error, value) => {
            if (error || !value) {
              reject(error ?? new Error("Cloudinary upload failed."));
              return;
            }
            resolve(value);
          },
        );
        upload.end(buffer);
      },
    );

    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Failed to upload project image", error);
    return NextResponse.json(
      { message: "Unable to upload image." },
      { status: 500 },
    );
  }
}

function getImageContentType(buffer: Buffer) {
  if (
    buffer.length >= 8 &&
    buffer
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return "image/png";
  }

  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}
