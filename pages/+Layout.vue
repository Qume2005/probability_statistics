<!-- https://vike.dev/Layout -->

<template>
  <div class="layout">
    <Sidebar>
      <Logo />
      <Link href="/">首页</Link>
      <Link href="/terms">术语</Link>
      <Link href="/theorems">定理</Link>
      <Link href="/exercises">习题</Link>
      <Link href="/experiments">实验</Link>
    </Sidebar>
    <Content><slot /></Content>
  </div>
</template>

<script lang="ts" setup>
import "../styles/main.css";
import "../styles/katex.css";
import Content from "../components/Common/Content.vue";
import Link from "../components/Common/Link.vue";
import Logo from "../components/Common/Logo.vue";
import Sidebar from "../components/Layout/Sidebar.vue";
</script>

<style>
body {
  margin: 0;
  font-family: sans-serif;
}
* {
  box-sizing: border-box;
}
a {
  text-decoration: none;
}
</style>

<style scoped>
.layout {
  display: flex;
  max-width: 1200px;
  margin: auto;
}
.content {
  padding: 20px;
  padding-bottom: 50px;
  min-height: 100vh;
  flex-grow: 1;
}
/* Page Transition Animation */
#page-content {
  opacity: 1;
  transition: opacity 0.3s ease-in-out;
}
body.page-transition #page-content {
  opacity: 0;
}
</style>
