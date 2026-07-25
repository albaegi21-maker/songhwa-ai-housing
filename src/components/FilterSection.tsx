import React, { useState } from 'react';
import {
  REGION_OPTIONS,
  HOUSING_TYPE_OPTIONS,
  DEAL_TYPE_OPTIONS,
  FAMILY_TYPE_OPTIONS,
  COMMUTE_OPTIONS,
} from '../data/properties';
import { UserPreferences, HousingType, DealType, FamilyType, CommuteDestination } from '../types';
import { Filter, DollarSign, Users, Navigation, MapPin, Building, Star, Check, Sliders, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterSectionProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
}

export const FilterSection: React.FC<FilterSectionProps> = ({ preferences, setPreferences }) => {
  const [showAdvancedFactors, setShowAdvancedFactors] = useState<boolean>(true);

  const toggleRegion = (regionVal: string) => {
    setPreferences((prev) => {
      const exists = prev.regions.includes(regionVal);
      if (exists) {
        return { ...prev, regions: prev.regions.filter((r) => r !== regionVal) };
      } else {
        return { ...prev, regions: [...prev.regions, regionVal] };
      }
    });
  };

  const handleMaxPriceChange = (val: number) => {
    setPreferences((prev) => ({ ...prev, maxPrice: val }));
  };

  const handleSectorToggle = (sector: 'all' | 'public' | 'private') => {
    setPreferences((prev) => {
      let newHousingType: HousingType = prev.housingType;
      if (sector === 'public') newHousingType = 'public_sale';
      else if (sector === 'private') newHousingType = 'private_apt';
      else newHousingType = 'all';

      return {
        ...prev,
        sectorToggle: sector,
        housingType: newHousingType,
      };
    });
  };

  const handleFactorSliderChange = (factorKey: 'transit' | 'shopping' | 'culture' | 'educationEnv' | 'schoolProximity' | 'livabilityNoise', value: number) => {
    setPreferences((prev) => ({
      ...prev,
      factorMinScores: {
        transit: prev.factorMinScores?.transit || 1,
        shopping: prev.factorMinScores?.shopping || 1,
        culture: prev.factorMinScores?.culture || 1,
        educationEnv: prev.factorMinScores?.educationEnv || 1,
        schoolProximity: prev.factorMinScores?.schoolProximity || 1,
        livabilityNoise: prev.factorMinScores?.livabilityNoise || 1,
        [factorKey]: value,
      },
    }));
  };

  const factorMin = preferences.factorMinScores || {
    transit: 1,
    shopping: 1,
    culture: 1,
    educationEnv: 1,
    schoolProximity: 1,
    livabilityNoise: 1,
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-slate-100 shadow-xl mb-6 space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-400" />
          <span>수요자 맞춤 필터 & 6대 입지 모니터링 조건 설정</span>
        </h2>
        <span className="text-xs text-slate-400">
          {preferences.regions.length === 0 ? '전 지역' : `${preferences.regions.length}개 권역 선택됨`}
        </span>
      </div>

      {/* Main Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* 1. 공공 / 민간 주택 선택 토글 버튼 */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-2">
            <Building className="w-3.5 h-3.5 text-emerald-400" />
            <span>공공 / 민간 주택 선택</span>
          </label>
          <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => handleSectorToggle('all')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                (preferences.sectorToggle || 'all') === 'all'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              전체 주택
            </button>
            <button
              type="button"
              onClick={() => handleSectorToggle('public')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                preferences.sectorToggle === 'public'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🏛️ 공공분양/임대
            </button>
            <button
              type="button"
              onClick={() => handleSectorToggle('private')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                preferences.sectorToggle === 'private'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🏙️ 민간 아파트
            </button>
          </div>
        </div>

        {/* 2. 희망 권역 선택 */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>희망 권역 (복수 선택 가능)</span>
          </label>
          <div className="flex flex-wrap gap-1">
            {REGION_OPTIONS.map((reg) => {
              const isSelected = preferences.regions.includes(reg.value);
              return (
                <button
                  key={reg.value}
                  type="button"
                  onClick={() => toggleRegion(reg.value)}
                  className={`text-[11px] px-2 py-1 rounded-lg border transition-all flex items-center gap-1 ${
                    isSelected
                      ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50 font-semibold shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-emerald-400" />}
                  <span>{reg.label.split(' ')[0]} {reg.label.split(' ')[1]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. 최대 예산 범위 */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>최대 예산 상한선</span>
            </label>
            <span className="text-xs font-bold text-emerald-400">
              {preferences.maxPrice >= 160000
                ? '제한없음'
                : `${(preferences.maxPrice / 10000).toFixed(1)}억원 이하`}
            </span>
          </div>

          <input
            type="range"
            min={30000}
            max={160000}
            step={5000}
            value={preferences.maxPrice}
            onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
            className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>3억</span>
            <span>6억</span>
            <span>9억</span>
            <span>12억</span>
            <span>16억 이상</span>
          </div>
        </div>

        {/* 4. 가구 구조 */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>가구 구조 & 라이프스타일</span>
          </label>
          <select
            value={preferences.familyType}
            onChange={(e) => setPreferences((p) => ({ ...p, familyType: e.target.value as FamilyType }))}
            className="w-full text-xs bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            {FAMILY_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 5. 출퇴근지 */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
            <Navigation className="w-3.5 h-3.5 text-emerald-400" />
            <span>주요 출퇴근 동선</span>
          </label>
          <select
            value={preferences.commuteDestination}
            onChange={(e) => setPreferences((p) => ({ ...p, commuteDestination: e.target.value as CommuteDestination }))}
            className="w-full text-xs bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            {COMMUTE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 6. 종합평점 최소 기준 */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
            <Star className="w-3.5 h-3.5 text-emerald-400" />
            <span>종합 입지 최소 평점</span>
          </label>
          <div className="flex gap-2">
            {[0, 4.0, 4.5, 4.8].map((score) => (
              <button
                key={score}
                type="button"
                onClick={() => setPreferences((p) => ({ ...p, minOverallScore: score }))}
                className={`flex-1 text-xs py-2 rounded-lg border text-center transition ${
                  preferences.minOverallScore === score
                    ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500 font-semibold'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200'
                }`}
              >
                {score === 0 ? '전체' : `${score}점↑`}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* 6대 입지 요소 개별 슬라이더 필터 토글 */}
      <div className="pt-3 border-t border-slate-800">
        <button
          type="button"
          onClick={() => setShowAdvancedFactors(!showAdvancedFactors)}
          className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>입지 평가 6대 항목별 최소 점수 슬라이더 (1~5점) {showAdvancedFactors ? '접기' : '펼치기'}</span>
          {showAdvancedFactors ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showAdvancedFactors && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-xs">
            
            {/* 1. 대중교통망 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>🚆 1. 대중교통망</span>
                <span className="text-emerald-400 font-bold">{factorMin.transit}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.transit}
                onChange={(e) => handleFactorSliderChange('transit', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* 2. 쇼핑/편의 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>🛍️ 2. 쇼핑 & 편의</span>
                <span className="text-emerald-400 font-bold">{factorMin.shopping}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.shopping}
                onChange={(e) => handleFactorSliderChange('shopping', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* 3. 문화/공원 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>🌳 3. 문화 & 녹지공원</span>
                <span className="text-emerald-400 font-bold">{factorMin.culture}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.culture}
                onChange={(e) => handleFactorSliderChange('culture', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* 4. 교육환경 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>📚 4. 교육환경 (학원가)</span>
                <span className="text-emerald-400 font-bold">{factorMin.educationEnv}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.educationEnv}
                onChange={(e) => handleFactorSliderChange('educationEnv', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* 5. 학교 입지 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>🏫 5. 학교 입지 (초품아)</span>
                <span className="text-emerald-400 font-bold">{factorMin.schoolProximity}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.schoolProximity}
                onChange={(e) => handleFactorSliderChange('schoolProximity', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* 6. 유흥 및 쾌적성 */}
            <div className="space-y-1">
              <div className="flex justify-between font-semibold text-slate-300">
                <span>🌿 6. 유흥 & 주거 쾌적성</span>
                <span className="text-emerald-400 font-bold">{factorMin.livabilityNoise}점 이상</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={factorMin.livabilityNoise}
                onChange={(e) => handleFactorSliderChange('livabilityNoise', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

          </div>
        )}
      </div>

    </div>
  );
};

