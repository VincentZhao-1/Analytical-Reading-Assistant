
import React, { useState, useEffect } from 'react';
import { User, Save, Clock, Bookmark, X, FileText } from 'lucide-react';
import { UserProfile, HistoryItem } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (p: UserProfile) => void;
  history: HistoryItem[];
  onLoadHistory: (item: HistoryItem) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  history,
  onLoadHistory
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'history'>('profile');
  const [tempProfile, setTempProfile] = useState<UserProfile>(profile);

  useEffect(() => {
    setTempProfile(profile);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveProfile(tempProfile);
    alert('Profile saved successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Researcher Profile</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${
              activeTab === 'profile' ? 'bg-white text-indigo-600 border-b-2 border-indigo-600' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
            onClick={() => setActiveTab('profile')}
          >
            Settings & Interests
          </button>
          <button
             className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${
              activeTab === 'history' ? 'bg-white text-indigo-600 border-b-2 border-indigo-600' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
            onClick={() => setActiveTab('history')}
          >
            Analysis History
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {activeTab === 'profile' ? (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input
                  type="text"
                  value={tempProfile.name}
                  onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g. Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Academic Role</label>
                <select
                  value={tempProfile.role}
                  onChange={(e) => setTempProfile({...tempProfile, role: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="PhD Student">PhD Student</option>
                  <option value="Researcher">Researcher</option>
                  <option value="Professor">Professor</option>
                  <option value="Undergraduate">Undergraduate</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Research Interests</label>
                <p className="text-xs text-slate-500 mb-2">Used to tailor the "Related Literature" recommendations.</p>
                <textarea
                  value={tempProfile.researchInterests}
                  onChange={(e) => setTempProfile({...tempProfile, researchInterests: e.target.value})}
                  className="w-full p-3 border border-slate-300 rounded-md h-32 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                  placeholder="e.g. Dynamic pricing in two-sided markets, Signaling games in luxury fashion, Consumer search theory..."
                />
              </div>
              <button
                onClick={handleSave}
                className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {history.length === 0 ? (
                <div className="text-center text-slate-500 py-8">
                  <Clock className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p>No analysis history yet.</p>
                </div>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="border border-slate-200 rounded-lg p-4 hover:border-indigo-300 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        <h3 className="font-semibold text-slate-800 line-clamp-1">{item.title}</h3>
                      </div>
                      <span className="text-xs text-slate-400">{new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3 line-clamp-2">{item.result.substring(0, 150)}...</p>
                    <button
                      onClick={() => {
                        onLoadHistory(item);
                        onClose();
                      }}
                      className="text-sm text-indigo-600 font-medium hover:underline flex items-center gap-1"
                    >
                      Load Analysis
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
