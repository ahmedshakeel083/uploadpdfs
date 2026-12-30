"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MAX_FILES, MAX_FILE_SIZE } from "@/lib/upload-config";
import { formatBytes } from "@/lib/upload-utils";

export function FileDropzone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleSelection(files: FileList | null) {
    if (files?.length) onFiles(Array.from(files));
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => { event.preventDefault(); setIsDragging(false); handleSelection(event.dataTransfer.files); }}
      className={`flex min-h-52 flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-8 text-center transition ${isDragging ? "border-primary bg-primary/5" : "border-border bg-muted/30 hover:border-primary/50"}`}
    >
      <Input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        multiple
        className="sr-only"
        aria-label="Choose PDF files"
        onChange={(event) => handleSelection(event.currentTarget.files)}
      />
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
        <UploadCloud className="size-6" />
      </span>
      <p className="font-semibold">Drop PDF files here</p>
      <p className="mt-1 text-sm text-muted-foreground">or choose files from your device</p>
      <Button className="mt-4" variant="outline" onClick={() => inputRef.current?.click()}>
        Browse files
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Up to {MAX_FILES.toLocaleString()} files · {formatBytes(MAX_FILE_SIZE)} maximum per file
      </p>
    </div>
  );
}
