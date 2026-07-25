import { Property } from '../types';

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'prop-pangyo-valley',
    name: '판교 밸리포레 A2블록',
    region: '성남시 분당구/판교',
    district: '판교/시흥',
    housingType: 'public_sale',
    housingTypeLabel: '공공분양 / 신혼희망',
    dealType: 'sale',
    dealTypeLabel: '매매/분양',
    price: '7억 8,500만원',
    priceValue: 78500,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '12층 / 20층',
    builtYear: '2021년 (4년차)',
    totalUnits: 980,
    address: '경기도 성남시 수정구 시흥동 312',
    stationDistance: '판교역(신분당선/경강선) 버스 10분, 신사·강남 광역버스 20분',
    badge: '판교 테크노밸리 직주근접 대표',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.7,
    commuteTimeMap: {
      gangnam: '25분 (신분당선/광역버스)',
      pangyo: '10분 (자차/마을버스)',
      samsungSuwon: '30분 (대왕판교로)'
    },
    locationScores: {
      transit: {
        score: 4.5,
        tag: '판교역 연결 & 광역버스 다수',
        details: '신분당선 판교역까지 버스로 10분 소요. 대왕판교로를 통해 강남역/양재역 직행 광역버스노선 밀집 (25분 진입).'
      },
      shopping: {
        score: 4.8,
        tag: '현대백화점 판교점 인근',
        details: '차량 8분 거리에 판교 현대백화점, 파미에스테이션, 아브뉴프랑 위치. 단지 내 근린생활상가 완비.'
      },
      culture: {
        score: 4.6,
        tag: '금토천 & 화랑공원 숲세권',
        details: '단지 맞은편 금토천 산책로와 화랑공원, 판교청소년수련관 인접. 청정 자연환경과 체육시설 조화.'
      },
      educationEnv: {
        score: 4.5,
        tag: '판교 도서관 & 삼평동 학원가',
        details: '성남시립 판교도서관 이용 편리. 판교 삼평동/백현동 학원가 차량 7분 이동 가능.'
      },
      schoolProximity: {
        score: 4.9,
        tag: '완벽한 초품아 (도보 2분)',
        details: '단지 바로 옆 왕남초등학교 도보 2분 안전 통학로 확보. 도로 건너지 않고 통학 가능.'
      },
      livabilityNoise: {
        score: 4.9,
        tag: '청정 주거단지 & 유해시설 Zero',
        details: '주변 유흥업소 및 유해시설이 전무한 순수 쾌적 주거지. 야간 소음이 적고 자연 친화적.'
      }
    },
    recommendedFor: ['판교 IT 대기업 직장인', '신혼부부 및 미취학 자녀 가구', '조용하고 쾌적한 초품아 선호 세대'],
    keyFeatures: ['판교 제2·제3 테크노밸리 수혜', '초등학교 인접 안전통학', '신분당선 강남 접근성 우수'],
    riskOrNote: '지하철역까지 도보 직접이 아닌 시내버스/마을버스 환승이 필요함.',
    consultantVerdict: '판교 테크노밸리로 출퇴근하는 영유아 자녀 가구에 최고 점수를 부여할 수 있는 단지입니다. 공공분양으로 스타트하기에 매매가 대비 입지 가치가 뛰어납니다.'
  },
  {
    id: 'prop-dongtan-lotte',
    name: '동탄역 롯데캐슬 시그니처',
    region: '화성시 동탄2신도시',
    district: '동탄역/오산동',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'sale',
    dealTypeLabel: '매매',
    price: '14억 5,000만원',
    priceValue: 145000,
    area: '102㎡ (구 41평형)',
    bedrooms: 4,
    bathrooms: 2,
    floor: '35층 / 49층',
    builtYear: '2021년 (5년차)',
    totalUnits: 940,
    address: '경기도 화성시 동탄역로 150',
    stationDistance: 'GTX-A 동탄역 단지 지하 직통 연결 (도보 1분 초역세권)',
    badge: 'GTX-A 동탄역 랜드마크 초역세권',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.9,
    commuteTimeMap: {
      gangnam: '20분 (GTX-A 수서/삼성 환승)',
      pangyo: '18분 (GTX-A/경강선)',
      samsungSuwon: '20분 (자차/버스)'
    },
    locationScores: {
      transit: {
        score: 5.0,
        tag: 'GTX-A + SRT 동탄역 지하직통',
        details: '단지 지하로 동탄역(GTX-A, SRT) 및 지하철 4호선 연장선(예정), 동탄 트램(예정)이 직접 연결되는 남부 최고 교통 요충지.'
      },
      shopping: {
        score: 5.0,
        tag: '롯데백화점 동탄점 슬세권',
        details: '단지 하부몰 및 롯데백화점 동탄점, 롯데시네마, 이마트 트레이더스 도보 2분 완벽 생활권.'
      },
      culture: {
        score: 4.9,
        tag: '동탄여울공원 & 자라뫼공원',
        details: '축구장 40개 규모 동탄여울공원 및 음악분수대, 트라이포트 체육센터가 바로 도보권.'
      },
      educationEnv: {
        score: 4.6,
        tag: '동탄역 시립도서관 & 청계 학원가',
        details: '동탄역 중앙 도서관 인접. 청계동 명문 학원가 셔틀버스 및 픽업 동선 용이.'
      },
      schoolProximity: {
        score: 4.4,
        tag: '여울초등학교 도보 7분',
        details: '여울초등학교 및 여울중학교 도보 7분 통학 가능. 도로 보행자 전용도로로 안전.'
      },
      livabilityNoise: {
        score: 4.5,
        tag: '주상복합 최첨단 방음 & 고급 주거',
        details: '고층 랜드마크로 탁 트인 동탄여울공원 뷰. 하부 상권과 주거동 출입구가 엄격 분리되어 소음 제어 우수.'
      }
    },
    recommendedFor: ['수서·강남·판교 출퇴근 고소득 전문직', '슬세권 및 초역세권 프리미엄 추구 세대', '동탄2 최상급 자산가'],
    keyFeatures: ['GTX-A 초역세권 최고 수혜', '롯데백화점 지하 연결', '동탄여울공원 영구 조망'],
    riskOrNote: '지역 최고 대장주 아파트로 상대적으로 높은 가격대 형성.',
    consultantVerdict: '동탄2신도시의 명실상부한 1티어 대장 단지입니다. GTX-A 개통으로 강남/수서 접근성이 획기적으로 개선되었으며 상권, 교통, 공원의 삼박자를 갖추었습니다.'
  },
  {
    id: 'prop-gwanggyo-jungeung',
    name: '광교 중흥S-클래스',
    region: '수원시 영통구/광교',
    district: '광교신도시/하동',
    housingType: 'private_apt',
    housingTypeLabel: '민간 주상복합',
    dealType: 'sale',
    dealTypeLabel: '매매/전세',
    price: '15억 2,000만원 (전세 7억 5천)',
    priceValue: 152000,
    area: '84㎡ (구 35평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '28층 / 49층',
    builtYear: '2019년 (7년차)',
    totalUnits: 2231,
    address: '경기도 수원시 영통구 광교호수공원로 277',
    stationDistance: '신분당선 광교중앙역 도보 8분 (600m)',
    badge: '광교 호수공원 뷰 & 신분당선 역세권',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.85,
    commuteTimeMap: {
      gangnam: '35분 (신분당선 광교중앙역)',
      pangyo: '18분 (신분당선 직행)',
      samsungSuwon: '10분 (자차/버스)'
    },
    locationScores: {
      transit: {
        score: 4.8,
        tag: '신분당선 광교중앙역 역세권',
        details: '신분당선을 이용해 판교역 18분, 강남역 35분 직결. 광교중앙역 버스 환승센터를 통해 경기 남부 전역 광역버스망 보유.'
      },
      shopping: {
        score: 4.9,
        tag: '갤러리아백화점 & 롯데아울렛',
        details: '갤러리아 백화점 광교점, 롯데아울렛, 단지 내 어뮤즈스파 및 메디컬/에듀 상가 보유.'
      },
      culture: {
        score: 5.0,
        tag: '광교호수공원 전면 조망',
        details: '국내 최고 수준의 광교호수공원(원천호수)을 품은 힐링 입지. 경기도청 광교신청사 및 컨벤션센터 도보권.'
      },
      educationEnv: {
        score: 4.8,
        tag: '광교 명문 에듀타운 학원가',
        details: '광교 에듀타운 대형 학원가 차량 5분, 도청 인근 대형 시립 도서관 및 에듀 타운 조성.'
      },
      schoolProximity: {
        score: 4.7,
        tag: '신풍초등학교 도보 5분',
        details: '혁신학교인 신풍초등학교 및 광교고등학교 단지 인근 안전 통학구역.'
      },
      livabilityNoise: {
        score: 4.6,
        tag: '호수공원 조망 & 고급 주거',
        details: '탁 트인 수변 조망과 세대 간 층간소음 제어 설계. 단지 내 차 없는 지상공간 조성.'
      }
    },
    recommendedFor: ['삼성전자 수원사업장 임직원', '강남·판교 출퇴근 세대', '호수공원 쾌적 라이프를 꿈꾸는 가족'],
    keyFeatures: ['광교호수공원 랜드마크 파노라마 뷰', '신분당선 완벽 활용', '경기도청 및 백화점 인접'],
    riskOrNote: '주말 호수공원 방문객으로 인해 인근 진입도로 차량 유입이 증가할 수 있음.',
    consultantVerdict: '수원 광교신도시의 핵심 랜드마크로, 호수공원 뷰와 신분당선 광교중앙역, 갤러리아 백화점 생활권을 모두 누릴 수 있는 프리미엄 명품 단지입니다.'
  },
  {
    id: 'prop-suji-purgio',
    name: '수지 파크푸르지오',
    region: '용인시 수지구',
    district: '수지구청/풍덕천동',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'jeonse',
    dealTypeLabel: '전세/매매',
    price: '전세 5억 2,000만원 (매매 8억 9천)',
    priceValue: 52000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '15층 / 24층',
    builtYear: '2019년 (7년차)',
    totalUnits: 430,
    address: '경기도 용인시 수지구 풍덕천동 1112',
    stationDistance: '신분당선 수지구청역 도보 6분 (420m)',
    badge: '수지구청 1등 학원가 & 신분당선 역세권',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.75,
    commuteTimeMap: {
      gangnam: '28분 (신분당선 수지구청역)',
      pangyo: '12분 (신분당선 직행)',
      samsungSuwon: '20분 (자차/대중교통)'
    },
    locationScores: {
      transit: {
        score: 4.9,
        tag: '신분당선 수지구청역 도보권',
        details: '신분당선 수지구청역을 도보 6분 이용. 판교역까지 12분, 강남역까지 28분 만에 진입 가능한 초강력 대중교통망.'
      },
      shopping: {
        score: 4.7,
        tag: '수지구청 로데오 & 신세계 수지점',
        details: '수지구청 중심 상권 및 신세계백화점 경기점(죽전), 롯데몰 수지점 차량 5분 거리에 위치.'
      },
      culture: {
        score: 4.6,
        tag: '신봉천 산책로 & 수지체육공원',
        details: '단지 앞 신봉천 산책로와 수지 체육공원, 용인시 수지구청 도서관 인접.'
      },
      educationEnv: {
        score: 5.0,
        tag: '수지 최고 명문 학원가 도보권',
        details: '수원/용인 최강으로 꼽히는 수지구청역 대형 학원가(200여 개 이상)를 도보로 이용 가능한 최고의 교육 입지.'
      },
      schoolProximity: {
        score: 4.6,
        tag: '수풍초 & 수지중·고등학교',
        details: '수풍초등학교 도보 5분, 용인 명문 수지고등학교 도보 통학권.'
      },
      livabilityNoise: {
        score: 4.5,
        tag: '쾌적한 정비 단지 & 소음 양호',
        details: '수지구청 중심가와 적절히 이격되어 상권의 편의성은 높고 주거 동의 주야간 정숙성 확보.'
      }
    },
    recommendedFor: ['학령기 자녀(초·중·고) 보유 가구', '판교/강남 출퇴근 직장인', '실거주 가성비 높은 전세 수요자'],
    keyFeatures: ['수지구청역 초역세권', '수지 최고 에듀 프리미엄', '신분당선 강남 20분대'],
    riskOrNote: '단지 세대수가 430세대로 대단지 대비 관리비 체크 필요.',
    consultantVerdict: '자녀 교육과 판교/강남 출퇴근을 동시에 해결하고자 하는 수요자에게 대체 불가의 최상급 가성비 추천 단지입니다.'
  },
  {
    id: 'prop-pyeongtaek-paragon',
    name: '평택 고덕 파라곤 센트럴파크',
    region: '평택시 고덕신도시',
    district: '고덕국제신도시',
    housingType: 'public_sale',
    housingTypeLabel: '공공/민간 분양',
    dealType: 'sale',
    dealTypeLabel: '매매',
    price: '5억 8,000만원',
    priceValue: 58000,
    area: '84㎡ (구 33평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '18층 / 27층',
    builtYear: '2022년 (4년차)',
    totalUnits: 654,
    address: '경기도 평택시 고덕동 210',
    stationDistance: '1호선/SRT 평택지제역 BRT 버스 10분, 서정리역 차로 5분',
    badge: '삼성전자 평택캠퍼스 직주근접 1등',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.6,
    commuteTimeMap: {
      gangnam: '45분 (SRT 평택지제역 -> 수서역 21분)',
      pangyo: '40분 (자차/고속도로)',
      samsungSuwon: '10분 (삼성 평택캠퍼스 자차 5분)'
    },
    locationScores: {
      transit: {
        score: 4.3,
        tag: 'SRT 평택지제역 & BRT 버스',
        details: '고덕신도시 내 BRT 급행버스 노선 보유. SRT 평택지제역 환승 시 서울 수서역까지 21분 만에 도착.'
      },
      shopping: {
        score: 4.4,
        tag: '이마트 평택점 & 고덕 중심상권',
        details: '고덕국제신도시 중심상업지구 도보권. 평택 지제역 이마트 및 홈플러스 차량 10분.'
      },
      culture: {
        score: 4.8,
        tag: '함박산 중앙공원 & 예술의전당',
        details: '고덕 최대 녹지인 함박산 중앙공원과 호수공원, 평택 예술의전당(예정), 평택 박물관 초인접.'
      },
      educationEnv: {
        score: 4.6,
        tag: '고덕 국제학교 조성 부지 인접',
        details: '고덕국제신도시 에듀타운 부지 내 위치. 외국계 국제학교 유치 추진 및 도서관 건립 진행.'
      },
      schoolProximity: {
        score: 4.9,
        tag: '초·중·고 모두 도보 3분 초품아',
        details: '단지 바로 옆 초등학교, 중학교, 고등학교가 밀집하여 초·중·고 12년 도보 안심 통학 완벽 구축.'
      },
      livabilityNoise: {
        score: 4.8,
        tag: '함박산 공원 품은 쾌적 주거지',
        details: '신도시 정비구역으로 도로 깔끔, 함박산 공원 연계로 매연 소음 적은 최상급 주거 환경.'
      }
    },
    recommendedFor: ['삼성전자 평택캠퍼스 임직원', '초·중·고 자녀를 둔 학부모', '수도권 남부 신도시 성장가치 투자자'],
    keyFeatures: ['삼성 평택캠퍼스 직주근접 최고', '함박산 공원 숲세권', '초·중·고 12년 초품아'],
    riskOrNote: '평택지제역까지 도보가 아닌 버스 이용 필요.',
    consultantVerdict: '삼성전자 평택캠퍼스 직주근접과 고덕 에듀타운 초품아 입지를 동시에 갖춘 5억원대 최강 가성비 및 미래가치 추천 단지입니다.'
  },
  {
    id: 'prop-bongdam-xi',
    name: '화성 봉담 자이 라피네',
    region: '화성시 동탄2신도시',
    district: '봉담2지구',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'sale',
    dealTypeLabel: '매매/전세',
    price: '5억 2,000만원 (전세 3억 1천)',
    priceValue: 52000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '14층 / 25층',
    builtYear: '2023년 (3년차)',
    totalUnits: 750,
    address: '경기도 화성시 봉담읍 상리 620',
    stationDistance: '수인분당선 오목천역 버스 10분, 수도권제2순환고속도로 3분',
    badge: '봉담2지구 대장주 & 초품아 쾌적단지',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.5,
    commuteTimeMap: {
      gangnam: '40분 (봉담과천고속도로 직행 버스)',
      pangyo: '35분 (의왕과천고속도로)',
      samsungSuwon: '18분 (자차 직주근접)'
    },
    locationScores: {
      transit: {
        score: 4.1,
        tag: '봉담과천고속도로 & 수인분당선',
        details: '봉담과천고속화도로를 통해 과천·사당·강남 빠르게 연결. 수인분당선 오목천역 및 신분당선 봉담 연장 추진 호재.'
      },
      shopping: {
        score: 4.3,
        tag: '봉담2지구 중심상권 & 홈플러스',
        details: '단지 인근 중심상업지구 상가 조성완료. 홈플러스 화성봉담점 및 서수원 이마트 차로 10분.'
      },
      culture: {
        score: 4.6,
        tag: '봉담호수공원 & 체육공원',
        details: '봉담 호수공원 및 화성시 어린이문화센터, 단지 주변 근린공원 풍부.'
      },
      educationEnv: {
        score: 4.4,
        tag: '봉담 시립도서관 & 봉담2 상권학원가',
        details: '봉담지구 내 시립도서관, 장안대·협성대 인접 지식 인프라. 봉담2 중심 학원가 유치 확장 중.'
      },
      schoolProximity: {
        score: 4.9,
        tag: '봉담초등학교 품은 초품아',
        details: '단지 건너편 바로 봉담초등학교, 봉담중학교, 봉담고등학교가 밀집하여 안전 통학 가능.'
      },
      livabilityNoise: {
        score: 4.8,
        tag: '공기 맑은 청정 신도시 주거지',
        details: '유흥시설 없는 쾌적한 신도시지구. 소음 및 미세먼지 걱정이 적은 힐링 단지.'
      }
    },
    recommendedFor: ['수원·과천·강남 출퇴근 3040 세대', '5억원대 실거주 신축 희망 가구', '어린 자녀 초품아 선호 세대'],
    keyFeatures: ['신축 브랜드 단지 프리미엄', '봉담과천도로 강남 직통', '초품아 실거주 최강'],
    riskOrNote: '현재 철도 지하철역 도보 이용 불가 (버스 환승 필요).',
    consultantVerdict: '과천/강남 접근성이 우수하면서도 5억원대에 입주 가능한 경기 남부 서수원/봉담 권역 최고의 가성비 실거주 대안입니다.'
  },
  {
    id: 'prop-uiwang-baekun',
    name: '의왕 백운밸리 레이크포레',
    region: '안양/의왕/군포',
    district: '의왕 백운밸리',
    housingType: 'public_rental',
    housingTypeLabel: '공공임대 / 민간매매',
    dealType: 'jeonse',
    dealTypeLabel: '전세/임대',
    price: '전세 4억 2,000만원 (매매 8억 7천)',
    priceValue: 42000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '10층 / 16층',
    builtYear: '2019년 (7년차)',
    totalUnits: 580,
    address: '경기도 의왕시 학의동 1010',
    stationDistance: '4호선 인덕원역 버스 10분, 판교/과천 차로 15분',
    badge: '백운호수 & 롯데아울렛 프리미엄',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.65,
    commuteTimeMap: {
      gangnam: '30분 (과천봉담도시고속화도로)',
      pangyo: '15분 (학의분기점/자차)',
      samsungSuwon: '25분 (자차)'
    },
    locationScores: {
      transit: {
        score: 4.2,
        tag: '인덕원역(GTX-C예정) 연계',
        details: 'GTX-C, 동탄인덕원선, 월곶판교선 트리플 호재의 인덕원역 버스 10분 이동. 과천-의왕 고속도로 진입 3분.'
      },
      shopping: {
        score: 4.9,
        tag: '롯데 프리미엄 아울렛 타임빌라스',
        details: '국내 최고 수준의 자연 친화형 쇼핑몰 롯데 타임빌라스(의왕점) 도보 5분 슬세권.'
      },
      culture: {
        score: 5.0,
        tag: '백운호수 수변공원 영구 조망',
        details: '백운호수 데크길 산책로, 바라산 자연휴양림이 단지 바로 앞. 리조트급 청정 자연 환경.'
      },
      educationEnv: {
        score: 4.3,
        tag: '백운 도서관 & 평촌 학원가 차 10분',
        details: '의왕 백운 시립도서관 위치. 대한민국 대표 평촌 학원가 차량 12분 이동 가능.'
      },
      schoolProximity: {
        score: 4.6,
        tag: '백운호수초등학교 도보 4분',
        details: '백운호수초등학교 및 유치원 안전 도보 통학로 완비.'
      },
      livabilityNoise: {
        score: 5.0,
        tag: '유해시설 0% 리조트형 청정 구역',
        details: '소음과 매연이 전혀 없는 배산임수 명당지. 밤하늘 별이 보이는 수도권 최고의 쾌적 주거지.'
      }
    },
    recommendedFor: ['판교·과천·강남 출퇴근 자차 세대', '자연친화적 힐링 라이프 선호 가구', '롯데 타임빌라스 슬세권 희망자'],
    keyFeatures: ['백운호수 영구 수변공원', '롯데 타임빌라스 도보 5분', '인덕원 GTX-C 미래가치'],
    riskOrNote: '대중교통 지하철 이용 시 인덕원역 버스 환승이 필수적.',
    consultantVerdict: '자연 환경과 롯데 프리미엄 아울렛 상권을 완벽히 공유하는 의왕 최고의 배산임수 힐링 단지입니다.'
  },
  {
    id: 'prop-pyeongchon-xi',
    name: '안양 평촌 자이 아이파크',
    region: '안양/의왕/군포',
    district: '안양 동안구/평촌',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'sale',
    dealTypeLabel: '매매',
    price: '9억 3,000만원',
    priceValue: 93000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '22층 / 29층',
    builtYear: '2021년 (5년차)',
    totalUnits: 2737,
    address: '경기도 안양시 동안구 비산동 515',
    stationDistance: '1호선 안양역 도보 10분, 4호선 범계역 버스 8분',
    badge: '평촌 명문 학원가 & 2700세대 대단지',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.8,
    commuteTimeMap: {
      gangnam: '35분 (4호선/버스)',
      pangyo: '25분 (월곶판교선 예정)',
      samsungSuwon: '20분 (1호선/자차)'
    },
    locationScores: {
      transit: {
        score: 4.6,
        tag: '1호선 안양역 & 월판선 수혜',
        details: '1호선 안양역 및 4호선 범계역 인접. 월곶판교선(월판선) 안양운동장역(예정) 개통 시 판교 15분 직통.'
      },
      shopping: {
        score: 4.9,
        tag: '이마트 비산점 & 롯데백화점 평촌점',
        details: '이마트 비산점 바로 도보 3분! 롯데백화점 범계역 상권, 안양 일번가 종합 상권 편리.'
      },
      culture: {
        score: 4.6,
        tag: '안양천 산책로 & 비산 체육공원',
        details: '안양천 수변 산책로 및 종합운동장, 비산체육공원 인근 위치.'
      },
      educationEnv: {
        score: 5.0,
        tag: '대한민국 3대 평촌 학원가 이용',
        details: '대치동, 목동과 함께 수도권 최고로 손꼽히는 평촌 학원가를 셔틀 및 대중교통으로 편리하게 이용.'
      },
      schoolProximity: {
        score: 4.8,
        tag: '안양동초등학교 품은 초품아',
        details: '안양동초등학교 및 임곡중학교, 양명고등학교 학군 인접.'
      },
      livabilityNoise: {
        score: 4.6,
        tag: '2700세대 리조트급 조경 단지',
        details: '대단지 특화 대형 중앙광장, 차 없는 지상 설계로 안전하고 조용한 주거 환경 제공.'
      }
    },
    recommendedFor: ['중·고등 자녀 교육에 집중하는 학부모', '판교·여의도·강남 출퇴근 가구', '안양 대단지 신축 선호 세대'],
    keyFeatures: ['평촌 학원가 프리미엄', '2,737세대 메머드급 대단지', '월곶판교선 최대 수혜'],
    riskOrNote: '안양역 중심 도로의 출퇴근 시간 정체 구간 체크 필요.',
    consultantVerdict: '평촌 명문 학원가 프리미엄과 월곶판교선 호재, 이마트 슬세권을 고루 만족하는 동안구 대표 대단지 아파트입니다.'
  },
  {
    id: 'prop-suwon-songjuk',
    name: '북수원 아너스빌 위브 (송죽동 인근)',
    region: '수원시 장안구/북수원',
    district: '수원 장안구/송죽동',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'sale',
    dealTypeLabel: '매매/전세',
    price: '6억 4,000만원 (전세 3억 8천)',
    priceValue: 64000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '18층 / 28층',
    builtYear: '2017년 (9년차)',
    totalUnits: 798,
    address: '경기도 수원시 장안구 송죽동 510',
    stationDistance: '1호선 성균관대역 버스 10분, 신수원선(동탄인덕원선) 송죽역 예정 도보 5분',
    badge: '만석공원 호수조망 & 인덕원동탄선 수혜',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.6,
    commuteTimeMap: {
      gangnam: '38분 (북수원IC 사당/강남 광역버스)',
      pangyo: '25분 (의왕과천고속도로/자차)',
      samsungSuwon: '15분 (자차/대중교통)'
    },
    locationScores: {
      transit: {
        score: 4.4,
        tag: '북수원IC 광역버스 & 인덕원동탄선 예정',
        details: '1호선 성균관대역 버스 10분, 북수원IC 인접으로 사당/강남행 광역버스(7770, 3000번 등) 배차간격 3분 내 진입. 동탄인덕원선(송죽역 예정) 도보 5분 초역세권 전환 호재.'
      },
      shopping: {
        score: 4.7,
        tag: '홈플러스 북수원점 & 스타필드 수원',
        details: '홈플러스 북수원점 도보 6분, CGV 북수원 도보권. 차량 7분 거리 스타필드 수원 및 화서역 대형 상권 인프라 완벽 공유.'
      },
      culture: {
        score: 5.0,
        tag: '만석공원 & 정조테마공원 영구 조망',
        details: '수원 대표 대형 호수공원인 만석공원(축구장, 야외음악당, 만석거 호수 산책로)이 단지 바로 앞 1분 거리 위치.'
      },
      educationEnv: {
        score: 4.5,
        tag: '송죽동/정자동 학원가 & 장안구립도서관',
        details: '정자동 중심 학원가 및 송죽동 학원가 차량 5분. 수원시립 장안도서관 및 경기중앙교육도서관 도보 이용 가능.'
      },
      schoolProximity: {
        score: 4.7,
        tag: '송죽초등학교 도보 4분 안심통학',
        details: '송죽초등학교 도보 4분, 송원중학교 및 수성고등학교, 경기과학고등학교 인근 위치.'
      },
      livabilityNoise: {
        score: 4.6,
        tag: '만석공원 쾌적환경 & 정숙한 주거지',
        details: '유흥업소와 상권이 분리되어 야간 소음이 적고 만석공원의 녹지 공간으로 깨끗하고 조용한 정주 여건 확보.'
      }
    },
    recommendedFor: ['강남/사당 출퇴근 직장인', '만석공원 수변 힐링 라이프 선호 세대', '동탄인덕원선 개통 미래가치 투자자'],
    keyFeatures: ['만석공원 바로 앞 호수 숲세권', '홈플러스/스타필드 수원 인접', '동탄인덕원선 예정 수혜'],
    riskOrNote: '현재 1호선 지하철역은 버스 환승 필요하며, 인덕원동탄선 착공 진행 중.',
    consultantVerdict: '수원 장안구 송죽동의 중심 입지로, 만석공원 수변 녹지와 홈플러스/스타필드 수원 생활권, 강남 광역버스의 삼박자를 갖춘 가성비 최강 6억원대 아파트입니다.'
  },
  {
    id: 'prop-suwon-yeongtong',
    name: '수원 영통 푸르지오 파크비엔',
    region: '수원시 영통구/광교',
    district: '수원 영통/망포',
    housingType: 'private_apt',
    housingTypeLabel: '민간 아파트',
    dealType: 'sale',
    dealTypeLabel: '매매/전세',
    price: '7억 9,000만원',
    priceValue: 79000,
    area: '84㎡ (구 34평형)',
    bedrooms: 3,
    bathrooms: 2,
    floor: '16층 / 24층',
    builtYear: '2022년 (4년차)',
    totalUnits: 1566,
    address: '경기도 수원시 영통구 망포동 322',
    stationDistance: '수인분당선 망포역 버스 5분 (도보 12분)',
    badge: '삼성전자 수원 사업장 초직주근접',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80'
    ],
    overallScore: 4.7,
    commuteTimeMap: {
      gangnam: '40분 (수인분당선/신분당선 환승)',
      pangyo: '25분 (수인분당선/신분당선)',
      samsungSuwon: '5분 (삼성전자 수원 디지털시티 도보/자차)'
    },
    locationScores: {
      transit: {
        score: 4.5,
        tag: '망포역 수인분당선 & 광역버스',
        details: '수인분당선 망포역 인접. 서울 강남역/사당역 직통 광역버스 노선 정류장 도보권.'
      },
      shopping: {
        score: 4.7,
        tag: '망포 중심상권 & 이마트 트레이더스',
        details: '이마트 트레이더스 수원점 차량 5분, 영통역 롯데마트 및 중심 상업지구 이용 용이.'
      },
      culture: {
        score: 4.6,
        tag: '글빛누리공원 & 영통 체육문화센터',
        details: '글빛누리 공원과 영통 시립 글빛도서관이 단지 옆 위치. 영통 체육문화센터 인접.'
      },
      educationEnv: {
        score: 4.9,
        tag: '영통/망포 대표 명문 학원가',
        details: '수원 대표 밀집 학원가인 망포동 및 영통역 학원가 인프라 완벽 공유.'
      },
      schoolProximity: {
        score: 4.8,
        tag: '망포초등학교 도보 안심 통학',
        details: '망포초등학교, 잠원중학교, 망포고등학교 도보 통학 가능.'
      },
      livabilityNoise: {
        score: 4.7,
        tag: '삼성 연구원 선호 깔끔한 주거지',
        details: '삼성전자 임직원 비율이 높고 유흥업소가 격리되어 깨끗하고 정돈된 신도시급 분위기.'
      }
    },
    recommendedFor: ['삼성전자 수원 디지털시티 임직원', '영통·망포 학원가 선호 학부모', '수원 영통 신축 대단지 입주 희망자'],
    keyFeatures: ['삼성전자 수원사업장 직주근접 5분', '망포 중심 학원가 유치', '글빛도서관 공원 인접'],
    riskOrNote: '출퇴근 시간 덕영대로 망포역 인근 정체 구간 발생.',
    consultantVerdict: '삼성전자 수원 디지털시티 연구원들의 선호도 1위 입지로, 우수한 학원가와 공원 인프라를 지닌 고품격 주거 단지입니다.'
  }
];

