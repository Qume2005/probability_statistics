import type { Config } from "vike/types";
import vikeVue from "vike-vue/config";

// Default config (can be overridden by pages)
// https://vike.dev/config

export default {
  // https://vike.dev/head-tags
  title: "概率论与数理统计",
  description: "交互式概率论与数理统计学习平台",

  extends: [vikeVue],
} as Config;
