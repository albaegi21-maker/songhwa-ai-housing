import React, { useState } from 'react';
import { Property, UserPreferences } from '../types';
import { X, Code, FileText, Copy, Check, Download, ExternalLink, Sparkles } from 'lucide-react';

interface ExportViewModalProps {
  properties: Property[];
  selectedProperty: Property | null;
  userPreferences: UserPreferences;
  onClose: () => void;
}

export const ExportViewModal: React.FC<ExportViewModalProps> = ({
  properties,
  selectedProperty,
  userPreferences,
  onClose,
}) => {
  const [activeFormat, setActiveFormat] = useState<'json' | 'markdown'>('json');
  const [exportScope, setExportScope] = useState<'selected' | 'filtered'>('selected');
  const [copied, setCopied] = useState<boolean>(false);

  const targetProperties = exportScope === 'selected' && selectedProperty ? [selectedProperty] : properties;

  // Build JSON Structure
  const jsonOutput = JSON.stringify(
    {
      app: '송화 부동산 AI 전문 컨설턴트',
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      targetRegion: 'Gyeonggi Southern (수원, 용인, 화성, 성남, 평택 등)',
      userPreferencesFilter: userPreferences,
      propertiesCount: targetProperties.length,
      properties: targetProperties.map((p) => ({
        id: p.id,
        name: p.name,
        region: p.region,
        district: p.district,
        housingType: p.housingType,
        housingTypeLabel: p.housingTypeLabel,
        dealType: p.dealType,
        dealTypeLabel: p.dealTypeLabel,
        price: p.price,
        priceValue: p.priceValue,
        area: p.area,
        stationDistance: p.stationDistance,
        commuteTimeMap: p.commuteTimeMap,
        overallScore: p.overallScore,
        locationScores: {
          transit: p.locationScores.transit,
          shopping: p.locationScores.shopping,
          culture: p.locationScores.culture,
          educationEnv: p.locationScores.educationEnv,
          schoolProximity: p.locationScores.schoolProximity,
          livabilityNoise: p.locationScores.livabilityNoise,
        },
        recommendedFor: p.recommendedFor,
        keyFeatures: p.keyFeatures,
        riskOrNote: p.riskOrNote,
        consultantVerdict: p.consultantVerdict,
      })),
    },
    null,
    2
  );

  // Build Markdown Structure
  const markdownOutput = `# 🏡 송화 부동산 AI 전문 컨설턴트 - 경기도 남부 입지 분석 보고서

> **생성 시각**: ${new Date().toLocaleString('ko-KR')}
> **대상 지역**: 경기도 남부 (수원, 용인, 화성, 성남, 평택, 안양/의왕 등)
> **분석 매물 수**: ${targetProperties.length}개

---

## 🔍 사용자 맞춤 검색 및 라이프스타일 조건
- **희망 권역**: ${userPreferences.regions.length === 0 ? '전체 권역' : userPreferences.regions.join(', ')}
- **주택 유형**: ${userPreferences.housingType}
- **거래 방식**: ${userPreferences.dealType}
- **예산 상한**: ${userPreferences.maxPrice >= 160000 ? '제한없음' : (userPreferences.maxPrice / 10000) + '억원'}
- **가구 구조**: ${userPreferences.familyType}
- **주요 출퇴근지**: ${userPreferences.commuteDestination}

---

## 📊 추천 매물 및 입지 평가 6대 핵심 요소 분석

${targetProperties
  .map(
    (p, idx) => `### ${idx + 1}. ${p.name}
- **위치/구역**: ${p.region} (${p.district})
- **주택/거래유형**: ${p.housingTypeLabel} / ${p.dealTypeLabel}
- **가격/보증금**: **${p.price}**
- **면적/사양**: ${p.area} | ${p.floor} | 준공 ${p.builtYear}
- **교통 접근성**: ${p.stationDistance}
- **종합 입지 평점**: **★ ${p.overallScore} / 5.0**

#### 🏆 입지 평가 6대 요소 점수표
1. **대중교통망**: ${p.locationScores.transit.score}/5.0 (${p.locationScores.transit.tag}) - ${p.locationScores.transit.details}
2. **쇼핑/편의시설**: ${p.locationScores.shopping.score}/5.0 (${p.locationScores.shopping.tag}) - ${p.locationScores.shopping.details}
3. **문화/공원**: ${p.locationScores.culture.score}/5.0 (${p.locationScores.culture.tag}) - ${p.locationScores.culture.details}
4. **교육환경**: ${p.locationScores.educationEnv.score}/5.0 (${p.locationScores.educationEnv.tag}) - ${p.locationScores.educationEnv.details}
5. **학교 입지 (초품아)**: ${p.locationScores.schoolProximity.score}/5.0 (${p.locationScores.schoolProximity.tag}) - ${p.locationScores.schoolProximity.details}
6. **유흥 및 쾌적성**: ${p.locationScores.livabilityNoise.score}/5.0 (${p.locationScores.livabilityNoise.tag}) - ${p.locationScores.livabilityNoise.details}

#### ⚡ 주요 출퇴근 소요시간
- 강남역: ${p.commuteTimeMap?.gangnam || '분석 중'}
- 판교테크노밸리: ${p.commuteTimeMap?.pangyo || '분석 중'}
- 삼성전자 사업장: ${p.commuteTimeMap?.samsungSuwon || '분석 중'}

#### 💡 송화 AI 전문 컨설턴트 총평
> "${p.consultantVerdict}"
`
  )
  .join('\n---\n\n')}

---
*본 보고서는 GitHub 및 Vercel 웹 서비스로 배포 및 API 연동이 용이하도록 표준화된 Markdown 포맷으로 작성되었습니다.*
`;

  const currentOutput = activeFormat === 'json' ? jsonOutput : markdownOutput;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = `songhwa_realestate_${exportScope}_${Date.now()}.${activeFormat === 'json' ? 'json' : 'md'}`;
    const blob = new Blob([currentOutput], {
      type: activeFormat === 'json' ? 'application/json' : 'text/markdown',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-slate-100 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md">
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-emerald-400" />
              <span>GitHub & Vercel 배포용 구조화된 데이터 내보내기 센터</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              웹 서비스 구현 및 외부 시스템 연동을 위한 표준 JSON & Markdown 포맷을 제공합니다.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Options Bar */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Format Switcher */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveFormat('json')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeFormat === 'json'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>JSON 데이터</span>
            </button>
            <button
              onClick={() => setActiveFormat('markdown')}
              className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
                activeFormat === 'markdown'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>구조화된 Markdown</span>
            </button>
          </div>

          {/* Scope Selection */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-semibold">내보내기 범위:</span>
            {selectedProperty && (
              <button
                onClick={() => setExportScope('selected')}
                className={`px-3 py-1.5 rounded-lg border transition ${
                  exportScope === 'selected'
                    ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500 font-bold'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                선택 매물 ({selectedProperty.name})
              </button>
            )}
            <button
              onClick={() => setExportScope('filtered')}
              className={`px-3 py-1.5 rounded-lg border transition ${
                exportScope === 'filtered'
                  ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500 font-bold'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              현재 검색 매물 전체 ({properties.length}건)
            </button>
          </div>
        </div>

        {/* Code Output Viewer */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950 font-mono text-xs text-slate-200 leading-relaxed">
          <pre className="whitespace-pre-wrap select-all font-mono">{currentOutput}</pre>
        </div>

        {/* Modal Footer Actions */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/90 border-t border-slate-800 backdrop-blur-md">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Vercel / GitHub 배포 API 인프라 즉시 연결 가능</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '복사 완료!' : '클립보드 복사'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-md shadow-emerald-900/30"
            >
              <Download className="w-4 h-4" />
              <span>파일 다운로드</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
