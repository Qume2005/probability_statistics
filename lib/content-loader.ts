// Markdown 内容加载器

import yaml from "js-yaml";
import type { ContentType, ContentItem } from "./content-types";

// 使用 js-yaml 解析 front matter（浏览器兼容）
function parseFrontMatter(content: string): { data: Record<string, unknown>; content: string } {
  const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);

  if (!match) {
    return { data: {}, content: content.trim() };
  }

  const frontMatterStr = match[1];
  const body = match[2].trim();

  try {
    const data = yaml.load(frontMatterStr) as Record<string, unknown>;
    return { data, content: body };
  } catch (e) {
    console.error("Failed to parse front matter:", e);
    return { data: {}, content: body };
  }
}

// Vite 的 glob 导入，路径相对于项目根目录
const contentModules = import.meta.glob("/content/**/*.md", {
  query: "?raw",
  eager: false,
});

export async function loadContent<T extends ContentItem>(
  category: ContentType,
  slug: string
): Promise<T | null> {
  for (const [path, loader] of Object.entries(contentModules)) {
    if (path.includes(`/${category}/`)) {
      const fileName = path.split("/").pop() || "";
      const slugPart = fileName.replace(".md", "");
      if (slugPart === slug || path.endsWith(`/${slug}.md`)) {
        const module = (await loader()) as { default: string };
        const content = module.default;
        const { data, content: body } = parseFrontMatter(content);
        return { ...data, content: body } as T;
      }
    }
  }
  return null;
}

export async function loadAllContent<T extends ContentItem>(
  category: ContentType
): Promise<T[]> {
  const items: T[] = [];
  const prefix = `/content/${category}/`;

  for (const [path, loader] of Object.entries(contentModules)) {
    if (path.startsWith(prefix)) {
      const module = (await loader()) as { default: string };
      const content = module.default;
      const { data, content: body } = parseFrontMatter(content);
      items.push({ ...data, content: body } as T);
    }
  }

  return items.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
}
