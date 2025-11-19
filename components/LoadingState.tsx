import React from 'react';
import { BrainCircuit } from 'lucide-react';

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-200 rounded-full animate-ping opacity-25"></div>
        <div className="relative bg-white p-4 rounded-full border-2 border-indigo-100 shadow-lg">
          <BrainCircuit className="w-12 h-12 text-indigo-600 animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-xl font-medium text-slate-800">Deconstructing Paper</h3>
        <p className="text-slate-500 max-w-md mx-auto">
          Identifying players, strategies, and equilibrium concepts...
        </p>
      </div>
      
      <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full animate-progress origin-left"></div>
      </div>
    </div>
  );
};
