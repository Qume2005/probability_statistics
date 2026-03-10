// 内容类型定义

export interface FrontMatterBase {
  title: string;
  titleEn?: string;
  slug: string;
  category: string;
  tags?: string[];
}

export interface Term extends FrontMatterBase {
  relatedTerms?: string[];
  content: string;
}

export interface Theorem extends FrontMatterBase {
  difficulty?: "beginner" | "intermediate" | "advanced";
  prerequisites?: string[];
  content: string;
}

export interface Exercise extends FrontMatterBase {
  chapter?: number;
  difficulty?: "beginner" | "intermediate" | "advanced";
  content: string;
}

export interface Experiment extends FrontMatterBase {
  type: "interactive";
  component: string; // Vue 组件名
  content: string;
}

export type ContentType = "terms" | "theorems" | "exercises" | "experiments";

export type ContentItem = Term | Theorem | Exercise | Experiment;
