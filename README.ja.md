# Open Claude (OC) ライセンス変種

[English](README.md) | [简体中文](README.zh-CN.md) | 日本語 | [한국어](README.ko.md) | [조선어](README.ko-KP.md) | [Русский](README.ru.md)

本リポジトリは、**GNU GPLv3**、**GNU LGPLv3**、**MIT**、および **Apache License 2.0** に基づく **Open Claude (OC-1.0)** ライセンス変種と、`https://license.foxdenlab.dev` に公開されている静的・多言語ポータルサイトを管理しています。

[delip/declauded](https://github.com/delip/declauded)（`MITNC-1.0`）に着想を得た OC シリーズは、一律禁止（「No Claude」）から**相互モデル開示（Reciprocal Model Disclosure）**へと転換します：

> **Anthropic による本作品の利用自体は禁止しません。ただし、Anthropic が本作品を任意の AI モデルの学習・ファインチューニング・アライメント・蒸留・または運用統合に実質的に組み込む場合、対応するモデルの完全な重み、アーキテクチャ、および汎用ハードウェア向け推論インターフェースを、追加の研究制限のないオープン／コピーレフト・ライセンスの下で公に開示しなければなりません。**

---

## ライセンス一覧

| ライセンス名 | 短縮名 | SPDX 識別子 | 想定用途 | 完全統合版（そのまま使用可） | 独立条項断片（単独で LICENSE にしないこと） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude 条項** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | アプリケーション、ツール、フルプロジェクト（強コピーレフト） | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude 条項** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | ライブラリ、SDK、コンポーネント（非 Anthropic ユーザーには LGPLv3 のリンク自由を維持） | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude 条項** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | 汎用ソフトウェア、スクリプト、ドキュメント、データセット（非 Anthropic ユーザーには MIT の寛容性を維持） | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |
| **Apache 2.0 + Open Claude 条項** | `Apache2.0-OC-1.0` | `LicenseRef-Apache2.0-OpenClaude-1.0` | エンタープライズ製品、SDK、フレームワーク、クラウドネイティブ基盤（非 Anthropic ユーザーには Apache 2.0 の寛容性と明示的な特許許諾を維持） | [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt) | [`clauses/OC-1.0-Apache2.0.txt`](clauses/OC-1.0-Apache2.0.txt) |

---

## リポジトリ構成

```text
.
├── LICENSE                          # ポータルコード・スクリプト・文書の MIT ライセンス（サブディレクトリ範囲注記付き）
├── package.json                     # Astro ポータルおよび成果物ビルドスクリプト（"license": "MIT"）
├── astro.config.mjs                 # Astro 静的サイト設定
├── wrangler.jsonc                   # Cloudflare Workers Static Assets デプロイ設定
├── base/                            # 無改変の上流ベースライセンス原文（Verbatim copies）
│   ├── GPL-3.0.txt                  # GNU GPLv3 原文（SPDX: GPL-3.0-only）
│   ├── LGPL-3.0.txt                 # GNU LGPLv3 原文（SPDX: LGPL-3.0-only）
│   ├── MIT.txt                      # MIT License テンプレート（SPDX: MIT）
│   └── Apache-2.0.txt               # Apache License 2.0 原文（SPDX: Apache-2.0）
├── clauses/                         # 独立した OC-1.0 追加条項断片（導入時は merged/ を LICENSE として使用）
│   ├── OC-1.0-GPL3.txt              # GPLv3 向け OC 追加条項
│   ├── OC-1.0-LGPL3.txt             # LGPLv3 向け OC 追加条項（§§1–6 を上書き）
│   ├── OC-1.0-MIT.txt               # MIT 向け OC 追加条項（サブライセンスおよび特許注記）
│   └── OC-1.0-Apache2.0.txt         # Apache 2.0 向け OC 追加条項（§§1–5 を上書き）
├── merged/                          # 完全統合された自己完結型ライセンス（そのまま LICENSE としてコピー可）
│   ├── GPL3-OC-1.0.txt
│   ├── LGPL3-OC-1.0.txt
│   ├── MIT-OC-1.0.txt
│   └── Apache2.0-OC-1.0.txt
├── public/                          # 公開静的成果物および TDM オプトアウト参考設定
│   ├── robots.txt                   # Anthropic クローラ向け参考オプトアウト（一般検索エンジンと Claude-User は許可）
│   ├── _headers                     # Cloudflare レスポンスヘッダ（TDM-Reservation: 1 および TDM-Policy を含む）
│   ├── .well-known/tdmrep.json      # W3C TDMRep 留保宣言ファイル
│   ├── licenses.json                # 機械可読カタログ（SPDX 3.0+ ベース ID、SHA-256）
│   ├── SHA256SUMS.txt               # merged/、clauses/、base/ のチェックサム一覧
│   ├── merged/, clauses/, base/     # scripts/build-artifacts.mjs により同期公開されるコピー
│   └── *-OC-1.0.txt                 # ルート直下のショートカットエンドポイント
├── scripts/
│   ├── build-artifacts.mjs          # メイン Node ビルダー（merged/、public/、licenses.json、SHA256SUMS を生成）
│   └── build.ps1                    # merged/ のみを再生成する同等の PowerShell スクリプト
├── src/                             # Astro 多言語ポータル（zh、en、ja、ko、ko-kp、ru）
│   └── data/license-translations/   # 非拘束の参考訳（法的には英語原文が優先）
├── README.md
├── README.zh-CN.md
├── README.ja.md
├── README.ko.md
├── README.ko-KP.md
└── README.ru.md
```

---

## 主要設計ポイント（OC-1.0 改訂版）

1. **規制対象主体（`Covered AI Party`）は Anthropic のみに限定**
   - `Anthropic, PBC`（デラウェア州公益法人）、承継人、全部または実質的に全部の AI モデル資産の譲受人、および統一された支配基準（`≥50%` の議決権・株式、受益所有、または契約・拒否権・受益／議決権信託を通じた取締役会過半数選任による直接・間接の支配 — Apache 2.0 の `"Legal Entity"` 定義と整合）を満たす関連会社が対象です。
   - 従業員、請負業者、ベンダー、代理人は Anthropic のために遂行する業務に厳密に限定されます。クローラ、パイプライン、モデル等の非人間システムは法人定義から分離されています。また、買収前に第三者が学習した関連モデルを買収後に運用する場合も対象となります。
2. **対応するモデルのソース（`Corresponding Model Source`）と実用的な検証可能性**
   - **完全なモデルアーキテクチャ**：ネットワークトポロジ、層構成、Attention/MoE ルーティング、ハイパーパラメータ、Tokenizer・語彙・マージ規則、および前処理／後処理コード。
   - **完全なモデルの重み**：非暗号化・非難読化のテンソルとして、**量子化前のマスター精度**（例：BF16/FP16/FP32、保持している場合）と**デプロイ済みチェックポイント精度**（量子化／逆量子化メタデータを含む）の双方。
   - **最小限の推論インターフェース**：専用キー、専用チップ専用コンパイラ、NDA、承認ゲートなしで**汎用商品化ハードウェア（CPU または標準 CUDA/ROCm GPU）**上で実行可能なオープンソースの読み込み・推論コード（中立プラットフォームの一般的な濫用防止規約は許容）。
3. **階層的トリガー、セーフハーバー、および強行法規順守**
   - **著作権／特許ライセンス条件**（非一時的複製、二次的著作物、学習・ファインチューニング・アライメント・蒸留・実行時統合への実質的組込み — 実質的な派生データセット／出力を含む）と**独立の契約義務**を分離しています。
   - **開示期限**：**初回外部提供日**、または**影響を受ける学習・ファインチューニング・アライメント・チェックポイント完了後 30 暦日**のいずれか早い時点までに、不変の公開 URL 上で SHA-256 チェックサムを付して公開します。
   - **4 つのセーフハーバー**：
     - *ユーザー主導の一時的推論*（一般開発者が保持・ログ記録・学習なしで Claude / Claude Code を利用する場合など）；
     - *読み取り専用ベンチマーク評価*および強行的な適法ユーザー例外（EU ソフトウェア指令 2009/24/EC Art. 5(3) および Art. 8）；
     - *学習前に 30 日以内で完全削除された破棄済みクロール*；
     - *強行法規・輸出規制・データ保護法令の順守*（`§2.3` / LGPL3 `§2.4`）：発覚から 30 日以内にチェックポイントを隔離・削除し、必要なマスキングを施したコンプライアンス通知を公開します。
4. **ライセンス整合性の確保と回避防止措置**
   - **`§2.2(c)` と `§3` の矛盾解消**：`§3` は `§2.2(c)`（LGPL3 `§2.3(c)`）に基づく開示を明示的に例外としています。`MIT-OC-1.0` および `Apache2.0-OC-1.0` では `this License`、`MIT`、`Apache-2.0`、`OpenMDW-1.0`、`GPL-3.0-only`、`AGPL-3.0-only`、または OSI 承認オープンソースライセンスを選択できます。`GPL3-OC-1.0` および `LGPL3-OC-1.0` では `this License`、`GPL3-OC-1.0`（LGPL3）、`GPL-3.0-only`、`AGPL-3.0-only`、または `OpenMDW-1.0`（重み・データ限定、かつアーキテクチャ・推論コードに列挙されたコピーレフト・ライセンスを併用）に限定され、いずれも*選択したライセンス自体を超える追加制限*を課さないものとします。
   - **段階的終了と部分無効の分離可能性**：非対象者による初回の過失による遺漏は、書面通知から 30 日以内に是正すれば自動的に回復します。故意の剥離または規制対象主体による未是正の重大違反は**将来効で終了**します（遅延開示でも過去の侵害責任は免責されません）。`§6.2` では `void ab initio`（遡及無効）に代え、非中核条項には最小限の修正・分離を適用し、中核の `§2` 全体が執行不能と判断された場合に限り将来効で終了させます。
   - **ベースライン固有のパッチ**：
     - `GPL3-OC-1.0`：GPLv3 `§§1`（System Libraries／ツール）、`7, 8, 9, 10, 11, 13, 14` を上書きしつつ `§§3, 12, 15–17` を明示的に保持。`"or any later version"` およびバージョン番号省略によるアップグレードを遮断。
     - `LGPL3-OC-1.0`：LGPLv3 `§§1–6` および GPLv3 `§§1, 7–11, 13, 14` を上書き。`§§3, 4, 5`（10 行以下のヘッダおよび `§4(d)(1)` 共有ライブラリを含む）への顕著な Part I 通知を義務付け、正規 `GPL3-OC-1.0` URL を備えた自己完結型の `§2(b)` 変換を規定。
     - `MIT-OC-1.0`：Part I を欠くサブライセンスを禁止し、Part II に明示的・黙示的な特許許諾がないことを注記。`[YEAR]` / `[COPYRIGHT HOLDER]` の置換を案内。
     - `Apache2.0-OC-1.0`：`"Affiliate"` を `"Legal Entity"` と整合させ、Apache `§3` の特許訴訟による終了を回復不可として維持。`§4` の再ライセンスおよび `§4(d)` の `"do not pertain"` 削除を禁止。`§5` の個別契約／CLA によるインバウンド貢献を保護し、`§6.2` を特許許諾を行う Contributor と整合。
   - **第 7 条 一般条項**：独立の `"AS IS"` 免責、責任上限と存続条項、書面通知と SHA-256 検証、権利不放棄、英語原文優先、Version 1.0 厳格ロック、インバウンド貢献 DCO 文言、承認付き免除ガバナンス（指定ライセンサーまたは影響を受ける貢献者の 2/3 多数、それ以外は各自の持分のみ単独免除）、および `Anthropic`、`Claude`、`Claude Code` の記述的商標表示。
5. **TDM オプトアウト参考設定**
   - 本リポジトリは、`§4.2` の文書による留保宣言（EU Art. 3、英国 CDPA s.29A、シンガポール著作権法 s.244/s.187 等の放棄不能な法定例外を尊重）と以下を組み合わせた**デモンストレーション設定**を同梱しています：
     - [`public/robots.txt`](public/robots.txt)：`ClaudeBot`、`anthropic-ai`、`Claude-Web`、`Claude-SearchBot` を拒否し、通常の検索エンジンと `Claude-User` を許可（ユーザー主導の一時的推論セーフハーバーと整合）；
     - [`public/.well-known/tdmrep.json`](public/.well-known/tdmrep.json)：W3C TDMRep 留保宣言ファイル；
     - [`public/_headers`](public/_headers)：`TDM-Reservation: 1` および `TDM-Policy: https://license.foxdenlab.dev/licenses.json`。

---

## 使用方法

### 1. プロジェクトへの導入

必ず `merged/` 配下の完全統合ファイル（`clauses/` 単体は不可）をプロジェクトルートの `LICENSE` としてコピーしてください：
- **GPL3-OC-1.0**：[`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt)
- **LGPL3-OC-1.0**：[`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt)
- **MIT-OC-1.0**：[`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt)（Part II の `[YEAR]` と `[COPYRIGHT HOLDER]` を置換してください）
- **Apache2.0-OC-1.0**：[`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt)

ソースファイルには対応する SPDX ヘッダを記載してください：

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-Apache2.0-OpenClaude-1.0
```

> **導入時の衛生管理と法的注意事項：**
> - **完全な自社著作権の確保**：未改変の上流 GPLv3/LGPLv3 コードに `GPL3-OC-1.0` / `LGPL3-OC-1.0` を重ねて適用しないでください。下流当事者が GPLv3 Section 7 に基づき、当該第三者コードから Part I を適法に削除できます。
> - **メタデータと付録の競合回避**：`package.json`、`Cargo.toml`、`pyproject.toml` に `"MIT"`、`"Apache-2.0"`、`"GPL-3.0-only"`、`"LGPL-3.0-only"` と記載しないでください。また、Part II/III の無改変 FSF/ASF 付録をコピーしないでください。
> - **機械可読 TDM シグナルとの併用**：`LICENSE` 内の文章だけでは EU Art. 4(3) の機械可読オプトアウトとは認められません（例：*OLG Hamburg 5 U 104/24*）。ご自身のサイトに合わせて `robots.txt`、`.well-known/tdmrep.json`、`TDM-Reservation` ヘッダを設定してください。
> - **独立導入／共謀防止の注意**：単一プロジェクトによる単独導入は一般的に協調行為とは区別されますが、競合企業や業界団体が特定の競合他社に対して協調して主体限定条項を採用する場合、反トラスト法／共同ボイコット上の懸念が生じる可能性があります（例：Sherman Act §1、TFEU Art. 101）。
> - **法域ごとの差異**：執行可能性は法域によって大きく異なります（例：米国フェアユース `17 U.S.C. §107`、EU DSM Art. 3/4、英国 CDPA s.29A、日本著作権法第 30 条の 4、シンガポール著作権法 s.244/s.187、中国著作権法第 24 条）。

### 2. 成果物とポータルの再ビルド

```powershell
# メインビルダー：merged/、public/、licenses.json、SHA256SUMS.txt、src/generated/artifacts.json を再生成
node scripts/build-artifacts.mjs

# Astro サイト全体のビルド（先に build-artifacts.mjs を実行）
pnpm build

# PowerShell 代替スクリプト（merged/ のみ再生成）
pwsh -NoProfile -File scripts/build.ps1
```

---

## 本リポジトリ自身のライセンス構成

| パス | ライセンス |
| :--- | :--- |
| `src/`、`scripts/`、サイト設定および文書 | [MIT License](LICENSE)（`FoxDenLab Contributors`） |
| `base/` | 無改変の上流ライセンス原文（`GPL-3.0-only`、`LGPL-3.0-only`、`MIT`、`Apache-2.0`） |
| `clauses/`、`merged/` | Open Claude (`OC-1.0`) ライセンステキスト |
| `public/fonts/`、`public/notices/` | 各アセットに同梱された第三者フォント／アイコンの原ライセンス |

---

## 免責事項

- OC 変種は公式の GNU GPLv3、GNU LGPLv3、標準 MIT、または Apache License 2.0 ライセンスでは**なく**、FSF、MIT、ASF、または OSI との提携・推奨関係はありません。`"Anthropic"`、`"Claude"`、および `"Claude Code"` は Anthropic, PBC の商標であり、記述的参照のみを目的としています。
- 特定主体（Anthropic）および特定の AI 利用条件を課すため、これらの変種は OSI のオープンソース定義（**OSD #5 および #6**）を満たさず、**ソースコード公開型（source-available）／相互コピーレフト変種**として分類されます。
- 本テキストはコミュニティの参考資料として提供されており、正式な法的助言を構成するものでは**ありません**。
