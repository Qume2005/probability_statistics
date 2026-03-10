<template>
  <div v-if="experiment" class="experiment-detail">
    <nav class="mb-4 text-sm text-gray-500">
      <a href="/experiments" class="hover:text-blue-600">实验</a>
      <span class="mx-2">/</span>
      <span>{{ experiment.title }}</span>
    </nav>

    <header class="mb-6">
      <h1 class="text-3xl font-bold">{{ experiment.title }}</h1>
      <span class="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded text-sm">
        交互式实验
      </span>
    </header>

    <MarkdownRenderer :content="experiment.content" class="mb-6" />

    <div class="experiment-container border rounded-lg p-6 bg-gray-50 min-h-[400px]">
      <ClientOnly>
        <component :is="experimentComponent" v-if="experimentComponent" />
        <div v-else class="text-center text-gray-500 py-8">
          实验组件加载中...
        </div>
      </ClientOnly>
    </div>
  </div>

  <div v-else class="not-found text-center py-16">
    <h1 class="text-2xl font-bold mb-4">实验未找到</h1>
    <a href="/experiments" class="text-blue-600 hover:underline">返回实验列表</a>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, defineAsyncComponent } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { loadContent } from "../../../lib/content-loader";
import type { Experiment } from "../../../lib/content-types";
import MarkdownRenderer from "../../../components/Markdown/MarkdownRenderer.vue";

// 客户端渲染包装组件
const ClientOnly = defineAsyncComponent(() =>
  import("../../../components/Experiments/ClientOnly.vue")
);

const pageContext = usePageContext();
const experiment = ref<Experiment | null>(null);
const experimentComponent = ref<any>(null);

// 组件名称到实际组件的映射
const componentMap: Record<string, any> = {
  CoinFlip: defineAsyncComponent(() =>
    import("../../../components/Experiments/CoinFlip.vue")
  ),
  NormalDistribution: defineAsyncComponent(() =>
    import("../../../components/Experiments/NormalDistribution.vue")
  ),
  CentralLimitTheorem: defineAsyncComponent(() =>
    import("../../../components/Experiments/CentralLimitTheorem.vue")
  ),
};

onMounted(async () => {
  const slug = pageContext.routeParams.slug;
  experiment.value = await loadContent<Experiment>("experiments", slug);

  if (experiment.value?.component) {
    experimentComponent.value = componentMap[experiment.value.component];
  }
});
</script>
