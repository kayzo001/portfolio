"use client";

import { Download, ExternalLink, FileText } from "lucide-react";
import { resume } from "@/config/portfolio";
import { EmptyState, linkButton } from "./shared";

/** PDF viewer: the browser's own viewer handles paging, zoom and scrolling. */
export function ResumeApp() {
  if (!resume.file)
    return (
      <EmptyState icon={FileText} title="CV not uploaded yet">
        The latest CV will be available here to view and download.
      </EmptyState>
    );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-line bg-panel-2 px-3 py-2">
        <FileText size={15} className="text-accent" />
        <span className="flex-1 truncate text-sm">{resume.downloadName}</span>
        <a className={linkButton} href={resume.file} download={resume.downloadName}>
          <Download size={14} /> <span className="hidden sm:inline">Download</span>
        </a>
        <a className={linkButton} href={resume.file} target="_blank" rel="noreferrer">
          <ExternalLink size={14} /> <span className="hidden sm:inline">Open in tab</span>
        </a>
      </div>
      <iframe src={`${resume.file}#view=FitH`} title="Curriculum vitae" className="min-h-0 w-full flex-1 bg-white" />
    </div>
  );
}
