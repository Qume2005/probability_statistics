<template>
  <a
    :href="`/experiments/${experiment.slug}`"
    class="block p-4 border rounded-lg hover:shadow-md hover:border-green-300 transition-all"
  >
    <div class="flex items-start gap-3">
      <div class="p-2 bg-green-100 rounded-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      </div>
      <div class="flex-1">
        <h3 class="text-lg font-semibold">{{ experiment.title }}</h3>
        <p class="text-gray-600 line-clamp-2 text-sm mt-1">
          {{ excerpt }}
        </p>
        <span class="inline-block mt-2 text-xs text-green-600">
          {{ experiment.category }}
        </span>
      </div>
    </div>
  </a>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Experiment } from "../../lib/content-types";

interface Props {
  experiment: Experiment;
}

const props = defineProps<Props>();

const excerpt = computed(() => {
  return props.experiment.content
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
