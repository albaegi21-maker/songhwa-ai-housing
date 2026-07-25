import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client safely
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API 1: Live Consultation Chat
  app.post('/api/consult', async (req, res) => {
    try {
      const { messages, userPreferences } = req.body;

      if (!apiKey) {
        return res.status(200).json({
          reply: "안녕하세요! '송화 부동산 AI 전문 컨설턴트'입니다. 현재 GEMINI_API_KEY 설정 준비 단계입니다. 오프라인 자율 매물 분석 기능 및 미리 작성된 입지 분석 데이터를 활용하실 수 있으며, API 키 입력 시 실시간 맞춤 상담이 더욱 강화됩니다!"
        });
      }

      const systemInstruction = `당신은 경기도 남부 지역(수원, 용인, 화성/동탄, 성남/판교/분당, 평택, 안산, 안양, 의왕, 시흥, 하남 등)의 공공 및 민간 주택 거래를 전문으로 돕는 '송화 부동산 AI 전문 컨설턴트'입니다.

[입지 평가 6대 핵심 요소]
1. 대중교통망 (GTX-A/C, 신분당선, 1/4호선, 신안산선, 광역버스 접근성)
2. 쇼핑/편의시설 (대형마트, 백화점, 인근 상권)
3. 문화/공원 (문화센터, 호수공원, 대형공원, 체육시설)
4. 교육환경 (명문 학원가, 도서관, 교육 특화 구역)
5. 학교 입지 (초·중·고 품아, 도보 통학 거리)
6. 유흥 및 쾌적성 (유흥업소 밀집도, 주거 쾌적성, 유해시설 여부, 소음 수준)

[응답 가이드라인]
- 전문적이면서도 신뢰감 있고 친근한 톤을 유지하세요.
- 매물 또는 입지 추천 요청 시 각 입지 요소를 5점 만점 척도(예: ★★★★☆ 4.5/5.0)와 요약 카드로 정리해 주세요.
- 수요자의 라이프스타일(신혼부부, 1인가구, 어린 자녀, 학령기 자녀, 은퇴 세대), 예산, 주요 출퇴근지(강남, 판교, 삼성전자 수원/기흥/평택, 여의도 등)에 맞춰 최적의 조언을 제공하세요.
- 질문에 맞춰 공공분양/임대, 민간 아파트 청약, 갭투자, 전월세, DSR/LTV 정책 조언도 아끼지 마세요.
- 답변 끝에는 GitHub / Vercel 웹 응용에 적합한 구조화된 JSON 또는 Markdown 형태로 정돈된 추천 요약도 함께 제공해 주세요.`;

      const chat = ai.chats.create({
        model: 'gemini-3.6-flash',
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const lastMessage = messages && messages.length > 0 ? messages[messages.length - 1] : { content: '안녕하세요' };
      let promptText = lastMessage?.content || '안녕하세요';

      if (userPreferences) {
        promptText += `\n\n[사용자 검색 조건 상태]\n` +
          `- 희망 지역: ${userPreferences.regions?.join(', ') || '경기도 남부 전체'}\n` +
          `- 주택 유형: ${userPreferences.housingType || '전체'}\n` +
          `- 거래 형태: ${userPreferences.dealType || '전체'}\n` +
          `- 예산 범위: ${userPreferences.budgetRange || '자율'}\n` +
          `- 가구 유형: ${userPreferences.familyType || '자율'}\n` +
          `- 주요 출퇴근지: ${userPreferences.commuteDestination || '자율'}`;
      }

      const response = await chat.sendMessage({ message: promptText });
      return res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Consultation API Error:', error);
      return res.status(500).json({
        error: 'AI 컨설팅 생성 중 오류가 발생했습니다.',
        details: error?.message || '알 수 없는 오류',
      });
    }
  });

  // API 2: AI Report Generation
  app.post('/api/report', async (req, res) => {
    try {
      const { property, userPreferences } = req.body;

      if (!apiKey) {
        return res.status(400).json({ error: 'GEMINI_API_KEY가 설정되지 않았습니다.' });
      }

      const systemInstruction = `당신은 '송화 부동산 AI 전문 컨설턴트'입니다. 주어진 매물과 사용자 조건을 바탕으로 입지 평가 6대 핵심 요소를 정밀 분석하여 JSON 포맷으로 모니터링 분석 보고서를 작성합니다.`;

      const prompt = `다음 매물에 대한 정밀 입지 모니터링 분석 리포트를 작성해 주세요.

매물 정보:
${JSON.stringify(property, null, 2)}

사용자 조건:
${JSON.stringify(userPreferences, null, 2)}

반드시 다음 JSON 구조로 응답하세요:
{
  "summary": "한 줄 요약평",
  "scoreBreakdown": {
    "transit": { "score": 4.5, "comment": "대중교통망 평가" },
    "shopping": { "score": 4.0, "comment": "쇼핑/편의시설 평가" },
    "culture": { "score": 5.0, "comment": "문화/공원 평가" },
    "educationEnv": { "score": 4.2, "comment": "교육환경 평가" },
    "schoolProximity": { "score": 4.8, "comment": "학교 입지 평가" },
    "livabilityNoise": { "score": 4.6, "comment": "유흥 및 쾌적성 평가" }
  },
  "overallScore": 4.5,
  "keyHighlights": ["주요 강점 1", "주요 강점 2", "주요 강점 3"],
  "riskFactors": ["고려 사항 1", "고려 사항 2"],
  "commuteAnalysis": "주요 출퇴근지 접근성 및 동선 상세 분석",
  "investmentAndLivingAdvice": "실거주 만족도 및 향후 입지 가치 분석",
  "markdownReport": "# 송화 부동산 AI 정밀 입지 보고서\\n..."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (error: any) {
      console.error('Report API Error:', error);
      return res.status(500).json({ error: '리포트 생성 중 오류가 발생했습니다.' });
    }
  });

  // Vite middleware for development vs static build for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[송화 부동산 AI 전문 컨설턴트] Server running on http://localhost:${PORT}`);
  });
}

startServer();
