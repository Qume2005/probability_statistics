// Markdown + KaTeX 解析器

import MarkdownIt from "markdown-it";
import katex from "katex";

const md = MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

// 渲染 LaTeX 公式
function renderLatex(content: string): string {
  // 处理块级公式 $$...$$
  content = content.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    try {
      const html = katex.renderToString(tex.trim(), {
        throwOnError: false,
        displayMode: true,
      });
      return '<div class="katex-display">' + html + '</div>';
    } catch {
      return '<span class="katex-error">LaTeX Error</span>';
    }
  });

  // 处理行内公式 $...$
  content = content.replace(/\$([^\$\n]+?)\$/g, (_, tex) => {
    try {
      return katex.renderToString(tex.trim(), {
        throwOnError: false,
      });
    } catch {
      return '<span class="katex-error">LaTeX Error</span>';
    }
  });

  return content;
}

// 处理答案块
function processAnswerBlocks(content: string): string {
  return content.replace(/:::answer\n([\s\S]*?)\n:::/g, (_, answerContent) => {
    return '<details class="answer-block my-4"><summary class="cursor-pointer text-blue-600 hover:text-blue-800 font-medium">点击查看答案</summary><div class="mt-2 p-4 bg-gray-50 rounded border-l-4 border-blue-500">' + answerContent + '</div></details>';
  });
}

export function parseMarkdown(content: string): string {
  // 先处理答案块
  let processed = processAnswerBlocks(content);
  // 渲染 LaTeX 公式
  processed = renderLatex(processed);
  // 渲染 Markdown
  return md.render(processed);
}

export { md };
