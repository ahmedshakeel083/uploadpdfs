import { UploadQueue } from "@/components/upload/upload-queue";

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/40 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            PDF workspace
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Upload your documents
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Choose up to 1,000 PDF files and review the queue before uploading.
          </p>
        </header>
        <UploadQueue />
      </div>
    </main>
  );
}
