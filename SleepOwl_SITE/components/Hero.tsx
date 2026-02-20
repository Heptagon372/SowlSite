import React, { useState, useEffect } from 'react';

export const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target date for next recruitment (e.g., March 15th next year or soon)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 14); // 2 weeks from now
    targetDate.setHours(23, 59, 59);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div className="max-w-4xl text-center space-y-8 mt-16">
        <div className="inline-block px-4 py-1 rounded-full bg-magenta-500/10 border border-magenta-500/30 text-magenta-400 text-xs font-mono mb-4 animate-pulse">
          소울 14기 모집중!
        </div>
        
        <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter leading-none">
          <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">SLEEPY</span> <br />
          <span className="relative inline-block">
            {/* 뒤쪽에서 번지는 네온 효과 */}
            <span className="absolute inset-0 blur-2xl bg-cyan-400 opacity-50 animate-pulse">OWL</span>
            {/* 실제 텍스트 */}
            <span className="relative bg-gradient-to-b from-white to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              OWL
            </span>
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mx-auto italic">
          밤은 이제 시작이고{' '}
          <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent font-bold drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]">
            우리의 코드는 막 깨어났다.
          </span>
        </p>

        <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-xl mx-auto pt-8">
          {[
            { value: timeLeft.days, label: 'DAYS', max: 14, color: 'from-cyan-400 to-blue-500' },
            { value: timeLeft.hours, label: 'HOURS', max: 24, color: 'from-blue-400 to-indigo-500' },
            { value: timeLeft.minutes, label: 'MINS', max: 60, color: 'from-indigo-400 to-violet-500' },
            { value: timeLeft.seconds, label: 'SECS', max: 60, color: 'from-violet-400 to-magenta-500' },
          ].map((unit, idx) => {
            // 퍼센트 계산 (0 ~ 100)
            const percentage = Math.min(100, Math.max(0, (unit.value / unit.max) * 100));

            return (
              <div 
                key={idx} 
                className="relative flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden"
              >
                {/* 배경 게이지 (아래에서 위로 차오르는 효과) */}
                <div 
                  className="absolute bottom-0 left-0 w-full bg-cyan-500/10 transition-all duration-1000 ease-out"
                  style={{ height: `${percentage}%` }}
                ></div>

                {/* 텍스트 컨텐츠 (몽글몽글한 그라데이션 적용) */}
                <div className="relative z-10 flex flex-col items-center">
                    {/* 숫자가 담긴 박스 컨테이너 */}
                    <div className="relative">
                        {/* 1. 몽글몽글한 뒤쪽 빛 (Glow) */}
                        <span className={`absolute inset-0 blur-xl opacity-60 bg-gradient-to-br ${unit.color} filter`}>
                            {unit.value.toString().padStart(2, '0')}
                        </span>
                        
                        {/* 2. 실제 숫자 (메인 텍스트) */}
                        <span className={`relative text-3xl md:text-5xl font-mono font-bold bg-gradient-to-br ${unit.color} bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]`}>
                            {unit.value.toString().padStart(2, '0')}
                        </span>
                    </div>

                    {/* 하단 라벨 */}
                    <span className="text-[20px] md:text-xs font-mono text-gray-500 tracking-[0.2em] mt-2 opacity-80 uppercase">
                        {unit.label}
                    </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 수정된 버튼 섹션: 회전 효과의 자연스러움을 위해 레이아웃 최적화 */}
        <div className="flex justify-center items-center pt-12 font-sans">
          <button className="group relative px-16 py-5 sm:px-24 sm:py-6 bg-black rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(34,211,238,0.6)]">
            
            {/* 테두리 회전 효과: aspect-square와 w-[250%]로 버튼 전체를 커버하여 자연스럽게 회전 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300%] aspect-square bg-[conic-gradient(from_0deg,transparent_40%,#22d3ee_50%,transparent_60%)] animate-[spin_3s_linear_infinite]"></div>
            </div>
            
            {/* 내부 마스크: 테두리 선을 얇게 유지 (inset-[1.5px]) */}
            <div className="absolute inset-[1.5px] bg-[#050505] rounded-[10px] z-10"></div>

            {/* 버튼 텍스트 */}
            <span className="relative z-20 text-xl sm:text-2xl font-black tracking-tighter text-white flex items-center gap-3">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                지금 바로 신청하기
              </span>
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};