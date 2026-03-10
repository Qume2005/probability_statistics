<template>
  <div v-if="term" class="term-detail">
    <nav class="mb-4 text-sm text-gray-500">
      <a href="/terms" class="hover:text-blue-600">术语</a> / {{ term.title }}
    </nav>

    <header class="mb-6">
      <h1 class="text-3xl font-bold">{{ term.title }}</h1>
      <p v-if="term.titleEn" class="text-xl text-gray-500 italic mt-1">
        {{ term.titleEn }}
      </p>
      <div class="mt-3 flex flex-wrap gap-2">
        <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
          {{ term.category }}
        </span>
        <span
          v-for="tag in term.tags"
          :key="tag"
          class="px-2 py-1 bg-gray-100 rounded text-sm"
        >
          {{ tag }}
        </span>
      </div>
    </header>

    <MarkdownRenderer :content="term.content" />

    <footer v-if="term.relatedTerms?.length" class="mt-8 pt-6 border-t">
      <h3 class="text-lg font-semibold mb-3">相关术语</h3>
      <div class="flex flex-wrap gap-2">
        <a
          v-for="related in term.relatedTerms"
          :key="related"
          :href="`/terms/${related}`"
          class="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
        >
          {{ related }}
        </a>
      </div>
    </footer>
  </div>

  <div v-else class="not-found text-center py-16">
    <h1 class="text-2xl font-bold mb-4">术语未找到</h1>
    <a href="/terms" class="text-blue-600 hover:underline">返回术语列表</a>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { loadContent } from "../../../lib/content-loader";
import type { Term } from "../../../lib/content-types";
import MarkdownRenderer from "../../../components/Markdown/MarkdownRenderer.vue";

const pageContext = usePageContext();
const term = ref<Term | null>(null);

onMounted(async () => {
  const slug = pageContext.routeParams.slug;
  term.value = await loadContent<Term>("terms", slug);
});
</script>
