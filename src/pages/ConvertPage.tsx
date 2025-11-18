import { useState } from 'react';
import { FileUpload } from '../components/upload/FileUpload';
import { FileList } from '../components/upload/FileList';
import { useFiles } from '../context/FileContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ArrowRight, Download } from 'lucide-react';
import type { FileFormat } from '../types';
import { pdfToImages, imagesToPDF } from '../lib/pdf/pdfConverter';
import { convertImageFormat } from '../lib/image/imageProcessor';
import { downloadFile } from '../utils/fileUtils';

const formatOptions: { value: FileFormat; label: string }[] = [
  { value: 'pdf', label: 'PDF' },
  { value: 'png', label: 'PNG Image' },
  { value: 'jpg', label: 'JPG Image' },
  { value: 'webp', label: 'WebP Image' },
];

export function ConvertPage() {
  const { files, processingStatus, setProcessingStatus } = useFiles();
  const [targetFormat, setTargetFormat] = useState<FileFormat>('pdf');
  const [quality, setQuality] = useState<string>('high');
  const [resultBlobs, setResultBlobs] = useState<Blob[]>([]);

  const qualityMap: Record<string, number> = {
    low: 0.6,
    medium: 0.75,
    high: 0.9,
    original: 1.0,
  };

  const handleConvert = async () => {
    if (files.length === 0) return;

    setProcessingStatus({ status: 'processing', progress: 0 });
    const results: Blob[] = [];

    try {
      // Check if converting images to PDF
      const allImages = files.every(
        (f) => f.type.includes('png') || f.type.includes('jpg') || f.type.includes('jpeg') || f.type.includes('webp')
      );

      if (allImages && targetFormat === 'pdf') {
        // Convert all images to a single PDF
        setProcessingStatus({ status: 'processing', progress: 30 });
        const fileObjects = files.map((f) => f.file);
        const pdfBlob = await imagesToPDF(fileObjects);
        results.push(pdfBlob);
        setProcessingStatus({ status: 'processing', progress: 100 });
      } else {
        // Convert each file individually
        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          // PDF to images
          if (file.type === 'pdf' && (targetFormat === 'png' || targetFormat === 'jpg')) {
            setProcessingStatus({
              status: 'processing',
              progress: Math.round((i / files.length) * 50),
            });

            const images = await pdfToImages(file.file, {
              format: targetFormat,
              scale: qualityMap[quality] * 2,
              quality: qualityMap[quality],
            });

            results.push(...images);
          }
          // Image format conversion
          else if (
            (file.type.includes('png') || file.type.includes('jpg') || file.type.includes('jpeg') || file.type.includes('webp')) &&
            (targetFormat === 'png' || targetFormat === 'jpg' || targetFormat === 'webp')
          ) {
            const convertedImage = await convertImageFormat(file.file, targetFormat);
            results.push(convertedImage);
          }
          // PDF to PDF (just copy)
          else if (file.type === 'pdf' && targetFormat === 'pdf') {
            results.push(file.file);
          }

          setProcessingStatus({
            status: 'processing',
            progress: Math.round(((i + 1) / files.length) * 100),
          });
        }
      }

      setResultBlobs(results);
      setProcessingStatus({ status: 'complete', progress: 100 });
    } catch (error) {
      console.error('Conversion failed:', error);
      setProcessingStatus({
        status: 'error',
        progress: 0,
        error: 'Conversion failed. Please check your files and try again.',
      });
    }
  };

  const handleDownload = () => {
    if (resultBlobs.length === 0) return;

    resultBlobs.forEach((blob, index) => {
      let filename = '';
      let extension = '';

      if (targetFormat === 'pdf') {
        extension = 'pdf';
        filename = files.length > 1 ? `converted-document.pdf` : `converted-${files[0].name.split('.')[0]}.pdf`;
      } else {
        extension = targetFormat;
        if (resultBlobs.length > 1) {
          filename = `converted-page-${index + 1}.${extension}`;
        } else {
          filename = `converted-${files[0].name.split('.')[0]}.${extension}`;
        }
      }

      downloadFile(blob, filename);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Convert Documents
          </h1>
          <p className="text-lg text-gray-600">
            Convert your documents between PDF and image formats
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                1. Upload Files
              </h2>
              <FileUpload />
            </Card>

            {files.length > 0 && (
              <div>
                <FileList />
              </div>
            )}
          </div>

          {/* Conversion Options */}
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                2. Choose Output Format
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Format
                  </label>
                  <select
                    value={targetFormat}
                    onChange={(e) => setTargetFormat(e.target.value as FileFormat)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {formatOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quality
                  </label>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="low">Low (Smaller file size)</option>
                    <option value="medium">Medium (Balanced)</option>
                    <option value="high">High (Best quality)</option>
                    <option value="original">Original (No compression)</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                3. Convert
              </h2>

              <Button
                onClick={handleConvert}
                disabled={files.length === 0 || processingStatus.status === 'processing'}
                loading={processingStatus.status === 'processing'}
                className="w-full"
                size="lg"
              >
                {processingStatus.status === 'processing' ? (
                  <>Converting... {processingStatus.progress}%</>
                ) : (
                  <>
                    Convert Files
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>

              {processingStatus.status === 'complete' && (
                <div className="mt-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
                    <p className="text-sm text-green-800">
                      ✓ Conversion complete! {resultBlobs.length} file{resultBlobs.length !== 1 ? 's' : ''} ready to download.
                    </p>
                  </div>
                  <Button
                    onClick={handleDownload}
                    variant="secondary"
                    className="w-full"
                    size="lg"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Converted Files
                  </Button>
                </div>
              )}

              {processingStatus.status === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {processingStatus.error || 'Conversion failed. Please try again.'}
                </div>
              )}
            </Card>

            {/* Info Card */}
            <Card className="bg-blue-50 border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                Supported Conversions
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• PDF → PNG/JPG (Each page becomes an image)</li>
                <li>• PNG/JPG → PDF (Combine images into PDF)</li>
                <li>• Image format conversions (PNG ↔ JPG ↔ WebP)</li>
                <li>• Maintain quality with selectable compression</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
