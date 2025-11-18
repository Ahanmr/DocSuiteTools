export interface UploadedFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  preview?: string;
  uploadedAt: Date;
}

export type FileFormat =
  | 'pdf'
  | 'docx'
  | 'doc'
  | 'pptx'
  | 'ppt'
  | 'png'
  | 'jpg'
  | 'jpeg'
  | 'gif'
  | 'webp'
  | 'bmp'
  | 'svg'
  | 'txt'
  | 'rtf';

export type ConversionQuality = 'low' | 'medium' | 'high' | 'original';

export type CompressionLevel = 'low' | 'medium' | 'high' | 'custom';

export interface ConversionOptions {
  targetFormat: FileFormat;
  quality?: ConversionQuality;
  pages?: number[];
}

export interface PDFCombineOptions {
  fileIds: string[];
  addPageNumbers?: boolean;
  compressionLevel?: CompressionLevel;
}

export interface PDFSplitOptions {
  fileId: string;
  mode: 'range' | 'individual' | 'size' | 'pages';
  ranges?: Array<{ start: number; end: number }>;
  maxSize?: number;
  pagesPerDocument?: number;
}

export interface PDFCompressOptions {
  compressionLevel: CompressionLevel;
  customQuality?: number;
}

export interface ImageEditOptions {
  resize?: {
    width?: number;
    height?: number;
    percentage?: number;
  };
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  rotate?: number;
  flip?: 'horizontal' | 'vertical';
  filter?: 'grayscale' | 'sepia' | 'blur' | 'sharpen' | 'none';
}

export interface WatermarkOptions {
  type: 'text' | 'image';
  content: string;
  position: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  opacity: number;
  rotation?: number;
}

export interface ProcessingStatus {
  status: 'idle' | 'processing' | 'complete' | 'error';
  progress: number;
  message?: string;
  error?: string;
  resultUrl?: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}
