import React, { useState, useMemo } from 'react';
import { PROPERTIES_DATA } from './data/properties';
import { Property, UserPreferences } from './types';
import { Header } from './components/Header';
import { FilterSection } from './components/FilterSection';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { AIChatConsultant } from './components/AIChatConsultant';
import { GyeonggiMapOverview } from './components/GyeonggiMapOverview';
import { ExportViewModal } from './components/ExportViewModal';
import { LocationFactorRadar } from './components/LocationFactorRadar';
import { Building2, Sparkles, SlidersHorizontal, ArrowUpDown, FileCode, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'properties' | 'analysis' | 'ai_chat' | 'map' | 'export'>('properties');
  
  const defaultPreferences: UserPreferences = {
    regions: [],
    housingType: 'all',
    dealType: 'all',
    maxPrice: 160000,
    minPrice: 0,
    familyType: 'all',
    commuteDestination: 'all',
    minOverallScore: 0,
  };

  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'score' | 'price_asc' | 'price_desc'>('score');

  // Filter Properties
  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((prop) => {
      // 1. Region Filter
      if (preferences.regions.length > 0 && !preferences.regions.includes(prop.region)) {
        return false;
      }

      // 2. Housing Sector / Type Filter
      if (preferences.sectorToggle === 'public') {
        if (prop.housingType !== 'public_sale' && prop.housingType !== 'public_rental') return false;
      } else if (preferences.sectorToggle === 'private') {
        if (prop.housingType !== 'private_apt' && prop.housingType !== 'villa_multi' && prop.housingType !== 'pre_sale') return false;
      } else if (preferences.housingType !== 'all' && prop.housingType !== preferences.housingType) {
        return false;
      }

      // 3. Deal Type
      if (preferences.dealType !== 'all' && prop.dealType !== preferences.dealType) {
        return false;
      }

      // 4. Price Limit
      if (preferences.maxPrice < 160000 && prop.priceValue > preferences.maxPrice) {
        return false;
      }

      // 5. Min Overall Score
      if (preferences.minOverallScore > 0 && prop.overallScore < preferences.minOverallScore) {
        return false;
      }

      // 6. Individual 6 Factor Slider Min Scores
      if (preferences.factorMinScores) {
        const { transit, shopping, culture, educationEnv, schoolProximity, livabilityNoise } = preferences.factorMinScores;
        if (transit > 1 && prop.locationScores.transit.score < transit) return false;
        if (shopping > 1 && prop.locationScores.shopping.score < shopping) return false;
        if (culture > 1 && prop.locationScores.culture.score < culture) return false;
        if (educationEnv > 1 && prop.locationScores.educationEnv.score < educationEnv) return false;
        if (schoolProximity > 1 && prop.locationScores.schoolProximity.score < schoolProximity) return false;
        if (livabilityNoise > 1 && prop.locationScores.livabilityNoise.score < livabilityNoise) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'score') return b.overallScore - a.overallScore;
      if (sortBy === 'price_asc') return a.priceValue - b.priceValue;
      if (sortBy === 'price_desc') return b.priceValue - a.priceValue;
      return 0;
    });
  }, [preferences, sortBy]);

  const handleResetFilters = () => {
    setPreferences(defaultPreferences);
  };

  const handleOpenDetail = (prop: Property) => {
    setSelectedProperty(prop);
    setDetailModalOpen(true);
  };

  const handleAskAI = (prop: Property) => {
    setSelectedProperty(prop);
    setActiveTab('ai_chat');
  };

  const handleOpenExport = (prop?: Property) => {
    if (prop) setSelectedProperty(prop);
    setExportModalOpen(true);
  };

  const handleSelectRegionFromMap = (regionVal: string) => {
    setPreferences((prev) => ({
      ...prev,
      regions: [regionVal],
    }));
    setActiveTab('properties');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetFilters={handleResetFilters}
        totalMatches={filteredProperties.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Banner Announcement */}
        <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-teal-950/80 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5 mr-1 text-emerald-400" /> 송화 AI 전문 알고리즘
              </span>
              <span className="text-xs text-slate-400 font-medium">경기도 남부 전역 (수원·용인·화성·성남·평택·안양)</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white">
              수요자 라이프스타일 맞춤 매물 추천 및 입지 평가 6대 요소 정밀 솔루션
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              대중교통망, 쇼핑/편의, 문화/공원, 교육환경, 초품아 학교입지, 유흥/쾌적성을 종합 평가하여 최적의 단지를 도출합니다.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('ai_chat')}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-emerald-900/30 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 실시간 상담</span>
            </button>
            <button
              onClick={() => handleOpenExport()}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>GitHub/Vercel 내보내기</span>
            </button>
          </div>
        </div>

        {/* TAB 1: PROPERTIES DISCOVERY */}
        {activeTab === 'properties' && (
          <div className="space-y-6">
            
            {/* Filter controls */}
            <FilterSection preferences={preferences} setPreferences={setPreferences} />

            {/* List Controls Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300 font-bold">
                  총 <strong className="text-emerald-400 text-sm">{filteredProperties.length}</strong>개의 맞춤 추천 매물이 검색되었습니다.
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" /> 정렬:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  <option value="score">입지 종합평점 높은순</option>
                  <option value="price_asc">가격/보증금 낮은순</option>
                  <option value="price_desc">가격/보증금 높은순</option>
                </select>
              </div>
            </div>

            {/* Property Cards Grid */}
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onOpenDetail={handleOpenDetail}
                    onAskAI={handleAskAI}
                    onOpenExport={handleOpenExport}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
                <SlidersHorizontal className="w-10 h-10 mx-auto text-slate-600" />
                <h3 className="text-base font-bold text-slate-200">조건에 부합하는 매물이 없습니다.</h3>
                <p className="text-xs text-slate-400">
                  희망 권역이나 최대 예산 상한선을 넓혀 재검색해보세요.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold text-xs rounded-xl border border-slate-700 transition inline-block mt-2"
                >
                  검색 조건 전체 초기화
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: LOCATION FACTORS DETAILED ANALYSIS */}
        {activeTab === 'analysis' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                송화 부동산 AI의 입지 평가 6대 핵심 요소 체계
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                부동산의 가치는 브랜드나 연식뿐만 아니라 **입지 6대 요소**의 상호 작용에서 결정됩니다.
                송화 부동산 AI는 경기도 남부의 각 지역별 공공/민간 데이터 및 실시간 교통망을 종합하여 5점 만점 척도로 평가합니다.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-3">
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-blue-400 flex items-center gap-1.5">
                    <span>🚆</span> 1. 대중교통망
                  </h4>
                  <p className="text-xs text-slate-300">
                    GTX-A/C, 신분당선, 1/4호선, 신안산선, 광역버스 접근성을 평가하여 강남·판교·여의도 주요 업무지구 소요시간 산출.
                  </p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-indigo-400 flex items-center gap-1.5">
                    <span>🛍️</span> 2. 쇼핑/편의시설
                  </h4>
                  <p className="text-xs text-slate-300">
                    대형마트(이마트, 트레이더스, 홈플러스), 백화점(현대, 롯데, 갤러리아), 슬세권 상권 밀집도 정밀 도출.
                  </p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-emerald-400 flex items-center gap-1.5">
                    <span>🌳</span> 3. 문화/공원
                  </h4>
                  <p className="text-xs text-slate-300">
                    광교호수공원, 동탄여울공원, 백운호수, 근린공원, 시립 도서관 및 대형 체육문화센터 접근성 반영.
                  </p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-amber-400 flex items-center gap-1.5">
                    <span>📚</span> 4. 교육환경
                  </h4>
                  <p className="text-xs text-slate-300">
                    평촌 학원가, 수지구청 학원가, 광교/망포/동탄 밀집 학원가 및 시립도서관 라이딩 동선 반영.
                  </p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-rose-400 flex items-center gap-1.5">
                    <span>🏫</span> 5. 학교 입지 (초품아)
                  </h4>
                  <p className="text-xs text-slate-300">
                    초등학교를 단지 내 품었는지(초품아), 도보 통학 시 큰길 신호등 건넘 여부, 중고교 도보 통학거리 평가.
                  </p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
                  <h4 className="font-bold text-sm text-teal-400 flex items-center gap-1.5">
                    <span>🌿</span> 6. 유흥 및 쾌적성
                  </h4>
                  <p className="text-xs text-slate-300">
                    유흥업소 및 청소년 유해시설 차단 정도, 주야간 정숙성, 대로변 차음 설계 및 친환경 쾌적성 지수.
                  </p>
                </div>
              </div>
            </div>

            {/* Radar sample for top recommended property */}
            {filteredProperties.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white">
                  현재 검색 1순위 추천 매물: {filteredProperties[0].name}
                </h3>
                <LocationFactorRadar
                  scores={filteredProperties[0].locationScores}
                  overallScore={filteredProperties[0].overallScore}
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 3: AI CHAT CONSULTANT */}
        {activeTab === 'ai_chat' && (
          <AIChatConsultant
            userPreferences={preferences}
            selectedProperty={selectedProperty}
          />
        )}

        {/* TAB 4: GYEONGGI MAP OVERVIEW */}
        {activeTab === 'map' && (
          <GyeonggiMapOverview
            onSelectRegionFilter={handleSelectRegionFromMap}
            selectedRegions={preferences.regions}
          />
        )}

        {/* TAB 5: EXPORT CENTER */}
        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FileCode className="w-5 h-5 text-emerald-400" />
                깃허브(GitHub) 및 버셀(Vercel) 구현용 데이터 규격 안내
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                송화 부동산 AI 전문 컨설턴트는 웹 서비스 배포 및 REST API 표준에 호환되도록 완벽한 <strong>JSON</strong> 및 <strong>Markdown</strong> 출력물을 제공합니다.
              </p>
              <button
                onClick={() => setExportModalOpen(true)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-emerald-900/30 flex items-center gap-2"
              >
                <FileCode className="w-4 h-4" />
                <span>전체 내보내기 대화상자 열기</span>
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Detail Modal */}
      {detailModalOpen && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setDetailModalOpen(false)}
          onConsultAI={handleAskAI}
          onOpenExport={handleOpenExport}
          userPreferences={preferences}
        />
      )}

      {/* Export Modal */}
      {exportModalOpen && (
        <ExportViewModal
          properties={filteredProperties}
          selectedProperty={selectedProperty}
          userPreferences={preferences}
          onClose={() => setExportModalOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500 mt-12">
        <p>© 2026 송화 부동산 AI 전문 컨설턴트. 경기도 남부 공공 및 민간 주택 입지 분석 전문.</p>
        <p className="text-[11px] text-slate-600 mt-1">
          Powered by Gemini 3.6 Flash • Gyeonggi Southern Real Estate AI Location Intelligence System
        </p>
      </footer>

    </div>
  );
}
