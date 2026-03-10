<template>
  <div class="clt-experiment">
    <div class="controls mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
      <div class="flex flex-wrap gap-8 items-center">
        <label class="flex items-center gap-2">
          <span class="font-medium">原始分布:</span>
          <select
            v-model="distribution"
            class="px-3 py-1 border rounded"
          >
            <option value="uniform">均匀分布</option>
            <option value="exponential">指数分布</option>
            <option value="bernoulli">伯努利分布</option>
          </select>
        </label>

        <label class="flex items-center gap-2">
          <span class="font-medium">样本大小 n:</span>
          <input
            v-model.number="sampleSize"
            type="range"
            min="1"
            max="100"
            step="1"
            class="w-32"
          />
          <span class="font-mono w-12 text-center">{{ sampleSize }}</span>
        </label>

        <label class="flex items-center gap-2">
          <span class="font-medium">重复次数:</span>
          <input
            v-model.number="iterations"
            type="range"
            min="100"
            max="5000"
            step="100"
            class="w-32"
          />
          <span class="font-mono w-12 text-center">{{ iterations }}</span>
        </label>

        <button
          @click="runExperiment"
          :disabled="isRunning"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {{ isRunning ? "运行中..." : "运行实验" }}
        </button>
      </div>
    </div>

    <div class="charts grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="border rounded-lg p-4">
        <h3 class="text-lg font-semibold mb-4">原始分布</h3>
        <div style="height: 300px">
          <ClientOnly>
            <Bar :data="originalDistData" :options="barOptions" />
          </ClientOnly>
        </div>
      </div>

      <div class="border rounded-lg p-4">
        <h3 class="text-lg font-semibold mb-4">样本均值分布</h3>
        <div style="height: 300px">
          <ClientOnly>
            <Bar :data="sampleMeanDistData" :options="barOptions" />
          </ClientOnly>
        </div>
      </div>
    </div>

    <div class="stats mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">原始分布均值</p>
        <p class="font-mono text-xl text-green-600">{{ theoreticalMean.toFixed(3) }}</p>
      </div>
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">样本均值均值</p>
        <p class="font-mono text-xl text-blue-600">{{ sampleMeanOfMeans.toFixed(3) }}</p>
      </div>
      <div class="p-4 bg-gray-50 rounded-lg border">
        <p class="text-sm text-gray-500 mb-1">样本均值标准差</p>
        <p class="font-mono text-xl text-blue-600">{{ sampleStdOfMeans.toFixed(3) }}</p>
      </div>
    </div>

    <div class="explanation mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
      <h4 class="font-semibold text-green-800 mb-2">中心极限定理</h4>
      <p class="text-sm text-gray-600">
        无论原始分布是什么形状，当我们从中抽取足够大的样本并计算样本均值时，
        这些样本均值的分布会趋近于正态分布。这就是为什么许多统计方法假设正态分布的原因。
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
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// 注册 Chart.js 组件
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// 延迟加载 vue-chartjs 组件
const Bar = defineAsyncComponent(() =>
  import("vue-chartjs").then((m) => m.Bar)
);

const ClientOnly = defineAsyncComponent(() => import("./ClientOnly.vue"));

const distribution = ref("uniform");
const sampleSize = ref(30);
const iterations = ref(1000);
const isRunning = ref(false);
const sampleMeans = ref<number[]>([]);

// 理论均值
const theoreticalMean = computed(() => {
  switch (distribution.value) {
    case "uniform":
      return 0.5;
    case "exponential":
      return 1;
    case "bernoulli":
      return 0.5;
    default:
      return 0;
  }
});

const sampleMeanOfMeans = computed(() => {
  if (sampleMeans.value.length === 0) return 0;
  return sampleMeans.value.reduce((a, b) => a + b, 0) / sampleMeans.value.length;
});

const sampleStdOfMeans = computed(() => {
  if (sampleMeans.value.length < 2) return 0;
  const mean = sampleMeanOfMeans.value;
  const variance =
    sampleMeans.value.reduce((sum, x) => sum + (x - mean) ** 2, 0) /
    (sampleMeans.value.length - 1);
  return Math.sqrt(variance);
});

// 生成随机数
function generateRandom(): number {
  switch (distribution.value) {
    case "uniform":
      return Math.random();
    case "exponential":
      return -Math.log(Math.random());
    case "bernoulli":
      return Math.random() < 0.5 ? 1 : 0;
    default:
      return Math.random();
  }
}

// 创建直方图数据
function createHistogram(data: number[], bins: number = 20): { labels: string[]; data: number[] } {
  if (data.length === 0) return { labels: [], data: [] };

  const min = Math.min(...data);
  const max = Math.max(...data);
  const binWidth = (max - min) / bins || 1;

  const counts = new Array(bins).fill(0);
  const labels: string[] = [];

  for (let i = 0; i < bins; i++) {
    const binStart = min + i * binWidth;
    const binEnd = min + (i + 1) * binWidth;
    labels.push(binStart.toFixed(2));
  }

  for (const value of data) {
    let binIndex = Math.floor((value - min) / binWidth);
    if (binIndex >= bins) binIndex = bins - 1;
    if (binIndex < 0) binIndex = 0;
    counts[binIndex]++;
  }

  return { labels, data: counts };
}

const originalDistData = computed(() => {
  // 生成原始分布的样本
  const samples = Array.from({ length: 1000 }, () => generateRandom());
  const hist = createHistogram(samples, 15);
  return {
    labels: hist.labels,
    datasets: [
      {
        label: "原始分布",
        data: hist.data,
        backgroundColor: "rgba(34, 197, 94, 0.6)",
        borderColor: "rgb(34, 197, 94)",
        borderWidth: 1,
      },
    ],
  };
});

const sampleMeanDistData = computed(() => {
  const hist = createHistogram(sampleMeans.value, 20);
  return {
    labels: hist.labels,
    datasets: [
      {
        label: "样本均值分布",
        data: hist.data,
        backgroundColor: "rgba(59, 130, 246, 0.6)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 1,
      },
    ],
  };
});

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      display: true,
      ticks: {
        maxTicksLimit: 10,
      },
    },
    y: {
      display: true,
    },
  },
};

async function runExperiment() {
  isRunning.value = true;
  sampleMeans.value = [];

  await new Promise((resolve) => setTimeout(resolve, 50));

  for (let i = 0; i < iterations.value; i++) {
    const sample = Array.from({ length: sampleSize.value }, () => generateRandom());
    const mean = sample.reduce((a, b) => a + b, 0) / sample.length;
    sampleMeans.value.push(mean);
  }

  isRunning.value = false;
}

// 初始运行
runExperiment();
</script>
