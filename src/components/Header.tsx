import React from 'react';
import { Building2, Sparkles, MapPin, MessageSquare, Code, RefreshCw, BarChart3, FileSpreadsheet } from 'lucide-react';

interface HeaderProps {
  activeTab: 'properties' | 'analysis' | 'ai_chat' | 'map' | 'export';
  setActiveTab: (tab: 'properties' | 'analysis' | 'ai_chat' | 'map' | 'export') => void;
  onResetFilters: () => void;
  totalMatches: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onResetFilters,
  totalMatches,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-emerald-900/30 ring-1 ring-white/20">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
                    송화 부동산 <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">AI 컨설턴트</span>
                  </h1>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    <Sparkles className="w-3 h-3 mr-1" /> 경기 남부 전문
                  </span>
                </div>
                <p className="text-xs text-slate-400 hidden sm:block">
                  수원·용인·화성·성남·평택 공공/민간 주택 맞춤 추천 & 입지 평가 6대 요소
                </p>
              </div>
            </div>

            <button
              onClick={onResetFilters}
              className="md:hidden flex items-center gap-1 text-xs px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition"
              title="검색 조건 초기화"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>초기화</span>
            </button>
          </div>

          {/* Nav Tabs */}
          <nav className="flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 w-full md:w-auto overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('properties')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'properties'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>매물 탐색</span>
              <span className="ml-0.5 px-1.5 py-0.2 bg-slate-950/40 rounded-full text-[10px] font-bold">
                {totalMatches}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'analysis'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>입지 6대 요소</span>
            </button>

            <button
              onClick={() => setActiveTab('ai_chat')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'ai_chat'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-900/40 ring-1 ring-teal-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
              <span>송화 AI 채팅</span>
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'map'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>경기 남부 지도</span>
            </button>

            <button
              onClick={() => setActiveTab('export')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'export'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40 ring-1 ring-emerald-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>JSON/MD 내보내기</span>
            </button>
          </nav>

          {/* Reset Filters Desktop Button */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 rounded-lg border border-slate-700 transition"
              title="모든 필터 초기화"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>조건 초기화</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
