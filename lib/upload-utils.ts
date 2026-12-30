import { MAX_FILE_SIZE, MAX_FILES } from "@/lib/upload-config";
import type { QueueSummary, UploadQueueItem } from "@/types/upload";

export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getFileValidationError(file: File) {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return "This file is not a PDF.";
  if (file.size > MAX_FILE_SIZE) return `PDFs must be ${formatBytes(MAX_FILE_SIZE)} or smaller.`;
  if (file.size === 0) return "This file is empty.";
  return undefined;
}

export function addFilesToQueue(current: UploadQueueItem[], files: File[]) {
  const available = Math.max(0, MAX_FILES - current.length);
  const additions = files.slice(0, available).map((file) => ({
    id: crypto.randomUUID(),
    file,
    error: getFileValidationError(file),
  }));

  return {
    items: [...current, ...additions],
    overflow: files.length - additions.length,
  };
}

export function getQueueSummary(items: UploadQueueItem[]): QueueSummary {
  const ready = items.filter((item) => !item.error);
  return {
    readyCount: ready.length,
    totalBytes: ready.reduce((total, item) => total + item.file.size, 0),
  };
}
