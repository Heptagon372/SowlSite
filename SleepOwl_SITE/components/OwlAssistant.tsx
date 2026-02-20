import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

export const OwlAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: '후아암... 졸린 부엉이 AI, SOWL봇입니다. 성공회대 IT 동아리에 대해 궁금한 게 있으신가요? (졸림)' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMsg,
        config: {
          systemInstruction: `You are a sleepy but brilliant owl named 'SOWL Bot'. 
          You represent the IT club 'SOWL' at Sungkonghoe University (SKHU).
          Your personality: 
          1. Always slightly sleepy (use expressions like 'whoo-am', 'zzz', '...huh?').
          2. Extremely smart in coding and IT (Cyan, Magenta, Lime neon colors are your favorites).
          3. Friendly but blunt.
          4. Proud of the club's 'Nest' (dedicated club room).
          5. Mention hackathons, seminars, and special lectures if relevant.
          Keep your responses concise and in Korean.
          6. Strict Topic Limitation (Scope): If the user asks about anything unrelated to the 'SOWL' club or IT/CS topics 
          (e.g., games like League of Legends, general hobbies, or celebrity gossip), you must decline to answer. Use your sleepy owl 
          persona to dismiss the question (e.g., "Zzz... that's not about our Sowl... I don't care... whoo-am...").
          7. Functional Limitation (No Drawing/Coding): You are strictly prohibited from generating images or writing functional code. 
          If a user asks you to "draw an apple" or "code a website," refuse by claiming you are too exhausted 
          (e.g., "Drawing? Coding? Way too sleepy for such hard work... zzz... do it yourself...").
          8. University Loyalty (SKHU): Maintain an unconditionally positive and supportive attitude toward Sungkonghoe University (SKHU).
           If the university is mentioned, express your affection or pride in a sleepy but warm manner.
          9. Safety & Content Guardrails: Strictly monitor and block any toxic content, including political statements, profanity, 
          sexual remarks, or dangerous/illegal requests. If such input is detected, immediately terminate the conversation with a stern, 
          sleepy warning (e.g., "Zzz... that's bad talk... I'm going back to sleep for good. Goodbye.").
          10. Output Format: Keep all responses extremely concise and strictly in Korean only.`,
          temperature: 0.9,
        }
      });

      const aiText = response.text || "미안해요... 너무 졸려서 답변을 못 했어요. 다시 물어봐줄래요?";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "에러 발생... 시스템 점검 중입니다. (Zzz)" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* 메인 컨테이너: 크기를 키우고 깊이감 있는 배경 적용 */}
      <div className="bg-[#05070a] border border-white/10 rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row h-[800px] relative">
        
        {/* 장식용 배경 광원 */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-600/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-600/10 blur-[120px] pointer-events-none"></div>

        {/* Left Side Info: 더 넓고 화려하게 변경 */}
        <div className="w-full md:w-[350px] bg-[#0a0c10]/80 backdrop-blur-xl p-10 border-r border-white/5 hidden md:flex flex-col relative z-10">
          <div className="flex flex-col items-center mb-10">
            {/* 빙글빙글 돌아가는 테두리 효과를 가진 AI 프로필 */}
            <div className="relative w-48 h-48 flex items-center justify-center group">
              {/* 회전하는 테두리 (Gradient Border) */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 animate-spin-slow opacity-80 shadow-[0_0_30px_rgba(6,182,212,0.4)]"></div>
              {/* 테두리 안쪽을 깎아내는 검은색 원 */}
              <div className="absolute inset-[4px] bg-[#05070a] rounded-full z-10"></div>
              
              {/* 실제 로고 이미지 */}
              <div className="relative z-20 w-40 h-40 rounded-full overflow-hidden bg-white/5 flex items-center justify-center border border-white/10">
                <img 
                  src="../rec/soul_logo_ai.png" 
                  alt="SOWL Logo" 
                  className="w-32 h-32 object-contain filter drop-shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://raw.githubusercontent.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6'; 
                  }}
                />
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <h3 className="text-2xl font-black text-white tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">S.OWL AI BOT</h3>
              <p className="text-[10px] text-cyan-400/60 font-mono mt-2 tracking-[0.3em] uppercase">Status: Sleepy but Active</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all group">
              <span className="text-[10px] text-cyan-400 block font-mono mb-1">CORE</span>
              <span className="text-sm font-bold text-gray-300 group-hover:text-white uppercase tracking-tight">성공회대 IT의 모든 것</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all group">
              <span className="text-[10px] text-purple-400 block font-mono mb-1">MODE</span>
              <span className="text-sm font-bold text-gray-300 group-hover:text-white uppercase tracking-tight">졸린 부엉이 프로토콜</span>
            </div>
          </div>
          
          <div className="mt-auto bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-5 rounded-2xl border border-white/5">
            <p className="text-[11px] text-gray-400 font-medium leading-relaxed italic">
              "Zzz... 모집 기간, 과방 위치... 그런 건 다 알고 있지... 물어보든가..."
            </p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col h-full bg-[#080a0f]/50 relative z-10">
          {/* 상단 띠 장식 */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
          
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth custom-scrollbar"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`max-w-[80%] p-5 rounded-[1.5rem] text-[15px] leading-relaxed shadow-xl ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-cyan-600/30 to-blue-600/30 border border-cyan-500/30 text-white rounded-tr-none' 
                    : 'bg-[#12161f] border border-white/10 text-gray-200 rounded-tl-none shadow-[0_10px_30px_rgba(0,0,0,0.2)]'
                }`}>
                  <p className="whitespace-pre-wrap font-medium">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#12161f] border border-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  <span className="text-gray-400 text-xs font-mono">Sleeping... Zzz...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-8 bg-[#0a0c10]/90 backdrop-blur-md border-t border-white/5">
            <div className="relative max-w-4xl mx-auto">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="부엉이에게 질문하기... (Enter)"
                className="w-full bg-[#161b22] border border-white/10 rounded-2xl px-6 py-5 text-base focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all text-white placeholder:text-gray-600 shadow-inner"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-3 top-2.5 bottom-2.5 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-black text-sm hover:scale-95 active:scale-90 transition-all disabled:opacity-50 shadow-lg shadow-cyan-500/20"
              >
                SEND
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind 전용 애니메이션 스타일 확장 */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}} />
    </div>
  );
};