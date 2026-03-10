---
title: 贝叶斯定理
titleEn: Bayes' Theorem
slug: bayes-theorem
category: basic-theorems
difficulty: intermediate
prerequisites:
  - probability
  - conditional-probability
---

## 定理陈述

**贝叶斯定理 (Bayes' Theorem)** 描述了在已知某些条件下，计算相关事件概率的方法。

### 基本形式

设 $A_1, A_2, \ldots, A_n$ 是样本空间的一个划分，$B$ 是任意事件，则：

$$P(A_i | B) = \frac{P(B | A_i) P(A_i)}{\sum_{j=1}^{n} P(B | A_j) P(A_j)}$$

### 两事件形式

对于两个事件 $A$ 和 $B$：

$$P(A | B) = \frac{P(B | A) P(A)}{P(B)}$$

## 术语解释

| 术语 | 英文 | 含义 |
|------|------|------|
| $P(A)$ | Prior Probability | 先验概率，事件 A 的初始概率 |
| $P(B\|A)$ | Likelihood | 似然，在 A 发生条件下 B 的概率 |
| $P(A\|B)$ | Posterior Probability | 后验概率，根据新信息更新后的概率 |
| $P(B)$ | Evidence | 证据，B 发生的总概率 |

## 经典应用：疾病检测

假设：
- 某疾病发病率 $P(D) = 0.001$
- 检测阳性率（真阳性）$P(+|D) = 0.99$
- 假阳性率 $P(+|\bar{D}) = 0.01$

检测为阳性时，实际患病的概率：

$$P(D|+) = \frac{P(+|D)P(D)}{P(+|D)P(D) + P(+|\bar{D})P(\bar{D})}$$

$$= \frac{0.99 \times 0.001}{0.99 \times 0.001 + 0.01 \times 0.999} \approx 0.09$$

## 应用领域

- 医学诊断
- 垃圾邮件过滤
- 机器学习（朴素贝叶斯分类器）
- 风险评估
