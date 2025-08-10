/* Image utilities */

/**
 * Resizes an image to the specified dimensions.
 * @param image - The image object.
 * @param width - The desired width.
 * @param height - The desired height.
 * @returns A promise resolving to the resized image.
 */
export function resizeImage(image: HTMLImageElement, width: number, height: number): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Failed to get canvas context'));
      return;
    }
    ctx.drawImage(image, 0, 0, width, height);
    resolve(canvas);
  });
}

/**
 * Converts an image to a base64 string.
 * @param image - The image object.
 * @returns A promise resolving to the base64 string.
 */
export function imageToBase64(image: HTMLImageElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Failed to get canvas context'));
      return;
    }
    ctx.drawImage(image, 0, 0);
    resolve(canvas.toDataURL('image/png'));
  });
}