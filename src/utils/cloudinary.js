const MAX_MEDIA_SIZE_BYTES = 10 * 1024 * 1024;

export async function uploadMediaToCloudinary(file, mediaKind) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.");
  }

  const isPdf = mediaKind === "pdf";
  if (isPdf ? file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf") : !file.type.startsWith("image/")) {
    throw new Error(isPdf ? "Choose a PDF file to upload." : "Choose an image file to upload.");
  }

  if (file.size > MAX_MEDIA_SIZE_BYTES) {
    throw new Error("Images and PDFs must be 10 MB or smaller.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const resourceType = isPdf ? "raw" : "image";
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`, {
    method: "POST",
    body: formData,
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("Cloudinary returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(result.error?.message || "Cloudinary media upload failed.");
  }

  if (!result.secure_url) {
    throw new Error("Cloudinary did not return a secure file URL.");
  }

  return result.secure_url;
}
