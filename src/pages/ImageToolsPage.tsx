import { useState } from 'react';
import { FileUpload } from '../components/upload/FileUpload';
import { FileList } from '../components/upload/FileList';
import { useFiles } from '../context/FileContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Image as ImageIcon, Download, Wand2 } from 'lucide-react';
import {
  resizeImage,
  rotateImage,
  flipImage,
  applyFilter,
  convertImageFormat,
  compressImage,
} from '../lib/image/imageProcessor';
import { downloadFile } from '../utils/fileUtils';

type Operation = 'resize' | 'rotate' | 'flip' | 'filter' | 'convert' | 'compress';

export function ImageToolsPage() {
  const { files, processingStatus, setProcessingStatus } = useFiles();
  const [operation, setOperation] = useState<Operation>('resize');
  const [resultBlobs, setResultBlobs] = useState<Blob[]>([]);

  // Resize options
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [maintainAspect, setMaintainAspect] = useState(true);

  // Rotate options
  const [rotation, setRotation] = useState<number>(90);

  // Flip options
  const [flipDirection, setFlipDirection] = useState<'horizontal' | 'vertical'>('horizontal');

  // Filter options
  const [filter, setFilter] = useState<string>('grayscale');
  const [filterIntensity, setFilterIntensity] = useState<number>(1);

  // Convert options
  const [targetFormat, setTargetFormat] = useState<'png' | 'jpg' | 'webp'>('png');

  // Compress options
  const [compressionQuality, setCompressionQuality] = useState<number>(0.8);

  const imageFiles = files.filter((f) => f.type.includes('png') || f.type.includes('jpg') || f.type.includes('jpeg') || f.type.includes('gif') || f.type.includes('webp'));

  const handleProcess = async () => {
    if (imageFiles.length === 0) return;

    setProcessingStatus({ status: 'processing', progress: 0 });
    const results: Blob[] = [];

    try {
      for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i].file;
        let result: Blob;

        switch (operation) {
          case 'resize':
            result = await resizeImage(file, {
              width,
              height,
              maintainAspectRatio: maintainAspect,
            });
            break;
          case 'rotate':
            result = await rotateImage(file, rotation);
            break;
          case 'flip':
            result = await flipImage(file, flipDirection);
            break;
          case 'filter':
            result = await applyFilter(file, {
              filter: filter as any,
              intensity: filterIntensity,
            });
            break;
          case 'convert':
            result = await convertImageFormat(file, targetFormat);
            break;
          case 'compress':
            result = await compressImage(file, compressionQuality);
            break;
          default:
            result = file;
        }

        results.push(result);
        setProcessingStatus({
          status: 'processing',
          progress: Math.round(((i + 1) / imageFiles.length) * 100),
        });
      }

      setResultBlobs(results);
      setProcessingStatus({ status: 'complete', progress: 100 });
    } catch (error) {
      console.error('Image processing failed:', error);
      setProcessingStatus({
        status: 'error',
        progress: 0,
        error: 'Failed to process images. Please try again.',
      });
    }
  };

  const handleDownload = () => {
    resultBlobs.forEach((blob, index) => {
      const filename = `processed-image-${index + 1}.${targetFormat}`;
      downloadFile(blob, filename);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-3 rounded-lg">
              <ImageIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Image Tools</h1>
          </div>
          <p className="text-lg text-gray-600">
            Resize, rotate, filter, compress, and convert your images
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                1. Upload Images
              </h2>
              <FileUpload />
            </Card>

            {imageFiles.length > 0 && (
              <div>
                <FileList />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <div className="flex items-center space-x-2 mb-4">
                <Wand2 className="h-5 w-5 text-gray-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  2. Choose Operation
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Operation
                  </label>
                  <select
                    value={operation}
                    onChange={(e) => setOperation(e.target.value as Operation)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="resize">Resize</option>
                    <option value="rotate">Rotate</option>
                    <option value="flip">Flip</option>
                    <option value="filter">Apply Filter</option>
                    <option value="convert">Convert Format</option>
                    <option value="compress">Compress</option>
                  </select>
                </div>

                {operation === 'resize' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Width (px)
                        </label>
                        <input
                          type="number"
                          value={width}
                          onChange={(e) => setWidth(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Height (px)
                        </label>
                        <input
                          type="number"
                          value={height}
                          onChange={(e) => setHeight(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={maintainAspect}
                        onChange={(e) => setMaintainAspect(e.target.checked)}
                        className="mr-2"
                      />
                      <label className="text-sm text-gray-700">
                        Maintain aspect ratio
                      </label>
                    </div>
                  </div>
                )}

                {operation === 'rotate' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rotation Angle
                    </label>
                    <select
                      value={rotation}
                      onChange={(e) => setRotation(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value={90}>90° (Clockwise)</option>
                      <option value={180}>180°</option>
                      <option value={270}>270° (Counter-clockwise)</option>
                    </select>
                  </div>
                )}

                {operation === 'flip' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Flip Direction
                    </label>
                    <select
                      value={flipDirection}
                      onChange={(e) => setFlipDirection(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="horizontal">Horizontal</option>
                      <option value="vertical">Vertical</option>
                    </select>
                  </div>
                )}

                {operation === 'filter' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Filter Type
                      </label>
                      <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="grayscale">Grayscale</option>
                        <option value="sepia">Sepia</option>
                        <option value="blur">Blur</option>
                        <option value="brightness">Brightness</option>
                        <option value="contrast">Contrast</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Intensity: {filterIntensity}
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="2"
                        step="0.1"
                        value={filterIntensity}
                        onChange={(e) => setFilterIntensity(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>
                )}

                {operation === 'convert' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Format
                    </label>
                    <select
                      value={targetFormat}
                      onChange={(e) => setTargetFormat(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="png">PNG</option>
                      <option value="jpg">JPG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>
                )}

                {operation === 'compress' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quality: {Math.round(compressionQuality * 100)}%
                    </label>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.05"
                      value={compressionQuality}
                      onChange={(e) => setCompressionQuality(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                )}
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                3. Process
              </h2>

              <Button
                onClick={handleProcess}
                disabled={imageFiles.length === 0 || processingStatus.status === 'processing'}
                loading={processingStatus.status === 'processing'}
                className="w-full"
                size="lg"
              >
                {processingStatus.status === 'processing' ? (
                  <>Processing... {processingStatus.progress}%</>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Process {imageFiles.length} Image{imageFiles.length !== 1 ? 's' : ''}
                  </>
                )}
              </Button>

              {processingStatus.status === 'complete' && resultBlobs.length > 0 && (
                <div className="mt-4">
                  <Button
                    onClick={handleDownload}
                    variant="secondary"
                    className="w-full"
                    size="lg"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Processed Images
                  </Button>
                </div>
              )}

              {processingStatus.status === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {processingStatus.error}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
