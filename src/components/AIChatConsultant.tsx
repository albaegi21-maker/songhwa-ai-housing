import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, UserPreferences, Property } from '../types';
import { Send, Bot, User, Sparkles, RefreshCw, Copy, Check, Building2, MapPin } from 'lucide-react';

interface AIChatConsultantProps {
  userPreferences: UserPreferences;
  selectedProperty: Property | null;
}

export const AIChatConsultant: React.FC<AIChatConsultantProps> = ({
  userPreferences,
  selectedProperty,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      content: `안녕하세요! **'송화 부동산 AI 전문 컨설턴트'**입니다. 🏡

수원, 용인, 화성(동탄), 성남(판교/분당), 평택 등 **경기도 남부지역**의 공공분양/임대, 민간 아파트, 신축 빌라/다세대 매물에 대한 전문 상담을 제공합니다.

**[입지 평가 6대 핵심 요소]**
1. 🚆 **대중교통망** (GTX-A/C, 신분당선, 1/4호선, 광역버스)
2. 🛍️ **쇼핑/편의시설** (백화점, 대형마트, 대형 상권)
3. 🌳 **문화/공원** (호수공원, 체육시설, 수변공원)
4. 📚 **교육환경** (명문 학원가, 도서관)
5. 🏫 **학교 입지** (초·중·고 초품아, 안심 도보 통학)
6. 🌿 **유흥 및 쾌적성** (유흥업소 격리, 정숙성, 주거 쾌적성)

원하시는 예산, 주요 출퇴근지, 가구 구조에 맞춘 맞춤형 매물 분석과 부동산 정책(DSR/LTV, 청약)을 안내해 드리겠습니다.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // If selectedProperty changes, prompt option
  useEffect(() => {
    if (selectedProperty) {
      setInput(`'${selectedProperty.name}' (${selectedProperty.region}, ${selectedProperty.price}) 단지의 입지 평가 6대 요소와 실거주/투자 가치를 정밀 분석해 주세요.`);
    }
  }, [selectedProperty]);

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || input;
    if (!promptToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: promptToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.sender, content: m.content })),
          userPreferences,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const assistantMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'assistant',
          content: data.reply || '답변을 불러오지 못했습니다.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error('API 응답 오류');
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        content: `죄송합니다. 서비스 통신 중 일시적인 오류가 발생했습니다. 아래 자율 모드 매물 및 6대 요소 분석 데이터를 활용하실 수 있습니다.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const samplePrompts = [
    '판교·강남 출퇴근 신혼부부에게 6억원대 최고의 초품아 아파트는?',
    'GTX-A 동탄역 주변과 신분당선 광교호수공원 입지를 비교해 줘.',
    '공공분양과 민간 청약 중 가점이 낮을 때 남부지역 전략은?',
    '삼성전자 수원/평택 사업장 직주근접 최고 가성비 단지 추천해줘.',
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-slate-100 shadow-xl flex flex-col h-[750px]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-500 flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base flex items-center gap-1.5">
              <span>송화 AI 실시간 부동산 컨설턴트</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                Gemini 3.6 Flash
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              경기도 남부 입지 6대 요소 분석 & 실시간 맞춤 부동산 상담
            </p>
          </div>
        </div>

        {selectedProperty && (
          <div className="hidden sm:flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700 text-xs">
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-300 truncate max-w-[150px]">{selectedProperty.name}</span>
          </div>
        )}
      </div>

      {/* Recommended Quick Prompts */}
      <div className="mb-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0">
        <span className="text-xs font-semibold text-emerald-400 whitespace-nowrap flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> 추천 질문:
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(p)}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 whitespace-nowrap transition"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-2 bg-slate-950/60 rounded-xl border border-slate-800/80">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-emerald-600'
                  : 'bg-gradient-to-tr from-teal-600 to-emerald-600'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`relative group max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-tr-none'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700/80 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

              <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-700/40 text-[10px] text-slate-400">
                <span>{msg.timestamp}</span>
                <button
                  onClick={() => handleCopy(msg.content, msg.id)}
                  className="hover:text-emerald-300 flex items-center gap-1 transition"
                  title="내용 복사"
                >
                  {copiedId === msg.id ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedId === msg.id ? '복사완료' : '복사'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-slate-800/90 text-slate-300 border border-slate-700/80 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>송화 AI 컨설턴트가 경기도 남부 데이터를 다각도 분석 중입니다...</span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Box */}
      <div className="mt-3 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="예: 수원 광교와 동탄2신도시 중 실거주 가치가 높은 곳을 알려줘..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 disabled:opacity-50 shadow-md shadow-emerald-900/30"
          >
            <span>전송</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
