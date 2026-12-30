"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { FileDropzone } from "@/components/upload/file-dropzone";
import { FileQueueRow } from "@/components/upload/file-queue-row";
import { MAX_FILES } from "@/lib/upload-config";
import { addFilesToQueue, formatBytes, getQueueSummary } from "@/lib/upload-utils";
import type { UploadQueueItem } from "@/types/upload";

export function UploadQueue() {
  const [items, setItems] = useState<UploadQueueItem[]>([]);
  const [batchError, setBatchError] = useState<string | null>(null);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const summary = getQueueSummary(items);

  function addFiles(files: File[]) {
    const result = addFilesToQueue(items, files);
    setItems(result.items);
    setBatchError(result.overflow ? `The ${MAX_FILES.toLocaleString()} file batch limit was reached. ${result.overflow} file(s) were not added.` : null);
  }

  function clearQueue() {
    setItems([]);
    setBatchError(null);
    setIsClearOpen(false);
  }

  function removeFile(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    setBatchError(null);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload queue <Badge variant="outline">{items.length} / {MAX_FILES}</Badge></CardTitle>
        <CardDescription>Add PDFs, then review the files before sending them to S3.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <FileDropzone onFiles={addFiles} />
        <Progress value={(items.length / MAX_FILES) * 100} aria-label="Batch capacity">
          <ProgressLabel>Batch capacity</ProgressLabel>
          <span className="ml-auto text-sm tabular-nums text-muted-foreground">{items.length} of {MAX_FILES}</span>
        </Progress>
        <Separator />
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-medium">Selected files</h2>
            <p className="text-sm text-muted-foreground">{summary.readyCount} ready · {formatBytes(summary.totalBytes)} total</p>
          </div>
          {items.length > 0 && (
            <AlertDialog open={isClearOpen} onOpenChange={setIsClearOpen}>
              <AlertDialogTrigger render={<Button variant="outline">Clear queue</Button>} />
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear all selected files?</AlertDialogTitle>
                  <AlertDialogDescription>This removes every file from the current queue.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep files</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" onClick={clearQueue}>Clear queue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
        {batchError && <Alert variant="destructive"><AlertTitle>Batch limit reached</AlertTitle><AlertDescription>{batchError}</AlertDescription></Alert>}
        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Your selected PDFs will appear here.</p>
        ) : (
          <ScrollArea className="h-80 pr-3">
            <ul className="divide-y divide-border" aria-live="polite">
              {items.map((item) => <FileQueueRow key={item.id} item={item} onRemove={removeFile} />)}
            </ul>
          </ScrollArea>
        )}
        <Alert>
          <Info />
          <AlertTitle>Upload connection not configured</AlertTitle>
          <AlertDescription>This page validates and queues files. Connect the presign API and S3 transfer flow to start uploads.</AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
