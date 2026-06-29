import { ChevronDown, Atom, CircuitBoard } from 'lucide-react';
import GeometricBackground from './GeometricBackground';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <GeometricBackground />
      </div>

      <div className="relative z-10 text-center section-padding max-w-5xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-12 opacity-0 animate-fade-in">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/50 text-blue-700 border border-blue-100/50 backdrop-blur-sm">
            <Atom className="w-4 h-4" />
            <span className="text-sm font-medium">材料科学</span>
          </div>
          <div className="w-10 h-px bg-slate-200" />
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/50 text-blue-700 border border-blue-100/50 backdrop-blur-sm">
            <CircuitBoard className="w-4 h-4" />
            <span className="text-sm font-medium">系统架构</span>
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-10 opacity-0 animate-slide-up animation-delay-200">
          <span className="text-foreground">跨越微观材料与</span>
          <br />
          <span className="bg-gradient-to-r from-[#385eff] to-[#38d3ff] bg-clip-text text-transparent">宏观系统的探索者</span>
        </h1>

        <p className="text-xl sm:text-2xl text-slate-500 font-light max-w-2xl mx-auto mb-4 opacity-0 animate-slide-up animation-delay-400">
          PZY · 解决方案工程师
        </p>

        <p className="text-base sm:text-lg text-slate-500 font-normal max-w-xl mx-auto mb-14 opacity-0 animate-slide-up animation-delay-600">
          从分子结构到数据架构，以系统思维驱动技术跃迁
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 opacity-0 animate-slide-up animation-delay-800">
          <a
            href="#evolution"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-xl bg-[#385eff] text-white font-medium text-base shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300"
          >
            探索进化之路
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-xl bg-white text-slate-600 font-medium text-base border border-slate-200 hover:bg-slate-50 transition-all duration-300"
          >
            查看项目作品
          </a>
        </div>
      </div>

      <a
        href="#evolution"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
