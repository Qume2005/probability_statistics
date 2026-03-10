<template>
  <div class="exercises-page">
    <h1 class="text-3xl font-bold mb-6">习题</h1>
    <p class="text-gray-600 mb-6">
      通过练习巩固概率论与数理统计知识
    </p>

    <div v-if="loading" class="text-center py-8">
      加载中...
    </div>

    <div v-else-if="exercises.length === 0" class="text-center py-8 text-gray-500">
      暂无习题内容
    </div>

    <div v-else class="grid gap-4">
      <ExerciseCard
        v-for="exercise in exercises"
        :key="exercise.slug"
        :exercise="exercise"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { loadAllContent } from "../../../lib/content-loader";
import type { Exercise } from "../../../lib/content-types";
import ExerciseCard from "../../../components/Exercises/ExerciseCard.vue";

const exercises = ref<Exercise[]>([]);
const loading = ref(true);

onMounted(async () => {
  exercises.value = await loadAllContent<Exercise>("exercises");
  loading.value = false;
});
</script>
