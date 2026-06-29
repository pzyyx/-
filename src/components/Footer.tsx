import { Atom, Github, Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { label: '首页', href: '#hero' },
  { label: '进化之路', href: '#evolution' },
  { label: '作品集', href: '#portfolio' },
  { label: '探索笔记', href: '#notes' },
];

const socialLinks = [
  { icon: <Github className="w-5 h-5" />, label: 'GitHub', href: '#' },
  { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', href: '#' },
  { icon: <Mail className="w-5 h-5" />, label: 'Email', href: '#' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-slate-50 border-t border-slate-200">
      <div className="section-padding max-w-6xl mx-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Atom className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">PZY</p>
                <p className="text-sm text-foreground-muted">跨越微观与宏观的探索者</p>
              </div>
            </div>
            <p className="text-sm text-foreground-muted leading-relaxed max-w-xs">
              从材料科学到系统架构，以跨界思维驱动技术跃迁与业务赋能。
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              快速导航
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="group inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-primary transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              联系方式
            </h4>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/30 hover:shadow-md transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-foreground-muted">
              欢迎交流与合作
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground-muted">
            &copy; {currentYear} PZY. All rights reserved.
          </p>
          <p className="text-sm text-foreground-muted/70">
            Built with React + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
