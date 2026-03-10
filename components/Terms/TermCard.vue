<template>
  <a
    :href="`/terms/${term.slug}`"
    class="block p-4 border rounded-lg hover:shadow-md hover:border-blue-300 transition-all"
  >
    <div class="flex justify-between items-start">
      <div>
        <h3 class="text-lg font-semibold text-gray-900">{{ term.title }}</h3>
        <p v-if="term.titleEn" class="text-sm text-gray-500 italic">
          {{ term.titleEn }}
        </p>
      </div>
      <span class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
        {{ term.category }}
      </span>
    </div>
    <div class="mt-3 text-gray-600 line-clamp-2 text-sm">
      {{ excerpt }}
    </div>
    <div v-if="term.tags?.length" class="mt-3 flex flex-wrap gap-1">
      <span
        v-for="tag in term.tags.slice(0, 3)"
        :key="tag"
        class="px-2 py-0.5 text-xs bg-gray-100 rounded"
      >
        {{ tag }}
      </span>
      <span
        v-if="term.tags.length > 3"
        class="px-2 py-0.5 text-xs bg-gray-100 rounded"
      >
        +{{ term.tags.length - 3 }}
      </span>
    </div>
  </a>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Term } from "../../lib/content-types";

interface Props {
  term: Term;
}

const props = defineProps<Props>();

const excerpt = computed(() => {
  // 移除 LaTeX 和 Markdown 标记，提取纯文本摘要
  return props.term.content
    .replace(/\$\$?[^$]+\$\$?/g, "")
    .replace(/[#*`]/g, "")
    .replace(/\n/g, " ")
    .slice(0, 120) + "...";
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
