<template>
  <div class="home-page">
    <header class="text-center mb-12">
      <h1 class="text-4xl font-bold text-gray-800 mb-4">
        概率论与数理统计
      </h1>
      <p class="text-xl text-gray-600 mb-2">
        Probability and Statistics
      </p>
      <p class="text-gray-500 max-w-2xl mx-auto">
        一个交互式学习平台，帮助你掌握概率论与数理统计的核心概念、定理和应用。
      </p>
    </header>

    <div class="features grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <a
        href="/terms"
        class="feature-card p-6 border rounded-lg hover:shadow-lg hover:border-blue-300 transition-all"
      >
        <div class="text-4xl mb-4 text-blue-500">📚</div>
        <h2 class="text-xl font-semibold mb-2">术语</h2>
        <p class="text-gray-600 mb-4">中英对照的专业术语解释</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
            概率
          </span>
          <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
            样本空间
          </span>
          <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
            随机变量
          </span>
        </div>
      </a>

      <a
        href="/theorems"
        class="feature-card p-6 border rounded-lg hover:shadow-lg hover:border-purple-300 transition-all"
      >
        <div class="text-4xl mb-4 text-purple-500">📐</div>
        <h2 class="text-xl font-semibold mb-2">定理</h2>
        <p class="text-gray-600 mb-4">核心定理及其证明</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
            大数定律
          </span>
          <span class="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
            中心极限定理
          </span>
          <span class="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
            贝叶斯定理
          </span>
        </div>
      </a>

      <a
        href="/exercises"
        class="feature-card p-6 border rounded-lg hover:shadow-lg hover:border-green-300 transition-all"
      >
        <div class="text-4xl mb-4 text-green-500">✏️</div>
        <h2 class="text-xl font-semibold mb-2">习题</h2>
        <p class="text-gray-600 mb-4">练习题巩固知识</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
            概率计算
          </span>
          <span class="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
            条件概率
          </span>
        </div>
      </a>

      <a
        href="/experiments"
        class="feature-card p-6 border rounded-lg hover:shadow-lg hover:border-orange-300 transition-all"
      >
        <div class="text-4xl mb-4 text-orange-500">🔬</div>
        <h2 class="text-xl font-semibold mb-2">实验</h2>
        <p class="text-gray-600 mb-4">交互式可视化实验</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-2 py-1 bg-orange-100 text-orange-800 rounded text-sm">
            抛硬币模拟
          </span>
          <span class="px-2 py-1 bg-orange-100 text-orange-800 rounded text-sm">
            正态分布
          </span>
          <span class="px-2 py-1 bg-orange-100 text-orange-800 rounded text-sm">
            中心极限定理
          </span>
        </div>
      </a>
    </div>

    <div class="features-highlights p-6 bg-gray-50 rounded-lg">
      <h3 class="text-lg font-semibold mb-4">平台特点</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="text-center">
          <div class="text-3xl font-bold text-blue-600">LaTeX</div>
          <p class="text-sm text-gray-600 mt-1">支持数学公式渲染</p>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold text-purple-600">交互</div>
          <p class="text-sm text-gray-600 mt-1">可视化实验演示</p>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold text-green-600">中英</div>
          <p class="text-sm text-gray-600 mt-1">术语双语对照</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  padding: 2rem 0;
}

.feature-card {
  display: flex;
  flex-direction: column;
}
</style>
