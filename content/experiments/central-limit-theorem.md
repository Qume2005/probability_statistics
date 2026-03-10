---
title: 中心极限定理演示
slug: central-limit-theorem
type: interactive
component: CentralLimitTheorem
category: limit-theorems
---

## 实验说明

本实验演示**中心极限定理 (Central Limit Theorem)** 的核心思想。

### 实验参数

- **原始分布**：选择不同的原始分布（均匀分布、指数分布等）
- **样本大小 $n$**：每次抽取的样本数量
- **重复次数**：实验重复的次数

### 理论背景

中心极限定理说明：无论总体分布如何，样本均值的分布随着样本量增大而趋近于正态分布。

设 $X_1, X_2, \ldots, X_n$ 是独立同分布的随机变量，$E(X_i) = \mu$，$Var(X_i) = \sigma^2$，则：

$$\frac{\bar{X} - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$$

### 观察要点

1. 即使原始分布不是正态分布，样本均值的分布也会趋近正态
2. 样本量 $n$ 越大，趋近效果越明显
3. 这解释了为什么许多自然现象呈正态分布

## 相关定理

- [中心极限定理](/theorems/central-limit-theorem)
- [大数定律](/theorems/law-of-large-numbers)
