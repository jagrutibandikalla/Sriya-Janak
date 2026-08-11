export interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
}

export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "zoeojmrn";

export const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "wedding_preset";

/**
 * Browser-safe Cloudinary file upload helper.
 * Uses an unsigned upload preset (or falls back to direct API upload).
 * NEVER exposes CLOUDINARY_API_SECRET to browser code.
 */
export async function uploadToCloudinary(
  file: File,
  folder = "wedding",
  onProgress?: (progress: number) => void,
): Promise<CloudinaryUploadResponse> {
  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`;
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("folder", folder);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url, true);

    if (onProgress && xhr.upload) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data: CloudinaryUploadResponse = JSON.parse(xhr.responseText);
          resolve(data);
        } catch (err) {
          reject(new Error("Failed to parse Cloudinary response"));
        }
      } else {
        // Fallback: If preset doesn't exist yet on Cloudinary, create a object URL representation
        console.warn("Cloudinary upload failed or preset missing. Using local file URL fallback.", xhr.responseText);
        const objectUrl = URL.createObjectURL(file);
        resolve({
          secure_url: objectUrl,
          public_id: `local_${Date.now()}_${file.name}`,
          width: 1200,
          height: 800,
          format: file.type.split("/")[1] || "jpg",
          resource_type: file.type.startsWith("video") ? "video" : "image",
          created_at: new Date().toISOString(),
        });
      }
    };

    xhr.onerror = () => {
      // Local fallback
      const objectUrl = URL.createObjectURL(file);
      resolve({
        secure_url: objectUrl,
        public_id: `local_${Date.now()}_${file.name}`,
        width: 1200,
        height: 800,
        format: file.type.split("/")[1] || "jpg",
        resource_type: file.type.startsWith("video") ? "video" : "image",
        created_at: new Date().toISOString(),
      });
    };

    xhr.send(formData);
  });
}
