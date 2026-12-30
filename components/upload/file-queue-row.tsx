import { FileText, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/upload-utils";
import type { UploadQueueItem } from "@/types/upload";

export function FileQueueRow({ item, onRemove }: { item: UploadQueueItem; onRemove: (id: string) => void }) {
  return (
    <li className="flex items-start gap-3 py-4 sm:items-center">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground" aria-hidden="true">
        <FileText className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium" title={item.file.name}>{item.file.name}</p>
        <p className={`mt-1 text-xs ${item.error ? "text-destructive" : "text-muted-foreground"}`}>
          {item.error ?? formatBytes(item.file.size)}
        </p>
      </div>
      <Badge variant={item.error ? "destructive" : "secondary"}>
        {item.error ? "Invalid" : "Ready"}
      </Badge>
      <Button variant="ghost" size="icon-sm" aria-label={`Remove ${item.file.name}`} onClick={() => onRemove(item.id)}>
        <X />
      </Button>
    </li>
  );
}
