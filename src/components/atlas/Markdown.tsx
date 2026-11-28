import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-atlas text-[0.95rem] text-foreground/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ table: ({ children }) => <div className="table-wrap"><table>{children}</table></div> }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
