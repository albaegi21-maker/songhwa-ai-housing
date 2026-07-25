import React, { useState } from 'react';
import { Property, AIReportData } from '../types';
import { X, MapPin, Building, Sparkles, Navigation, CheckCircle2, AlertTriangle, FileCode, Copy, Check, MessageSquare } from 'lucide-react';
import { LocationFactorRadar } from './LocationFactorRadar';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onConsultAI: (property: Property) => void;
  onOpenExport: (property: Property) => void;
  userPreferences: any;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onConsultAI,
  onOpenExport,
  userPreferences,
}) => {
  if (!property) return null;

  const [aiReport, setAiReport] = useState<AIReportData | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const handleGenerateAIReport = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ property, userPreferences }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiReport(data);
      }
    } catch (err) {
      console.error('Failed to generate AI report:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(label);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-slate-100 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-600 text-white">
                {property.housingTypeLabel}
              </span>
              <span className="text-xs text-slate-400">{property.region} • {property.district}</span>
            </div>
            <h2 className="text-xl font-black text-white mt-1">{property.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Main Info Hero */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="relative h-64 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={property.images[0]}
                alt={property.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-2xl font-black text-emerald-400">{property.price}</div>
                <div className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {property.address}
                </div>
              </div>
            </div>

            <div className="space-y-3 bg-slate-800/40 p-4 rounded-xl border border-slate-800 text-xs">
              <h3 className="font-bold text-slate-200 text-sm border-b border-slate-700/60 pb-2 flex items-center justify-between">
                <span>단지 기본정보 및 주거 사양</span>
                <span className="text-emerald-400 font-extrabold text-sm">종합 {property.overallScore} / 5.0</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-3 text-slate-300">
                <div><span className="text-slate-400 block">면적/평형</span> <strong className="text-slate-100">{property.area}</strong></div>
                <div><span className="text-slate-400 block">방/욕실</span> <strong className="text-slate-100">{property.bedrooms}룸 / {property.bathrooms}욕실</strong></div>
                <div><span className="text-slate-400 block">층수</span> <strong className="text-slate-100">{property.floor}</strong></div>
                <div><span className="text-slate-400 block">준공년도</span> <strong className="text-slate-100">{property.builtYear}</strong></div>
                <div><span className="text-slate-400 block">총 세대수</span> <strong className="text-slate-100">{property.totalUnits}세대</strong></div>
                <div><span className="text-slate-400 block">거래 형태</span> <strong className="text-slate-100">{property.dealTypeLabel}</strong></div>
              </div>

              <div className="pt-2 border-t border-slate-700/60 space-y-1">
                <span className="text-slate-400 font-semibold block">주요 교통 접근성</span>
                <p className="text-slate-200 flex items-center gap-1.5 font-medium">
                  <Navigation className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  {property.stationDistance}
                </p>
                {property.commuteTimeMap && (
                  <div className="text-[11px] text-slate-400 pt-1 space-y-0.5">
                    <div>• 강남역: <span className="text-emerald-300 font-bold">{property.commuteTimeMap.gangnam}</span></div>
                    <div>• 판교테크노밸리: <span className="text-emerald-300 font-bold">{property.commuteTimeMap.pangyo}</span></div>
                    <div>• 삼성전자 사업장: <span className="text-emerald-300 font-bold">{property.commuteTimeMap.samsungSuwon}</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 6 Location Factors Visual Radar */}
          <LocationFactorRadar scores={property.locationScores} overallScore={property.overallScore} />

          {/* Detailed Breakdown for each of the 6 factors */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>입지 평가 6대 요소 상세 모니터링 분석</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              
              {/* 1. 대중교통망 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>🚆</span> 1. 대중교통망
                  </span>
                  <span className="text-emerald-400">{property.locationScores.transit.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.transit.details}
                </p>
              </div>

              {/* 2. 쇼핑/편의시설 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>🛍️</span> 2. 쇼핑/편의시설
                  </span>
                  <span className="text-emerald-400">{property.locationScores.shopping.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.shopping.details}
                </p>
              </div>

              {/* 3. 문화/공원 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>🌳</span> 3. 문화/공원
                  </span>
                  <span className="text-emerald-400">{property.locationScores.culture.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.culture.details}
                </p>
              </div>

              {/* 4. 교육환경 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>📚</span> 4. 교육환경
                  </span>
                  <span className="text-emerald-400">{property.locationScores.educationEnv.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.educationEnv.details}
                </p>
              </div>

              {/* 5. 학교 입지 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>🏫</span> 5. 학교 입지 (초품아)
                  </span>
                  <span className="text-emerald-400">{property.locationScores.schoolProximity.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.schoolProximity.details}
                </p>
              </div>

              {/* 6. 유흥 및 쾌적성 */}
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center text-slate-200 font-bold">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span>🌿</span> 6. 유흥 및 쾌적성
                  </span>
                  <span className="text-emerald-400">{property.locationScores.livabilityNoise.score} / 5.0</span>
                </div>
                <p className="text-slate-300 leading-relaxed pt-1">
                  {property.locationScores.livabilityNoise.details}
                </p>
              </div>

            </div>
          </div>

          {/* Highlights & Risk */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-emerald-950/20 border border-emerald-800/50 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                <CheckCircle2 className="w-4 h-4" /> 핵심 강점 요약
              </h4>
              <ul className="space-y-1 text-slate-300">
                {property.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-400">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-950/20 border border-amber-800/50 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
                <AlertTriangle className="w-4 h-4" /> 고려사항 및 참고노트
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {property.riskOrNote}
              </p>
            </div>
          </div>

          {/* Songhwa Consultant Final Verdict */}
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 p-5 rounded-2xl text-xs space-y-2 shadow-lg">
            <h4 className="font-extrabold text-sm text-emerald-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              송화 부동산 AI 전문 컨설턴트 종합 분석 소견
            </h4>
            <p className="text-slate-200 text-sm leading-relaxed font-medium">
              "{property.consultantVerdict}"
            </p>
          </div>

          {/* Dynamic AI Generated Deep Report (Gemini API) */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-cyan-400" />
                  Gemini AI 맞춤 실시간 리포트 생성
                </h4>
                <p className="text-xs text-slate-400">
                  현재 사용자 검색 조건과 매물을 종합하여 AI가 정밀 분석 마크다운 보고서를 즉시 작성합니다.
                </p>
              </div>
              <button
                onClick={handleGenerateAIReport}
                disabled={isGenerating}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>AI 리포트 작성 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI 리포트 자동 생성</span>
                  </>
                )}
              </button>
            </div>

            {aiReport && (
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-3 mt-3 animate-fadeIn">
                <div className="text-emerald-300 font-bold text-sm">{aiReport.summary}</div>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {aiReport.commuteAnalysis}
                </p>
                <div className="p-3 bg-slate-950 rounded-lg font-mono text-[11px] text-slate-300 overflow-x-auto max-h-48 border border-slate-800">
                  <pre>{aiReport.markdownReport}</pre>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => copyToClipboard(aiReport.markdownReport, 'ai_md')}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center gap-1 text-[11px]"
                  >
                    {copiedFormat === 'ai_md' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>마크다운 리포트 복사</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/90 border-t border-slate-800 backdrop-blur-md">
          <div className="flex gap-2">
            <button
              onClick={() => onOpenExport(property)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>JSON/MD 내보내기</span>
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                onClose();
                onConsultAI(property);
              }}
              className="px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-md shadow-emerald-900/30"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>이 매물로 AI 컨설턴트와 대화하기</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
