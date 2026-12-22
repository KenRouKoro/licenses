# Open Claude (OC) License Variants

English | [简体中文](README.zh-CN.md)

This repository maintains **Open Claude (OC)** license variants built on top of **GNU GPLv3**, **GNU LGPLv3**, and **MIT**.

Inspired by [delip/declauded](https://github.com/delip/declauded) (`MITNC-1.0`), the OC family shifts from a flat exclusion ("No Claude") to a **reciprocal copyleft** philosophy:

> **Anthropic is not forbidden from using the Work. Instead, if Anthropic uses the Work to train, fine-tune, align, distill, evaluate, or operationally power any AI model, it must publicly disclose the corresponding model's complete weights, architecture, and minimal inference interface under an open license without research restrictions.**

---

## License Overview

| License Name | Short Name | SPDX Identifier | Target Use Case | Complete Merged License (Ready to Use) | Standalone Clause |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude Clause** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | Applications, tools, and full projects (strong copyleft) | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude Clause** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | Libraries, SDKs, and components (preserves LGPLv3 linking freedoms for non-Anthropic users) | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude Clause** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | General software, scripts, docs, and datasets (preserves MIT permissiveness for non-Anthropic users) | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |

---

## Repository Layout (Modular + Self-Contained Merged Outputs)

```text
.
├── base/                    # Verbatim upstream base licenses (unmodified)
│   ├── GPL-3.0.txt          # Verbatim GNU GPLv3 text (674 lines)
│   ├── LGPL-3.0.txt         # Verbatim GNU LGPLv3 text (165 lines)
│   └── MIT.txt              # Standard MIT License template (21 lines)
├── clauses/                 # Standalone Open Claude (OC) overlay clauses
│   ├── OC-1.0-GPL3.txt      # OC overlay clause tailored for GPLv3
│   ├── OC-1.0-LGPL3.txt     # OC overlay clause tailored for LGPLv3 (overrides linking exceptions for Anthropic)
│   └── OC-1.0-MIT.txt       # OC overlay clause tailored for MIT (restricts sublicensing bypasses)
├── merged/                  # Complete, self-contained licenses (copy directly as LICENSE)
│   ├── GPL3-OC-1.0.txt      # OC-1.0-GPL3 + GPL-3.0
│   ├── LGPL3-OC-1.0.txt     # OC-1.0-LGPL3 + LGPL-3.0 + GPL-3.0
│   └── MIT-OC-1.0.txt       # OC-1.0-MIT + MIT
├── scripts/
│   └── build.ps1            # Builds merged/ from clauses/ + base/ (UTF-8 without BOM, LF)
├── README.md                # Primary documentation (English)
└── README.zh-CN.md          # Chinese documentation (简体中文)
```

---

## Key Design Highlights

1. **Targeted Scope (`Covered AI Party` = Anthropic Only)**
   Applies solely to Anthropic, PBC, its affiliates (>50% voting interest or management control), officers/employees/contractors/agents acting on its behalf, and crawlers, training/evaluation pipelines, software products (including Claude and Claude Code), and internal research models owned, operated, or deployed by or for Anthropic.
2. **Corresponding Model Source**
   Modeled after GPLv3's *Corresponding Source* and *Installation Information*, required disclosure covers three complete components:
   - **Complete Model Architecture**: network topology, layer definitions, attention/MoE routing mechanisms, hyperparameter configs, tokenizer implementation and vocabulary/merge rules, and pre-/post-processing code;
   - **Complete Model Weights**: full, unencrypted, unobfuscated, runnable parameter/weight tensors in a standard documented format;
   - **Minimal Inference and Loading Interface**: reference inference code, loading scripts, and dependency specifications sufficient for an independent third party to run the model.
3. **AGPL-Style Reciprocal Trigger (No Distribution Required)**
   Any use by Anthropic for pre-training, continued pre-training, fine-tuning, alignment (RLHF/RLAIF), distillation, synthetic data generation, benchmark evaluation, or operational integration triggers disclosure—even if the model is never distributed and only deployed remotely (API/web/agent) or run as an internal research model. Disclosure is due by the **earlier of first external deployment or 30 calendar days after triggering use**, free of charge and without restrictions prohibiting independent pre-training research or modification.
4. **Anti-Bypass Protections**
   - **Condition Precedent & Automatic Termination for All Parties**: Part I is an essential condition precedent binding on **all** licensees and recipients (not only Anthropic). Any party that strips Part I or purports to transfer the Work free of Part I suffers immediate automatic termination (with no GPLv3 Section 8 cure/reinstatement window), while compliant downstream recipients who received Part I intact remain protected. Written waivers require **all applicable copyright holders**.
   - **No Severance into Baseline License**: Part I and the baseline text form an indivisible grant. If any provision of Part I is held unenforceable, it may **not** be severed to leave unmodified GPLv3, LGPLv3, or MIT standing as a standalone license for Anthropic.
   - **GPLv3 Sections 7, 8, 10, 11, 13 & 14 Override**: Part I is not a removable "further restriction" under GPLv3 Section 7, flows down automatically (Section 10), cannot be bypassed via AGPLv3 combination (Section 13), and cannot be stripped via any `"or any later version"` or proxy upgrade (Section 14 / LGPLv3 Section 6).
   - **LGPLv3 Sections 2(b), 3, 4, 5 & 6 Override**: LGPLv3 Sections 3–5 (Combined Works / dynamic linking / header incorporation) do **not** exempt Anthropic from model disclosure, and exercising Section 2(b) conversion may only convey under `GPL3-OC-1.0` (retaining Part I)—while leaving non-Anthropic linking freedoms intact.
   - **MIT Sublicensing Guard**: Preserves full MIT permissiveness (commercial use, proprietary integration, sublicensing) for non-Anthropic users while prohibiting any party from sublicensing, relicensing, or transferring the Work to **any person or entity** free of Part I (blocking two-step laundering).
   - **Express TDM Opt-Out**: Absent full compliance with disclosure obligations, asserts an explicit machine-readable and contractual opt-out from text and data mining (TDM) exceptions, including Article 4(3) of EU Directive 2019/790 and equivalent laws worldwide.

---

## Usage

### 1. Adopt in Your Project

- **GPL3-OC-1.0**: Copy [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) to your project root as `LICENSE`.
- **LGPL3-OC-1.0**: Copy [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) to your project root as `LICENSE`.
- **MIT-OC-1.0**: Copy [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) to your project root as `LICENSE`, and replace `[YEAR]` and `[COPYRIGHT HOLDER]` in Part II with your own details.

Recommended SPDX headers in source files or documentation:

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
```

> **Adoption Hygiene (Prevent Misclassification & Invalid Stripping):**
> - **Own the full copyright**: Only apply these variants to code you wholly own (or where all contributors agree to the OC license). Do **not** overlay `GPL3-OC-1.0` / `LGPL3-OC-1.0` onto unmodified upstream GPLv3/LGPLv3 code—downstream parties could lawfully strip Part I under GPLv3 Section 7.
> - **Avoid conflicting metadata**: Do **not** put `"MIT"`, `"GPL-3.0"`, or `"LGPL-3.0"` in `package.json`, `Cargo.toml`, `pyproject.toml`, etc., and do **not** copy `"or (at your option) any later version"` headers from the GPLv3 appendix. Add the `LicenseRef-*-OpenClaude-1.0` SPDX header directly to source files so automated scanners do not misread the verbatim baseline text in Part II/III.
> - **Reinforce TDM opt-out**: For repositories or sites invoking EU Directive 2019/790 Art. 4(3), pair the `LICENSE` text with machine-readable signals such as `robots.txt` or `tdmrep.json`.

### 2. Rebuild Merged Licenses After Editing Clauses

After modifying any overlay clause in `clauses/`, run the build script to regenerate `merged/` with consistent UTF-8 (no BOM) encoding and LF line endings:

```powershell
pwsh -NoProfile -File scripts/build.ps1
```

---

## Disclaimers

- The OC variants in this repository are **not** official GNU GPLv3, GNU LGPLv3, or standard MIT licenses, and are neither affiliated with nor endorsed by the Free Software Foundation (FSF) or MIT. All files under `base/` are preserved verbatim without modification.
- Because these variants impose entity-specific conditions (targeting Anthropic), they do **not** satisfy the Open Source Initiative's Open Source Definition (OSD #5) and should be categorized as **source-available / reciprocal copyleft variants**.
- These texts are provided for community reference and do not constitute formal legal advice. Consult qualified intellectual property counsel before relying on them in high-stakes commercial or enforcement scenarios.
