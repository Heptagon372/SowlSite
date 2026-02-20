import React from 'react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { id: 'home', label: '소울' },
    { id: 'about', label: '소개' },
    { id: 'activities', label: '활동' },
    { id: 'assistant', label: '소울 AI' },
  ];

  const scrollTo = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-6 py-4 flex justify-between items-center transition-all duration-300">
      <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollTo('home')}>
        <div className="w-10 h-10 flex items-center justify-center transition-all group-hover:scale-110 duration-300 relative bg-white/5 rounded-full overflow-hidden border border-white/10">
          <img 
            src="../rec/soul_logo.png" 
            alt="SOWL Logo" 
            className="w-16 h-16 object-contain filter drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (!target.src.includes('input_file_1.png')) {
                target.src = './input_file_1.png';
              }
            }}
          />
          <div className="absolute inset-0 bg-cyan-400/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        
        <div className="flex flex-col justify-center">
          {/* SOWL 로고: 그라데이션 및 폰트 강조 */}
          <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white via-cyan-300 to-cyan-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.5)] leading-none">
            SOWL
          </span>
          <span className="text-[10px] font-black text-cyan-400/80 tracking-[0.4em] leading-none mt-1 uppercase italic">성공회대 IT 동아리</span>
        </div>
      </div>
      
      <ul className="hidden md:flex gap-12 font-sans">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollTo(item.id)}
              className={`text-sm font-black tracking-widest transition-all duration-300 relative group ${
                activeSection === item.id 
                  ? 'text-white' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {item.label}
              {/* 활성화 상태 바: 네온 글로우 그라데이션 */}
              <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 rounded-full shadow-[0_0_12px_#00ffff] ${activeSection === item.id ? 'w-full' : 'w-0'}`}></span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => window.open('https://forms.gle/sowl-apply', '_blank')}
          className="group relative px-6 py-2 rounded-full overflow-hidden bg-black border border-cyan-400/30 transition-all transform active:scale-95 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
        >
          {/* 버튼 내부 그라데이션 배경 애니메이션 */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-100 group-hover:opacity-20 transition-opacity"></div>
          
          <div className="relative flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00ffff]"></span>
            <span className="text-xs font-black tracking-widest bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent group-hover:text-white transition-colors">
              지원하기
            </span>
          </div>
        </button>
      </div>
    </nav>
  );
};