
import {
  FileText,
  Image as ImageIcon,
  Presentation,
  X,
  GripVertical
} from 'lucide-react';
import { useFiles } from '../../context/FileContext';
import { formatFileSize } from '../../utils/fileUtils';
import { Button } from '../common/Button';

const getFileIcon = (type: string) => {
  if (type.includes('pdf')) return FileText;
  if (type.includes('doc')) return FileText;
  if (type.includes('ppt')) return Presentation;
  return ImageIcon;
};

export function FileList() {
  const { files, removeFile, clearFiles } = useFiles();

  if (files.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">
          Uploaded Files ({files.length})
        </h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={clearFiles}
        >
          Clear All
        </Button>
      </div>

      <div className="divide-y divide-gray-200">
        {files.map((file) => {
          const Icon = getFileIcon(file.type);

          return (
            <div
              key={file.id}
              className="p-4 hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 opacity-50 group-hover:opacity-100 cursor-grab">
                  <GripVertical className="h-5 w-5 text-gray-400" />
                </div>

                <div className="flex-shrink-0">
                  {file.preview ? (
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="h-12 w-12 object-cover rounded border border-gray-200"
                    />
                  ) : (
                    <div className="h-12 w-12 bg-gray-100 rounded flex items-center justify-center">
                      <Icon className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(file.size)} • {file.type.toUpperCase()}
                  </p>
                </div>

                <button
                  onClick={() => removeFile(file.id)}
                  className="flex-shrink-0 p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                  aria-label="Remove file"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
