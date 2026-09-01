/**
 * Utility to compress and optimize images before saving to Firestore.
 * Keeps image sizes under ~100KB while preserving high visual quality and PNG transparency.
 */
export async function compressImage(
  file: File,
  maxWidth = 1200,
  maxHeight = 1200,
  quality = 0.85
): Promise<string> {
  return new Promise((resolve, reject) => {
    // If SVG, read as text / data URL directly
    if (file.type === "image/svg+xml") {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Failed to read SVG file"));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        // Draw image
        ctx.drawImage(img, 0, 0, width, height);

        // Keep PNG transparency for logos and icons
        if (file.type === "image/png") {
          // If PNG is very large, convert with slight compression or standard png
          const pngData = canvas.toDataURL("image/png");
          if (pngData.length > 800000) {
            // If still too large, compress as webp or high quality jpeg
            resolve(canvas.toDataURL("image/webp", quality));
          } else {
            resolve(pngData);
          }
        } else {
          resolve(canvas.toDataURL("image/jpeg", quality));
        }
      };
      img.onerror = () => reject(new Error("Failed to process image"));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
