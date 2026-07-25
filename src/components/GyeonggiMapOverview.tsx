import React from 'react';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';

interface GyeonggiMapOverviewProps {
  onSelectRegionFilter: (regionVal: string) => void;
  selectedRegions: string[];
}

export const GyeonggiMapOverview: React.FC<GyeonggiMapOverviewProps> = ({
  onSelectRegionFilter,
  selectedRegions,
}) => {
  const hubs = [
    {
      id: '성남시 분당구/판교',
      title: '성남 판교 · 분당 권역',
      sub: '대한민국 IT·테크 수도 & 신분당선 강남 15분',
      gtx: 'GTX-A 성남역 / 신분당선 판교역',
      highlight: '판교 테크노밸리, 현대백화점, 판교도서관, 학원가',
      badge: 'IT 직주근접 1위',
    },
    {
      id: '수원시 영통구/광교',
      title: '수원 광교 · 영통 · 망포 권역',
      sub: '삼성전자 디지털시티 & 호수공원 프리미엄',
      gtx: '신분당선 광교중앙역 / 수인분당선 망포역',
      highlight: '광교호수공원, 갤러리아, 망포 학원가, 경기 도청',
      badge: '삼성전자 직주근접',
    },
    {
      id: '화성시 동탄2신도시',
      title: '화성 동탄1·2 · 봉담 · 병점 권역',
      sub: 'GTX-A 개통 수혜 & 동탄2 신도시 랜드마크',
      gtx: 'GTX-A 동탄역 / SRT / 트램 예정',
      highlight: '동탄여울공원, 롯데백화점, 초품아, 자이 라피네',
      badge: 'GTX-A 대장주',
    },
    {
      id: '용인시 수지구',
      title: '용인 수지 · 기흥 · 처인 권역',
      sub: '수지구청 명문 학원가 & 신분당선 역세권',
      gtx: '신분당선 수지구청역 / 용인 반도체 클러스터',
      highlight: '수지구청 학원가, 수지고, 신봉천, 롯데몰 수지',
      badge: '수도권 최강 학원가',
    },
    {
      id: '평택시 고덕신도시',
      title: '평택 고덕신도시 · 지제 권역',
      sub: '세계 최대 삼성전자 평택캠퍼스 직주근접',
      gtx: 'SRT/1호선 평택지제역 / BRT 급행',
      highlight: '함박산 중앙공원, 고덕 에듀타운, 서정리역',
      badge: '반도체 성장 중심지',
    },
    {
      id: '안양/의왕/군포',
      title: '안양 평촌 · 의왕 백운밸리 권역',
      sub: '평촌 명문 학원가 & 백운호수 힐링 상권',
      gtx: '월곶판교선 안양운동장역 / 인덕원 GTX-C',
      highlight: '평촌 학원가, 롯데 타임빌라스, 백운호수',
      badge: '교육 & 배산임수 힐링',
    },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-6">
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-4 gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            경기도 남부 6대 입지 핵심 거점 한눈에 보기
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            원하시는 권역을 클릭하시면 해당 지역 매물로 즉시 맞춤 필터링됩니다.
          </p>
        </div>
        <span className="text-xs px-3 py-1 bg-emerald-500/10 text-emerald-300 rounded-full border border-emerald-500/20 font-semibold">
          GTX-A · 신분당선 · 삼성 반도체 연결망
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hubs.map((hub) => {
          const isSelected = selectedRegions.includes(hub.id);
          return (
            <div
              key={hub.id}
              onClick={() => onSelectRegionFilter(hub.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative overflow-hidden flex flex-col justify-between group ${
                isSelected
                  ? 'bg-slate-800 border-emerald-400 ring-2 ring-emerald-500/30 shadow-lg shadow-emerald-950/50'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {hub.badge}
                  </span>
                  {isSelected && (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      ✓ 선택됨
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {hub.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{hub.sub}</p>
                </div>

                <div className="space-y-1 text-xs pt-1 border-t border-slate-800">
                  <div className="text-cyan-400 font-semibold flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{hub.gtx}</span>
                  </div>
                  <div className="text-slate-300 text-[11px] leading-relaxed">
                    🌟 <strong className="text-slate-200">주요인프라:</strong> {hub.highlight}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-bold group-hover:translate-x-1 transition-transform">
                <span>이 권역 매물 바로보기</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
