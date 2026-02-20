
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 overflow-hidden">
              <img 
                src="../rec/soul_logo.png" 
                alt="SOWL Logo" 
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.src.includes('input_file_1.png')) {
                    target.src = './input_file_1.png';
                  }
                }}
              />
            </div>
            <h2 className="text-3xl font-extrabold font-mono text-white tracking-tighter">SOWL</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm">
            성공회대학교 최고의 IT 개발 동아리. <br />
            우리는 기술로 세상을 바꾸고, <br />
            밤을 새워 코딩하는 즐거움을 공유합니다.
          </p>
          <div className="flex gap-4">
<div className="flex gap-4">
  {/* GitHub (Cyan) */}
  <a href="https://github.com/your-repo" target="_blank" rel="noreferrer" 
     className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-cyan-500/20 hover:text-cyan-400 transition-all border border-white/10 hover:border-cyan-500/50 group">
    <img src="https://cdn.simpleicons.org/github/white" alt="GitHub" className="w-5 h-5 group-hover:scale-110 transition-transform" />
  </a>

  {/* E-mail (Magenta) */}
  <a href="mailto:your-email@example.com" 
     className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-magenta-500/20 hover:text-magenta-400 transition-all border border-white/10 hover:border-magenta-500/50 group">
    <img src="https://cdn.simpleicons.org/gmail/white" alt="Email" className="w-5 h-5 group-hover:scale-110 transition-transform" />
  </a>

  {/* Instagram (Orange/Lime) */}
  <a href="https://instagram.com/your-id" target="_blank" rel="noreferrer" 
     className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-lime-500/20 hover:text-lime-400 transition-all border border-white/10 hover:border-lime-500/50 group">
    <img src="https://cdn.simpleicons.org/instagram/white" alt="Instagram" className="w-5 h-5 group-hover:scale-110 transition-transform" />
  </a>
</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 md:gap-24 font-mono">
          <div>
            <h4 className="text-xs text-gray-400 tracking-widest uppercase mb-6">지원 설명</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">지원 기간: 2월 23일~3월 10일</a></li>
              <li><a href="#" className="hover:text-white transition-colors">지원 방법: GoogleForm</a></li>
              <li><a href="#" className="hover:text-white transition-colors">지원 자격: 열정있는 부엉이!</a></li>
    
            </ul>
          </div>
          <div>
            <h4 className="text-xs text-gray-400 tracking-widest uppercase mb-6">정보</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">소속: 성공회대학교 IT동아리</a></li>
              <li><a href="#" className="hover:text-white transition-colors">회장: 이민용 // 부회장: OOO</a></li>
              <li><a href="#" className="hover:text-white transition-colors">문의: E-mai: example@gmail.com</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-gray-600 gap-4">
        <p>&copy; 2026 소울 14기 모집 중(Zzz...)</p>
        <div className="flex gap-8">
          <span>동아리 이름: SLEEPY OWL </span>
          <span>동아리 위치: 성공회대학교 나눔관</span>
          <span className="text-cyan-400">S.OWL</span>
        </div>
      </div>
    </footer>
  );
};
