# Open Claude (OC) 许可证变体

[English](README.md) | 简体中文 | [日本語](README.ja.md) | [한국어](README.ko.md) | [조선어](README.ko-KP.md) | [Русский](README.ru.md)

本仓库维护基于 **GNU GPLv3**、**GNU LGPLv3**、**MIT** 与 **Apache License 2.0** 的 **Open Claude (OC-1.0)** 许可证变体，以及部署于 `https://license.foxdenlab.dev` 的纯静态多语言站点。

参考 [delip/declauded](https://github.com/delip/declauded)（`MITNC-1.0`）的思路，本系列协议将单纯的“禁止使用（Exclusion）”改写为**对等模型披露（Reciprocal Model Disclosure）**：

> **不禁止 Anthropic / Claude 使用本作品；但只要 Anthropic 将本作品实质纳入其模型的训练、微调、对齐、蒸馏或运行集成，就必须以无额外研究限制的开源/Copyleft 协议向公众完整披露对应模型的权重、架构与通用硬件推理接口。**

---

## 许可证列表

| 协议全称 | 短名 | SPDX 标识 | 适用场景 | 完整合并版（直接使用） | 独立条款片段（勿单独作 LICENSE） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude Clause** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | 应用、工具、完整项目（强 Copyleft） | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude Clause** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | 函数库、SDK、组件（对普通用户保留弱 Copyleft 链接自由） | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude Clause** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | 通用软件、脚本、文档、数据集（对普通用户保留 MIT 宽松自由） | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |
| **Apache 2.0 + Open Claude Clause** | `Apache2.0-OC-1.0` | `LicenseRef-Apache2.0-OpenClaude-1.0` | 企业级项目、SDK、框架、云原生软件（保留 Apache 2.0 宽松自由与明确专利授权） | [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt) | [`clauses/OC-1.0-Apache2.0.txt`](clauses/OC-1.0-Apache2.0.txt) |

---

## 目录结构

```text
.
├── LICENSE                          # 站点代码、脚本与文档的 MIT 许可（附子目录范围说明）
├── package.json                     # Astro 站点与构建脚本（"license": "MIT"）
├── astro.config.mjs                 # Astro 静态站点配置
├── wrangler.jsonc                   # Cloudflare Workers Static Assets 部署配置
├── base/                            # 官方原版未修改基础协议（Verbatim copies）
│   ├── GPL-3.0.txt                  # GNU GPLv3 原文（SPDX: GPL-3.0-only）
│   ├── LGPL-3.0.txt                 # GNU LGPLv3 原文（SPDX: LGPL-3.0-only）
│   ├── MIT.txt                      # MIT License 模板（SPDX: MIT）
│   └── Apache-2.0.txt               # Apache License 2.0 原文（SPDX: Apache-2.0）
├── clauses/                         # 独立的 OC-1.0 叠加条款片段（采用时请复制 merged/）
│   ├── OC-1.0-GPL3.txt
│   ├── OC-1.0-LGPL3.txt
│   ├── OC-1.0-MIT.txt
│   └── OC-1.0-Apache2.0.txt
├── merged/                          # 完整合并后的独立成品协议（可直接复制为 LICENSE）
│   ├── GPL3-OC-1.0.txt
│   ├── LGPL3-OC-1.0.txt
│   ├── MIT-OC-1.0.txt
│   └── Apache2.0-OC-1.0.txt
├── public/                          # 静态分发产物与 TDM 退出示范配置
│   ├── robots.txt                   # 针对 Anthropic 爬虫的示范拦截（保留常规搜索引擎与 Claude-User）
│   ├── _headers                     # Cloudflare 响应头（含 TDM-Reservation: 1 与 TDM-Policy）
│   ├── .well-known/tdmrep.json      # W3C TDMRep 保留声明文件
│   ├── licenses.json                # 机器可读元数据（SPDX 3.0+ 规范标识、SHA-256）
│   ├── SHA256SUMS.txt               # merged/、clauses/、base/ 校验清单
│   ├── merged/, clauses/, base/     # 由 scripts/build-artifacts.mjs 同步发布
│   └── *-OC-1.0.txt                 # 根路径快捷直链
├── scripts/
│   ├── build-artifacts.mjs          # 主 Node 构建脚本（生成 merged/、public/、licenses.json、SHA256SUMS）
│   └── build.ps1                    # 等价 PowerShell 构建脚本（仅重建 merged/）
├── src/                             # Astro 多语言门户（zh、en、ja、ko、ko-kp、ru）
│   └── data/license-translations/   # 非约束性参考译文（以英文原文为准）
├── README.md
├── README.zh-CN.md
├── README.ja.md
├── README.ko.md
├── README.ko-KP.md
└── README.ru.md
```

---

## 核心条款设计说明（OC-1.0 修订版）

1. **受规制主体（`Covered AI Party`）仅针对 Anthropic**
   - 覆盖 `Anthropic, PBC`（特拉华州 PBC）、继受方、收购其全部或实质全部 AI 模型资产的主体，以及符合统一控制权标准的关联方（`≥50%` 表决权/股权、受益所有权，或通过合同、否决权、收益/表决信托选任董事会多数席位之控制权，已与 Apache 2.0 的 `Legal Entity` 口径对齐）。
   - 将员工、承包商、供应商、代理人限定于受托执行事务范围内；将爬虫/管线/模型等非人客体剥离出主体定义；并覆盖并购后运营此前由第三方训练之相关模型的情形。
2. **对等披露内容（`Corresponding Model Source`）**
   - **完整模型架构**：网络拓扑、层结构、注意力/MoE 路由、超参数、Tokenizer/词表/合并规则及前后处理代码；
   - **完整模型权重**：未加密、未混淆、标准公开格式的**主训练精度**（如 BF16/FP16/FP32，若保留）与**部署态检查点精度**（含量化/反量化元数据）；
   - **最小推理与加载接口**：可在**通用商品化硬件（CPU 或标准 CUDA/ROCm GPU）**上以开源依赖加载推理，无专有密钥、专有芯片编译器、NDA 或审批门控（允许中立托管平台的通用反滥用条款）。
3. **分层触发、安全港与强监管合规豁免**
   - 区分**版权/专利许可先决条件**（非临时复制、演绎作品、实质训练/微调/对齐/蒸馏/运行集成，含实质再现表达之数据集/输出）与**独立合同义务**。
   - **披露期限**：在**首次对外提供服务之日**或**受影响训练/微调/对齐/检查点完成后的 30 个日历日内**（以较早者为准），于不可变公开 URL 附 SHA-256 校验和发布。
   - **四项安全港**：
     - *用户发起的瞬时推理*（如普通开发者使用 Claude / Claude Code 且不留存、不记录、不用于训练/评估）；
     - *纯只读基准测试*与法定不可排除权利（如欧盟软件指令 2009/24/EC Art. 5(3) 与 Art. 8）；
     - *入训前 30 日内彻底删除的偶然抓取*；
     - *强监管/出口管制/数据保护合规豁免*（`§2.3` / LGPL3 `§2.4`）：在发现后 30 日内停用隔离并删除受影响检查点，发布经必要脱敏的合规公告与整改证明。
4. **消除自相矛盾与反绕过加固**
   - **解决 `§2.2(c)` 与 `§3` 冲突**：`§3` 明确为 `§2.2(c)`（LGPL3 `§2.3(c)`）留出例外。`MIT-OC-1.0` 与 `Apache2.0-OC-1.0` 允许 `this License`、`MIT`、`Apache-2.0`、`OpenMDW-1.0`、`GPL-3.0-only`、`AGPL-3.0-only` 或经 OSI 批准的开源协议；`GPL3-OC-1.0` 与 `LGPL3-OC-1.0` 限定为 `this License`、`GPL3-OC-1.0`（LGPL3）、`GPL-3.0-only`、`AGPL-3.0-only` 或 `OpenMDW-1.0`（仅限权重/数据，且须配合所列 Copyleft 代码协议），且均指“不附加超出所选协议本身之研究/训练/商用限制”。
   - **分级终止、补救期与部分无效可分割**：普通第三方首次无心遗漏 `Part I` 在收到书面通知后 **30 日内补救即自动恢复**；恶意/重复剥离或受规制方实质违约未补正则**向后终止**（延迟披露不免除既往侵权责任）。`§6.2` 以可分割重述替代 `void ab initio`，仅在 `§2` 核心披露义务整体终局无效时受规制方权利向后终止，保留既往善意使用与免责/限责效力。
   - **基础协议专项补丁**：
     - `GPL3-OC-1.0`：覆盖 GPLv3 `§§1`（System Libraries/工具）、`7/8/9/10/11/13/14`，显式保留 `§§3/12/15–17`，封堵省略版本号与 `"or any later version"` 升级；
     - `LGPL3-OC-1.0`：覆盖 LGPLv3 `§§1–6` 与 GPLv3 `§§1/7–11/13/14`，要求 `§§3/4/5`（含 ≤10 行头文件与 `§4(d)(1)` 动态库）附 `Part I` 显著通知，自足定义 `§2(b)` 转换并锚定 `GPL3-OC-1.0` 规范 URL；
     - `MIT-OC-1.0`：禁止无 `Part I` 再许可，注明 Part II 无明示/默示专利授权，提醒替换 `[YEAR]` / `[COPYRIGHT HOLDER]`；
     - `Apache2.0-OC-1.0`：统一关联方定义、保护 `§3` 专利诉讼终止不被补交披露恢复、封堵 `§4(d)` `"do not pertain"` 删除、约束 `§5` 单独协议/CLA 入站贡献，并在 `§6.2` 补齐专利授权贡献者。
   - **新增第 7 条通用保障**：独立 `"AS IS"` 免责/限责与存续、书面通知与 SHA-256 校验、无弃权、英文准据文本、严格锁定 1.0 版本、入站贡献合意、授权豁免治理（指定维护者或 2/3 多数，否则仅就各自份额单独豁免），以及 `Anthropic`/`Claude`/`Claude Code` 商标指示性使用声明。
5. **TDM Opt-Out 示范配置**
   - 本仓库提供欧盟 `EU Directive 2019/790 Art. 4(3)` 示范信号（同时尊重欧盟 Art. 3、英国 CDPA s.29A、新加坡 Copyright Act s.244/s.187 等不可放弃法定例外）：
     - [`public/robots.txt`](public/robots.txt)：定向禁止 `ClaudeBot`、`anthropic-ai`、`Claude-Web`、`Claude-SearchBot`，保留常规搜索引擎与 `Claude-User`（与瞬时推理安全港呼应）；
     - [`public/.well-known/tdmrep.json`](public/.well-known/tdmrep.json)：W3C TDMRep 保留声明；
     - [`public/_headers`](public/_headers)：添加 `TDM-Reservation: 1` 与 `TDM-Policy: https://license.foxdenlab.dev/licenses.json`。

---

## 使用方法

### 1. 在你的项目中直接采用

请始终复制 `merged/` 下的完整合并文件（切勿单独复制 `clauses/` 片段）为项目根目录 `LICENSE`：
- **GPL3-OC-1.0**：[`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt)
- **LGPL3-OC-1.0**：[`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt)
- **MIT-OC-1.0**：[`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt)（请替换 Part II 中的 `[YEAR]` 与 `[COPYRIGHT HOLDER]`）
- **Apache2.0-OC-1.0**：[`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt)

建议在源码文件头部标注 SPDX 标识：

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-Apache2.0-OpenClaude-1.0
```

> **采用防误判与法律风险提示：**
> - **确保完整自有版权**：切勿直接将 `GPL3-OC-1.0` / `LGPL3-OC-1.0` 叠加到上游未修改的纯 GPLv3/LGPLv3 代码上，否则下游可依据 GPLv3 §7 合法剥离该第三方代码上的 `Part I`。
> - **避免元数据与附录误用**：不要在 `package.json`、`Cargo.toml`、`pyproject.toml` 中误填 `"MIT"`、`"Apache-2.0"`、`"GPL-3.0-only"` 或 `"LGPL-3.0-only"`，也不要照抄 Part II/III 末尾的原始附录样板。
> - **配合机器可读 TDM 信号**：仅在 `LICENSE` 中写英文散文不构成欧盟 Art. 4(3) 的“机器可读”声明（参见 *OLG Hamburg 5 U 104/24*），请结合自身站点部署 `robots.txt`、`tdmrep.json` 与 `TDM-Reservation` 响应头。
> - **反合谋警示**：单个项目独立自主选择许可条件通常不同于联合抵制；但竞争性企业或行业协会若**协同一致**采用针对单一竞争者的条款，可能触发反垄断/联合抵制审查（如 Sherman Act §1、TFEU Art. 101 或中国《反垄断法》）。
> - **跨法域效力差异**：实际可执行性因法域而异（如美国合理使用 `17 U.S.C. §107`、欧盟 DSM Art. 3/4、英国 CDPA s.29A、日本第 30-4 条、新加坡 s.244/s.187 及中国《著作权法》第 24 条）。

### 2. 修改条款后重建产物与站点

```powershell
# 主构建脚本：同步生成 merged/、public/、licenses.json、SHA256SUMS.txt、src/generated/artifacts.json
node scripts/build-artifacts.mjs

# 完整构建 Astro 站点（自动先执行 build-artifacts.mjs）
pnpm build

# PowerShell 等价脚本（仅重建 merged/）
pwsh -NoProfile -File scripts/build.ps1
```

---

## 本仓库自身许可说明

| 目录 / 文件 | 适用许可 |
| :--- | :--- |
| `src/`、`scripts/`、站点配置与文档 | [MIT License](LICENSE)（`FoxDenLab Contributors`） |
| `base/` | 官方原版未修改基础协议（`GPL-3.0-only`、`LGPL-3.0-only`、`MIT`、`Apache-2.0`） |
| `clauses/`、`merged/` | Open Claude (`OC-1.0`) 许可证文本 |
| `public/fonts/`、`public/notices/` | 各目录随附之第三方字体/图标原许可 |

---

## 声明与免责提示

- 本仓库中的 OC 变体**并非** GNU GPLv3、GNU LGPLv3、标准 MIT 或 Apache License 2.0 官方协议，亦未获 FSF、MIT、ASF 或 OSI 背书。`"Anthropic"`、`"Claude"` 与 `"Claude Code"` 为 Anthropic, PBC 商标，此处仅作指示性指代。
- 由于包含针对特定实体（Anthropic）与特定 AI 使用场景的条件，本系列协议不符合 OSI 开源定义（**OSD 第 5、6 条**），属于**源码可用 / 对等 Copyleft 变体**。
- 本协议文本仅供社区参考，不构成正式法律意见。
