import React, { useEffect, useRef } from 'react';

// --- 動態背景組件 (Neural Network Effect) ---
const NeuralBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const particleCount = 60;
    const connectionDistance = 150;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(100, 149, 237, 0.4)';
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(100, 149, 237, ${1 - distance / connectionDistance})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-50" />;
};

// --- 主履歷組件 ---
export default function App() {
  return (
    <div className="relative min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans text-gray-800 antialiased">
      <NeuralBackground />

      <div className="max-w-4xl mx-auto bg-white/85 backdrop-blur-md shadow-2xl flex flex-col md:flex-row overflow-hidden rounded-2xl border border-white/50">
        
        {/* 側邊欄 (Sidebar) */}
        <div className="w-full md:w-1/3 bg-slate-900/95 text-white p-8">
          <div className="flex justify-center md:justify-start mb-8">
            <div className="w-32 h-32 rounded-full border-4 border-slate-700 bg-slate-800 flex items-center justify-center overflow-hidden shadow-xl">
              <span className="text-slate-500 text-[10px] text-center px-4 uppercase tracking-tighter">Your Photo</span>
            </div>
          </div>

          <div className="text-center md:text-left mb-10">
            <h1 className="text-3xl font-bold tracking-tight mb-2">您的姓名</h1>
            <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase">AI & BIM Developer</p>
          </div>

          <section className="mb-8 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-4 border-b border-slate-800 pb-2">聯絡資訊</h2>
            <ul className="space-y-4 opacity-90">
              <li className="flex items-center gap-3">📍 高雄市左營區</li>
              <li className="flex items-center gap-3">📞 [您的電話]</li>
              <li className="flex items-center gap-3 text-blue-300">🔗 GitHub / Portfolio</li>
            </ul>
          </section>

          <section className="mb-8 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-4 border-b border-slate-800 pb-2">核心技術</h2>
            <div className="space-y-4">
              <div>
                <p className="text-[11px] text-slate-400 uppercase mb-2">Programming</p>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'C#', 'SQL', 'FastAPI'].map(s => (
                    <span key={s} className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[10px]">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] text-slate-400 uppercase mb-2">AI & AEC</p>
                <div className="flex flex-wrap gap-2">
                  {['RAG', 'Agents', 'Revit', 'Dynamo'].map(s => (
                    <span key={s} className="bg-blue-900/40 border border-blue-800/50 px-2 py-1 rounded text-[10px] text-blue-200">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 主內容區 (Main Content) */}
        <div className="w-full md:w-2/3 p-8 md:p-12">
          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-600"></span> 專業總結
            </h2>
            <p className="text-gray-600 leading-relaxed text-[15px]">
              深耕 AEC 產業多年，具備建築背景與 AI 軟體開發實務。擅長以 Python 優化 BIM 自動化流程，並自主研發法律 RAG 系統。具備獨立創業經驗，專注於建構可落地的自動化技術方案。
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-600"></span> 精選專案
            </h2>
            <div className="space-y-8">
              <div className="group border-l-2 border-slate-100 pl-6 hover:border-blue-500 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-800">法律 RAG 系統開發</h3>
                  <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">Python</span>
                </div>
                <p className="text-sm text-gray-600">整合向量資料庫與 LLM 技術，建立精準法律條文問答系統，顯著提升查詢準確度與文本分析效率。</p>
              </div>

              <div className="group border-l-2 border-slate-100 pl-6 hover:border-green-500 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-800">BIM 自動化流程工具</h3>
                  <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full">C# / Revit</span>
                </div>
                <p className="text-sm text-gray-600">開發客製化插件處理營建數據重複任務，減少約 30% 人工建模工時，並透過自動化減少數據錄入錯誤。</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-600"></span> 工作與創業
            </h2>
            <div className="relative border-l-2 border-slate-100 pl-6 space-y-8">
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white"></div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-slate-800">餐飲業創辦人 / 經營者</h3>
                  <span className="text-xs font-medium text-slate-400">2025 - 至今</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">獨立運營餐飲空間，負責營運優化與成本控管，培養了高壓下的邏輯決策與資源配置能力。</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      
      <div className="text-center mt-8 text-gray-400 text-[10px] uppercase tracking-widest font-medium">
        Tech Resume Build with React & Tailwind
      </div>
    </div>
  );
}
