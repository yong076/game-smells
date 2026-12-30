# Game Smells — 게임 디자인 패턴 & 게임 냄새 도감

**코드에 Refactoring.Guru(코드 냄새 & 디자인 패턴)가 있다면, 게임에는 Game Smells가 있습니다.**

20가지 핵심 게임 재미 메카닉과 이를 망치는 20가지 안티패턴(**게임 냄새 · Game Smells**)을 정리한 **인터랙티브 웹 도감**, **AI 코딩 에이전트 스킬(`SKILL.md`)**, 그리고 게임 저장소를 바로 검사하는 **무의존성 코드 감사 CLI**입니다.

**Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**에서 그대로 설치해 쓸 수 있습니다.

[English README](README.md) · [SKILL.md](skills/game-smells/SKILL.md) · [20대 패턴 JSON](skills/game-smells/references/catalog.json)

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
node skills/game-smells/scripts/audit-game.mjs --self-test
```

## 인터랙티브 도감 & 스킬 배포 사이트 실행 (`site/`)

20개 메카닉 전부 **브라우저에서 직접 조작해 보는 미니 실습 랩**과 **`정상 패턴 vs 게임 냄새(안티패턴)` 실시간 비교 토글**, 엔진별 코드 레시피(Godot / Unity / TypeScript), 원클릭 스킬 설치 가이드를 제공합니다.

```bash
cd site && pnpm install && pnpm dev
```

## 출처 및 라이선스

- 20가지 핵심 메카닉 프레임워크 영감: **Gogna ([@gognaa](https://x.com/gognaa/status/2137959034422776174))**
- 게임 냄새(안티패턴) 분류, 인터랙티브 실습 랩, 엔진별 레시피 및 자동 감사 CLI 제작: **Trappist (`yong076`)**
- [MIT License](LICENSE)
