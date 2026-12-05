# UI acceptance

Requirements and observed evidence for the scope in [BRIEF](BRIEF.md) and rules in [SYSTEM](SYSTEM.md).

## Required states

- Configurator: new installation and update scenarios; each of five runners on PowerShell and Bash; preset, mode, client and module combinations; validation errors block command output; warnings and notes stay visible.
- Result tabs: commands, `settings.json`, file tree.
- Share link: opening a link restores the configuration and lands on the configurator.
- Themes: light and dark; languages: English and Russian.
- Viewports: 375px phone, 1440px desktop.

## Evidence — 2026-10-30, local Vite dev server in the Claude desktop browser pane

| Check | Result |
| --- | --- |
| Hero, install guide, configurator, commands, features, reference, FAQ, footer at 1440×900 (Russian, light) | Rendered; fixed during review: hero grid overflow, JSON in hero terminal collapsed to one line, inline-code styles leaking into code blocks, horizontal page shift caused by the hero background, clipped runner labels |
| Configurator interactions: team preset, Docker runner, Web Design module, Files tab | Commands, Docker setup and tree (104 files, `.claude/settings.json` for team) as expected |
| Update scenario via share link (`python -m`, Bash, English, Context7 + Strix) | Upgrade step plus minimal preview/apply commands; no issues |
| Dark theme and English | Rendered with correct contrast for language toggle, terminal and panels |
| 375×812 phone | No element overflows the viewport; menu button, two-column clients, sticky "See the generated commands" link |
| Browser console | No errors |
| Automated: `npm run check` | ESLint clean; 67 Vitest tests (unit, Bash and Windows PowerShell 5.1 quoting, 21 previews and 8 applies through the real AI-KIT 1.4.5 installer); production build succeeds |
| GitHub Actions run 41102098679 (ubuntu-latest) | Lint, all tests including upstream installer and Bash/pwsh quoting, Pages build and deploy succeeded |
| Deployed <https://tigusigalpa.github.io/ai-kit-docs/> | HTTP 200; canonical URL and `/ai-kit-docs/` asset paths correct; bundled fonts load; a share link restores the configuration and scrolls to the configurator |

## Evidence — 2026-10-30, AI-KIT 1.4.6 update, local `vite preview` of the production build in the Claude desktop browser pane

The Vite dev server could not re-optimize dependencies inside the Dropbox folder (`EBUSY` on `node_modules/.vite`), so the built `dist/` was checked instead.

| Check | Result |
| --- | --- |
| Configurator group 04, Docker cleanup control (English, 800px pane) | Default (maximum) / maximum / keep-cache; hint follows the choice; keep-cache adds `--docker-cleanup keep-cache` to preview and apply; `settings.json` shows `docker_cleanup` after `conventions` |
| Docker runner with keep-cache, then default | Error blocks commands and the control gets the error border; with the default an info note explains image 1.4.5; commands keep `tigusigalpa/ai-kit:1.4.5` |
| More commands, doctor with `--fix` (Russian; `aikit` and Docker runners) | Two steps: `doctor . --fix` preview and `--fix --apply`; Docker uses `install /workspace` read-only preview and `doctor /workspace --fix` writable, with notes |
| Reference, release chip and note, guide links (Russian) | 24 / 24 flags including `--docker-cleanup`; chip "v1.4.6 релиз на GitHub 2026-10-30 · Docker-образ 1.4.5"; links open `docs/guide/` at `v1.4.6` |
| 375×812 phone, update scenario via share link with `cleanup=keep-cache` | Control wraps to two rows inside the card; page scroll width equals the viewport; commands `aikit install . --docker-cleanup keep-cache` |
| Browser console | No errors on the production build |
| Automated: `npm run check` | ESLint clean; 75 Vitest tests (21 previews, 8 applies, flag/`--help` comparison and `doctor --fix` behavior through the real AI-KIT 1.4.6 checkout); production build succeeds |

Not re-checked in this update: dark theme, screenshots of every state (the pane was hidden, so most checks read the DOM), GitHub Actions and the deployed site.

## Evidence — 2026-10-31, AI-KIT 1.5.0 update

Required states added by this update:

- Update scenario, Advanced group: `--allow-downgrade` is offered only there, off by default, with a warning issue when on; it reaches preview and apply and appears in a share link only when set.
- More commands: `mcp report` (Docker: read-only mount) and `flags` with and without `--output` (Docker: writable mount, path under `/workspace`), notes in English and Russian; doctor notes mention the upgrade hints and the downgrade refusal.
- Docker runner with image 1.5.0: `--docker-cleanup` is accepted and `doctor --fix` uses the preview plus `--fix --apply`; no image-version notes appear.
- Reference: 25 / 25 flags including `--allow-downgrade`, and the `installer-flags.json` note and link.

| Check | Result |
| --- | --- |
| Automated: `npm run check` | ESLint clean; 86 Vitest tests (21 previews, 8 applies, flag comparison with `--help` and `installer-flags.json`, `aikit flags`, `aikit mcp report`, `doctor --fix` and the downgrade guard through the real AI-KIT 1.5.0 release commit); production build succeeds |

