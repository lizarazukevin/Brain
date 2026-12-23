import { Download } from "lucide-react";

type ResumeActionProps = {
  file_url: string;
};

export function ResumeAction({ file_url }: ResumeActionProps) {
  return (
    <a
      href={file_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-2 mt-3 flex items-center justify-between rounded-sm border border-llama/30 px-3 py-2 text-xs text-llama transition-colors hover:border-llama hover:bg-llama/10"
    >
      <span>&gt; open resume.pdf</span>
      <Download size="15" className="transition-transform group-hover:scale-110" />
    </a>
  );
}
