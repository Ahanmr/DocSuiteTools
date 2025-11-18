import React, { createContext, useContext, useState, useCallback } from 'react';
import type { UploadedFile, ProcessingStatus } from '../types';
import { generateFileId, validateFile, getFileFormat } from '../utils/fileUtils';

interface FileContextType {
  files: UploadedFile[];
  addFiles: (files: File[]) => Promise<void>;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  reorderFiles: (startIndex: number, endIndex: number) => void;
  processingStatus: ProcessingStatus;
  setProcessingStatus: (status: ProcessingStatus) => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: React.ReactNode }) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus>({
    status: 'idle',
    progress: 0,
  });

  const addFiles = useCallback(async (newFiles: File[]) => {
    const validFiles: UploadedFile[] = [];

    for (const file of newFiles) {
      const validation = validateFile(file);
      if (validation.valid) {
        const uploadedFile: UploadedFile = {
          id: generateFileId(),
          file,
          name: file.name,
          size: file.size,
          type: getFileFormat(file) || 'unknown',
          uploadedAt: new Date(),
        };

        // Generate preview for images
        if (file.type.startsWith('image/')) {
          uploadedFile.preview = URL.createObjectURL(file);
        }

        validFiles.push(uploadedFile);
      } else {
        console.error(`File ${file.name} validation failed:`, validation.error);
      }
    }

    setFiles((prev) => [...prev, ...validFiles]);
  }, []);

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === id);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const clearFiles = useCallback(() => {
    files.forEach((file) => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    setFiles([]);
    setProcessingStatus({ status: 'idle', progress: 0 });
  }, [files]);

  const reorderFiles = useCallback((startIndex: number, endIndex: number) => {
    setFiles((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, []);

  return (
    <FileContext.Provider
      value={{
        files,
        addFiles,
        removeFile,
        clearFiles,
        reorderFiles,
        processingStatus,
        setProcessingStatus,
      }}
    >
      {children}
    </FileContext.Provider>
  );
}

export function useFiles() {
  const context = useContext(FileContext);
  if (context === undefined) {
    throw new Error('useFiles must be used within a FileProvider');
  }
  return context;
}
