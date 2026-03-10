---
title: 事件
titleEn: Event
slug: event
category: basics
tags:
  - 基础概念
  - 事件
relatedTerms:
  - sample-space
  - probability
---

## 定义

**事件 (Event)** 是样本空间的子集，表示随机试验可能出现的某种结果或结果的集合。

## 事件的类型

### 基本事件

只包含一个样本点的事件。

### 复合事件

包含多个样本点的事件。

### 特殊事件

- **必然事件**：$\Omega$，每次试验一定发生
- **不可能事件**：$\varnothing$，每次试验一定不发生

## 事件的关系与运算

设 $A, B$ 为两个事件：

| 关系/运算 | 记号 | 含义 |
|-----------|------|------|
| 包含 | $A \subset B$ | $A$ 发生则 $B$ 必发生 |
| 相等 | $A = B$ | $A$ 与 $B$ 同时发生或不发生 |
| 并（和） | $A \cup B$ | $A$ 或 $B$ 至少一个发生 |
| 交（积） | $A \cap B$ | $A$ 与 $B$ 同时发生 |
| 差 | $A - B$ | $A$ 发生但 $B$ 不发生 |
| 互斥（不相容） | $A \cap B = \varnothing$ | $A$ 与 $B$ 不能同时发生 |
| 对立（互补） | $\bar{A}$ | $A$ 不发生 |

## 德摩根定律

$$\overline{A \cup B} = \bar{A} \cap \bar{B}$$

$$\overline{A \cap B} = \bar{A} \cup \bar{B}$$

## 英文对照

| 中文 | 英文 |
|------|------|
| 事件 | Event |
| 必然事件 | Certain Event |
| 不可能事件 | Impossible Event |
| 互斥事件 | Mutually Exclusive Events |
| 独立事件 | Independent Events |
