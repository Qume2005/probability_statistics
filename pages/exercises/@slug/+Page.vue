<template>
  <div v-if="exercise" class="exercise-detail">
    <nav class="mb-4 text-sm text-gray-500">
      <a href="/exercises" class="hover:text-blue-600">习题</a>
      <span class="mx-2">/</span>
      <span>{{ exercise.title }}</span>
    </nav>

    <header class="mb-6">
      <h1 class="text-3xl font-bold">{{ exercise.title }}</h1>
      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-if="exercise.difficulty"
          :class="difficultyClass"
          class="px-2 py-1 rounded text-sm"
        >
          {{ difficultyLabel }}
        </span>
        <span
          v-if="exercise.chapter"
          class="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-sm"
        >
          第 {{ exercise.chapter }} 章
        </span>
      </div>
    </header>

    <MarkdownRenderer :content="exercise.content" />
  </div>

  <div v-else class="not-found text-center py-16">
    <h1 class="text-2xl font-bold mb-4">习题未找到</h1>
    <a href="/exercises" class="text-blue-600 hover:underline">返回习题列表</a>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { loadContent } from "../../../lib/content-loader";
import type { Exercise } from "../../../lib/content-types";
import MarkdownRenderer from "../../../components/Markdown/MarkdownRenderer.vue";

const pageContext = usePageContext();
const exercise = ref<Exercise | null>(null);

const difficultyClass = computed(() => {
  switch (exercise.value?.difficulty) {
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
  switch (exercise.value?.difficulty) {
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
  exercise.value = await loadContent<Exercise>("exercises", slug);
});
</script>
