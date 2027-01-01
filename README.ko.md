# Game Smells — 게임 디자인 패턴 & 게임 냄새 도감

**코드에 Refactoring.Guru(코드 냄새 & 디자인 패턴)가 있다면, 게임에는 Game Smells가 있습니다.**

31가지 게임 재미·리텐션 메카닉과 이를 망치는 31가지 안티패턴(**게임 냄새 · Game Smells**)을 정리한 **인터랙티브 웹 도감**, **AI 코딩 에이전트 스킬(`SKILL.md`)**, 그리고 게임 저장소를 바로 검사하는 **무의존성 코드 감사 CLI**입니다.

**Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**에서 그대로 설치해 쓸 수 있습니다.

[English README](README.md) · [SKILL.md](skills/game-smells/SKILL.md) · [31가지 패턴 JSON](skills/game-smells/references/catalog.json)

---

## 스킬 설치

```bash
# skills CLI 지원 에이전트 공통
npx skills add yong076/game-smells

# 또는 로컬 일괄 설치 (Claude / Codex / Antigravity / Cursor 자동 감지)
git clone https://github.com/yong076/game-smells
cd game-smells && ./install.sh --all
```

## 게임 코드베이스 감사 실행 (Node 18+, 의존성 0)

Godot(GDScript), Unity(C#), Web(TS/JS), Flutter/Dart, Rust 게임 저장소를 스캔해 장르별 핵심 메카닉 커버리지와 잠재적인 게임 냄새(`file:line` 근거 + 수정 AI 프롬프트)를 즉시 출력합니다.

```bash
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --format md
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --genre puzzle --format json
node skills/game-smells/scripts/audit-game.mjs /path/to/your-game --genre casual   # 라이브·방치형·펫 게임
node skills/game-smells/scripts/audit-game.mjs --self-test
```

## 31가지 메카닉과 게임 냄새

| # | 패턴 | 게임 냄새 |
|---:|---|---|
| 1 | 리스크와 보상 | 무의미한 안전 경로 |
| 2 | 한 번만 더 (욕심 베팅) | 자동 정산된 긴장감 |
| 3 | 콤보 미터 | 단타 무한 콤보 |
| 4 | 퍼펙트 타이밍 | 보이지 않는 판정 |
| 5 | 셋 중 하나 선택 | 답정너 선택지 |
| 6 | 시너지 (곱연산 폭발) | 재미가 거세된 밸런스 |
| 7 | 상성 순환 (하드 카운터) | 상성 즉사전 |
| 8 | 하나의 자원, 두 가지 쓰임 | 숨어서 회복하기 |
| 9 | 예고된 위험 (전조 설계) | 예고 없는 억까 |
| 10 | 파워 스파이크 (역전 폭주) | 상시 무적 피로 |
| 11 | 역전의 기회 (컴백 보정) | 몰래 브레이크 밟기 |
| 12 | 좁혀지는 안전 구역 | 플레이어보다 빠른 자기장 |
| 13 | 아, 진짜 아깝다 (니어 미스) | 조작된 아까움 |
| 14 | 1초 미만 즉시 재도전 | 재도전 메뉴 지옥 |
| 15 | 뜻밖의 대박 보상 | 빈 상자 · 사행성 함정 |
| 16 | 내 고스트와 경주하기 | 벽 느끼는 세계 기록 |
| 17 | 숨겨진 지름길 | 개발자만 아는 지름길 |
| 18 | 긴장과 이완 (페이싱 곡선) | 쉼 없는 소음 |
| 19 | 세계를 여는 도구 (메트로배니아) | 1회용 녹슨 열쇠 |
| 20 | 충돌하는 시스템 (창발성) | 창의성 차단 벽 |
| 21 | 연승 보너스 | 연승 없이는 못 깨는 난이도 |
| 22 | 아쉬울 때 멈추기 (하트 제한) · 선택형 | 첫 플레이부터 막힌 문 |
| 23 | 다녀오면 완성 (실시간 작업) | 늦으면 벌주기 |
| 24 | 매일 이어가기 (연속 기록) | 하루 만에 0으로 |
| 25 | 복수전 · 선택형 | 회복할 수 없는 약탈 |
| 26 | 도감의 빈칸 | 채울 수 없는 마지막 한 칸 |
| 27 | 내일이면 바뀌는 상점 · 선택형 | 가짜 카운트다운 |
| 28 | 유리 너머 보상 (시즌 패스) · 선택형 | 보상 없는 무료 트랙 |
| 29 | 팀을 위한 한 판 | 불참자 공개 명단 |
| 30 | 바로 위의 이름 | 10위까지만 보이는 벽 |
| 31 | 나를 기다리는 펫 | 방치하면 죽는 펫 |

**선택형** 패턴은 스캐너가 발견하면 알려 주지만, 추가하라고 추천하지는 않습니다. `#21`–`#31`의 수치 중 원본 카드에 나온 것과 우리가 제안하는 기본값은 카탈로그에 구분해 두었습니다.

### 다크 패턴 없는 리텐션

`#21`–`#31`은 다시 찾아올 이유를 만드는 패턴이라 항목마다 **다크 패턴 방지 원칙**이 붙어 있습니다. 시간과 확률은 사실대로 보여주고, 게임이 만든 압박을 돈으로 풀게 하지 않으며, 자리를 비웠다고 벌주지 않고, 죄책감을 자극하는 알림을 보내지 않습니다.

## 인터랙티브 도감 & 스킬 배포 사이트 실행 (`site/`)

31개 메카닉 모두에 **브라우저에서 직접 조작해 보는 미니 실습 랩**과 **`정상 패턴 vs 게임 냄새(안티패턴)` 실시간 비교 토글**, 엔진별 코드 레시피(Godot / Unity / TypeScript), 원클릭 스킬 설치 가이드를 제공합니다.

```bash
cd site && pnpm install && pnpm dev
```

## 출처 및 라이선스

- 핵심 메카닉 20가지(`#1`–`#20`) 프레임워크 영감: **Gogna ([@gognaa](https://x.com/gognaa/status/2137959034422776174))**
- 리텐션·소셜 전술(`#21`–`#31`과 기존 항목 8개에 더한 변형 9가지) 영감: **Jacob Rodri ([@jacobrodri_](https://x.com/jacobrodri_/status/2138278370404094235))** — 설명, 레시피, 방지 원칙은 직접 작성했습니다.
- 게임 냄새(안티패턴) 분류, 인터랙티브 실습 랩, 엔진별 레시피 및 자동 감사 CLI 제작: **Trappist (`yong076`)**
- [MIT License](LICENSE)
