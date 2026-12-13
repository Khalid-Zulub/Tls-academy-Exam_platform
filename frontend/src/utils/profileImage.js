// Turns a picked image file into a small square JPEG data URL, so profile
// photos stay a few KB in the database instead of several MB.

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB before resizing
const OUTPUT_SIZE = 256; // px, square
const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export const PROFILE_IMAGE_ACCEPT = ACCEPTED_TYPES.join(',');

const loadImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read this image'));
    };
    img.src = url;
  });

export const fileToProfileImage = async (file) => {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    throw new Error('Please choose a PNG, JPEG or WebP image');
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Image must be smaller than 10 MB');
  }

  const img = await loadImage(file);

  // Center-crop to a square, then scale down
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - side) / 2;
  const sy = (img.naturalHeight - side) / 2;
  const size = Math.min(OUTPUT_SIZE, side);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff'; // transparent PNGs get a white background
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

  return canvas.toDataURL('image/jpeg', 0.85);
};
