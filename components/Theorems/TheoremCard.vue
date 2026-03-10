<template>
  <a
    :href="`/theorems/${theorem.slug}`"
    class="block p-4 border rounded-lg hover:shadow-md hover:border-blue-300 transition-all"
  >
    <div class="flex justify-between items-start mb-2">
      <div>
        <h3 class="text-lg font-semibold">{{ theorem.title }}</h3>
        <p v-if="theorem.titleEn" class="text-sm text-gray-500 italic">
          {{ theorem.titleEn }}
        </p>
      </div>
      <span
        v-if="theorem.difficulty"
        :class="difficultyClass"
        class="px-2 py-1 text-xs rounded"
      >
        {{ difficultyLabel }}
      </span>
    </div>
    <div class="text-gray-600 line-clamp-2 text-sm">
      {{ excerpt }}
    </div>
    <div class="mt-3 text-xs text-purple-600">
      {{ theorem.category }}
    </div>
  </a>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Theorem } from "../../lib/content-types";

interface Props {
  theorem: Theorem;
}

const props = defineProps<Props>();

const excerpt = computed(() => {
  return props.theorem.content
    .replace(/\$\$?[^$]+\$\$?/g, "")
    .replace(/[#*`]/g, "")
    .replace(/\n/g, " ")
    .slice(0, 150) + "...";
});

const difficultyClass = computed(() => {
  switch (props.theorem.difficulty) {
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
  switch (props.theorem.difficulty) {
    case "beginner":
      return "入门";
    case "intermediate":
      return "进阶";
    case "advanced":
      return "高级";
    default:
      return "";
  }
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
