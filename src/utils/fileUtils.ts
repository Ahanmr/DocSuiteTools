import type { FileFormat } from '../types';

export const SUPPORTED_FORMATS = {
  pdf: ['application/pdf'],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  doc: ['application/msword'],
  pptx: ['application/vnd.openxmlformats-officedocument.presentationml.presentation'],
  ppt: ['application/vnd.ms-powerpoint'],
  png: ['image/png'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  gif: ['image/gif'],
  webp: ['image/webp'],
  bmp: ['image/bmp'],
  svg: ['image/svg+xml'],
  txt: ['text/plain'],
  rtf: ['application/rtf', 'text/rtf'],
};

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_FILES = 20;

export function getFileFormat(file: File): FileFormat | null {
  const mimeType = file.type;

  for (const [format, types] of Object.entries(SUPPORTED_FORMATS)) {
    if (types.includes(mimeType)) {
      return format as FileFormat;
    }
  }

  // Fallback to extension check
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (extension && extension in SUPPORTED_FORMATS) {
    return extension as FileFormat;
  }

  return null;
}

export function validateFile(file: File): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
    };
  }

  const format = getFileFormat(file);
  if (!format) {
    return {
      valid: false,
      error: 'Unsupported file format',
    };
  }

  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function generateFileId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function getFileIcon(format: FileFormat | null): string {
  if (!format) return 'File';

  const iconMap: Record<string, string> = {
    pdf: 'FileText',
    docx: 'FileText',
    doc: 'FileText',
    pptx: 'Presentation',
    ppt: 'Presentation',
    png: 'Image',
    jpg: 'Image',
    jpeg: 'Image',
    gif: 'Image',
    webp: 'Image',
    bmp: 'Image',
    svg: 'Image',
    txt: 'FileText',
    rtf: 'FileText',
  };

  return iconMap[format] || 'File';
}

export function canConvert(fromFormat: FileFormat, toFormat: FileFormat): boolean {
  const conversionMatrix: Record<string, string[]> = {
    pdf: ['docx', 'pptx', 'png', 'jpg', 'txt'],
    docx: ['pdf', 'pptx', 'png', 'jpg', 'txt', 'rtf'],
    doc: ['pdf', 'docx', 'txt'],
    pptx: ['pdf', 'png', 'jpg', 'docx'],
    ppt: ['pdf', 'pptx', 'png', 'jpg'],
    png: ['jpg', 'jpeg', 'webp', 'gif', 'pdf', 'docx', 'pptx'],
    jpg: ['png', 'webp', 'gif', 'pdf', 'docx', 'pptx'],
    jpeg: ['png', 'webp', 'gif', 'pdf', 'docx', 'pptx'],
    gif: ['png', 'jpg', 'webp', 'pdf'],
    webp: ['png', 'jpg', 'gif', 'pdf'],
  };

  return conversionMatrix[fromFormat]?.includes(toFormat) || false;
}

export function downloadFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
