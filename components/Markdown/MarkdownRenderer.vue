<template>
  <div class="markdown-content" v-html="renderedContent"></div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { parseMarkdown } from "../../lib/markdown-parser";

interface Props {
  content: string;
}

const props = defineProps<Props>();

const renderedContent = computed(() => {
  return parseMarkdown(props.content);
});
</script>
