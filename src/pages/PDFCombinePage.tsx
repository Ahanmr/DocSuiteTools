import { useState } from 'react';
import { FileUpload } from '../components/upload/FileUpload';
import { FileList } from '../components/upload/FileList';
import { useFiles } from '../context/FileContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Combine, Download, Settings2 } from 'lucide-react';
import { combinePDFs } from '../lib/pdf/pdfConverter';
import { downloadFile } from '../utils/fileUtils';

export function PDFCombinePage() {
  const { files, processingStatus, setProcessingStatus } = useFiles();
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [addPageNumbers, setAddPageNumbers] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<string>('medium');

  const pdfFiles = files.filter((f) => f.type === 'pdf');

  const handleCombine = async () => {
    if (pdfFiles.length < 2) {
      return;
    }

    setProcessingStatus({ status: 'processing', progress: 0 });

    try {
      setProcessingStatus({ status: 'processing', progress: 30 });

      const fileObjects = pdfFiles.map((f) => f.file);
      const combinedPDF = await combinePDFs(fileObjects);

      setProcessingStatus({ status: 'processing', progress: 80 });

      setResultBlob(combinedPDF);
      setProcessingStatus({ status: 'complete', progress: 100 });
    } catch (error) {
      console.error('PDF combination failed:', error);
      setProcessingStatus({
        status: 'error',
        progress: 0,
        error: 'Failed to combine PDFs. Please try again.',
      });
    }
  };

  const handleDownload = () => {
    if (resultBlob) {
      downloadFile(resultBlob, 'combined-document.pdf');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-lg">
              <Combine className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Combine PDFs</h1>
          </div>
          <p className="text-lg text-gray-600">
            Merge multiple PDF files into a single document
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                1. Upload PDF Files
              </h2>
              <FileUpload />
              {pdfFiles.length < files.length && files.length > 0 && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
                  Only PDF files will be combined. Other file types will be ignored.
                </div>
              )}
            </Card>

            {pdfFiles.length > 0 && (
              <div>
                <FileList />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <div className="flex items-center space-x-2 mb-4">
                <Settings2 className="h-5 w-5 text-gray-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  2. Options
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Add Page Numbers</p>
                    <p className="text-sm text-gray-600">
                      Number pages in the combined document
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addPageNumbers}
                      onChange={(e) => setAddPageNumbers(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Compression Level
                  </label>
                  <select
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="none">No Compression</option>
                    <option value="low">Low (Best Quality)</option>
                    <option value="medium">Medium (Balanced)</option>
                    <option value="high">High (Smaller Size)</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                3. Combine
              </h2>

              <Button
                onClick={handleCombine}
                disabled={pdfFiles.length < 2 || processingStatus.status === 'processing'}
                loading={processingStatus.status === 'processing'}
                className="w-full"
                size="lg"
              >
                {processingStatus.status === 'processing' ? (
                  <>Combining... {processingStatus.progress}%</>
                ) : (
                  <>
                    <Combine className="mr-2 h-5 w-5" />
                    Combine {pdfFiles.length} PDFs
                  </>
                )}
              </Button>

              {pdfFiles.length < 2 && files.length > 0 && (
                <p className="mt-3 text-sm text-gray-500 text-center">
                  Please upload at least 2 PDF files to combine
                </p>
              )}

              {processingStatus.status === 'complete' && resultBlob && (
                <div className="mt-4">
                  <Button
                    onClick={handleDownload}
                    variant="secondary"
                    className="w-full"
                    size="lg"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Combined PDF
                  </Button>
                </div>
              )}

              {processingStatus.status === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {processingStatus.error}
                </div>
              )}
            </Card>

            <Card className="bg-purple-50 border-purple-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                Tips for Combining PDFs
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Drag and drop files to reorder them</li>
                <li>• Original formatting and quality are preserved</li>
                <li>• Bookmarks and links are maintained</li>
                <li>• Combined file is optimized for size</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
