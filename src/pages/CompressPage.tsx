import { useState } from 'react';
import { FileUpload } from '../components/upload/FileUpload';
import { FileList } from '../components/upload/FileList';
import { useFiles } from '../context/FileContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Archive, Download } from 'lucide-react';
import { compressPDF } from '../lib/pdf/pdfConverter';
import { compressImage } from '../lib/image/imageProcessor';
import { downloadFile, formatFileSize } from '../utils/fileUtils';

export function CompressPage() {
  const { files, processingStatus, setProcessingStatus } = useFiles();
  const [compressionLevel, setCompressionLevel] = useState<number>(0.7);
  const [resultBlobs, setResultBlobs] = useState<Array<{ blob: Blob; originalSize: number }>>([]);

  const handleCompress = async () => {
    if (files.length === 0) return;

    setProcessingStatus({ status: 'processing', progress: 0 });
    const results: Array<{ blob: Blob; originalSize: number }> = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i].file;
        let result: Blob;

        if (file.type === 'application/pdf') {
          result = await compressPDF(file, compressionLevel);
        } else if (file.type.startsWith('image/')) {
          result = await compressImage(file, compressionLevel);
        } else {
          result = file;
        }

        results.push({
          blob: result,
          originalSize: file.size,
        });

        setProcessingStatus({
          status: 'processing',
          progress: Math.round(((i + 1) / files.length) * 100),
        });
      }

      setResultBlobs(results);
      setProcessingStatus({ status: 'complete', progress: 100 });
    } catch (error) {
      console.error('Compression failed:', error);
      setProcessingStatus({
        status: 'error',
        progress: 0,
        error: 'Failed to compress files. Please try again.',
      });
    }
  };

  const handleDownload = () => {
    resultBlobs.forEach((result, index) => {
      const file = files[index];
      const filename = `compressed-${file.name}`;
      downloadFile(result.blob, filename);
    });
  };

  const totalSavings = resultBlobs.reduce((acc, result) => {
    return acc + (result.originalSize - result.blob.size);
  }, 0);

  const totalOriginalSize = resultBlobs.reduce((acc, result) => {
    return acc + result.originalSize;
  }, 0);

  const compressionPercentage = totalOriginalSize > 0
    ? Math.round((totalSavings / totalOriginalSize) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-lg">
              <Archive className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Compress Files</h1>
          </div>
          <p className="text-lg text-gray-600">
            Reduce file size while maintaining quality for PDFs and images
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                2. Compression Settings
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Compression Level
                  </label>
                  <select
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value={0.9}>Low (90% quality) - Minimal compression</option>
                    <option value={0.75}>Medium (75% quality) - Balanced</option>
                    <option value={0.6}>High (60% quality) - Maximum compression</option>
                    <option value={0.5}>Very High (50% quality) - Aggressive</option>
                  </select>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Tip:</strong> Start with medium compression. You can always compress more if needed.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                3. Compress
              </h2>

              <Button
                onClick={handleCompress}
                disabled={files.length === 0 || processingStatus.status === 'processing'}
                loading={processingStatus.status === 'processing'}
                className="w-full"
                size="lg"
              >
                {processingStatus.status === 'processing' ? (
                  <>Compressing... {processingStatus.progress}%</>
                ) : (
                  <>
                    <Archive className="mr-2 h-5 w-5" />
                    Compress {files.length} File{files.length !== 1 ? 's' : ''}
                  </>
                )}
              </Button>

              {processingStatus.status === 'complete' && resultBlobs.length > 0 && (
                <div className="mt-4 space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm font-medium text-green-900 mb-2">
                      Compression Complete!
                    </p>
                    <div className="text-sm text-green-800 space-y-1">
                      <p>Original size: {formatFileSize(totalOriginalSize)}</p>
                      <p>Compressed size: {formatFileSize(totalOriginalSize - totalSavings)}</p>
                      <p className="font-semibold">
                        Saved: {formatFileSize(totalSavings)} ({compressionPercentage}% reduction)
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={handleDownload}
                    variant="secondary"
                    className="w-full"
                    size="lg"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Compressed Files
                  </Button>
                </div>
              )}

              {processingStatus.status === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {processingStatus.error}
                </div>
              )}
            </Card>

            <Card className="bg-green-50 border-green-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                About Compression
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Reduces file size for faster sharing and storage</li>
                <li>• PDFs: Optimizes images and removes redundant data</li>
                <li>• Images: Adjusts quality while preserving appearance</li>
                <li>• Files under 1MB may not compress significantly</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
