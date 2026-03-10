<template>
  <a
    :href="`/exercises/${exercise.slug}`"
    class="block p-4 border rounded-lg hover:shadow-md hover:border-blue-300 transition-all"
  >
    <div class="flex justify-between items-start mb-2">
      <h3 class="text-lg font-semibold">{{ exercise.title }}</h3>
      <div class="flex gap-2">
        <span
          v-if="exercise.difficulty"
          :class="difficultyClass"
          class="px-2 py-1 text-xs rounded"
        >
          {{ difficultyLabel }}
        </span>
        <span
          v-if="exercise.chapter"
          class="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded"
        >
          第{{ exercise.chapter }}章
        </span>
      </div>
    </div>
    <div class="text-gray-600 line-clamp-2 text-sm">
      {{ excerpt }}
    </div>
  </a>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Exercise } from "../../lib/content-types";

interface Props {
  exercise: Exercise;
}

const props = defineProps<Props>();

const excerpt = computed(() => {
  return props.exercise.content
    .replace(/\$\$?[^$]+\$\$?/g, "")
    .replace(/[#*`]/g, "")
    .replace(/:::answer[\s\S]*?:::/g, "")
    .replace(/\n/g, " ")
    .slice(0, 150) + "...";
});

const difficultyClass = computed(() => {
  switch (props.exercise.difficulty) {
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
  switch (props.exercise.difficulty) {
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
