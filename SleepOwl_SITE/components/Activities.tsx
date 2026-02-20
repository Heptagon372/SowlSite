import React, { useState } from 'react';

const activities = [
  {
    id: 'seminar',
    title: "기술 세미나",
    desc: "자유로운 IT 기술 및 서비스 조사 후 발표. 지식의 상향 평준화를 꿈꿉니다.",
    detailedDesc: "매주 정기적으로 모여 최신 기술 트렌드나 프레임워크를 심도 있게 연구합니다. 발표를 통해 자신의 지식을 체계화하고 동료들과 공유하며 함께 성장하는 SOWL의 핵심 문화입니다.",
    tag: "SEMINAR",
    color: "cyan",
    items: ["매주 목요일 19:00", "기술 블로그 아카이빙", "지식 공유"]
  },
  {
    id: 'hackathon',
    title: "미니 해커톤",
    desc: "1학기 1회, 밤샘 개발 축제! 아이디어를 현실로 만드는 최고의 경험.",
    detailedDesc: "무박 2일간 기획부터 배포까지! 한정된 시간 안에 팀원들과 머리를 맞대고 실제 작동하는 서비스를 만들어내는 SOWL만의 뜨거운 축제입니다. 피자와 코딩이 함께합니다.",
    tag: "HACKATHON",
    color: "magenta",
    items: ["무박 2일 스프린트", "팀 빌딩 시스템", "데모 데이"]
  },
  {
    id: 'study',
    title: "스터디 그룹",
    desc: "혼자하면 어렵지만 함께하면 가능한 챌린지. 알고리즘부터 프레임워크까지.",
    detailedDesc: "알고리즘 코딩 테스트 대비부터 신기술 스터디까지, 원하는 주제를 직접 개설하거나 참여할 수 있습니다. 꾸준한 학습과 코드 리뷰를 통해 실질적인 성장을 이끌어냅니다.",
    tag: "STUDY",
    color: "lime",
    items: ["상시 운영", "온/오프라인 병행", "포트폴리오 강화"]
  },
  {
    id: 'lecture',
    title: "1시간 특강",
    desc: "Git 활용법, API 관리법 등 현업 선배들의 꿀팁을 전수받는 짧고 강한 시간.",
    detailedDesc: "Git Flow, 리눅스 명령어, API 키 보안 관리 등 학교에서 배우기 힘든 실무 밀착형 팁을 압축적으로 전달합니다. 현업 선배들의 생생한 경험담을 1시간 안에 흡수하세요.",
    tag: "LECTURE",
    color: "white",
    items: ["비정기 세션", "실무 노하우 전수", "Q&A 중심"]
  }
];

export const Activities: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <span className="text-cyan-400 font-mono text-sm tracking-[0.3em] uppercase block mb-2 animate-pulse">활동 보기</span>
        <h2 className="text-5xl font-extrabold text-white tracking-tighter bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">S.OWL 활동</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {activities.map((act) => {
          const isExpanded = expandedId === act.id;
          const colorClass = act.color === 'white' ? 'white' : `${act.color}-400`;
          const glowColor = act.color === 'cyan' ? '#00ffff' : act.color === 'magenta' ? '#ff00ff' : act.color === 'lime' ? '#39ff14' : '#ffffff';
          const rgbGlow = act.color === 'cyan' ? '0,255,255' : act.color === 'magenta' ? '255,0,255' : act.color === 'lime' ? '57,255,20' : '255,255,255';

          return (
            <div 
              key={act.id} 
              className={`relative group h-[400px] rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden ${
                isExpanded 
                ? `bg-[#050505] border-${act.color}-500 shadow-[0_0_40px_rgba(${rgbGlow},0.4)]` 
                : `bg-white/5 border-white/10 hover:border-${colorClass}/50 hover:shadow-[0_0_20px_rgba(${rgbGlow},0.2)]`
              }`}
            >
              {/* 전환 시 바닥에서 올라오는 RGB 그라데이션 필터 */}
              <div className={`absolute inset-0 bg-gradient-to-t from-${act.color}-500/20 via-${act.color}-500/5 to-transparent transition-transform duration-700 ease-out ${isExpanded ? 'translate-y-0' : 'translate-y-full'}`}></div>

              {/* Front Side: Summary (위로 밀려남) */}
              <div className={`absolute inset-0 p-8 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isExpanded ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                <div className={`w-12 h-1.5 mb-6 rounded-full bg-gradient-to-r from-${colorClass} to-blue-500 shadow-[0_0_15px_${glowColor}]`}></div>
                <div className={`text-[10px] font-black font-mono text-${colorClass} tracking-widest mb-2 opacity-70 uppercase`}>{act.tag}</div>
                <h3 className="text-2xl font-black text-white mb-4 tracking-tighter">{act.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-medium mb-auto">{act.desc}</p>
                <button 
                  onClick={() => toggleExpand(act.id)}
                  className={`mt-6 text-xs font-black font-mono text-${colorClass} hover:brightness-125 flex items-center gap-2 group/btn tracking-tighter`}
                >
                  자세히보기 <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

              {/* Back Side: Details (아래에서 올라옴) */}
              <div className={`absolute inset-0 p-8 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}>
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] font-black font-mono text-${colorClass} px-3 py-1 bg-${act.color}-500/10 border border-${colorClass}/40 rounded-full uppercase tracking-tighter`}>
                    Detailed_Session
                  </span>
                  <button 
                    onClick={() => toggleExpand(act.id)}
                    className="text-white/40 hover:text-white transition-colors p-1"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <h3 className={`text-2xl font-black mb-4 tracking-tighter bg-gradient-to-r from-white to-${colorClass} bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(${rgbGlow},0.8)]`}>
                  {act.title}
                </h3>
                
                <p className="text-[13px] text-gray-300 leading-relaxed font-medium mb-6">{act.detailedDesc}</p>

                <div className="space-y-3 mb-6">
                  {act.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 group/item">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br from-${colorClass} to-white shadow-[0_0_8px_${glowColor}]`}></div>
                      <span className="text-[12px] font-black font-mono text-gray-400 group-hover:text-white transition-colors">{item}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* 하단 네온 라인 (확장 시 강조) */}
              <div className={`absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-${colorClass} to-transparent shadow-[0_0_20px_${glowColor}] transition-all duration-700 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
          );
        })}
      </div>

      <div className="mt-20 text-center">
        <p className="text-[15px] font-black font-mono text-gray-600 tracking-[0.2em] animate-pulse uppercase">Our Code Never Sleeps</p>
      </div>
    </div>
  );
};