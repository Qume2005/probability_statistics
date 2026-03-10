---
title: 抛硬币实验
slug: coin-flip
type: interactive
component: CoinFlip
category: basic-probability
---

## 实验说明

本实验模拟抛硬币过程，帮助你理解**大数定律**。

### 实验参数

- **抛掷次数**：可调节 (1-1000)
- **硬币数量**：可调节 (1-5)

### 理论背景

对于一枚均匀硬币，正面朝上的概率 $p = 0.5$。

根据**大数定律**，当抛掷次数 $n \to \infty$ 时，正面朝上的频率收敛于概率：

$$\lim_{n \to \infty} P\left(\left|\frac{n_H}{n} - 0.5\right| < \varepsilon\right) = 1$$

其中 $n_H$ 是正面朝上的次数。

### 观察要点

1. 当抛掷次数较少时，频率波动较大
2. 随着抛掷次数增加，频率逐渐趋近于 0.5
3. 图表展示了频率随试验次数的收敛过程

## 相关定理

- [大数定律](/theorems/law-of-large-numbers)
