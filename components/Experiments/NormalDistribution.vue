<template>
  <div class="normal-distribution-experiment">
    <div class="controls mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
      <div class="flex flex-wrap gap-8">
        <label class="flex items-center gap-2">
          <span class="font-medium">均值 (μ):</span>
          <input
            v-model.number="mu"
            type="range"
            min="-5"
            max="5"
            step="0.1"
            class="w-32"
          />
          <span class="font-mono w-12 text-center">{{ mu.toFixed(1) }}</span>
        </label>

        <label class="flex items-center gap-2">
          <span class="font-medium">标准差 (σ):</span>
          <input
            v-model.number="sigma"
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            class="w-32"
          />
          <span class="font-mono w-12 text-center">{{ sigma.toFixed(1) }}</span>
        </label>
      </div>
    </div>

    <div class="chart-container border rounded-lg p-4" style="height: 400px">
      <ClientOnly>
        <Line :data="chartData" :options="chartOptions" />
      </ClientOnly>
    </div>

    <div class="properties mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">概率密度函数</p>
        <p class="font-mono text-sm">
          f(x) = (1/σ√2π) e^(-(x-μ)²/2σ²)
        </p>
      </div>
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">期望 E(X)</p>
        <p class="font-mono text-xl text-blue-600">{{ mu.toFixed(1) }}</p>
      </div>
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">方差 Var(X)</p>
        <p class="font-mono text-xl text-blue-600">{{ (sigma ** 2).toFixed(2) }}</p>
      </div>
    </div>

    <div class="explanation mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h4 class="font-semibold text-blue-800 mb-2">正态分布</h4>
      <p class="text-sm text-gray-600">
        正态分布是最重要的连续概率分布之一。参数 μ 决定分布的中心位置，参数 σ 决定分布的离散程度。
        许多自然现象（如身高、测量误差）都近似服从正态分布。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from "vue";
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

const mu = ref(0);
const sigma = ref(1);

// 正态分布 PDF
function normalPDF(x: number, mean: number, std: number): number {
  const coefficient = 1 / (std * Math.sqrt(2 * Math.PI));
  const exponent = -((x - mean) ** 2) / (2 * std ** 2);
  return coefficient * Math.exp(exponent);
}

const xValues = Array.from({ length: 101 }, (_, i) => -5 + i * 0.1);

const chartData = computed(() => {
  const yValues = xValues.map((x) => normalPDF(x, mu.value, sigma.value));

  return {
    labels: xValues.map((x) => x.toFixed(1)),
    datasets: [
      {
        label: `N(${mu.value.toFixed(1)}, ${sigma.value.toFixed(1)}²)`,
        data: yValues,
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      title: {
        display: true,
        text: "x",
      },
      ticks: {
        maxTicksLimit: 11,
      },
    },
    y: {
      title: {
        display: true,
        text: "f(x)",
      },
      min: 0,
    },
  },
  plugins: {
    legend: {
      position: "top" as const,
    },
  },
};
</script>
