---
title: 中心极限定理
titleEn: Central Limit Theorem
slug: central-limit-theorem
category: limit-theorems
difficulty: advanced
prerequisites:
  - probability
  - expectation
  - variance
  - normal-distribution
---

## 定理陈述

**中心极限定理 (Central Limit Theorem, CLT)** 是概率论中最重要的定理之一，它说明大量独立随机变量之和的分布趋于正态分布。

### 林德伯格-莱维定理

设 $X_1, X_2, \ldots, X_n$ 是独立同分布的随机变量序列，且：

$$E(X_i) = \mu, \quad Var(X_i) = \sigma^2 < \infty$$

则当 $n \to \infty$ 时，标准化随机变量：

$$Z_n = \frac{\sum_{i=1}^{n} X_i - n\mu}{\sqrt{n}\sigma} = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}$$

的分布收敛于标准正态分布 $N(0, 1)$，即：

$$\lim_{n \to \infty} P(Z_n \leq x) = \Phi(x)$$

### 棣莫弗-拉普拉斯定理

设 $Y_n \sim B(n, p)$（二项分布），则当 $n$ 充分大时：

$$P(a \leq \frac{Y_n - np}{\sqrt{np(1-p)}} \leq b) \approx \Phi(b) - \Phi(a)$$

## 实际应用

### 近似计算

当 $n$ 较大（通常 $n \geq 30$）时，可以用正态分布近似：

$$\bar{X} \dot{\sim} N\left(\mu, \frac{\sigma^2}{n}\right)$$

### 置信区间

总体均值的置信区间：

$$\bar{X} \pm z_{\alpha/2} \cdot \frac{\sigma}{\sqrt{n}}$$

## 意义

1. 解释了为什么许多自然现象呈正态分布
2. 为统计推断提供了理论基础
3. 使得我们可以用正态分布处理各种复杂问题

## 相关实验

参见 [中心极限定理实验](/experiments/central-limit-theorem) 交互式演示。
