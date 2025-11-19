import React from 'react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, Download } from 'lucide-react';

interface AnalysisViewProps {
  content: string;
  onReset: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ content, onReset }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    alert('Analysis copied to clipboard!');
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-2 text-slate-700">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h2 className="font-serif font-semibold text-lg">Structural Analysis</h2>
          </div>
          <div className="flex gap-2">
             <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Copy
            </button>
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors"
            >
              New Analysis
            </button>
          </div>
        </div>
        
        <div className="p-8 overflow-y-auto max-h-[80vh] bg-white">
          <article className="prose prose-slate prose-indigo max-w-none font-serif leading-relaxed">
             <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-slate-900 mt-6 mb-4 border-b pb-2" {...props} />,
                h2: ({node, ...props}) => <h2 className="text-xl font-semibold text-indigo-900 mt-8 mb-4" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3" {...props} />,
                h4: ({node, ...props}) => <h4 className="text-base font-bold text-slate-700 mt-4 mb-2 uppercase tracking-wide" {...props} />,
                p: ({node, ...props}) => <p className="mb-4 text-slate-700" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc list-outside ml-6 mb-4 space-y-1" {...props} />,
                li: ({node, ...props}) => <li className="text-slate-700 pl-1" {...props} />,
                strong: ({node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
                blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-indigo-200 pl-4 italic text-slate-600 my-4" {...props} />,
              }}
             >
              {content}
             </ReactMarkdown>
          </article>
        </div>
      </div>
    </div>
  );
};
