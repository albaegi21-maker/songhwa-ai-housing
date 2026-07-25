export type HousingType = 'all' | 'public_sale' | 'public_rental' | 'private_apt' | 'villa_multi' | 'pre_sale';
export type DealType = 'all' | 'sale' | 'jeonse' | 'monthly' | 'pre_sale';
export type FamilyType = 'all' | 'single' | 'newlywed' | 'child_young' | 'child_student' | 'retired';
export type CommuteDestination = 'all' | 'gangnam' | 'pangyo' | 'samsung_suwon_gihung' | 'samsung_pyeongtaek' | 'yeouido' | 'gwanghwamun' | 'dongtan_tech';

export interface LocationFactorScore {
  score: number; // 1.0 ~ 5.0
  details: string;
  tag: string;
}

export interface LocationFactors {
  transit: LocationFactorScore;       // 1. 대중교통망 (GTX, 신분당선, 지하철, 광역버스)
  shopping: LocationFactorScore;      // 2. 쇼핑/편의시설 (대형마트, 백화점, 상권)
  culture: LocationFactorScore;       // 3. 문화/공원 (문화센터, 호수공원, 체육시설)
  educationEnv: LocationFactorScore;  // 4. 교육환경 (학원가, 도서관, 교육 특화 구역)
  schoolProximity: LocationFactorScore; // 5. 학교 입지 (초중고 품아, 도보 통학)
  livabilityNoise: LocationFactorScore; // 6. 유흥 및 쾌적성 (유흥업소 밀집도, 소음, 쾌적성)
}

export interface Property {
  id: string;
  name: string;
  region: string; // 예: "성남시 분당구/판교"
  district: string; // 예: "판교"
  housingType: 'public_sale' | 'public_rental' | 'private_apt' | 'villa_multi' | 'pre_sale';
  housingTypeLabel: string;
  dealType: 'sale' | 'jeonse' | 'monthly' | 'pre_sale';
  dealTypeLabel: string;
  price: string;
  priceValue: number; // 만원 단위 (예: 85000 = 8.5억)
  area: string;
  bedrooms: number;
  bathrooms: number;
  floor: string;
  builtYear: string;
  totalUnits: number;
  address: string;
  stationDistance: string;
  badge?: string;
  images: string[];
  locationScores: LocationFactors;
  overallScore: number;
  recommendedFor: string[];
  keyFeatures: string[];
  riskOrNote: string;
  consultantVerdict: string;
  commuteTimeMap: {
    gangnam: string;
    pangyo: string;
    samsungSuwon: string;
  };
}

export interface UserPreferences {
  regions: string[];
  housingType: HousingType;
  dealType: DealType;
  maxPrice: number; // 만원 단위
  minPrice: number; // 만원 단위
  familyType: FamilyType;
  commuteDestination: CommuteDestination;
  minOverallScore: number;
  sectorToggle?: 'all' | 'public' | 'private'; // 공공 vs 민간 주택 간편 토글
  factorMinScores?: {
    transit: number;       // 1. 대중교통망 (1~5점)
    shopping: number;      // 2. 쇼핑/편의 (1~5점)
    culture: number;       // 3. 문화/공원 (1~5점)
    educationEnv: number;  // 4. 교육환경 (1~5점)
    schoolProximity: number;// 5. 학교 입지 (1~5점)
    livabilityNoise: number;// 6. 유흥/쾌적성 (1~5점)
  };
  prioritizedFactor?: keyof LocationFactors | 'overall';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AIReportData {
  summary: string;
  scoreBreakdown: {
    transit: { score: number; comment: string };
    shopping: { score: number; comment: string };
    culture: { score: number; comment: string };
    educationEnv: { score: number; comment: string };
    schoolProximity: { score: number; comment: string };
    livabilityNoise: { score: number; comment: string };
  };
  overallScore: number;
  keyHighlights: string[];
  riskFactors: string[];
  commuteAnalysis: string;
  investmentAndLivingAdvice: string;
  markdownReport: string;
}
