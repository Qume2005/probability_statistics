<template>
  <div class="theorems-page">
    <h1 class="text-3xl font-bold mb-6">基本定理</h1>
    <p class="text-gray-600 mb-6">
      概率论与数理统计的核心定理及其证明
    </p>

    <div v-if="loading" class="text-center py-8">
      加载中...
    </div>

    <div v-else-if="theorems.length === 0" class="text-center py-8 text-gray-500">
      暂无定理内容
    </div>

    <div v-else class="grid gap-4">
      <TheoremCard
        v-for="theorem in theorems"
        :key="theorem.slug"
        :theorem="theorem"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { loadAllContent } from "../../../lib/content-loader";
import type { Theorem } from "../../../lib/content-types";
import TheoremCard from "../../../components/Theorems/TheoremCard.vue";

const theorems = ref<Theorem[]>([]);
const loading = ref(true);

onMounted(async () => {
  theorems.value = await loadAllContent<Theorem>("theorems");
  loading.value = false;
});
</script>
