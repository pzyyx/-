import { useState } from 'react';
import { GraduationCap, FlaskConical, FileText, Factory, Cpu, ChevronRight, Zap, Target } from 'lucide-react';
import timelineData from '../data/evolution.json';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import type { TimelinePhase } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  'academic-foundation': <GraduationCap className="w-5 h-5" />,
  'industry-academia': <FlaskConical className="w-5 h-5" />,
  'system-leap': <Cpu className="w-5 h-5" />,
};

const milestoneIconMap: Record<string, React.ReactNode> = {
  '全国大学生创新训练计划（国家级立项）': <FlaskConical className="w-4 h-4" />,
  '硕士论文课题攻坚': <Zap className="w-4 h-4" />,
  'SCI 国际期刊论文发表': <FileText className="w-4 h-4" />,
  '导热 PI 薄膜批量制备中试产线落地': <Factory className="w-4 h-4" />,
  '洲明科技 · 国际 GTM 部门': <Cpu className="w-4 h-4" />,
};

function MilestoneCard({ milestone, mIndex, side }: { milestone: any; mIndex: number; side: 'left' | 'right' }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasTags = milestone.tags && milestone.tags.length > 0;

  return (
    <div className={`w-full lg:w-[calc(50%-40px)] ${side === 'right' ? 'lg:ml-auto' : ''}`}>
      <div
        className="group relative bg-white rounded-2xl border border-slate-200 card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden"
      >
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full text-left p-5 lg:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {milestoneIconMap[milestone.title] || <Zap className="w-3.5 h-3.5" />}
                </span>
                <span className="text-xs font-medium text-foreground-muted">
                  {milestone.year}
                </span>
              </div>

              <h4 className="text-base lg:text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {milestone.title}
              </h4>

              <p className="text-sm text-foreground-muted leading-relaxed">
                {milestone.description}
              </p>

              {hasTags && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {milestone.tags.map((tag: string, tIndex: number) => (
                    <span
                      key={tIndex}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#38d3ff]/10 text-[#385eff] border border-[#38d3ff]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <ChevronRight
              className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform duration-300 ${
                isExpanded ? 'rotate-90' : ''
              }`}
            />
          </div>
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          {milestone.details && (
            <div className="px-5 pb-5 lg:px-6 lg:pb-6 pt-0 border-t border-slate-100">
              <ul className="space-y-2 pt-4">
                {milestone.details.map((detail: string, dIndex: number) => (
                  <li
                    key={dIndex}
                    className="flex items-start gap-3 text-sm text-foreground-muted"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PhaseBlock({ phase, index }: { phase: TimelinePhase; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.08);
  const accentColor = phase.accentColor || '#385eff';
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-0 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Phase header + milestones container */}
      <div className={`w-full flex flex-col gap-4 ${isLeft ? 'lg:items-start' : 'lg:items-end'}`}>
        {/* Phase header */}
        <div className={`mb-2 ${isLeft ? 'lg:text-left' : 'lg:text-right'} text-center w-full`}>
          <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'lg:justify-start' : 'lg:justify-end'} justify-center`}>
            <span
              className="text-sm font-semibold tracking-wide uppercase"
              style={{ color: accentColor }}
            >
              {phase.period}
            </span>
            {phase.id === 'system-leap' && (
              <span className="px-2.5 py-0.5 rounded-full bg-accent-light text-accent text-xs font-medium">
                最新
              </span>
            )}
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
            {phase.title}
          </h3>
          <p className="text-foreground-muted">{phase.subtitle}</p>
        </div>

        {/* Milestones */}
        <div className="w-full flex flex-col gap-4">
          {phase.milestones.map((milestone, mIndex) => (
            <MilestoneCard
              key={mIndex}
              milestone={milestone}
              mIndex={mIndex}
              side={isLeft ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EvolutionTimeline() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const phases: TimelinePhase[] = timelineData;

  return (
    <section id="evolution" className="relative py-24 lg:py-32 bg-white">
      {/* Subtle diagonal lines pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `repeating-linear-gradient(45deg, #385eff 0, #385eff 1px, transparent 0, transparent 50%)`,
        backgroundSize: '20px 20px',
      }} />

      <div className="relative section-padding max-w-5xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 lg:mb-24 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-medium mb-4">
            进化之路
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            从<span className="text-gradient-primary">微观材料</span>到
            <span className="text-gradient-accent">宏观系统</span>
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            一条跨越学术奠基、产学研爆发到系统跃迁的完整演进轨迹
          </p>
        </div>

        {/* Timeline with centered line */}
        <div className="relative">
          {/* Center vertical line - desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="w-full h-full timeline-line rounded-full" />
          </div>

          {/* Center dot markers for each phase */}
          <div className="hidden lg:flex flex-col items-center absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-6">
            {phases.map((phase, index) => {
              const accentColor = phase.accentColor || '#385eff';
              const topOffset = `${(index / (phases.length)) * 100 + 5}%`;
              return (
                <div
                  key={phase.id}
                  className="absolute w-5 h-5 rounded-full border-4 border-white shadow-md"
                  style={{
                    backgroundColor: accentColor,
                    top: topOffset,
                  }}
                />
              );
            })}
          </div>

          {/* Phase blocks */}
          <div className="space-y-16 lg:space-y-20">
            {phases.map((phase, index) => (
              <PhaseBlock key={phase.id} phase={phase} index={index} />
            ))}
          </div>
        </div>

        {/* Closing summary */}
        <div className="mt-20 lg:mt-28">
          <div className="relative max-w-3xl mx-auto">
            {/* Connector line from timeline to summary */}
            <div className="hidden lg:block absolute left-1/2 -top-16 w-px h-16 -translate-x-1/2 timeline-line" />
            <div className="hidden lg:block absolute left-1/2 -top-16 w-4 h-4 rounded-full border-4 border-white shadow-md bg-accent -translate-x-1/2" />

            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl border border-slate-200 p-8 lg:p-12 card-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-foreground">
                  工程底色，从未改变
                </h3>
              </div>

              <div className="space-y-4 text-foreground-muted leading-relaxed">
                <p>
                  从微观层面的 MoO₃/MoS₂ 异质结，PI 膜的中试产线，再到赋能集团业务的 AI 自动化工作流——变的是从操控原子到编排代码的载体，不变的是拆解复杂问题、死磕落地交付的系统架构思维。
                </p>
                <p>
                  每一个多 Agent 节点的串联，都像是在调控精密的材料晶格，需要严苛的边界控制、敏锐的跨界创新，以及对全局最优解的极致追求。
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-foreground-muted">持续进化中</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
