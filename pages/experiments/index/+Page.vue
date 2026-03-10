<template>
  <div class="experiments-page">
    <h1 class="text-3xl font-bold mb-6">交互式实验</h1>
    <p class="text-gray-600 mb-6">
      通过可视化实验直观理解概率论的核心概念
    </p>

    <div v-if="loading" class="text-center py-8">
      加载中...
    </div>

    <div v-else-if="experiments.length === 0" class="text-center py-8 text-gray-500">
      暂无实验内容
    </div>

    <div v-else class="grid gap-4">
      <ExperimentCard
        v-for="experiment in experiments"
        :key="experiment.slug"
        :experiment="experiment"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { loadAllContent } from "../../../lib/content-loader";
import type { Experiment } from "../../../lib/content-types";
import ExperimentCard from "../../../components/Experiments/ExperimentCard.vue";

const experiments = ref<Experiment[]>([]);
const loading = ref(true);

onMounted(async () => {
  experiments.value = await loadAllContent<Experiment>("experiments");
  loading.value = false;
});
</script>
