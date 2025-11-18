import imageCompression from 'browser-image-compression';

export interface ImageResizeOptions {
  width?: number;
  height?: number;
  maintainAspectRatio?: boolean;
  quality?: number;
}

export interface ImageCropOptions {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageFilterOptions {
  filter: 'grayscale' | 'sepia' | 'blur' | 'sharpen' | 'brightness' | 'contrast' | 'none';
  intensity?: number;
}

export async function resizeImage(
  file: File,
  options: ImageResizeOptions
): Promise<Blob> {
  const { width, height, maintainAspectRatio = true, quality = 0.92 } = options;

  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  let targetWidth = width || img.width;
  let targetHeight = height || img.height;

  if (maintainAspectRatio && width && height) {
    const aspectRatio = img.width / img.height;
    if (width / height > aspectRatio) {
      targetWidth = height * aspectRatio;
    } else {
      targetHeight = width / aspectRatio;
    }
  }

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob!),
      file.type,
      quality
    );
  });
}

export async function cropImage(
  file: File,
  options: ImageCropOptions
): Promise<Blob> {
  const { x, y, width, height } = options;

  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  canvas.width = width;
  canvas.height = height;

  ctx.drawImage(img, x, y, width, height, 0, 0, width, height);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), file.type, 0.92);
  });
}

export async function rotateImage(file: File, degrees: number): Promise<Blob> {
  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  const radians = (degrees * Math.PI) / 180;
  const sin = Math.abs(Math.sin(radians));
  const cos = Math.abs(Math.cos(radians));

  canvas.width = img.width * cos + img.height * sin;
  canvas.height = img.width * sin + img.height * cos;

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(radians);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), file.type, 0.92);
  });
}

export async function flipImage(
  file: File,
  direction: 'horizontal' | 'vertical'
): Promise<Blob> {
  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  canvas.width = img.width;
  canvas.height = img.height;

  ctx.save();

  if (direction === 'horizontal') {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(0, canvas.height);
    ctx.scale(1, -1);
  }

  ctx.drawImage(img, 0, 0);
  ctx.restore();

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), file.type, 0.92);
  });
}

export async function applyFilter(
  file: File,
  options: ImageFilterOptions
): Promise<Blob> {
  const { filter, intensity = 1 } = options;

  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  canvas.width = img.width;
  canvas.height = img.height;

  ctx.drawImage(img, 0, 0);

  if (filter === 'grayscale') {
    ctx.filter = `grayscale(${intensity * 100}%)`;
  } else if (filter === 'sepia') {
    ctx.filter = `sepia(${intensity * 100}%)`;
  } else if (filter === 'blur') {
    ctx.filter = `blur(${intensity * 5}px)`;
  } else if (filter === 'brightness') {
    ctx.filter = `brightness(${intensity * 100}%)`;
  } else if (filter === 'contrast') {
    ctx.filter = `contrast(${intensity * 100}%)`;
  }

  // Redraw with filter
  ctx.globalAlpha = 1;
  ctx.drawImage(canvas, 0, 0);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), file.type, 0.92);
  });
}

export async function compressImage(
  file: File,
  quality: number = 0.8
): Promise<Blob> {
  const options = {
    maxSizeMB: 10,
    maxWidthOrHeight: 4096,
    useWebWorker: true,
    quality: quality,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return compressedFile;
  } catch (error) {
    console.error('Compression failed:', error);
    return file;
  }
}

export async function convertImageFormat(
  file: File,
  targetFormat: 'png' | 'jpg' | 'webp'
): Promise<Blob> {
  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  canvas.width = img.width;
  canvas.height = img.height;

  // For JPG, fill with white background (no transparency)
  if (targetFormat === 'jpg') {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(img, 0, 0);

  const mimeType = {
    png: 'image/png',
    jpg: 'image/jpeg',
    webp: 'image/webp',
  }[targetFormat];

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), mimeType, 0.92);
  });
}

export async function batchProcessImages(
  files: File[],
  processor: (file: File) => Promise<Blob>
): Promise<Blob[]> {
  const results: Blob[] = [];

  for (const file of files) {
    const result = await processor(file);
    results.push(result);
  }

  return results;
}

export async function getImageDimensions(file: File): Promise<{
  width: number;
  height: number;
}> {
  const img = await createImageBitmap(file);
  return {
    width: img.width,
    height: img.height,
  };
}