Not checked in this update: rendering of the states above in a browser (light/dark, English/Russian, 375px phone), GitHub Actions and the deployed site.

## Evidence — 2026-10-31, AI-KIT 1.6.0 update

Required states added by this update:

- Clients: 12 chips with `devin` as Devin (Windsurf) and `windsurf` as "Windsurf (legacy)"; "All 11" selects the current clients only; selecting both shows the migration note with `aikit adapters retire . --agent windsurf`, `windsurf` alone shows the legacy note.
- Modules: `--with-uuid` and `--with-claude-github` (Claude Code badge; warning without Claude); owner conventions text no longer mentions UUIDs; chat language placeholder and hint say English by default, saved language on update.
- `settings.json` tab: `uuid` and `claude_github` directly after `chat_language`.
- Reference 27 / 27 flags; release note, 13 stack profiles, 11-client strip without the legacy adapter, two new FAQ entries.

| Check | Result |
| --- | --- |
| Share link with strict preset, `codex,claude,devin,windsurf`, `uuid,claude-github`, Russian (local dev server, Russian UI, 1440×900) | Preview/apply commands with all flags, the Devin/Windsurf note, bootstrap for Codex and Claude plus the prompt for Devin and Windsurf, 95 files, settings key order as above |
| 375×812 phone | No element overflows the viewport; fixed during review: the "keeps mode" pill of the minimal preset was clipped (pre-existing) |
| Browser console | No errors |
| Automated: `npm test` | 94 Vitest tests: 24 installer previews and 10 applies through the real AI-KIT 1.6.0 release commit (including `uuid`, `claude-github`, `devin`), flag comparison with `--help` and `installer-flags.json`, the installer's claude-github and Devin/Windsurf warnings, `aikit flags`, `aikit mcp report`, `doctor --fix` and the downgrade guard |

## Evidence — 2026-11-14, AI-KIT 1.9.0 update

Required states added by this update:

- Group 05 "Model advice and instruction depth": `--model-switching-enabled` and `--instruction-profile` (default/keep, true/false, full/minimal) with explanations; protected models as Astra/Fable/K3.1 chips plus exact names/IDs; in an update, "Add to saved" (`--protect-model`) or "Replace saved list" (`--model-switching-exceptions`, `none` when empty). Extras and Advanced move to 06 and 07.
- `--with-task-workflow` in the independent modules; `settings.json` preview with the three model keys first and `task_workflow` after `claude_github`.
- More commands: `task` (create, revise, status, transition, check, accept) and `route` with `--current-model` or `--preserve-model`.
- Reference 32 / 32 flags, release note, routing and task-workflow cards, model-switching FAQ entry.

| Check | Result |
| --- | --- |
| Share link: update, `models=false`, `profile=minimal`, protected `astra`, `fable`, `provider/custom-model-v1`, task workflow and orchestration (local dev server, Russian UI, 1440×900) | Preview/apply with `--protect-model` per entry; notes on switching off and helper inheritance; groups numbered 01–07 |
| More commands, `task` | `task create . --from-json ai-kit/task.example.json` and `task check . --task-id example-change --check-id tests` with their notes |
| 375×812 phone | No element overflows the viewport |
| Browser console | No errors |
| Automated: `npm run check` | ESLint clean; 107 Vitest tests, including 26 previews and 12 applies through the real AI-KIT 1.9.0 release commit (model controls and task workflow), saved exceptions appended, replaced and cleared on update, and the generated `task` and `route --preserve-model` commands run through the CLI; production build succeeds |

## Evidence — 2026-12-05, AI-KIT 1.10.0 update

Required states added by this update:

- More commands: `activation` after `doctor`, with a `--client` select (installed clients or any registry client) and a `--run` checkbox; the note explains the `ai-kit status` canary, the read-only default, what `--run` sends with the user's client accounts, exit codes, and that a client without a documented headless command is asked by hand.
- Docker with `--run` is blocked, because the image contains no AI clients; an image older than 1.10.0 blocks the tool.
- Release note led by 1.10.0, upgrade card (line-ending-only changes count as unchanged), FAQ entries on activation and `ai-kit-handoff`.

| Check | Result |
| --- | --- |
| More commands, `activation` (local dev server, Russian UI, 1440×900) | `aikit activation .`; `--client cursor --run` gives `aikit activation . --client cursor --run` with the canary note and the manual-client line; link to `ADAPTERS.md` at `v1.10.0` |
| Docker runner with `--run` | Command replaced by the explanation that the image has no AI clients |
| 375×812 phone | No element overflows the viewport |
| Browser console | No errors |
| Automated: `npm run check` | ESLint clean; 109 Vitest tests, including the generated `activation` command run through the real AI-KIT 1.10.0 release commit (canary in the installed AGENTS.md, headless clients matching `integrations/agents.json`, `--client` narrowing the report); production build succeeds |

## Not verified

- A live `aikit activation --run` against real clients; the site only builds the command.
- Screen-reader walkthrough and a full keyboard-only pass.
- Safari and Firefox rendering; checks used a Chromium-based browser.
