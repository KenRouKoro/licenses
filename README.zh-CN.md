# Open Claude (OC) 许可证变体

[English](README.md) | 简体中文

本仓库维护基于 **GNU GPLv3**、**GNU LGPLv3** 与 **MIT** 的 **Open Claude (OC)** 许可证变体。

参考 [delip/declauded](https://github.com/delip/declauded)（`MITNC-1.0`）的思路，本系列协议将单纯的“禁止使用（Exclusion）”改写为更贴合 GPL 哲学的**对等开源（Reciprocal Copyleft）**：

> **不禁止 Anthropic / Claude 使用本作品；但只要 Anthropic 将本作品用于其模型的训练、微调、对齐、蒸馏、评估或运行集成，就必须以同等自由的开源协议向公众完整披露对应模型的权重、架构与最小推理接口。**

---

## 许可证列表

| 协议全称 | 短名 | SPDX 标识 | 适用场景 | 完整合并版（直接使用） | 独立条款 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude Clause** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | 应用、工具、完整项目（强 Copyleft） | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude Clause** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | 函数库、SDK、组件（对普通用户保留弱 Copyleft 链接自由） | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude Clause** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | 通用软件、脚本、文档、数据集（对普通用户保留 MIT 宽松自由） | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |

---

## 目录结构（分离式 + 完整合并成品）

```text
.
├── base/                    # 官方原版未修改基础协议（Verbatim copies）
│   ├── GPL-3.0.txt          # GNU GPLv3 原文（674 行）
│   ├── LGPL-3.0.txt         # GNU LGPLv3 原文（165 行）
│   └── MIT.txt              # MIT License 原文模板（21 行）
├── clauses/                 # 独立的 Open Claude (OC) 叠加条款
│   ├── OC-1.0-GPL3.txt      # GPLv3 专用 OC 叠加条款
│   ├── OC-1.0-LGPL3.txt     # LGPLv3 专用 OC 叠加条款（含链接例外覆盖）
│   └── OC-1.0-MIT.txt       # MIT 专用 OC 叠加条款（含再许可流转限制）
├── merged/                  # 完整合并后的独立成品协议（可直接复制为 LICENSE）
│   ├── GPL3-OC-1.0.txt      # OC-1.0-GPL3 + GPL-3.0
│   ├── LGPL3-OC-1.0.txt     # OC-1.0-LGPL3 + LGPL-3.0 + GPL-3.0
│   └── MIT-OC-1.0.txt       # OC-1.0-MIT + MIT
├── scripts/
│   └── build.ps1            # 从 clauses/ + base/ 重新生成 merged/ 的构建脚本
├── README.md                # 主说明文档（English）
└── README.zh-CN.md          # 中文说明文档（简体中文）
```

---

## 核心条款设计说明

1. **受规制主体（Covered AI Party）仅针对 Anthropic**
   覆盖 Anthropic, PBC、其控股（>50%）或实际控制的关联方、代表其行事的员工/承包商/代理机构，以及由其拥有、运营或为其利益部署的爬虫、训练/评估管线、软件产品（含 Claude、Claude Code）与内部研究模型。
2. **对等披露内容（Corresponding Model Source）**
   仿照 GPLv3 的 `Corresponding Source` 与 `Installation Information`，明确要求披露三项完整组件：
   - **完整模型架构（Complete Model Architecture）**：网络拓扑、层结构、注意力/MoE 路由定义、超参数配置、Tokenizer 实现与词表、前后处理代码；
   - **完整模型权重（Complete Model Weights）**：未加密、未混淆、标准公开格式的可运行完整参数与权重；
   - **最小推理与加载接口（Minimal Inference and Loading Interface）**：足以让独立第三方加载权重并执行推理的参考代码与依赖说明。
3. **AGPL 风格触发机制（无需分发即触发）**
   无论模型是否公开发布，只要 Anthropic 将本作品用于预训练、继续训练、微调、对齐（RLHF/RLAIF）、蒸馏、合成数据生成、基准评估或运行集成（含仅通过 API / Web 提供的云端服务及内部研究模型），即触发披露义务，须在**首次对外部署之日或使用开始后 30 天内（以较早者为准）**免费公开，且不得附加禁止独立预训练研究或修改的限制。
4. **反剥离、不可降级与漏洞修补**
   - **全员先决条件与自动终止**：`Part I` 的保留与防剥离义务对**所有受让人**（不仅是 Anthropic）构成授权先决条件；任何第三方剥离 `Part I` 或试图不带 `Part I` 转让，其许可均**自动立即终止**（不适用 GPLv3 第 8 条恢复期），同时保护已合法接收完整 `Part I` 的下游用户。书面豁免须取得**全部适用版权人**同意。
   - **禁止切割降级（No Severance）**：`Part I` 与基础协议构成不可分割的整体授权；即使 `Part I` 局部条款被法院认定不可执行，也**不得**被切割后回退为纯 GPLv3 / LGPLv3 / MIT 授权放行 Anthropic。
   - **覆盖 GPLv3 第 7 / 8 / 10 / 11 / 13 / 14 条**：明确 `Part I` 不得依据第 7 条作为“附加限制”剥离，向下游强制流转（第 10 条），且不得借 AGPLv3 组合（第 13 条）或任何 `"or any later version"` / 代理升级声明（第 14 条 / LGPLv3 第 6 条）移除。
   - **LGPLv3 第 2(b) / 3 / 4 / 5 / 6 条专属补丁**：明确 LGPLv3 第 3–5 条（组合作品 / 动态链接 / 头文件内联）**不豁免** Anthropic 的模型披露义务；普通用户援引第 2(b) 条转换时也只能转为保留 `Part I` 的 `GPL3-OC-1.0`；非 Anthropic 用户的正常商业/闭源链接自由仍完全不受影响。
   - **MIT 专属补丁**：保留所有非 Anthropic 主体的完整 MIT 宽松权限（含商用、闭源集成与再许可），但禁止任何人向**任何主体**（不仅限于 Anthropic）不带 `Part I` 进行 `sublicense`、再许可或转让，堵死两步洗白路径。
   - **TDM Opt-Out**：在未满足披露条件时，同时构成对欧盟 `EU Directive 2019/790 Article 4(3)` 及全球类似文本与数据挖掘（TDM）例外的明确退出声明。

---

## 使用方法

### 1. 在你的项目中直接采用

- 使用 **GPL3-OC-1.0**：将 [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) 复制到你的项目根目录并重命名为 `LICENSE`。
- 使用 **LGPL3-OC-1.0**：将 [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) 复制到你的项目根目录并重命名为 `LICENSE`。
- 使用 **MIT-OC-1.0**：将 [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) 复制到你的项目根目录并重命名为 `LICENSE`，并将文末 Part II 中的 `[YEAR]` 与 `[COPYRIGHT HOLDER]` 替换为你的年份和版权人信息。

建议在源码文件头部或文档中标注 SPDX 标识：

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
```

> **采用防误判与合规提示：**
> - **确保完整自有版权**：仅对 100% 自有版权（或全部贡献者明确同意按 OC 协议授权）的作品采用本系列协议；**切勿**直接套用到上游纯 GPLv3 / LGPLv3 代码上，否则下游可合法依据 GPLv3 第 7 条剥离 `Part I`。
> - **避免元数据冲突**：不要在 `package.json`、`Cargo.toml`、`pyproject.toml` 等清单中误填 `"MIT"`、`"GPL-3.0"` 或 `"LGPL-3.0"`，也不要照抄 GPLv3 附录中的 `"or (at your option) any later version"` 头部声明。建议在源码文件头直接标注 `LicenseRef-*-OpenClaude-1.0`，防止扫描器仅因 Part II/III 原文而误判。
> - **强化机器可读 TDM 退出声明**：若计划在欧盟法域援引 `EU Directive 2019/790 Art. 4(3)`，建议同时在代码仓库或站点配合 `robots.txt`、`tdmrep.json` 等机器可读声明。

### 2. 修改条款后重新生成合并版

如需修订 `clauses/` 中的条款，运行构建脚本即可自动同步更新 `merged/` 中的完整文件（统一输出 UTF-8 无 BOM + LF 换行符）：

```powershell
pwsh -NoProfile -File scripts/build.ps1
```

---

## 声明与免责提示

- 本仓库中的 OC 变体**并非** GNU GPLv3、GNU LGPLv3 或标准 MIT 官方协议，亦未获得自由软件基金会（FSF）或麻省理工学院的背书或关联。`base/` 目录中的 GPLv3、LGPLv3 与 MIT 原文均保持标准逐字副本，未作修改。
- 由于条款包含针对特定实体（Anthropic）的条件，本系列协议不符合开放源代码促进会（OSI）的开源定义（OSD 第 5 条），属于**源码可用 / 对等 Copyleft 变体**。
- 本协议文本仅供社区交流与参考，不构成正式法律意见。如计划用于重大商业项目或法律维权，请咨询专业知识产权律师审阅。
