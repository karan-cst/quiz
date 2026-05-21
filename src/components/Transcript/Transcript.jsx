import { useState } from "react";
import { ChevronDown, ChevronUp, FileText } from "lucide-react";

export default function Transcript({ text }) {
  const [expanded, setExpanded] = useState(false);
  if (!text) return null;
  const paragraphs = text.trim().split("\n\n").filter(Boolean);
  const preview = paragraphs.slice(0, 2);
  const rest = paragraphs.slice(2);
  return (
    <div className="card p-5 mb-5">
      <div className="section-label">
        <FileText size={12} className="text-brand" />
        Transcript
      </div>
      <div className="space-y-3">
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
              <div className="h-8 bg-gradient-to-t from-surface-card to-transparent -mt-2" />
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
      </div>
    </div>
  );
  // Split into paragraphs
  // const paragraphs = text.trim().split("\n\n").filter(Boolean);
  // const previewParagraphs = paragraphs.slice(0, 2);
  // const remainingParagraphs = paragraphs.slice(2);
  // const hasMore = remainingParagraphs.length > 0;

  // return (
  //   <div className="card p-5 mb-5">
  //     <div className="section-label">
  //       <FileText size={12} className="text-brand" />
  //       Transcript
  //     </div>

  //     <div className="space-y-3">
  //       {previewParagraphs.map((para, i) => (
  //         <p key={i} className="text-sm text-ink-muted leading-relaxed">
  //           {para}
  //         </p>
  //       ))}

  //       {/* Expandable section */}
  //       {hasMore && (
  //         <>
  //           <div
  //             className={`space-y-3 overflow-hidden transition-all duration-300 ${
  //               expanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
  //             }`}
  //           >
  //             {remainingParagraphs.map((para, i) => (
  //               <p key={i} className="text-sm text-ink-muted leading-relaxed">
  //                 {para}
  //               </p>
  //             ))}
  //           </div>

  //           {/* Fade mask when collapsed */}
  //           {!expanded && (
  //             <div className="relative -mt-2">
  //               <div className="h-8 bg-gradient-to-t from-surface-card to-transparent" />
  //             </div>
  //           )}

  //           <button
  //             onClick={() => setExpanded((e) => !e)}
  //             className="flex items-center gap-1.5 text-xs font-medium text-brand hover:text-brand-dark transition-colors mt-1 focus:outline-none"
  //           >
  //             {expanded ? (
  //               <>
  //                 <ChevronUp size={14} /> Hide transcript
  //               </>
  //             ) : (
  //               <>
  //                 <ChevronDown size={14} /> Show more
  //               </>
  //             )}
  //           </button>
  //         </>
  //       )}
  //     </div>
  //   </div>
  // );
}
