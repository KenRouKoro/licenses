# Open Claude (OC) 라이쎈스 변형

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | 조선어 | [Русский](README.ru.md)

본 저장소는 **GNU GPLv3**, **GNU LGPLv3**, **MIT** 및 **Apache License 2.0**에 기초한 **Open Claude (OC-1.0)** 라이쎈스 변형과 `https://license.foxdenlab.dev`에 배포되는 정적 다언어 싸이트를 관리합니다.

[delip/declauded](https://github.com/delip/declauded)(`MITNC-1.0`)에서 착상을 얻어 OC 계열은 일방적 배제("No Claude")에서 **호상 대등 모형 공개(Reciprocal Model Disclosure)**로 전환합니다.

> **Anthropic의 본 작품 리용 자체를 금지하지 않습니다. 다만 Anthropic이 본 작품을 임의의 인공지능 모형의 학습, 세부조정, 정렬, 증류 또는 실행운영에 실질적으로 편입하는 경우, 해당 모형의 완전한 가중치, 구조 및 범용 하드웨어 추론 대면부를 추가 연구 제한이 없는 개방형 원천 / 카피레프트 라이쎈스로 대중에 공개하여야 합니다.**

---

## 라이쎈스 총람

| 라이쎈스 이름 | 략칭 | SPDX 식별자 | 적용 대상 | 완전통합본(바로 리용) | 독립 조항 조각(단독 LICENSE 리용 금지) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude 조항** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | 응용 프로그람, 도구 및 완전한 과제(강한 카피레프트) | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude 조항** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | 함수고, SDK 및 구성요소(비-Anthropic 리용자에게 LGPLv3 련결 자유 유지) | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude 조항** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | 일반 소프트웨어, 스크립트, 문서 및 자료묶음(비-Anthropic 리용자에게 MIT 허용성 유지) | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |
| **Apache 2.0 + Open Claude 조항** | `Apache2.0-OC-1.0` | `LicenseRef-Apache2.0-OpenClaude-1.0` | 기업용 소프트웨어, SDK, 개발틀 및 클라우드 원생 과제(비-Anthropic 리용자에게 Apache 2.0 허용성과 명시적 특허 허가 유지) | [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt) | [`clauses/OC-1.0-Apache2.0.txt`](clauses/OC-1.0-Apache2.0.txt) |

---

## 저장소 구조

```text
.
├── LICENSE                          # 싸이트 원천코드, 스크립트 및 문서용 MIT 라이쎈스(범위 안내 포함)
├── package.json                     # Astro 싸이트 및 산출물 빌드 스크립트("license": "MIT")
├── astro.config.mjs                 # Astro 정적 싸이트 설정
├── wrangler.jsonc                   # Cloudflare Workers 정적 자원 배포 설정
├── base/                            # 수정하지 않은 상류 기초 라이쎈스 원문(Verbatim copies)
│   ├── GPL-3.0.txt                  # GNU GPLv3 원문(SPDX: GPL-3.0-only)
│   ├── LGPL-3.0.txt                 # GNU LGPLv3 원문(SPDX: LGPL-3.0-only)
│   ├── MIT.txt                      # MIT License 본보기(SPDX: MIT)
│   └── Apache-2.0.txt               # Apache License 2.0 원문(SPDX: Apache-2.0)
├── clauses/                         # 독립 OC-1.0 추가 조항 조각(적용 시 merged/를 LICENSE로 리용)
│   ├── OC-1.0-GPL3.txt              # GPLv3용 OC 추가 조항
│   ├── OC-1.0-LGPL3.txt             # LGPLv3용 OC 추가 조항(§§1–6 우선 적용)
│   ├── OC-1.0-MIT.txt               # MIT용 OC 추가 조항(재허가 및 특허 고지)
│   └── OC-1.0-Apache2.0.txt         # Apache 2.0용 OC 추가 조항(§§1–5 우선 적용)
├── merged/                          # 완전통합된 독립 완제품 라이쎈스(LICENSE로 바로 복사)
│   ├── GPL3-OC-1.0.txt
│   ├── LGPL3-OC-1.0.txt
│   ├── MIT-OC-1.0.txt
│   └── Apache2.0-OC-1.0.txt
├── public/                          # 배포되는 정적 산출물 및 TDM 거부 시범 구성
│   ├── robots.txt                   # Anthropic 수집기 시범 차단(일반 검색기관 및 Claude-User 허용)
│   ├── _headers                     # Cloudflare 응답 머리말(TDM-Reservation: 1 및 TDM-Policy 포함)
│   ├── .well-known/tdmrep.json      # W3C TDMRep 유보 선언 화일
│   ├── licenses.json                # 기계 가독 목록(SPDX 3.0+ 기초 ID, SHA-256)
│   ├── SHA256SUMS.txt               # merged/, clauses/, base/ 검사합 명세서
│   ├── merged/, clauses/, base/     # scripts/build-artifacts.mjs로 동기 배포되는 사본
│   └── *-OC-1.0.txt                 # 뿌리등록부 직통련결 경로
├── scripts/
│   ├── build-artifacts.mjs          # 주 Node 빌더(merged/, public/, licenses.json, SHA256SUMS 생성)
│   └── build.ps1                    # merged/만 재생성하는 동등 PowerShell 빌더
├── src/                             # Astro 다언어 싸이트(zh, en, ja, ko, ko-kp, ru)
│   └── data/license-translations/   # 비구속적 참고 번역(법적 효력은 영문 원문 우선)
├── README.md
├── README.zh-CN.md
├── README.ja.md
├── README.ko.md
├── README.ko-KP.md
└── README.ru.md
```

---

## 핵심 조항 설계 특징(OC-1.0 개정판)

1. **적용 대상 주체(`Covered AI Party`)는 Anthropic 한정**
   - `Anthropic, PBC`(델라웨어 공익법인), 승계인, 인공지능 모형 자산 전부 또는 실질적 전부의 양수인 및 통일된 통제 기준(`≥50%` 의결권/지분, 수익적 소유, 또는 계약·거부권·수익/의결권 신탁을 통한 리사회 통제 — Apache 2.0의 `"Legal Entity"` 정의와 통일)하의 련관 단체를 포함합니다.
   - 직원, 계약자, 공급자 및 대리인은 Anthropic을 위하여 수행하는 업무 범위로 엄격히 한정됩니다. 수집기·처리흐름·모형과 같은 비인간 체계는 법인 정의에서 분리되며, 인수 이전에 제3자가 학습한 모형의 인수 후 운영도 포함됩니다.
2. **대응 모형 원천코드(`Corresponding Model Source`) 및 실질적 검증 가능성**
   - **구조**: 망 위상, 층 구조, 주의집중/MoE 경로배정, 초매개변수, 토큰분리기/어휘집/병합 규칙 및 전·후처리 원천코드.
   - **가중치**: 비암호화·비난독화 텐서로서 **양자화 이전 기본 정밀도**(례: BF16/FP16/FP32, 보유 시)와 **배포 검사점 정밀도**(양자화/역양자화 메타자료 포함)를 모두 제공.
   - **최소 추론 대면부**: 비공개 열쇠, 전용 칩 전용 번역기, NDA 또는 승인 관문 없이 **범용 상품화 하드웨어(CPU 또는 표준 CUDA/ROCm GPU)**에서 실행되는 개방형 원천 적재/추론 원천코드(중립적 기반체계의 일반적 람용 방지 규약 허용).
3. **계층형 유발 조건, 안전항 및 강행법 준수**
   - **판권/특허 라이쎈스 선결 조건**(비일시적 복제, 파생 작품, 학습/세부조정/정렬/증류/실행시 통합에의 실질적 편입 — 실질적 파생 자료묶음/출력 포함)과 **독립 계약 의무**를 구분합니다.
   - **공개 기한**: 최초 외부 제공일 또는 **영향을 받은 학습·세부조정·정렬·검사점 완료 후 30달력일** 가운데 이른 날까지 불변 공개 URL에 SHA-256 검사합과 함께 게시하여야 합니다.
   - **네 가지 안전항**:
     - *리용자 주도의 일시적 추론*(례: 일반 개발자가 저장·기록·학습 없이 Claude / Claude Code를 리용하는 경우);
     - *읽기 전용 기준시험 평가* 및 강행적 적법 리용자 례외(EU 소프트웨어 지침 2009/24/EC Art. 5(3) 및 Art. 8);
     - *학습 전 30일 이내에 영구 삭제된 수집 자료*;
     - *강행법 / 수출 통제 / 자료 보호 준수*(`§2.3` / LGPL3 `§2.4`): 발견 후 30일 이내에 검사점을 격리·삭제하고 준수 공지를 게시합니다.
4. **라이쎈스 정합성 확보 및 우회 방지 장치**
   - **`§2.2(c)` / `§3` 충돌 해소**: `§3`은 `§2.2(c)`(LGPL3 `§2.3(c)`)에 따른 공개를 명시적으로 례외 처리합니다. `MIT-OC-1.0`과 `Apache2.0-OC-1.0`은 `this License`, `MIT`, `Apache-2.0`, `OpenMDW-1.0`, `GPL-3.0-only`, `AGPL-3.0-only` 또는 OSI 승인 개방형 원천 라이쎈스를 허용합니다. `GPL3-OC-1.0`과 `LGPL3-OC-1.0`은 `this License`, `GPL3-OC-1.0`(LGPL3), `GPL-3.0-only`, `AGPL-3.0-only` 또는 `OpenMDW-1.0`(가중치/자료 한정, 구조/추론 원천코드는 렬거된 카피레프트 라이쎈스 병행)으로 제한하며, 모두 *선택한 라이쎈스 자체를 넘는 추가 제한*이 없어야 합니다.
   - **단계별 중지 및 부분 무효 분리 가능**: 비대상자의 첫 부주의 누락은 서면 통지 후 30일 이내 시정 시 자동 회복됩니다. 고의 제거 또는 적용 대상자의 미시정 중대 위반은 **장래효로 중지**됩니다(지연 공개 시에도 과거 침해 책임은 유지). `§6.2`는 `void ab initio`(소급 무효)를 대체하여 비핵심 조항의 최소 수정/분리를 적용하고, 핵심 `§2` 전체가 집행 불가로 판단될 때에만 장래효로 중지합니다.
   - **기초 라이쎈스별 맞춤 보강**:
     - `GPL3-OC-1.0`: GPLv3 `§§1`(System Libraries/도구), `7, 8, 9, 10, 11, 13, 14`를 우선 적용하면서 `§§3, 12, 15–17`을 명시적으로 보존하고, `"or any later version"` 및 판본 번호 생략 판올림을 차단합니다.
     - `LGPL3-OC-1.0`: LGPLv3 `§§1–6` 및 GPLv3 `§§1, 7–11, 13, 14`를 우선 적용하며, `§§3, 4, 5`(10줄 이하 머리글 및 `§4(d)(1)` 공유 함수고 포함)에 두드러진 Part I 고지를 의무화하고 정규 `GPL3-OC-1.0` URL이 포함된 자기완결적 `§2(b)` 전환을 규정합니다.
     - `MIT-OC-1.0`: Part I 없는 재허가를 금지하고 Part II에 명시적/묵시적 특허 허가가 없음을 명시하며, `[YEAR]` / `[COPYRIGHT HOLDER]` 교체를 안내합니다.
     - `Apache2.0-OC-1.0`: `"Affiliate"`를 `"Legal Entity"`와 통일하고 Apache `§3` 특허 소송 중지의 회복불가를 유지하며, `§4` 재허가 및 `§4(d)` `"do not pertain"` 삭제를 금지하고 `§5` 개별 계약/CLA 기여를 보호하며 `§6.2`를 특허 허가 기여자에 맞춥니다.
   - **제7조 일반 조항**: 독립적 `"AS IS"` 보증부인, 책임 제한 및 존속 조항, 서면 통지 및 SHA-256 검증, 권리 불포기, 영문 원문 우선, 1.0 판본 엄격 고정, 기여 DCO 문구, 면제 관리(지정 허가자 또는 영향받는 기여자 2/3 다수, 그 외에는 개별 지분만 단독 면제), 그리고 `Anthropic`, `Claude`, `Claude Code` 지시적 상표 고지.
5. **TDM 거부 시범 구성**
   - 본 저장소는 `§4.2`의 문서 유보 선언(EU Art. 3, 영국 CDPA s.29A, 싱가포르 판권법 s.244/s.187 등 포기 불가 법정 례외 존중)과 아래 구성을 결합한 **시범 구성**을 제공합니다.
     - [`public/robots.txt`](public/robots.txt): `ClaudeBot`, `anthropic-ai`, `Claude-Web`, `Claude-SearchBot`을 차단하고 일반 검색기관과 `Claude-User`를 허용(일시적 추론 안전항과 정렬);
     - [`public/.well-known/tdmrep.json`](public/.well-known/tdmrep.json): W3C TDMRep 유보 선언 화일;
     - [`public/_headers`](public/_headers): `TDM-Reservation: 1` 및 `TDM-Policy: https://license.foxdenlab.dev/licenses.json`.

---

## 리용 방법

### 1. 과제에 적용하기

반드시 `merged/` 아래의 완전통합 화일(`clauses/` 단독 리용 금지)을 과제 뿌리등록부의 `LICENSE`로 복사하십시오.
- **GPL3-OC-1.0**: [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt)
- **LGPL3-OC-1.0**: [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt)
- **MIT-OC-1.0**: [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt)(Part II의 `[YEAR]`와 `[COPYRIGHT HOLDER]` 교체)
- **Apache2.0-OC-1.0**: [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt)

원천코드 화일 머리글에는 해당하는 SPDX 식별자를 기재하십시오.

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-Apache2.0-OpenClaude-1.0
```

> **적용 시 위생 관리 및 법적 유의사항:**
> - **전체 권리 보유 확인**: 수정하지 않은 상류 GPLv3/LGPLv3 원천코드에 `GPL3-OC-1.0` / `LGPL3-OC-1.0`을 덧씌우지 마십시오. 하위 리용자가 GPLv3 Section 7에 따라 해당 제3자 원천코드의 Part I을 적법하게 제거할수 있습니다.
> - **메타자료 및 부록 충돌 방지**: `package.json`, `Cargo.toml`, `pyproject.toml`에 `"MIT"`, `"Apache-2.0"`, `"GPL-3.0-only"`, `"LGPL-3.0-only"`를 선언하지 마시고, Part II/III의 미수정 FSF/ASF 부록을 복사하지 마십시오.
> - **기계 가독 TDM 신호 병행**: `LICENSE` 내 문구만으로는 EU Art. 4(3)의 기계 가독 거부가 성립하지 않습니다(례: *OLG Hamburg 5 U 104/24*). 자체 싸이트에 맞게 `robots.txt`, `.well-known/tdmrep.json`, `TDM-Reservation` 머리말을 적용하십시오.
> - **독립 적용 / 담합 주의**: 단일 과제의 단독 적용은 통상 공동행위와 구별되나, 경쟁 기업이나 산업 협회가 단일 경쟁자를 겨냥해 특정 주체 조건을 공동으로 채택하는 경우 반독점/집단 거부 우려가 제기될수 있습니다(례: Sherman Act §1, TFEU Art. 101).
> - **관할별 집행력 차이**: 실제 집행 가능성은 관할권마다 크게 다릅니다(례: 미국 공정 리용 `17 U.S.C. §107`, EU DSM Art. 3/4, 영국 CDPA s.29A, 일본 판권법 제30조의4, 싱가포르 판권법 s.244/s.187, 중국 판권법 제24조).

### 2. 산출물 및 싸이트 재빌드

```powershell
# 주 빌더: merged/, public/, licenses.json, SHA256SUMS.txt, src/generated/artifacts.json 재생성
node scripts/build-artifacts.mjs

# 전체 Astro 싸이트 빌드(build-artifacts.mjs 자동 선행)
pnpm build

# PowerShell 대안(merged/만 재생성)
pwsh -NoProfile -File scripts/build.ps1
```

---

## 저장소 자체 라이쎈스 안내

| 경로 | 라이쎈스 |
| :--- | :--- |
| `src/`, `scripts/`, 싸이트 설정 및 문서 | [MIT License](LICENSE)(`FoxDenLab Contributors`) |
| `base/` | 수정하지 않은 상류 공식 라이쎈스 원문(`GPL-3.0-only`, `LGPL-3.0-only`, `MIT`, `Apache-2.0`) |
| `clauses/`, `merged/` | Open Claude (`OC-1.0`) 라이쎈스 본문 |
| `public/fonts/`, `public/notices/` | 각 자산과 함께 제공되는 제3자 서체/그림표식 원 라이쎈스 |

---

## 면책 사항

- OC 변형은 공식 GNU GPLv3, GNU LGPLv3, 표준 MIT 또는 Apache License 2.0 라이쎈스가 **아니며**, FSF, MIT, ASF 또는 OSI와 련관되거나 지지를 받지 않았습니다. `"Anthropic"`, `"Claude"`, `"Claude Code"`는 Anthropic, PBC의 상표이며 지시적 참조 목적으로만 사용됩니다.
- 특정 주체(Anthropic) 및 특정 AI 리용 조건을 부과하므로, 본 변형은 OSI의 개방형 원천 정의(**OSD #5 및 #6**)를 충족하지 않으며 **원천코드 가용 / 대등 카피레프트 변형**으로 분류됩니다.
- 본 본문은 공동체 참고용으로 제공되며 공식 법적 자문을 구성하지 **않습니다**.
