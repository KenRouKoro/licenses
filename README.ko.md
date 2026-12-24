# Open Claude (OC) 라이선스 변종

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | 한국어 | [조선어](README.ko-KP.md) | [Русский](README.ru.md)

이 저장소는 **GNU GPLv3**, **GNU LGPLv3**, **MIT** 및 **Apache License 2.0**을 기반으로 구축된 **Open Claude (OC-1.0)** 라이선스 변종과 `https://license.foxdenlab.dev`에 배포되는 정적 다국어 포털을 관리합니다.

[delip/declauded](https://github.com/delip/declauded)(`MITNC-1.0`)에서 착안하여, OC 계열은 일률적 배제("No Claude")에서 **상호 모델 공개(Reciprocal Model Disclosure)**로 전환합니다.

> **Anthropic의 본 저작물 사용 자체를 금지하지는 않습니다. 대신 Anthropic이 본 저작물을 AI 모델의 학습, 미세 조정, 정렬, 증류 또는 운영상 구동에 실질적으로 편입하는 경우, 해당 모델의 전체 가중치, 아키텍처 및 범용 하드웨어 추론 인터페이스를 추가 연구 제한이 없는 오픈/카피레프트 라이선스로 대중에게 공개해야 합니다.**

---

## 라이선스 개요

| 라이선스 이름 | 약칭 | SPDX 식별자 | 적용 대상 | 완전 병합본(바로 사용) | 독립 조항 조각(단독 LICENSE 사용 금지) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPLv3 + Open Claude 조항** | `GPL3-OC-1.0` | `LicenseRef-GPL3-OpenClaude-1.0` | 애플리케이션, 도구 및 전체 프로젝트(강한 카피레프트) | [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt) | [`clauses/OC-1.0-GPL3.txt`](clauses/OC-1.0-GPL3.txt) |
| **LGPLv3 + Open Claude 조항** | `LGPL3-OC-1.0` | `LicenseRef-LGPL3-OpenClaude-1.0` | 라이브러리, SDK 및 컴포넌트(비 Anthropic 사용자에게 LGPLv3 링크 자유 유지) | [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt) | [`clauses/OC-1.0-LGPL3.txt`](clauses/OC-1.0-LGPL3.txt) |
| **MIT + Open Claude 조항** | `MIT-OC-1.0` | `LicenseRef-MIT-OpenClaude-1.0` | 범용 소프트웨어, 스크립트, 문서 및 데이터세트(비 Anthropic 사용자에게 MIT 허용성 유지) | [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt) | [`clauses/OC-1.0-MIT.txt`](clauses/OC-1.0-MIT.txt) |
| **Apache 2.0 + Open Claude 조항** | `Apache2.0-OC-1.0` | `LicenseRef-Apache2.0-OpenClaude-1.0` | 엔터프라이즈 소프트웨어, SDK, 프레임워크 및 클라우드 네이티브 프로젝트(비 Anthropic 사용자에게 Apache 2.0 허용성과 명시적 특허 허여 유지) | [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt) | [`clauses/OC-1.0-Apache2.0.txt`](clauses/OC-1.0-Apache2.0.txt) |

---

## 저장소 구조

```text
.
├── LICENSE                          # 포털 코드, 스크립트 및 문서용 MIT 라이선스(범위 안내 포함)
├── package.json                     # Astro 포털 및 산출물 빌드 스크립트("license": "MIT")
├── astro.config.mjs                 # Astro 정적 사이트 설정
├── wrangler.jsonc                   # Cloudflare Workers Static Assets 배포 설정
├── base/                            # 수정되지 않은 상위 기반 라이선스 원문(Verbatim copies)
│   ├── GPL-3.0.txt                  # GNU GPLv3 원문(SPDX: GPL-3.0-only)
│   ├── LGPL-3.0.txt                 # GNU LGPLv3 원문(SPDX: LGPL-3.0-only)
│   ├── MIT.txt                      # MIT License 템플릿(SPDX: MIT)
│   └── Apache-2.0.txt               # Apache License 2.0 원문(SPDX: Apache-2.0)
├── clauses/                         # 독립 OC-1.0 추가 조항 조각(도입 시 merged/를 LICENSE로 사용)
│   ├── OC-1.0-GPL3.txt              # GPLv3용 OC 추가 조항
│   ├── OC-1.0-LGPL3.txt             # LGPLv3용 OC 추가 조항(§§1–6 우선 적용)
│   ├── OC-1.0-MIT.txt               # MIT용 OC 추가 조항(서브라이선스 및 특허 고지)
│   └── OC-1.0-Apache2.0.txt         # Apache 2.0용 OC 추가 조항(§§1–5 우선 적용)
├── merged/                          # 완전 병합된 독립 완제품 라이선스(LICENSE로 바로 복사)
│   ├── GPL3-OC-1.0.txt
│   ├── LGPL3-OC-1.0.txt
│   ├── MIT-OC-1.0.txt
│   └── Apache2.0-OC-1.0.txt
├── public/                          # 배포되는 정적 산출물 및 TDM 거부 시범 설정
│   ├── robots.txt                   # Anthropic 크롤러 시범 차단(일반 검색 엔진 및 Claude-User 허용)
│   ├── _headers                     # Cloudflare 응답 헤더(TDM-Reservation: 1 및 TDM-Policy 포함)
│   ├── .well-known/tdmrep.json      # W3C TDMRep 유보 선언 파일
│   ├── licenses.json                # 기계 판독 가능 카탈로그(SPDX 3.0+ 기반 ID, SHA-256)
│   ├── SHA256SUMS.txt               # merged/, clauses/, base/ 체크섬 목록
│   ├── merged/, clauses/, base/     # scripts/build-artifacts.mjs로 동기 배포되는 사본
│   └── *-OC-1.0.txt                 # 루트 바로가기 엔드포인트
├── scripts/
│   ├── build-artifacts.mjs          # 기본 Node 빌더(merged/, public/, licenses.json, SHA256SUMS 생성)
│   └── build.ps1                    # merged/만 재생성하는 동등 PowerShell 빌더
├── src/                             # Astro 다국어 포털(zh, en, ja, ko, ko-kp, ru)
│   └── data/license-translations/   # 비구속적 참고 번역(법적 효력은 영문 원문 우선)
├── README.md
├── README.zh-CN.md
├── README.ja.md
├── README.ko.md
├── README.ko-KP.md
└── README.ru.md
```

---

## 핵심 설계 포인트(OC-1.0 개정판)

1. **적용 대상 주체(`Covered AI Party`)는 Anthropic으로 한정**
   - `Anthropic, PBC`(델라웨어 공익법인), 승계인, AI 모델 자산 전부 또는 실질적 전부의 인수인 및 통일된 지배 기준(`≥50%` 의결권/지분, 수익적 소유, 또는 계약·거부권·수익/의결권 신탁을 통한 이사회 지배 — Apache 2.0의 `"Legal Entity"` 정의와 정렬) 하의 계열사를 포함합니다.
   - 직원, 계약자, 벤더 및 대리인은 Anthropic을 위해 수행하는 활동 범위로 엄격히 한정됩니다. 크롤러·파이프라인·모델 같은 비인간 시스템은 법인 정의에서 분리되며, 인수 이전에 제3자가 학습한 모델의 인수 후 운영도 포함합니다.
2. **대응 모델 소스(`Corresponding Model Source`) 및 실질적 검증 가능성**
   - **아키텍처**: 토폴로지, 계층 구조, 어텐션/MoE 라우팅, 하이퍼파라미터, 토크나이저/어휘 사전/병합 규칙 및 전·후처리 코드.
   - **가중치**: 비암호화·비난독화 텐서로서 **양자화 이전 마스터 정밀도**(예: BF16/FP16/FP32, 보유 시)와 **배포 체크포인트 정밀도**(양자화/역양자화 메타데이터 포함) 모두 제공.
   - **최소 추론 인터페이스**: 독점 키, 전용 칩 전용 컴파일러, NDA 또는 승인 게이트 없이 **범용 상품화 하드웨어(CPU 또는 표준 CUDA/ROCm GPU)**에서 실행되는 오픈소스 로딩/추론 코드(중립적 플랫폼의 일반적 남용 방지 약관 허용).
3. **계층형 발동 조건, 세이프 하버 및 법령 준수**
   - **저작권/특허 라이선스 선결 조건**(비일시적 복제, 2차적저작물, 학습/미세 조정/정렬/증류/런타임 통합에의 실질적 편입 — 실질적 파생 데이터세트/출력 포함)과 **독립 계약 의무**를 구분합니다.
   - **공개 기한**: 최초 외부 제공일 또는 **영향을 받은 학습·미세 조정·정렬·체크포인트 완료 후 역일 기준 30일** 중 더 이른 날짜까지 불변 공개 URL에 SHA-256 체크섬과 함께 게시해야 합니다.
   - **4대 세이프 하버**:
     - *사용자 주도의 일시적 추론*(예: 일반 개발자가 저장·로깅·학습 없이 Claude / Claude Code를 사용하는 경우);
     - *읽기 전용 벤치마크 평가* 및 강행적 적법 사용자 예외(EU 소프트웨어 지침 2009/24/EC Art. 5(3) 및 Art. 8);
     - *학습 전 30일 이내에 영구 삭제된 크롤링 데이터*;
     - *강행법규 / 수출 통제 / 데이터 보호 준수*(`§2.3` / LGPL3 `§2.4`): 발견 후 30일 이내에 체크포인트를 격리·삭제하고 준수 공지를 게시합니다.
4. **라이선스 정합성 확보 및 우회 방지 장치**
   - **`§2.2(c)` / `§3` 충돌 해소**: `§3`은 `§2.2(c)`(LGPL3 `§2.3(c)`)에 따른 공개를 명시적으로 예외 처리합니다. `MIT-OC-1.0`과 `Apache2.0-OC-1.0`은 `this License`, `MIT`, `Apache-2.0`, `OpenMDW-1.0`, `GPL-3.0-only`, `AGPL-3.0-only` 또는 OSI 승인 오픈소스 라이선스를 허용합니다. `GPL3-OC-1.0`과 `LGPL3-OC-1.0`은 `this License`, `GPL3-OC-1.0`(LGPL3), `GPL-3.0-only`, `AGPL-3.0-only` 또는 `OpenMDW-1.0`(가중치/데이터 한정, 아키텍처/추론 코드는 열거된 카피레프트 라이선스 병행)으로 제한하며, 모두 *선택한 라이선스 자체를 넘는 추가 제한*이 없어야 합니다.
   - **단계적 종료 및 부분 무효 분리 가능**: 비대상자의 첫 부주의 누락은 서면 통지 후 30일 이내 치유 시 자동 회복됩니다. 고의 제거 또는 적용 대상자의 미치유 중대 위반은 **장래효로 종료**됩니다(지연 공개 시에도 과거 침해 책임은 유지). `§6.2`는 `void ab initio`(소급 무효)를 대체하여 비핵심 조항의 최소 수정/분리를 적용하고, 핵심 `§2` 전체가 집행 불가로 판단될 때에만 장래효로 종료합니다.
   - **기반 라이선스별 맞춤 패치**:
     - `GPL3-OC-1.0`: GPLv3 `§§1`(System Libraries/도구), `7, 8, 9, 10, 11, 13, 14`를 우선 적용하면서 `§§3, 12, 15–17`을 명시적으로 보존하고, `"or any later version"` 및 버전 번호 생략 업그레이드를 차단합니다.
     - `LGPL3-OC-1.0`: LGPLv3 `§§1–6` 및 GPLv3 `§§1, 7–11, 13, 14`를 우선 적용하며, `§§3, 4, 5`(10줄 이하 헤더 및 `§4(d)(1)` 공유 라이브러리 포함)에 눈에 띄는 Part I 고지를 의무화하고 정규 `GPL3-OC-1.0` URL이 포함된 자기완결적 `§2(b)` 전환을 규정합니다.
     - `MIT-OC-1.0`: Part I 없는 서브라이선스를 금지하고 Part II에 명시적/묵시적 특허 허여가 없음을 명시하며, `[YEAR]` / `[COPYRIGHT HOLDER]` 교체를 안내합니다.
     - `Apache2.0-OC-1.0`: `"Affiliate"`를 `"Legal Entity"`와 통일하고 Apache `§3` 특허 소송 종료의 회복 불가를 유지하며, `§4` 재라이선스 및 `§4(d)` `"do not pertain"` 삭제를 금지하고 `§5` 개별 계약/CLA 인바운드 기여를 보호하며 `§6.2`를 특허 허여 기여자에 맞춥니다.
   - **제7조 일반 조항**: 독립적 `"AS IS"` 면책, 책임 제한 및 존속 조항, 서면 통지 및 SHA-256 검증, 권리 불포기, 영문 원문 우선, 1.0 버전 엄격 고정, 인바운드 기여 DCO 문구, 면제 거버넌스(지정 라이선서 또는 영향받는 기여자 2/3 다수, 그 외에는 개별 지분만 단독 면제), 그리고 `Anthropic`, `Claude`, `Claude Code` 지시적 상표 고지.
5. **TDM Opt-Out 시범 설정**
   - 본 저장소는 `§4.2`의 문서 유보 선언(EU Art. 3, 영국 CDPA s.29A, 싱가포르 저작권법 s.244/s.187 등 포기 불가 법정 예외 존중)과 아래 구성을 결합한 **데모 구성**을 제공합니다.
     - [`public/robots.txt`](public/robots.txt): `ClaudeBot`, `anthropic-ai`, `Claude-Web`, `Claude-SearchBot`을 차단하고 일반 검색 엔진과 `Claude-User`를 허용(일시적 추론 세이프 하버와 정렬);
     - [`public/.well-known/tdmrep.json`](public/.well-known/tdmrep.json): W3C TDMRep 유보 선언 파일;
     - [`public/_headers`](public/_headers): `TDM-Reservation: 1` 및 `TDM-Policy: https://license.foxdenlab.dev/licenses.json`.

---

## 사용 방법

### 1. 프로젝트에 도입하기

반드시 `merged/` 아래의 완전 병합 파일(`clauses/` 단독 사용 금지)을 프로젝트 루트의 `LICENSE`로 복사하세요.
- **GPL3-OC-1.0**: [`merged/GPL3-OC-1.0.txt`](merged/GPL3-OC-1.0.txt)
- **LGPL3-OC-1.0**: [`merged/LGPL3-OC-1.0.txt`](merged/LGPL3-OC-1.0.txt)
- **MIT-OC-1.0**: [`merged/MIT-OC-1.0.txt`](merged/MIT-OC-1.0.txt)(Part II의 `[YEAR]`와 `[COPYRIGHT HOLDER]` 교체)
- **Apache2.0-OC-1.0**: [`merged/Apache2.0-OC-1.0.txt`](merged/Apache2.0-OC-1.0.txt)

소스 파일 상단에는 해당하는 SPDX 식별자를 기재하세요.

```text
SPDX-License-Identifier: LicenseRef-GPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-LGPL3-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-MIT-OpenClaude-1.0
SPDX-License-Identifier: LicenseRef-Apache2.0-OpenClaude-1.0
```

> **도입 시 위생 관리 및 법적 유의사항:**
> - **전체 권리 보유 확인**: 수정되지 않은 상위 GPLv3/LGPLv3 코드에 `GPL3-OC-1.0` / `LGPL3-OC-1.0`을 덧씌우지 마세요. 하위 이용자가 GPLv3 Section 7에 따라 해당 제3자 코드의 Part I을 적법하게 제거할 수 있습니다.
> - **메타데이터 및 부록 충돌 방지**: `package.json`, `Cargo.toml`, `pyproject.toml`에 `"MIT"`, `"Apache-2.0"`, `"GPL-3.0-only"`, `"LGPL-3.0-only"`를 선언하지 마시고, Part II/III의 미수정 FSF/ASF 부록을 복사하지 마세요.
> - **기계 판독 가능 TDM 신호 병행**: `LICENSE` 내 문구만으로는 EU Art. 4(3)의 기계 판독 가능 Opt-Out이 성립하지 않습니다(예: *OLG Hamburg 5 U 104/24*). 자체 사이트에 맞게 `robots.txt`, `.well-known/tdmrep.json`, `TDM-Reservation` 헤더를 적용하세요.
> - **독립 도입 / 담합 주의**: 단일 프로젝트의 단독 도입은 통상 공동행위와 구별되나, 경쟁 기업이나 산업 협회가 단일 경쟁사를 겨냥해 특정 주체 조건을 공동으로 채택하는 경우 반독점/집단 보이콧 우려가 제기될 수 있습니다(예: Sherman Act §1, TFEU Art. 101).
> - **관할별 집행력 차이**: 실제 집행 가능성은 관할권마다 크게 다릅니다(예: 미국 공정 이용 `17 U.S.C. §107`, EU DSM Art. 3/4, 영국 CDPA s.29A, 일본 저작권법 제30조의4, 싱가포르 저작권법 s.244/s.187, 중국 저작권법 제24조).

### 2. 산출물 및 포털 재빌드

```powershell
# 기본 빌더: merged/, public/, licenses.json, SHA256SUMS.txt, src/generated/artifacts.json 재생성
node scripts/build-artifacts.mjs

# 전체 Astro 사이트 빌드(build-artifacts.mjs 자동 선행)
pnpm build

# PowerShell 대안(merged/만 재생성)
pwsh -NoProfile -File scripts/build.ps1
```

---

## 저장소 자체 라이선스 안내

| 경로 | 라이선스 |
| :--- | :--- |
| `src/`, `scripts/`, 사이트 설정 및 문서 | [MIT License](LICENSE)(`FoxDenLab Contributors`) |
| `base/` | 수정되지 않은 상위 공식 라이선스 원문(`GPL-3.0-only`, `LGPL-3.0-only`, `MIT`, `Apache-2.0`) |
| `clauses/`, `merged/` | Open Claude (`OC-1.0`) 라이선스 텍스트 |
| `public/fonts/`, `public/notices/` | 각 자산과 함께 제공되는 제3자 글꼴/아이콘 원 라이선스 |

---

## 면책 조항

- OC 변종은 공식 GNU GPLv3, GNU LGPLv3, 표준 MIT 또는 Apache License 2.0 라이선스가 **아니며**, FSF, MIT, ASF 또는 OSI와 제휴하거나 보증을 받지 않았습니다. `"Anthropic"`, `"Claude"`, `"Claude Code"`는 Anthropic, PBC의 상표이며 지시적 참조 목적으로만 사용됩니다.
- 특정 주체(Anthropic) 및 특정 AI 이용 조건을 부과하므로, 이 변종들은 OSI의 오픈 소스 정의(**OSD #5 및 #6**)를 충족하지 않으며 **소스 공개형(source-available) / 상호 카피레프트 변종**으로 분류됩니다.
- 본 문구는 커뮤니티 참고용으로 제공되며 공식 법률 자문을 구성하지 **않습니다**.
