---
title: 正态分布可视化
slug: normal-distribution
type: interactive
component: NormalDistribution
category: distributions
---

## 实验说明

本实验帮助你直观理解**正态分布 (Normal Distribution)** 的性质。

### 实验参数

- **均值 $\mu$**：控制分布的中心位置
- **标准差 $\sigma$**：控制分布的离散程度

### 理论背景

正态分布的概率密度函数为：

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$

记作 $X \sim N(\mu, \sigma^2)$

### 正态分布的性质

1. **对称性**：曲线关于 $x = \mu$ 对称
2. **钟形曲线**：中间高，两边低
3. **$68-95-99.7$ 规则**：
   - 约 68% 的数据在 $\mu \pm \sigma$ 范围内
   - 约 95% 的数据在 $\mu \pm 2\sigma$ 范围内
   - 约 99.7% 的数据在 $\mu \pm 3\sigma$ 范围内

### 标准正态分布

当 $\mu = 0$，$\sigma = 1$ 时，称为标准正态分布，记作 $Z \sim N(0, 1)$。

## 相关定理

- [中心极限定理](/theorems/central-limit-theorem)
