import { useState } from 'react';
import { Save, FileText, Loader2 } from 'lucide-react';
import DragDropUpload from './DragDropUpload';
import TagsInput from './TagsInput';

interface FormData {
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  tags: string[];
}

const categories = ['AI大模型技术', 'Web架构', '部署与运维', '材料科学', '其他'];

export default function ContentForm({ type }: { type: 'portfolio' | 'notes' }) {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    category: '',
    excerpt: '',
    content: '',
    coverImage: null,
    tags: [],
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCoverSelect = (file: File | null) => {
    if (file) {
      update('coverImage', URL.createObjectURL(file));
    } else {
      update('coverImage', null);
    }
  };

  // 此处未来接入后端 API / 数据库存储（Supabase insert / Edge Function）
  const handleSubmit = async (data: FormData, isDraft: boolean) => {
    console.log('提交数据:', { ...data, type, status: isDraft ? 'draft' : 'published' });
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setSavedMsg(isDraft ? '草稿已保存' : '已发布成功');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const onSubmit = (e: React.FormEvent, isDraft: boolean) => {
    e.preventDefault();
    handleSubmit(formData, isDraft);
  };

  const typeLabel = type === 'portfolio' ? '作品' : '笔记';

  return (
    <form className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">标题</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder={`输入${typeLabel}标题...`}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all"
        />
      </div>

      {/* Category + Tags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">分类</label>
          <select
            value={formData.category}
            onChange={(e) => update('category', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all"
          >
            <option value="">选择分类...</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <TagsInput
          label="标签"
          tags={formData.tags}
          onChange={(tags) => update('tags', tags)}
        />
      </div>

      {/* Cover image */}
      <DragDropUpload
        label="封面图"
        preview={formData.coverImage}
        onFileSelect={handleCoverSelect}
      />

      {/* Excerpt */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">摘要</label>
        <textarea
          value={formData.excerpt}
          onChange={(e) => update('excerpt', e.target.value)}
          rows={3}
          placeholder={`简短描述${typeLabel}内容...`}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all resize-none"
        />
      </div>

      {/* Content / Markdown placeholder */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">正文内容</label>
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden">
          {/* Toolbar placeholder */}
          <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200 bg-white">
            {['B', 'I', 'H1', 'H2', '•', '1.', '</>', '🔗'].map((btn) => (
              <button
                key={btn}
                type="button"
                className="w-8 h-8 rounded-md text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors font-medium"
              >
                {btn}
              </button>
            ))}
            <span className="ml-auto text-xs text-slate-400">Markdown 编辑器占位</span>
          </div>
          <textarea
            value={formData.content}
            onChange={(e) => update('content', e.target.value)}
            rows={10}
            placeholder="在此输入正文内容，支持 Markdown 语法..."
            className="w-full px-4 py-3 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none resize-none font-mono text-sm leading-relaxed"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={(e) => onSubmit(e, false)}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#385eff] text-white font-medium text-sm shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/35 transition-all duration-300 disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          发布
        </button>
        <button
          type="button"
          onClick={(e) => onSubmit(e, true)}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-600 font-medium text-sm border border-slate-200 hover:bg-slate-50 transition-all duration-300 disabled:opacity-60"
        >
          <FileText className="w-4 h-4" />
          保存草稿
        </button>
        {savedMsg && (
          <span className="text-sm text-emerald-600 font-medium animate-fade-in">{savedMsg}</span>
        )}
      </div>
    </form>
  );
}
