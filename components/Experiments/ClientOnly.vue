<template>
  <div v-if="mounted">
    <slot />
  </div>
  <div v-else class="flex items-center justify-center py-8 text-gray-500">
    加载中...
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const mounted = ref(false);

onMounted(() => {
  mounted.value = true;
});
</script>
