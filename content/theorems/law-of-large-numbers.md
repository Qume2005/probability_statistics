---
title: 大数定律
titleEn: Law of Large Numbers
slug: law-of-large-numbers
category: limit-theorems
difficulty: intermediate
prerequisites:
  - probability
  - expectation
  - variance
---

## 定理陈述

大数定律描述了随机现象的平均结果在大量重复试验中趋于稳定的现象。

### 弱大数定律（辛钦大数定律）

设 $X_1, X_2, \ldots, X_n$ 是独立同分布的随机变量序列，且 $E(X_i) = \mu$ 存在，则对于任意 $\varepsilon > 0$：

$$\lim_{n \to \infty} P\left(\left|\frac{1}{n}\sum_{i=1}^{n} X_i - \mu\right| < \varepsilon\right) = 1$$

### 伯努利大数定律

设 $n_A$ 为 $n$ 次独立重复试验中事件 $A$ 发生的次数，$p$ 为每次试验中 $A$ 发生的概率，则对于任意 $\varepsilon > 0$：

$$\lim_{n \to \infty} P\left(\left|\frac{n_A}{n} - p\right| < \varepsilon\right) = 1$$

### 强大数定律

在弱大数定律的条件下，有：

$$P\left(\lim_{n \to \infty} \frac{1}{n}\sum_{i=1}^{n} X_i = \mu\right) = 1$$

## 意义

大数定律是概率论的基石之一，它说明：

1. **频率稳定性**：当试验次数足够多时，事件发生的频率会接近其概率
2. **平均值的稳定性**：大量随机变量的算术平均会趋近期望值

## 应用

- 保险业的风险评估
- 统计抽样的理论基础
- 蒙特卡洛模拟

## 相关实验

参见 [抛硬币实验](/experiments/coin-flip) 直观理解大数定律。
