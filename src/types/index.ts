export interface TimelinePhase {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  milestones: Milestone[];
  accentColor?: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  details?: string[];
  highlight?: boolean;
  highlightValue?: string;
  tags?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  section: string;
  icon: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  views: number;
  coverImage: string;
  featured?: boolean;
  tags: string[];
}
