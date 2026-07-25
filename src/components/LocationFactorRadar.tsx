import React from 'react';
import { LocationFactors } from '../types';

interface LocationFactorRadarProps {
  scores: LocationFactors;
  overallScore: number;
}

export const LocationFactorRadar: React.FC<LocationFactorRadarProps> = ({ scores, overallScore }) => {
  const factors = [
    { key: 'transit', label: '대중교통망', score: scores.transit.score, icon: '🚆', color: 'bg-blue-500', tag: scores.transit.tag },
    { key: 'shopping', label: '쇼핑/편의', score: scores.shopping.score, icon: '🛍️', color: 'bg-indigo-500', tag: scores.shopping.tag },
    { key: 'culture', label: '문화/공원', score: scores.culture.score, icon: '🌳', color: 'bg-emerald-500', tag: scores.culture.tag },
    { key: 'educationEnv', label: '교육환경', score: scores.educationEnv.score, icon: '📚', color: 'bg-amber-500', tag: scores.educationEnv.tag },
    { key: 'schoolProximity', label: '학교 입지(초품아)', score: scores.schoolProximity.score, icon: '🏫', color: 'bg-rose-500', tag: scores.schoolProximity.tag },
    { key: 'livabilityNoise', label: '유흥/쾌적성', score: scores.livabilityNoise.score, icon: '🌿', color: 'bg-teal-500', tag: scores.livabilityNoise.tag },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-slate-100 shadow-xl">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
        <div>
          <h4 className="font-bold text-lg text-slate-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            입지 평가 6대 핵심 요소
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">송화 AI 전문 컨설턴트 5점 만점 정밀 척도</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-emerald-400 tracking-tight">
            {overallScore.toFixed(1)} <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
          </div>
          <span className="inline-block px-2 py-0.5 bg-emerald-500/10 text-emerald-300 text-xs rounded font-medium border border-emerald-500/20">
            종합 입지 우수
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {factors.map((item) => {
          const percentage = (item.score / 5.0) * 100;
          return (
            <div key={item.key} className="bg-slate-800/60 hover:bg-slate-800 transition-colors rounded-xl p-3 border border-slate-700/50">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </span>
                <span className="text-xs font-bold text-emerald-400">
                  {item.score.toFixed(1)} / 5.0
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-700/80 rounded-full h-2 overflow-hidden mb-2">
                <div
                  className={`h-full ${item.color} transition-all duration-500 rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="text-[11px] text-slate-400 truncate bg-slate-900/50 px-2 py-1 rounded border border-slate-800">
                🏷️ {item.tag}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
