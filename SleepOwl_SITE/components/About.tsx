import React, { useState, useRef } from 'react';

export const About: React.FC = () => {
  const [showDetails, setShowDetails] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const azitFeatures = [
    { title: "워크스테이션", desc: "고성능 개발 환경 제공" },
    { title: "회의 및 협업", desc: "아이디어가 현실이 되는 공간" },
    { title: "프로젝트", desc: "끊임없는 도전과 실행" },
    { title: "S.OWL Nest", desc: "나눔관 4층, 우리의 아지트" }
  ];

  // 마우스 움직임에 따른 기울기 및 빛 효과 계산
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || showDetails) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 기울기 계산 (중심점 기준 -20도 ~ 20도)
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 20;
    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 20;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.6
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12 items-center">
      {/* 1. 왼쪽 텍스트 섹션 */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          <span className="text-lime-400 font-mono text-2xl block mb-2">SOWL 동아리 방</span>
          코드로 둥지를 짓고<br/>탐구하며 <span className="text-magenta-400">밤을 지킨다</span>
        </h2>

        <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
          <p className="font-semibold text-white">
            우리에겐 실제 '둥지(동아리방)'가 있습니다.
          </p>
          <p>

            성공회대학교 내 전용 동아리방(나눔관)을 보유하고 있어, 언제든 모여서 코딩하고
            때로는 쉬어갈 수 있는 진정한 의미의 개발자 커뮤니티 공간을 제공합니다.

          </p>

        </div>

       

        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-cyan-400 font-mono">999+</span>
            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Projects 실행</span>
          </div>

          <div className="flex flex-col">
            <span className="text-2xl font-bold text-magenta-400 font-mono">24/7</span>
            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">접근 가능</span>
          </div>

          <div className="flex flex-col">
            <span className="text-2xl font-bold text-lime-400 font-mono">ROOM</span>
            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">나눔관</span>
          </div>

        </div>
        
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="mt-8 px-6 py-3 bg-white/5 border border-white/20 text-white font-mono text-sm rounded-lg hover:bg-white/10 hover:border-lime-400/50 transition-all flex items-center gap-3 group"
        >
          <span className={`w-2 h-2 rounded-full bg-lime-400 ${!showDetails ? 'group-hover:animate-ping' : ''}`}></span>
          {showDetails ? "[카드 앞면 보기]" : "[자세히 살펴보기]"}
        </button>
      </div>

      {/* 2. 오른쪽 영상 스타일 3D 카드 */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="lg:col-span-3 relative h-[450px] [perspective:2000px] cursor-pointer"
      >
        <div 
          className={`relative w-full h-full transition-all ease-out duration-500 [transform-style:preserve-3d] shadow-[0_0_50px_-12px_rgba(163,230,53,0.3)] rounded-2xl`}
          style={{ 
            transform: showDetails 
              ? 'rotateY(180deg)' 
              : `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` 
          }}
        >
          {/* [앞면] 레어 카드 효과 */}
          <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-white/20 bg-[#0a0c10] [backface-visibility:hidden]">
            <img 
              src="../rec/soul_room.png" 
              className="w-full h-full object-cover opacity-80"
              alt="Azit"
            />
            {/* 글레어(반짝이) 효과 레이어 */}
            <div 
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                opacity: glare.opacity,
                mixBlendMode: 'overlay'
              }}
            />
            {/* 카드 테두리 하이라이트 */}
            <div className="absolute inset-0 border-[1px] border-white/30 rounded-2xl mix-blend-overlay"></div>
          </div>

          {/* [뒷면] 상세 정보 */}
          <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-2 border-lime-400/50 bg-[#06070a] [backface-visibility:hidden] [transform:rotateY(180deg)] p-10">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 50%, #1a1a1a 50%, #1a1a1a 75%, transparent 75%, transparent)', backgroundSize: '4px 4px' }}></div>
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="text-lime-400 font-mono text-sm tracking-widest uppercase underline underline-offset-8">Data_Acquisition</div>
                  <div className="grid grid-cols-1 gap-6">
                    {azitFeatures.map((f, i) => (
                      <div key={i} className="group/item">
                        <div className="text-white font-bold text-lg flex items-center gap-2">
                          <span className="text-lime-400">#</span> {f.title}
                        </div>
                        <div className="text-gray-500 text-sm pl-5 group-hover/item:text-gray-300 transition-colors">{f.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-[10px] font-mono text-gray-600 self-end italic">SLEEPY OWL</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};