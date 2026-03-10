<template>
  <div class="terms-page">
    <h1 class="text-3xl font-bold mb-6">术语表</h1>
    <p class="text-gray-600 mb-6">
      概率论与数理统计常用术语的中英对照及解释
    </p>

    <div v-if="loading" class="text-center py-8">
      加载中...
    </div>

    <div v-else-if="terms.length === 0" class="text-center py-8 text-gray-500">
      暂无术语内容
    </div>

    <div v-else class="grid gap-4">
      <TermCard
        v-for="term in terms"
        :key="term.slug"
        :term="term"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { loadAllContent } from "../../../lib/content-loader";
import type { Term } from "../../../lib/content-types";
import TermCard from "../../../components/Terms/TermCard.vue";

const terms = ref<Term[]>([]);
const loading = ref(true);

onMounted(async () => {
  terms.value = await loadAllContent<Term>("terms");
  loading.value = false;
});
</script>
