import ReactMarkdown from "react-markdown";

const heading2 = "mt-10 mb-4 text-2xl font-bold tracking-tight text-brand-950";
const heading3 = "mt-8 mb-3 text-lg font-bold text-brand-950";

/**
 * Renders markdown article content with the site's article typography.
 * Plain markdown only — no raw HTML — for content-safety on published pages.
 */
export function Markdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      skipHtml
      components={{
        h2: (props) => <h2 className={heading2} {...props} />,
        h3: (props) => <h3 className={heading3} {...props} />,
        p: (props) => (
          <p className="my-4 leading-relaxed text-slate-700" {...props} />
        ),
        ul: (props) => (
          <ul className="my-4 list-disc space-y-2 pl-6" {...props} />
        ),
        ol: (props) => (
          <ol className="my-4 list-decimal space-y-2 pl-6" {...props} />
        ),
        li: (props) => (
          <li className="leading-relaxed text-slate-700" {...props} />
        ),
        strong: (props) => (
          <strong className="font-semibold text-brand-950" {...props} />
        ),
        em: (props) => <em className="italic" {...props} />,
        a: (props) => (
          <a
            className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-800"
            target={props.href?.startsWith("http") ? "_blank" : undefined}
            rel={
              props.href?.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            {...props}
          />
        ),
        blockquote: (props) => (
          <blockquote
            className="my-6 rounded-r-xl border-l-4 border-teal-500 bg-teal-50 px-5 py-3 text-slate-700"
            {...props}
          />
        ),
        hr: (props) => <hr className="my-10 border-slate-200" {...props} />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