export const REGION_OPTIONS = [
  { value: '성남시 분당구/판교', label: '성남 분당 / 판교 / 수정' },
  { value: '수원시 영통구/광교', label: '수원 광교 / 영통 / 망포 / 팔달' },
  { value: '수원시 장안구/북수원', label: '수원 장안 / 북수원 / 송죽 / 정자' },
  { value: '화성시 동탄2신도시', label: '화성 동탄1·2신도시 / 봉담 / 병점' },
  { value: '용인시 수지구', label: '용인 수지 / 기흥 / 처인' },
  { value: '평택시 고덕신도시', label: '평택 고덕신도시 / 지제' },
  { value: '안양/의왕/군포', label: '안양 평촌 / 의왕 백운 / 군포' },
];

export const HOUSING_TYPE_OPTIONS = [
  { value: 'all', label: '전체 유형' },
  { value: 'public_sale', label: '공공분양 / 신혼희망' },
  { value: 'public_rental', label: '공공임대 / 국민임대' },
  { value: 'private_apt', label: '민간 아파트' },
  { value: 'villa_multi', label: '신축 빌라 / 다세대' },
  { value: 'pre_sale', label: '청약 / 분양권' },
];

export const DEAL_TYPE_OPTIONS = [
  { value: 'all', label: '전체 거래' },
  { value: 'sale', label: '매매' },
  { value: 'jeonse', label: '전세' },
  { value: 'monthly', label: '월세' },
  { value: 'pre_sale', label: '청약/분양' },
];

export const FAMILY_TYPE_OPTIONS = [
  { value: 'all', label: '전체 가구' },
  { value: 'single', label: '1인 가구 (직주근접·교통우선)' },
  { value: 'newlywed', label: '신혼부부 (쾌적성·가성비)' },
  { value: 'child_young', label: '영유아 자녀 (초품아·공원)' },
  { value: 'child_student', label: '학령기 자녀 (학원가·학교)' },
  { value: 'retired', label: '은퇴/노후 (병원·공원·정숙)' },
];

export const COMMUTE_OPTIONS = [
  { value: 'all', label: '전체 출퇴근지' },
  { value: 'pangyo', label: '판교 테크노밸리' },
  { value: 'gangnam', label: '강남 / 테헤란로' },
  { value: 'samsung_suwon_gihung', label: '삼성전자 (수원/기흥/화성)' },
  { value: 'samsung_pyeongtaek', label: '삼성전자 (평택캠퍼스)' },
  { value: 'yeouido', label: '여의도 / 광화문' },
  { value: 'dongtan_tech', label: '동탄 테크노밸리' },
];
