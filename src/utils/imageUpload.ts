/**
 * Reads an uploaded image file and compresses it to a clean JPEG data URL
 * so custom user portraits and photography persist reliably in localStorage.
 */
export async function readAndCompressImage(
  file: File,
  maxDimension = 1600,
  quality = 0.84
): Promise<{ dataUrl: string; orientation: 'landscape' | 'portrait' | 'wide' }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPEG, PNG, or WebP).');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the selected file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error('Could not decode the selected image.'));
    element.src = rawDataUrl;
  });

  const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const orientation: 'landscape' | 'portrait' | 'wide' =
    ratio >= 1.55 ? 'wide' : ratio < 0.9 ? 'portrait' : 'landscape';

  const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { dataUrl: rawDataUrl, orientation };
  }

  ctx.drawImage(img, 0, 0, width, height);
  const compressed = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl: compressed, orientation };
}
