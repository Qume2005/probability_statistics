<template>
  <div v-if="theorem" class="theorem-detail">
    <nav class="mb-4 text-sm text-gray-500">
      <a href="/theorems" class="hover:text-blue-600">定理</a>
      <span class="mx-2">/</span>
      <span>{{ theorem.title }}</span>
    </nav>

    <header class="mb-6">
      <h1 class="text-3xl font-bold">{{ theorem.title }}</h1>
      <p v-if="theorem.titleEn" class="text-xl text-gray-500 italic">
        {{ theorem.titleEn }}
      </p>
      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-if="theorem.difficulty"
          :class="difficultyClass"
          class="px-2 py-1 rounded text-sm"
        >
          {{ difficultyLabel }}
        </span>
        <span class="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
          {{ theorem.category }}
        </span>
      </div>
    </header>

    <div v-if="theorem.prerequisites?.length" class="mb-6 p-4 bg-yellow-50 rounded-lg">
      <h3 class="font-semibold text-yellow-800 mb-2">前置知识</h3>
      <div class="flex flex-wrap gap-2">
        <a
          v-for="prereq in theorem.prerequisites"
          :key="prereq"
          :href="`/terms/${prereq}`"
          class="px-3 py-1 bg-white rounded border border-yellow-200 text-sm hover:bg-yellow-100 transition-colors"
        >
          {{ prereq }}
        </a>
      </div>
    </div>

    <MarkdownRenderer :content="theorem.content" />
  </div>

  <div v-else class="not-found text-center py-16">
    <h1 class="text-2xl font-bold mb-4">定理未找到</h1>
    <a href="/theorems" class="text-blue-600 hover:underline">返回定理列表</a>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { loadContent } from "../../../lib/content-loader";
import type { Theorem } from "../../../lib/content-types";
import MarkdownRenderer from "../../../components/Markdown/MarkdownRenderer.vue";

const pageContext = usePageContext();
const theorem = ref<Theorem | null>(null);

const difficultyClass = computed(() => {
  switch (theorem.value?.difficulty) {
    case "beginner":
      return "bg-green-100 text-green-800";
    case "intermediate":
      return "bg-yellow-100 text-yellow-800";
    case "advanced":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
});

const difficultyLabel = computed(() => {
  switch (theorem.value?.difficulty) {
    case "beginner":
      return "入门";
    case "intermediate":
      return "进阶";
    case "advanced":
      return "高级";
    default:
      return "未知";
  }
});

onMounted(async () => {
  const slug = pageContext.routeParams.slug;
  theorem.value = await loadContent<Theorem>("theorems", slug);
});
</script>
