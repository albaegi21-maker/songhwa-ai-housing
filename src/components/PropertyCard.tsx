import React from 'react';
import { Property } from '../types';
import { MapPin, Building, Sparkles, Navigation, ChevronRight, FileText, MessageSquare } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onOpenDetail: (property: Property) => void;
  onAskAI: (property: Property) => void;
  onOpenExport: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onOpenDetail,
  onAskAI,
  onOpenExport,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 rounded-2xl overflow-hidden shadow-lg group flex flex-col justify-between">
      <div>
        {/* Image Header */}
        <div className="relative h-48 overflow-hidden bg-slate-950">
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-600 text-white shadow-md">
              {property.housingTypeLabel}
            </span>
            <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900/80 backdrop-blur-md text-slate-200 border border-slate-700/80">
              {property.dealTypeLabel}
            </span>
          </div>

          <div className="absolute top-3 right-3 z-10">
            <div className="flex items-center gap-1 px-2.5 py-1 bg-slate-950/80 backdrop-blur-md text-emerald-400 rounded-md border border-emerald-500/30 text-xs font-black">
              ★ {property.overallScore.toFixed(1)} / 5.0
            </div>
          </div>

          {/* Price & Name overlay */}
          <div className="absolute bottom-3 left-3 right-3 z-10">
            <div className="text-xs text-slate-300 font-medium flex items-center gap-1 mb-0.5">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>{property.region}</span>
              <span className="text-slate-500">•</span>
              <span>{property.district}</span>
            </div>
            <h3 className="text-lg font-black text-white group-hover:text-emerald-300 transition-colors truncate">
              {property.name}
            </h3>
            <div className="text-emerald-400 font-extrabold text-lg mt-0.5 tracking-tight">
              {property.price}
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-3">
          
          {/* Station distance & commute */}
          <div className="bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50 text-xs text-slate-300 space-y-1">
            <div className="flex items-start gap-1.5 font-medium">
              <Navigation className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-slate-200">{property.stationDistance}</span>
            </div>
            {property.commuteTimeMap?.gangnam && (
              <div className="text-[11px] text-slate-400 pl-5">
                ⚡ 강남: <span className="text-emerald-300 font-semibold">{property.commuteTimeMap.gangnam}</span> | 판교: <span className="text-emerald-300 font-semibold">{property.commuteTimeMap.pangyo}</span>
              </div>
            )}
          </div>

          {/* 6 Factor Score Bar Matrix with Progress Bars */}
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {/* 1. 대중교통 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">🚆 대중교통망</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.transit.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.transit.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.transit.tag}</div>
            </div>

            {/* 2. 쇼핑/편의 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">🛍️ 쇼핑/편의</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.shopping.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.shopping.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.shopping.tag}</div>
            </div>

            {/* 3. 학교 입지 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">🏫 학교입지(초품아)</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.schoolProximity.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.schoolProximity.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.schoolProximity.tag}</div>
            </div>

            {/* 4. 교육 환경 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">📚 교육환경(학원가)</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.educationEnv.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.educationEnv.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.educationEnv.tag}</div>
            </div>

            {/* 5. 문화/공원 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">🌳 문화/공원</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.culture.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-teal-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.culture.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.culture.tag}</div>
            </div>

            {/* 6. 유흥/쾌적성 */}
            <div className="bg-slate-800/40 p-2 rounded-lg border border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">🌿 유흥/쾌적성</span>
                <span className="text-emerald-400 font-bold">{property.locationScores.livabilityNoise.score}점</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-cyan-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(property.locationScores.livabilityNoise.score / 5) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 truncate">{property.locationScores.livabilityNoise.tag}</div>
            </div>
          </div>

          {/* Recommended For Tags */}
          <div className="flex flex-wrap gap-1">
            {property.recommendedFor.map((rec, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-emerald-500/10 text-emerald-300 text-[10px] font-medium rounded-md border border-emerald-500/20"
              >
                ✓ {rec}
              </span>
            ))}
          </div>

          {/* AI Consultant Short Verdict */}
          <div className="bg-emerald-950/30 border border-emerald-800/40 p-2.5 rounded-xl text-xs text-slate-300">
            <p className="line-clamp-2 text-slate-300">
              <strong className="text-emerald-400 font-bold mr-1">송화 AI 한줄평:</strong>
              {property.consultantVerdict}
            </p>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-4 pt-0 gap-2 flex items-center">
        <button
          onClick={() => onOpenDetail(property)}
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl text-xs transition flex items-center justify-center gap-1 shadow-md shadow-emerald-900/30"
        >
          <span>6대 입지 정밀 보고서</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onAskAI(property)}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-xl border border-slate-700 transition"
          title="이 매물로 AI 컨설턴트 질문하기"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        <button
          onClick={() => onOpenExport(property)}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition"
          title="JSON / Markdown 데이터 내보내기"
        >
          <FileText className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
