const REMOVEBG_API_URL = 'https://api.remove.bg/v1.0/removebg';

export async function removeBackground(imageFile: File): Promise<Blob> {
  const formData = new FormData();
  formData.append('image_file', imageFile);
  formData.append('size', 'auto');

  const apiKey = import.meta.env.VITE_REMOVEBG_API_KEY;

  if (!apiKey) {
    throw new Error('Remove.bg API key is not configured. Please add VITE_REMOVEBG_API_KEY to your .env file.');
  }

  const response = await fetch(REMOVEBG_API_URL, {
    method: 'POST',
    headers: {
      'X-Api-Key': apiKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    if (errorData?.errors?.[0]?.title) {
      throw new Error(errorData.errors[0].title);
    }
    throw new Error('Failed to remove background. Please try again with better lighting.');
  }

  return response.blob();
}

export function processToPassportSpec(noBgBlob: Blob): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(noBgBlob);

    img.onload = () => {
      const targetWidth = 900;
      const targetHeight = 1200;

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Canvas not supported'));
        return;
      }

      // White background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      // Calculate face area — assume face is in the center of the original image
      // We want the face to take up ~70-80% of the frame height
      const imgAspect = img.width / img.height;
      const targetAspect = targetWidth / targetHeight;

      let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

      if (imgAspect > targetAspect) {
        // Image is wider than target — fit height, center horizontally
        drawHeight = targetHeight;
        drawWidth = targetHeight * imgAspect;
        offsetX = (targetWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        // Image is taller than target — fit width, crop from top (keep face area)
        drawWidth = targetWidth;
        drawHeight = targetWidth / imgAspect;
        offsetX = 0;
        // Offset from top to keep face centered — crop bottom
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create processed image'));
          }
        },
        'image/jpeg',
        0.95
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load processed image'));
    };

    img.src = url;
  });
}

export function generatePhotoCode(): string {
  const digits = () => Math.floor(100 + Math.random() * 900);
  return `${digits()}-${digits()}-${digits()}`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
