import { useState, useMemo } from 'react';
import { Search, Clock, Eye, FileText, Star, ArrowUpRight } from 'lucide-react';
import notesData from '../data/notes.json';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import type { BlogPost } from '../types';

const categories = ['全部', 'AI大模型技术', 'Web架构', '部署与运维'];

const categoryColorMap: Record<string, string> = {
  'AI大模型技术': 'bg-accent-light text-accent',
  'Web架构': 'bg-primary-light text-primary',
  '部署与运维': 'bg-secondary-light text-secondary-dark',
};

function NoteCard({ post, index }: { post: BlogPost; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.08);

  return (
    <article
      ref={ref}
      className={`group bg-white rounded-2xl border border-slate-200 card-shadow hover:card-shadow-hover transition-all duration-500 overflow-hidden hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Cover image */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay badge */}
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border ${
            post.featured
              ? 'bg-white/70 text-accent border-accent/20'
              : 'bg-white/70 text-slate-600 border-slate-200/50'
          }`}>
            {post.featured ? <Star className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
            {post.featured ? '推荐' : '文章'}
          </span>
        </div>
      </div>

      {/* Text content */}
      <div className="p-5 lg:p-6 flex flex-col">
        {/* Title */}
        <h3 className="text-base lg:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-foreground-muted leading-relaxed line-clamp-2 mb-4 flex-1">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColorMap[post.category] || 'bg-slate-100 text-slate-600'}`}>
            {post.category}
          </span>
          <div className="flex items-center gap-3 text-xs text-foreground-muted">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {post.views.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NotesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');

  const posts: BlogPost[] = notesData;

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === '全部' || post.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  return (
    <section id="notes" className="relative py-24 lg:py-32 bg-slate-50">
      {/* Subtle dot grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #8738ff 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />

      <div className="relative section-padding max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-light text-accent text-sm font-medium mb-4">
            探索者笔记
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            沉浸式<span className="text-gradient-accent">教学沉淀</span>
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            从 AI 思维到 Web 架构，记录可复用的实战经验与深度思考
          </p>
        </div>

        {/* Search box */}
        <div className="max-w-xl mx-auto mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索教程..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-slate-200 text-foreground placeholder:text-slate-400 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
            />
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white text-foreground-muted border border-slate-200 hover:border-primary/30 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPosts.map((post, index) => (
              <NoteCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <Search className="w-7 h-7 text-slate-400" />
            </div>
            <p className="text-foreground-muted">没有找到匹配的教程</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('全部');
              }}
              className="mt-4 text-sm text-primary hover:text-primary-dark transition-colors"
            >
              清除筛选条件
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
