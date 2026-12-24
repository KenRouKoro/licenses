# Open Claude (OC) License Variants

English | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [조선어](README.ko-KP.md) | [Русский](README.ru.md)

This repository maintains **Open Claude (OC-1.0)** license variants built on top of **GNU GPLv3**, **GNU LGPLv3**, **MIT**, and **Apache License 2.0**, together with the static portal published at `https://license.foxdenlab.dev`.

Inspired by [delip/declauded](https://github.com/delip/declauded) (`MITNC-1.0`), the OC family shifts from a flat exclusion ("No Claude") to **reciprocal model disclosure**:

> **Anthropic is not forbidden from using the Work. Instead, if Anthropic materially incorporates the Work to train, fine-tune, align, distill, or operationally power any AI model, it must publicly disclose the corresponding model's complete weights, architecture, and commodity-hardware inference interface under an open/copyleft license without additional research restrictions.**

---

## License Overview

| License Name | Short Name | SPDX Identifier | Target Use Case | Complete Merged License (Ready to Use) | Standalone Clause Fragment |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude Clause** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | Applications, tools, and full projects (strong copyleft) | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude Clause** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | Libraries, SDKs, and components (preserves LGPLv3 linking freedoms for non-Anthropic users) | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude Clause** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | General software, scripts, docs, and datasets (preserves MIT permissiveness for non-Anthropic users) | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |
| **Apache 2.0 + Open Claude Clause** | `Apache2.0-OC-1.0` | `LicenseRef-Apache2.0-OpenClaude-1.0` | Enterprise software, SDKs, frameworks, and cloud-native projects (preserves Apache 2.0 permissiveness and explicit patent grant for non-Anthropic users) | [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt) | [`clauses/OC-1.0-Apache2.0.txt`](clauses/OC-1.0-Apache2.0.txt) |

---

## Repository Layout

```text
.
├── LICENSE                          # MIT License for portal code, scripts & docs (with scope notice)
├── package.json                     # Astro portal & artifact build scripts ("license": "MIT")
├── astro.config.mjs                 # Astro static site configuration
├── wrangler.jsonc                   # Cloudflare Workers Static Assets deployment config
├── base/                            # Verbatim upstream base licenses (unmodified)
│   ├── GPL-3.0.txt                  # GNU GPLv3 verbatim text (SPDX: GPL-3.0-only)
│   ├── LGPL-3.0.txt                 # GNU LGPLv3 verbatim text (SPDX: LGPL-3.0-only)
│   ├── MIT.txt                      # MIT License template (SPDX: MIT)
│   └── Apache-2.0.txt               # Apache License 2.0 verbatim text (SPDX: Apache-2.0)
├── clauses/                         # Standalone OC-1.0 overlay fragments (adopt merged/ as LICENSE)
│   ├── OC-1.0-GPL3.txt              # OC overlay tailored for GPLv3
│   ├── OC-1.0-LGPL3.txt             # OC overlay tailored for LGPLv3 (overrides §§1–6)
│   ├── OC-1.0-MIT.txt               # OC overlay tailored for MIT (sublicensing & patent note)
│   └── OC-1.0-Apache2.0.txt         # OC overlay tailored for Apache 2.0 (overrides §§1–5)
├── merged/                          # Complete self-contained licenses (copy directly as LICENSE)
│   ├── GPL3-OC-1.0.txt
│   ├── LGPL3-OC-1.0.txt
│   ├── MIT-OC-1.0.txt
│   └── Apache2.0-OC-1.0.txt
├── public/                          # Published static artifacts & reference TDM signals
│   ├── robots.txt                   # Reference Anthropic crawler opt-out (allows search engines & Claude-User)
│   ├── _headers                     # Cloudflare headers incl. TDM-Reservation: 1 & TDM-Policy
│   ├── .well-known/tdmrep.json      # W3C TDMRep reservation file
│   ├── licenses.json                # Machine-readable catalog (SPDX 3.0+ base IDs, SHA-256)
│   ├── SHA256SUMS.txt               # Checksums for merged/, clauses/, and base/
│   ├── merged/, clauses/, base/     # Synced copies published by scripts/build-artifacts.mjs
│   └── *-OC-1.0.txt                 # Root shortcut endpoints
├── scripts/
│   ├── build-artifacts.mjs          # Primary Node builder (merged/ + public/ + licenses.json + SHA256SUMS)
│   └── build.ps1                    # Equivalent PowerShell builder for merged/ only
├── src/                             # Astro multilingual portal (zh, en, ja, ko, ko-kp, ru)
│   └── data/license-translations/   # Non-binding reference translations (English controls)
├── README.md
├── README.zh-CN.md
├── README.ja.md
├── README.ko.md
├── README.ko-KP.md
└── README.ru.md
```

---

## Key Design Highlights (OC-1.0 Revised)

1. **Targeted Entity Scope (`Covered AI Party` = Anthropic Only)**
   - Covers `Anthropic, PBC` (Delaware Public Benefit Corporation), successors, acquirers of all or substantially all AI model assets, and Affiliates under unified control criteria (`≥50%` voting/equity, beneficial ownership, or direct/indirect control by contract, veto rights, or benefit/voting trust board appointment — harmonized with Apache 2.0's `"Legal Entity"`).
   - Scopes employees, contractors, vendors, and agents strictly to activities performed for Anthropic; separates non-human systems (crawlers, pipelines, models) from the legal-entity definition; covers post-acquisition operation of previously trained third-party models.
2. **Corresponding Model Source & Practical Verification**
   - **Architecture**: topology, layers, attention/MoE routing, hyperparameters, tokenizer/vocab/merge rules, and pre-/post-processing code.
   - **Weights**: unencrypted, unobfuscated tensors at **both master pre-quantization precision** (e.g., BF16/FP16/FP32, where retained) and **deployed checkpoint precision** (including quantization/dequantization metadata).
   - **Minimal Inference Interface**: open-source loading/inference code runnable on **commodity general-purpose hardware (CPU or standard CUDA/ROCm GPU)** without proprietary keys, proprietary-chip-only compilers, NDAs, or approval gates (neutral platform abuse-prevention terms allowed).
3. **Layered Triggers, Safe Harbors & Legal Compliance**
   - Separates **copyright/patent license conditions** (non-transient reproduction, derivative works, material training/fine-tuning/alignment/distillation/runtime integration, including substantial derived datasets/outputs) from **separate contractual covenants**.
   - **Deadline**: earlier of first external availability or **30 calendar days after completion of the affected training run, fine-tuning run, alignment run, or checkpoint**, published at immutable URLs with SHA-256 checksums.
   - **Safe Harbors**:
     - *Ephemeral User-Initiated Inference* (e.g., ordinary developers using Claude / Claude Code without retention, logging, or training);
     - *Read-only benchmark evaluation* & mandatory lawful-user exceptions (EU Software Directive 2009/24/EC Art. 5(3) & Art. 8);
     - *Discarded pre-training crawls* permanently purged within 30 days prior to training;
     - *Mandatory-law / export-control / data-protection compliance* (`§2.3` / LGPL3 `§2.4`): quarantine/delete checkpoints and publish a compliance notice within 30 days of discovery.
4. **Resolved Licensing Consistency & Anti-Bypass Safeguards**
   - **No §2.2(c) / §3 Contradiction**: `§3` explicitly carves out disclosure under `§2.2(c)` (LGPL3 `§2.3(c)`). `MIT-OC-1.0` and `Apache2.0-OC-1.0` permit `this License`, `MIT`, `Apache-2.0`, `OpenMDW-1.0`, `GPL-3.0-only`, `AGPL-3.0-only`, or an OSI-approved open source license. `GPL3-OC-1.0` and `LGPL3-OC-1.0` restrict disclosure to `this License`, `GPL3-OC-1.0` (LGPL3), `GPL-3.0-only`, `AGPL-3.0-only`, or `OpenMDW-1.0` (for weights/data alongside a listed copyleft license for architecture/inference code), with no extra restrictions *beyond the elected license itself*.
   - **Graded Termination & Partial Severability**: First inadvertent omission by a non-Covered Party cures automatically within 30 days of written notice; willful stripping or uncured material breach by a Covered AI Party terminates **prospectively** (delayed disclosure preserves prior infringement liability). `§6.2` replaces `void ab initio` with minimal modification/severance for non-core clauses and prospective termination only if core `§2` is held unenforceable in its entirety.
   - **Baseline-Specific Patches**:
     - `GPL3-OC-1.0`: Overrides GPLv3 `§§1` (System Libraries/tools), `7, 8, 9, 10, 11, 13, 14` while explicitly preserving `§§3, 12, 15–17`; blocks `"or any later version"` and omitted-version-number upgrades.
     - `LGPL3-OC-1.0`: Overrides LGPLv3 `§§1–6` and GPLv3 `§§1, 7–11, 13, 14`; requires prominent Part I notices on `§§3, 4, 5` (including ≤10-line headers and `§4(d)(1)` shared libraries); self-contained `§2(b)` conversion with canonical `GPL3-OC-1.0` URL.
     - `MIT-OC-1.0`: Bars sublicensing free of Part I, notes Part II grants no express/implied patent license, and reminds adopters to replace `[YEAR]` / `[COPYRIGHT HOLDER]`.
     - `Apache2.0-OC-1.0`: Harmonizes `"Affiliate"` with `"Legal Entity"`, preserves Apache `§3` patent-litigation termination uncured, bars `§4` relicensing / `§4(d)` `"do not pertain"` removal, guards `§5` separate-agreement/CLA inbound contributions, and aligns `§6.2` with patent-granting Contributors.
   - **Section 7 General Provisions**: Independent `"AS IS"` disclaimer, liability cap & survival; written notice & SHA-256 verification; no waiver; English controlling text; strict Version 1.0 lock; inbound contribution DCO wording; authorized waiver governance (Designated Licensor or 2/3 majority of affected contributors, else individual holder for own share); nominative trademark notice for `Anthropic`, `Claude`, and `Claude Code`.
5. **Reference TDM Opt-Out Signals**
   - This repository ships a **demonstration configuration** pairing the textual reservation in `§4.2` (which respects mandatory non-waivable exceptions such as EU Art. 3, UK CDPA s.29A, and Singapore Copyright Act s.244/s.187) with:
     - [`public/robots.txt`](public/robots.txt): disallows `ClaudeBot`, `anthropic-ai`, `Claude-Web`, and `Claude-SearchBot` while allowing regular search engines and `Claude-User` (aligned with the ephemeral user-initiated safe harbor);
     - [`public/.well-known/tdmrep.json`](public/.well-known/tdmrep.json): W3C TDMRep reservation file;
     - [`public/_headers`](public/_headers): `TDM-Reservation: 1` and `TDM-Policy: https://license.foxdenlab.dev/licenses.json`.

---

## Usage

### 1. Adopt in Your Project

Copy the complete file from `merged/` (never `clauses/` alone) as your project root `LICENSE`:
- **GPL3-OC-1.0**: [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt)
- **LGPL3-OC-1.0**: [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt)
- **MIT-OC-1.0**: [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) (replace `[YEAR]` and `[COPYRIGHT HOLDER]` in Part II)
- **Apache2.0-OC-1.0**: [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt)

Use the corresponding SPDX header in source files:

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-Apache2.0-OpenClaude-1.0
```

> **Adoption Hygiene & Legal Cautions:**
> - **Own full rights**: Do **not** overlay `GPL3-OC-1.0` / `LGPL3-OC-1.0` onto unmodified upstream GPLv3/LGPLv3 code—downstream parties may lawfully strip Part I under GPLv3 Section 7 for that third-party code.
> - **Avoid conflicting metadata & appendices**: Do **not** declare `"MIT"`, `"Apache-2.0"`, `"GPL-3.0-only"`, or `"LGPL-3.0-only"` in `package.json`, `Cargo.toml`, or `pyproject.toml`, and do **not** copy the unmodified FSF/ASF appendices in Part II/III.
> - **Pair with machine-readable TDM signals**: Prose inside `LICENSE` alone does not constitute a machine-readable EU Art. 4(3) opt-out (e.g., *OLG Hamburg 5 U 104/24*). Adapt `robots.txt`, `.well-known/tdmrep.json`, and `TDM-Reservation` headers for your own site.
> - **Independent adoption / anti-collusion caution**: Single-project unilateral adoption is generally distinct from coordinated action, whereas competing firms or industry associations coordinating to adopt entity-specific terms against a single competitor may raise antitrust/group-boycott concerns (e.g., Sherman Act §1, TFEU Art. 101).
> - **Cross-jurisdiction note**: Enforceability varies materially across jurisdictions (e.g., US fair use under `17 U.S.C. §107`, EU DSM Art. 3/4, UK CDPA s.29A, Japan Art. 30-4, Singapore Copyright Act s.244/s.187, China Copyright Law Art. 24).

### 2. Rebuild Artifacts and Portal

```powershell
# Primary builder: regenerates merged/, public/, licenses.json, SHA256SUMS.txt, src/generated/artifacts.json
node scripts/build-artifacts.mjs

# Build full Astro site (runs build-artifacts.mjs first)
pnpm build

# PowerShell alternative (regenerates merged/ only)
pwsh -NoProfile -File scripts/build.ps1
```

---

## Repository Licensing Map

| Path | License |
| :--- | :--- |
| `src/`, `scripts/`, site config & docs | [MIT License](LICENSE) (`FoxDenLab Contributors`) |
| `base/` | Verbatim unmodified upstream licenses (`GPL-3.0-only`, `LGPL-3.0-only`, `MIT`, `Apache-2.0`) |
| `clauses/`, `merged/` | Open Claude (`OC-1.0`) license texts |
| `public/fonts/`, `public/notices/` | Governing third-party font/icon licenses stored alongside each asset |

---

## Disclaimers

- The OC variants are **not** official GNU GPLv3, GNU LGPLv3, standard MIT, or Apache License 2.0 licenses, and are not affiliated with or endorsed by FSF, MIT, ASF, or OSI. `"Anthropic"`, `"Claude"`, and `"Claude Code"` are trademarks of Anthropic, PBC referenced solely nominatively.
- Because these variants impose entity-specific (Anthropic) and AI-use-specific conditions, they do **not** satisfy OSI's Open Source Definition (**OSD #5 & #6**) and are categorized as **source-available / reciprocal copyleft variants**.
- These texts are provided for community reference and do **not** constitute formal legal advice.
