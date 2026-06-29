import { Plus } from 'lucide-react';
import ContentForm from './ContentForm';

export default function PortfolioAdmin() {
  return (
    <div className="p-8 lg:p-10 max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <Plus className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">添加新作品</h1>
          <p className="text-sm text-slate-500 mt-0.5">发布一个新的项目作品到前台展示</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:p-8">
        <ContentForm type="portfolio" />
      </div>
    </div>
  );
}
