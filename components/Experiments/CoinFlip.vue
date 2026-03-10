<template>
  <div class="coin-flip-experiment">
    <div class="controls mb-6 p-4 bg-gray-50 rounded-lg">
      <div class="flex flex-wrap gap-4 items-center">
        <label class="flex items-center gap-2">
          <span class="font-medium">抛掷次数:</span>
          <input
            v-model.number="flipCount"
            type="range"
            min="10"
            max="1000"
            step="10"
            class="w-40"
          />
          <span class="font-mono w-12 text-center">{{ flipCount }}</span>
        </label>

        <button
          @click="runExperiment"
          :disabled="isRunning"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {{ isRunning ? "实验中..." : "开始实验" }}
        </button>

        <button
          @click="reset"
          class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
        >
          重置
        </button>
      </div>
    </div>

    <div class="results grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="stats p-4 border rounded-lg">
        <h3 class="text-lg font-semibold mb-4">统计结果</h3>
        <div class="space-y-3">
          <div class="flex justify-between">
            <span>正面次数:</span>
            <span class="font-mono font-semibold">{{ heads }}</span>
          </div>
          <div class="flex justify-between">
            <span>反面次数:</span>
            <span class="font-mono font-semibold">{{ tails }}</span>
          </div>
          <div class="flex justify-between border-t pt-3">
            <span>正面频率:</span>
            <span class="font-mono font-semibold text-blue-600">{{ frequency.toFixed(4) }}</span>
          </div>
          <div class="flex justify-between">
            <span>理论概率:</span>
            <span class="font-mono">0.5000</span>
          </div>
          <div class="flex justify-between">
            <span>误差:</span>
            <span
              class="font-mono"
              :class="error < 0.05 ? 'text-green-600' : 'text-red-600'"
            >
              {{ error.toFixed(4) }}
            </span>
          </div>
        </div>
      </div>

      <div class="chart p-4 border rounded-lg">
        <h3 class="text-lg font-semibold mb-4">频率收敛图</h3>
        <ClientOnly>
          <Line :data="chartData" :options="chartOptions" />
        </ClientOnly>
      </div>
    </div>

    <div class="explanation mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
      <h4 class="font-semibold text-yellow-800 mb-2">大数定律演示</h4>
      <p class="text-sm text-gray-600">
        随着抛掷次数增加，正面朝上的频率会逐渐趋近于理论概率 0.5。
        这正是<strong>大数定律</strong>的直观体现：当试验次数趋于无穷时，事件的频率收敛于其概率。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, shallowRef, defineAsyncComponent, onMounted } from "vue";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

// 注册 Chart.js 组件
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

// 延迟加载 vue-chartjs 组件
const Line = defineAsyncComponent(() =>
  import("vue-chartjs").then((m) => m.Line)
);

const ClientOnly = defineAsyncComponent(() => import("./ClientOnly.vue"));

const flipCount = ref(100);
const heads = ref(0);
const tails = ref(0);
const isRunning = ref(false);
const frequencyHistory = shallowRef<number[]>([]);

const frequency = computed(() => {
  const total = heads.value + tails.value;
  return total > 0 ? heads.value / total : 0;
});

const error = computed(() => {
  return Math.abs(frequency.value - 0.5);
});

const chartData = computed(() => ({
  labels: frequencyHistory.value.map((_, i) => (i + 1) * 10),
  datasets: [
    {
      label: "正面频率",
      data: frequencyHistory.value,
      borderColor: "rgb(59, 130, 246)",
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      tension: 0.3,
      pointRadius: 2,
    },
    {
      label: "理论概率 (0.5)",
      data: Array(frequencyHistory.value.length).fill(0.5),
      borderColor: "rgb(239, 68, 68)",
      borderDash: [5, 5],
      pointRadius: 0,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  scales: {
    y: {
      min: 0,
      max: 1,
      title: {
        display: true,
        text: "频率",
      },
    },
    x: {
      title: {
        display: true,
        text: "抛掷次数",
      },
    },
  },
  plugins: {
    legend: {
      position: "bottom" as const,
    },
  },
};

async function runExperiment() {
  isRunning.value = true;
  heads.value = 0;
  tails.value = 0;
  frequencyHistory.value = [];

  // 模拟异步执行以避免阻塞 UI
  await new Promise((resolve) => setTimeout(resolve, 50));

  for (let i = 0; i < flipCount.value; i++) {
    const isHeads = Math.random() < 0.5;
    if (isHeads) {
      heads.value++;
    } else {
      tails.value++;
    }
    // 每 10 次记录一次频率
    if ((i + 1) % 10 === 0) {
      frequencyHistory.value = [...frequencyHistory.value, heads.value / (i + 1)];
    }
  }

  isRunning.value = false;
}

function reset() {
  heads.value = 0;
  tails.value = 0;
  frequencyHistory.value = [];
}
</script>
