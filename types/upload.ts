export type UploadQueueItem = {
  id: string;
  file: File;
  error?: string;
};

export type QueueSummary = {
  readyCount: number;
  totalBytes: number;
};
