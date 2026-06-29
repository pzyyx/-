import { Bot, Workflow, Database, Globe, ArrowUpRight, Layers, FolderKanban } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import type { PortfolioItem } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-6 h-6" />,
  Workflow: <Workflow className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
};

const categoryColorMap: Record<string, string> = {
  'AI 架构': 'bg-primary-light text-primary',
  '系统架构': 'bg-secondary-light text-secondary-dark',
  '知识管理': 'bg-accent-light text-accent',
  '业务系统': 'bg-slate-100 text-slate-700',
};

function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group relative bg-white rounded-2xl border border-slate-200 card-shadow hover:card-shadow-hover transition-all duration-500 overflow-hidden hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
              {iconMap[item.icon] || <Globe className="w-6 h-6" />}
            </div>
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColorMap[item.category] || 'bg-slate-100 text-slate-600'}`}>
                {item.category}
              </span>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <p className="text-foreground-muted leading-relaxed mb-5 text-sm lg:text-base">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag, tIndex) => (
            <span
              key={tIndex}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100 hover:border-primary/20 hover:bg-primary-light/50 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function PortfolioSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const items: PortfolioItem[] = portfolioData;

  const industryItems = items.filter((i) => i.section === '产业化实践');
  const projectItems = items.filter((i) => i.section === '项目实践');

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-slate-50">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #385eff 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative section-padding max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-light text-secondary-dark text-sm font-medium mb-4">
            行业实践
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            <span className="text-gradient-primary">作品集</span>
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            从 AI 工具链搭建到业务系统架构设计的实战落地
          </p>
        </div>

        {/* 产业化实践 */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">产业化实践</h3>
              <p className="text-sm text-foreground-muted">AI 工具链与自动化系统的企业级落地</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {industryItems.map((item, index) => (
              <PortfolioCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* 项目实践 */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
              <FolderKanban className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">项目实践</h3>
              <p className="text-sm text-foreground-muted">知识库与业务平台的架构设计与实现</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projectItems.map((item, index) => (
              <PortfolioCard key={item.id} item={item} index={index + industryItems.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
