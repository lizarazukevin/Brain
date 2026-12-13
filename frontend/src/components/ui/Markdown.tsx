import ReactMarkdown from "react-markdown";
import rehypeCallouts from "rehype-callouts";

type MarkdownProps = { children: string; className?: string };

export function Markdown({ children, className = "" }: MarkdownProps) {
  return (
    <div className={`prose docs-prose max-w-none ${className}`}>
      <ReactMarkdown rehypePlugins={[rehypeCallouts]}>{children}</ReactMarkdown>
    </div>
  );
}
