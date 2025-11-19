
import React, { useState, useRef } from 'react';
import { FileText, Sparkles, Upload, X } from 'lucide-react';
import { AnalysisRequest } from '../types';

interface InputFormProps {
  onSubmit: (request: AnalysisRequest) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [mode, setMode] = useState<'text' | 'pdf'>('text');
  const [text, setText] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'text' && text.trim().length > 50) {
      onSubmit({ type: 'text', content: text });
    } else if (mode === 'pdf' && pdfFile) {
      // Convert file to base64
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        onSubmit({ 
          type: 'pdf', 
          content: base64String, 
          mimeType: 'application/pdf' 
        });
      };
      reader.readAsDataURL(pdfFile);
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
    } else {
      alert("Please upload a valid PDF file.");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfFile(file);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <FileText className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-semibold text-slate-900">Paper Input</h2>
            <p className="text-sm text-slate-500">Provide the academic material for analysis.</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-slate-200 mb-6">
          <button
            className={`pb-2 text-sm font-medium transition-colors ${
              mode === 'text' 
                ? 'border-b-2 border-indigo-600 text-indigo-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setMode('text')}
          >
            Paste Text
          </button>
          <button
            className={`pb-2 text-sm font-medium transition-colors ${
              mode === 'pdf' 
                ? 'border-b-2 border-indigo-600 text-indigo-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setMode('pdf')}
          >
            Upload PDF
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'text' ? (
            <div className="relative mb-6 group">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste the abstract, introduction, and model section here..."
                className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all resize-none font-mono text-sm text-slate-800 leading-relaxed placeholder:text-slate-400 scrollbar-thin scrollbar-thumb-slate-300"
                required={mode === 'text'}
              />
              <div className="absolute bottom-4 right-4 text-xs text-slate-400 font-medium">
                {text.length} chars
              </div>
            </div>
          ) : (
            <div className="mb-6">
              {!pdfFile ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    isDragging 
                      ? 'border-indigo-500 bg-indigo-50' 
                      : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
                  }`}
                >
                  <Upload className={`w-10 h-10 mb-3 ${isDragging ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-500 mt-1">PDF files only (max 10MB)</p>
                  <input 
                    type="file" 
                    accept="application/pdf" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                  />
                </div>
              ) : (
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-indigo-100">
                      <span className="text-xs font-bold text-indigo-600">PDF</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{pdfFile.name}</p>
                      <p className="text-xs text-slate-500">{(pdfFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setPdfFile(null)}
                    className="p-1 hover:bg-indigo-200 rounded-full text-indigo-600 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={mode === 'text' ? text.length < 50 : !pdfFile}
              className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              {mode === 'text' ? 'Analyze Text' : 'Analyze PDF'}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">Powered by Gemini 2.5 Flash</p>
      </div>
    </div>
  );
};
