
import React, { useState, useEffect } from 'react';
import { AnalysisStatus, AnalysisRequest, UserProfile, HistoryItem } from './types';
import { analyzePaperContent } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { AnalysisView } from './components/AnalysisView';
import { LoadingState } from './components/LoadingState';
import { UserProfileModal } from './components/UserProfile.tsx';
import { GraduationCap, AlertCircle, UserCircle } from 'lucide-react';

// Default Profile
const DEFAULT_PROFILE: UserProfile = {
  name: '',
  role: 'PhD Student',
  researchInterests: 'Quantitative Marketing, Game Theory, Industrial Organization'
};

export default function App() {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysisContent, setAnalysisContent] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Profile & History State
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('gemini_user_profile');
    const savedHistory = localStorage.getItem('gemini_history');
    
    if (savedProfile) {
      try { setUserProfile(JSON.parse(savedProfile)); } catch(e) {}
    }
    if (savedHistory) {
      try { setHistory(JSON.parse(savedHistory)); } catch(e) {}
    }
  }, []);

  const handleSaveProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('gemini_user_profile', JSON.stringify(profile));
  };

  const addToHistory = (content: string, requestType: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      title: requestType === 'pdf' ? 'PDF Analysis' : 'Text Analysis', // Ideally extract a title
      result: content
    };
    const updatedHistory = [newItem, ...history].slice(0, 20); // Keep last 20
    setHistory(updatedHistory);
    localStorage.setItem('gemini_history', JSON.stringify(updatedHistory));
  };

  const handleAnalysisRequest = async (request: AnalysisRequest) => {
    setStatus(AnalysisStatus.ANALYZING);
    setErrorMsg(null);
    try {
      const result = await analyzePaperContent(request, userProfile);
      setAnalysisContent(result);
      setStatus(AnalysisStatus.COMPLETED);
      addToHistory(result, request.type);
    } catch (err: any) {
      setStatus(AnalysisStatus.ERROR);
      setErrorMsg(err.message || "An unexpected error occurred during analysis.");
    }
  };

  const handleLoadHistory = (item: HistoryItem) => {
    setAnalysisContent(item.result);
    setStatus(AnalysisStatus.COMPLETED);
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setAnalysisContent('');
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <UserProfileModal 
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={userProfile}
        onSaveProfile={handleSaveProfile}
        history={history}
        onLoadHistory={handleLoadHistory}
      />

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
            <div className="bg-slate-900 p-1.5 rounded-md">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">
                Gemini Academic
              </h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                Analytical Reading Assistant
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-xs font-medium text-slate-500 hidden sm:block">
              Quantitative Marketing Specialist
            </div>
            <button
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors text-slate-600"
            >
              <UserCircle className="w-5 h-5" />
              <span className="text-sm font-medium hidden md:block">
                {userProfile.name || 'My Profile'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {status === AnalysisStatus.ERROR && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-800">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-sm">Analysis Failed</h3>
              <p className="text-sm mt-1 opacity-90">{errorMsg}</p>
              <button 
                onClick={() => setStatus(AnalysisStatus.IDLE)}
                className="text-xs font-bold mt-2 hover:underline"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {status === AnalysisStatus.IDLE && (
          <div className="animate-fade-in-up">
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-medium text-slate-900">
                Deconstruct. Analyze. <span className="text-indigo-600 italic">Understand.</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Transform dense academic papers into structured game-theoretic analyses using the power of Gemini 2.5 Flash.
              </p>
            </div>
            <InputForm onSubmit={handleAnalysisRequest} />
          </div>
        )}

        {status === AnalysisStatus.ANALYZING && (
          <div className="min-h-[60vh] flex items-center justify-center">
            <LoadingState />
          </div>
        )}

        {status === AnalysisStatus.COMPLETED && (
          <AnalysisView content={analysisContent} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Academic Reader.</p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            System Status: Online
          </p>
        </div>
      </footer>
    </div>
  );
}
