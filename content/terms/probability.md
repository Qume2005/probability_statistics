---
title: 概率
titleEn: Probability
slug: probability
category: basics
tags:
  - 概率
  - 基础概念
relatedTerms:
  - sample-space
  - event
---

## 定义

**概率 (Probability)** 是对随机事件发生可能性的度量，取值范围为 $[0, 1]$。

### 古典定义

若试验的所有可能结果为有限个，且每个结果出现的可能性相等，则事件 $A$ 的概率为：

$$P(A) = \frac{A \text{ 中包含的基本事件数}}{\text{所有可能的基本事件数}}$$

### 统计定义

在相同条件下进行 $n$ 次试验，事件 $A$ 发生 $n_A$ 次，则事件 $A$ 的概率为：

$$P(A) = \lim_{n \to \infty} \frac{n_A}{n}$$

### 公理化定义（柯尔莫哥洛夫）

设 $\Omega$ 为样本空间，$\mathcal{F}$ 为事件域，$P$ 为定义在 $\mathcal{F}$ 上的实值函数，若满足：

1. **非负性**：$P(A) \geq 0$，对任意 $A \in \mathcal{F}$
2. **规范性**：$P(\Omega) = 1$
3. **可列可加性**：若 $A_1, A_2, \ldots$ 互不相容，则

$$P\left(\bigcup_{i=1}^{\infty} A_i\right) = \sum_{i=1}^{\infty} P(A_i)$$

则称 $P$ 为概率，$(\Omega, \mathcal{F}, P)$ 为概率空间。

## 英文对照

| 中文 | 英文 |
|------|------|
| 概率 | Probability |
| 概率空间 | Probability Space |
| 概率函数 | Probability Function |
