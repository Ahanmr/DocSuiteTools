import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File as FileIcon, AlertCircle } from 'lucide-react';
import { useFiles } from '../../context/FileContext';
import { MAX_FILE_SIZE, MAX_FILES } from '../../utils/fileUtils';

export function FileUpload() {
  const { files, addFiles } = useFiles();
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[], rejectedFiles: any[]) => {
      setError(null);

      if (files.length + acceptedFiles.length > MAX_FILES) {
        setError(`Maximum ${MAX_FILES} files allowed`);
        return;
      }

      if (rejectedFiles.length > 0) {
        const firstRejection = rejectedFiles[0];
        if (firstRejection.errors[0]?.code === 'file-too-large') {
          setError(`File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`);
        } else {
          setError('Some files were rejected. Please check file types and sizes.');
        }
      }

      if (acceptedFiles.length > 0) {
        try {
          await addFiles(acceptedFiles);
        } catch (err) {
          setError('Failed to upload files. Please try again.');
        }
      }
    },
    [files.length, addFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: MAX_FILE_SIZE,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/gif': ['.gif'],
      'image/webp': ['.webp'],
      'image/bmp': ['.bmp'],
      'image/svg+xml': ['.svg'],
      'text/plain': ['.txt'],
      'application/rtf': ['.rtf'],
    },
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all
          ${
            isDragActive
              ? 'border-primary bg-blue-50 scale-[1.02]'
              : 'border-gray-300 hover:border-primary hover:bg-gray-50'
          }
        `}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center space-y-4">
          <div
            className={`
              p-4 rounded-full transition-all
              ${isDragActive ? 'bg-primary text-white scale-110' : 'bg-gray-100 text-gray-400'}
            `}
          >
            {isDragActive ? (
              <Upload className="h-12 w-12 animate-bounce" />
            ) : (
              <FileIcon className="h-12 w-12" />
            )}
          </div>

          <div>
            <p className="text-lg font-semibold text-gray-700 mb-1">
              {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-sm text-gray-500">
              or click to browse your computer
            </p>
          </div>

          <div className="text-xs text-gray-400 space-y-1">
            <p>Supported formats: PDF, DOC, DOCX, PPT, PPTX, PNG, JPG, GIF, WebP</p>
            <p>Maximum file size: 50MB | Maximum files: 20</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-center space-x-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {files.length > 0 && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">
            {files.length} file{files.length !== 1 ? 's' : ''} uploaded successfully
          </p>
        </div>
      )}
    </div>
  );
}
