
import React from 'react';
import { AIAnalysis } from '../types';
import { Sparkles, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';

interface InsightsProps {
  analysis: AIAnalysis | null;
  loading: boolean;
}

export const Insights: React.FC<InsightsProps> = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-pulse">
        <div className="h-6 w-48 bg-gray-200 rounded mb-6"></div>
        <div className="space-y-3">
          <div className="h-4 w-full bg-gray-100 rounded"></div>
          <div className="h-4 w-5/6 bg-gray-100 rounded"></div>
          <div className="h-4 w-4/6 bg-gray-100 rounded"></div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 flex items-center gap-3">
        <Sparkles className="text-white w-6 h-6" />
        <h3 className="text-lg font-bold text-white uppercase tracking-tight">AI Training Insights</h3>
      </div>
      
      <div className="p-8">
        <p className="text-gray-600 leading-relaxed text-lg mb-8 italic">
          "{analysis.summary}"
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-emerald-600 font-bold uppercase text-xs tracking-widest">
              <CheckCircle2 className="w-4 h-4" />
              Strengths
            </div>
            <ul className="space-y-2">
              {analysis.strengths.map((s, i) => (
                <li key={i} className="text-sm text-gray-700 bg-emerald-50 p-3 rounded-lg border border-emerald-100">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4 text-rose-600 font-bold uppercase text-xs tracking-widest">
              <AlertCircle className="w-4 h-4" />
              Weaknesses
            </div>
            <ul className="space-y-2">
              {analysis.weaknesses.map((w, i) => (
                <li key={i} className="text-sm text-gray-700 bg-rose-50 p-3 rounded-lg border border-rose-100">{w}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4 text-amber-600 font-bold uppercase text-xs tracking-widest">
              <Lightbulb className="w-4 h-4" />
              Suggestions
            </div>
            <ul className="space-y-2">
              {analysis.suggestions.map((s, i) => (
                <li key={i} className="text-sm text-gray-700 bg-amber-50 p-3 rounded-lg border border-amber-100">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
