"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Apple, Play } from "lucide-react";

interface DownloadModalProps {
  dict: any;
  children: React.ReactNode;
}

export function DownloadModal({ dict, children }: DownloadModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{dict.downloadModal.title}</DialogTitle>
          <DialogDescription>
            {dict.downloadModal.chooseDevice}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Button className="h-14 text-lg justify-start px-6 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-black">
            <Apple className="mr-3 h-6 w-6" />
            {dict.downloadModal.appStore}
          </Button>
          <Button className="h-14 text-lg justify-start px-6 border-2" variant="outline">
            <Play className="mr-3 h-6 w-6 fill-current" />
            {dict.downloadModal.googlePlay}
          </Button>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          {dict.downloadModal.availableOn}
        </p>
      </DialogContent>
    </Dialog>
  );
}
