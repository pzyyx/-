import { FolderKanban, NotebookPen, Eye, TrendingUp, Clock } from 'lucide-react';

const stats = [
  { label: '作品总数', value: '6', icon: FolderKanban, color: 'from-blue-500 to-blue-600' },
  { label: '笔记总数', value: '6', icon: NotebookPen, color: 'from-cyan-500 to-cyan-600' },
  { label: '总浏览量', value: '5.1k', icon: Eye, color: 'from-emerald-500 to-emerald-600' },
  { label: '本月新增', value: '3', icon: TrendingUp, color: 'from-amber-500 to-amber-600' },
];

const recentActivity = [
  { title: '认知升级：如何培养真正的 AI 思维？', type: '笔记', time: '2 小时前' },
  { title: 'RAG 架构拆解', type: '笔记', time: '1 天前' },
  { title: '材料人跨界指南', type: '作品', time: '3 天前' },
  { title: 'Docker 实战指南', type: '笔记', time: '5 天前' },
];

export default function OverviewPage() {
  return (
    <div className="p-8 lg:p-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">仪表盘</h1>
        <p className="text-sm text-slate-500 mt-1">欢迎回来，这里是你的内容管理概览</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-sm`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Clock className="w-4 h-4 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-800">最近活动</h2>
        </div>
        <div className="space-y-3">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  item.type === '笔记' ? 'bg-cyan-50 text-cyan-700' : 'bg-blue-50 text-blue-700'
                }`}>
                  {item.type}
                </span>
                <span className="text-sm text-slate-700 truncate">{item.title}</span>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap ml-4">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
