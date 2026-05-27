import { useState } from "react";
import { ChevronDown, ChevronUp, FileText } from "lucide-react";
import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown";

// const markdownComponents = {
//   p: ({ children }) => (
//     <p className="text-sm text-ink-muted leading-relaxed mb-0">{children}</p>
//   ),
//   strong: ({ children }) => (
//     <strong className="font-semibold text-ink">{children}</strong>
//   ),
//   h1: ({ children }) => (
//     <h1 className="text-base font-bold text-ink mt-2 mb-1">{children}</h1>
//   ),
//   h2: ({ children }) => (
//     <h2 className="text-sm font-bold text-ink mt-2 mb-1">{children}</h2>
//   ),
//   h3: ({ children }) => (
//     <h3 className="text-sm font-semibold text-ink mt-1 mb-1">{children}</h3>
//   ),
//   ul: ({ children }) => (
//     <ul className="list-disc list-inside text-sm text-ink-muted space-y-1 pl-2">
//       {children}
//     </ul>
//   ),
//   ol: ({ children }) => (
//     <ol className="list-decimal list-inside text-sm text-ink-muted space-y-1 pl-2">
//       {children}
//     </ol>
//   ),
//   li: ({ children }) => <li className="leading-relaxed">{children}</li>,
//   u: ({ children }) => <u className="underline">{children}</u>,
// };

const markdownComponents = {
  p: ({ children }) => (
    <p className="text-sm text-ink-muted leading-relaxed mb-2 last:mb-0">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-ink-secondary">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-ink-muted">{children}</em>,
  h1: ({ children }) => (
    <h1 className="font-syne font-bold text-base text-ink-primary mt-4 mb-2 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-syne font-bold text-sm text-ink-primary mt-3 mb-1.5 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-syne font-semibold text-sm text-ink-secondary mt-2 mb-1 first:mt-0">
      {children}
    </h3>
  ),
  ul: ({ children }) => (
    <ul className="text-sm text-ink-muted space-y-1.5 pl-4 my-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="text-sm text-ink-muted space-y-1.5 pl-4 my-2 list-decimal">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="leading-relaxed relative before:content-['•'] before:absolute before:-left-4 before:text-brand before:font-bold before:text-xl before:mt-[-3px]">
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-brand pl-3 my-2 text-sm text-ink-muted italic bg-surface-hover/40 py-2 pr-3 rounded-r-lg">
      {children}
    </blockquote>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="text-xs font-mono text-brand bg-brand/10 border border-brand/20 px-1.5 py-0.5 rounded-md">
        {children}
      </code>
    ) : (
      <pre className="text-xs font-mono text-ink-secondary bg-surface border border-surface-border rounded-xl p-4 my-3 overflow-x-auto leading-relaxed">
        <code>{children}</code>
      </pre>
    ),
  hr: () => <hr className="border-none h-px bg-surface-border my-4" />,
  // a: ({ href, children }) => (

  //     href={href}
  //     target="_blank"
  //     rel="noopener noreferrer"
  //     className="text-brand underline underline-offset-2 hover:text-brand-dark transition-colors"
  //   >
  //     {children}
  //   </a>
  // ),
  u: ({ children }) => (
    <u className="underline underline-offset-2 decoration-ink-muted">
      {children}
    </u>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-3 rounded-lg border border-surface-border">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-surface-hover border-b border-surface-border">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-surface-border">{children}</tbody>
  ),
  tr: ({ children }) => (
    <tr className="transition-colors hover:bg-surface-hover/50">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-ink-muted uppercase tracking-widest">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2.5 text-sm text-ink-secondary">{children}</td>
  ),
};
export default function Transcript({ text }) {
  const [expanded, setExpanded] = useState(false);
  if (!text) return null;

  return (
    <div className="card p-5 mb-5">
      <div className="section-label">
        <FileText size={12} className="text-brand" />
        Transcript
      </div>
      <div
        className={`space-y-3 overflow-hidden transition-all duration-300 ${
          expanded ? "max-h-[6000px]" : "max-h-40"
        }`}
      >
        <ReactMarkdown
          components={markdownComponents}
          remarkPlugins={[remarkGfm]}
        >
          {text}
        </ReactMarkdown>
      </div>
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex items-center gap-1.5 text-xs font-medium text-brand hover:text-brand-dark transition-colors focus:outline-none mt-3"
      >
        {expanded ? (
          <>
            <ChevronUp size={14} /> Hide transcript
          </>
        ) : (
          <>
            <ChevronDown size={14} /> Show more
          </>
        )}
      </button>
    </div>
  );
}

// const paragraphs = text
//   .trim()
//   .replace(/\\n\\n/g, "\n\n") // convert literal \n\n → real newlines
//   .split("\n\n")
//   .filter(Boolean);
// // const paragraphs = text.trim().split("\n\n").filter(Boolean);
// // console.log("para", paragraphs.length);
// const preview = paragraphs.slice(0, 5);
// const rest = paragraphs.slice(5);

{
  /* <div className="space-y-3">
        {preview.map((p, i) => (
          <p key={i} className="text-sm text-ink-muted leading-relaxed">
            {p}
          </p>
        ))}
        {rest.length > 0 && (
          <>
            <div
              className={`space-y-3 overflow-hidden transition-all duration-300 ${expanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
            >
              {rest.map((p, i) => (
                <p key={i} className="text-sm text-ink-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            {!expanded && (
              <div className="h-0 bg-gradient-to-t from-surface-card to-transparent -mt-2" />
            )}
            <button
              onClick={() => setExpanded((e) => !e)}
              className="flex items-center gap-1.5 text-xs font-medium text-brand hover:text-brand-dark transition-colors focus:outline-none"
            >
              {expanded ? (
                <>
                  <ChevronUp size={14} />
                  Hide transcript
                </>
              ) : (
                <>
                  <ChevronDown size={14} />
                  Show more
                </>
              )}
            </button>
          </>
        )}
      </div> */
}
