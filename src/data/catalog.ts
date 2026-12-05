// Installer vocabulary of AI-KIT 1.10.1 (scripts/install.py, integrations/agents.json and integrations/installer-flags.json).
export type Text = readonly [english: string, russian: string];

export const AGENTS = ['codex', 'claude', 'cursor', 'copilot', 'gemini', 'devin', 'cline', 'roo', 'aider', 'kimi', 'manus', 'windsurf'] as const;
export type Agent = typeof AGENTS[number];
/** Kept for existing installations; Devin (Windsurf) replaces it and also loads its rules. */
export const LEGACY_AGENTS: readonly Agent[] = ['windsurf'];
/** The 11 current clients, without legacy adapters. */
export const CURRENT_AGENTS = AGENTS.filter(agent => !LEGACY_AGENTS.includes(agent));
/** Clients with a documented headless command in integrations/agents.json; `aikit activation --run` can ask only these. */
export const HEADLESS_CLIENTS: readonly Agent[] = ['claude', 'codex', 'gemini', 'kimi'];
/** The reply a client gives to the exact message `ai-kit status` when it loaded AI-KIT (1.10.0+). */
export const ACTIVATION_PROMPT = 'ai-kit status';
export const ACTIVATION_REPLY = 'AI-KIT active 8d0b44';

export const AGENT_INFO: Record<Agent, { name: string; installs: Text; bootstrap?: string }> = {
  codex: { name: 'Codex', installs: ['AGENTS.md and .agents/skills/', 'AGENTS.md и .agents/skills/'], bootstrap: '$ai-kit-bootstrap' },
  claude: { name: 'Claude Code', installs: ['CLAUDE.md importing AGENTS, skills, settings, path-scoped .claude/rules/', 'CLAUDE.md с импортом AGENTS, skills, settings, .claude/rules/ по путям'], bootstrap: '/ai-kit-bootstrap' },
  cursor: { name: 'Cursor', installs: ['.cursor/rules/ with module globs, .cursorignore secrets', '.cursor/rules/ с glob модулей, секреты в .cursorignore'] },
  copilot: { name: 'GitHub Copilot', installs: ['copilot-instructions.md and per-module .instructions.md', 'copilot-instructions.md и .instructions.md по модулям'] },
  gemini: { name: 'Gemini CLI', installs: ['GEMINI.md and .geminiignore; reads the shared skills', 'GEMINI.md и .geminiignore; читает общие skills'] },
  devin: { name: 'Devin (Windsurf)', installs: ['.devin/rules/ai-kit.md and glob-scoped module rules', '.devin/rules/ai-kit.md и правила модулей по glob'] },
  cline: { name: 'Cline', installs: ['Native rule folder with path-scoped module rules', 'Родная папка правил с правилами модулей по путям'] },
  roo: { name: 'Roo', installs: ['Native rule folder', 'Родная папка правил'] },
  aider: { name: 'Aider', installs: ['CONVENTIONS.md and .aiderignore, plus model routing config', 'CONVENTIONS.md и .aiderignore, плюс конфиг маршрутизации моделей'] },
  kimi: { name: 'Kimi', installs: ['Short KIMI.md entry file', 'Короткий входной файл KIMI.md'] },
  manus: { name: 'Manus', installs: ['Short MANUS.md entry file', 'Короткий входной файл MANUS.md'] },
  windsurf: { name: 'Windsurf (legacy)', installs: ['Legacy .windsurf/rules/ adapter for existing installations; Devin also loads it', 'Прежний адаптер .windsurf/rules/ для существующих установок; Devin тоже его читает'] },
};

export const PRESET_EXTRAS = ['session-start', 'guards', 'data-guards', 'native-settings', 'scoped-rules'] as const;
export const MODULE_EXTRAS = ['ci', 'security-audit', 'strix', 'context7', 'web-design', 'orchestration', 'uuid', 'claude-github', 'task-workflow'] as const;
// Order of EXTRA_SETTINGS_KEYS in install.py; settings.json keys follow it.
export const EXTRAS = ['session-start', 'guards', 'data-guards', 'native-settings', 'scoped-rules', 'ci', 'security-audit', 'strix', 'context7', 'web-design', 'orchestration', 'uuid', 'claude-github', 'task-workflow'] as const;
/** Extras whose false value the settings template already holds, right after chat_language. */
export const TEMPLATE_EXTRAS: readonly Extra[] = ['uuid', 'claude-github', 'task-workflow'];
export type Extra = typeof EXTRAS[number];

export const settingsKey = (extra: Extra) => extra.replaceAll('-', '_');

export const EXTRA_INFO: Record<Extra, { title: Text; adds: Text; note: Text; needs?: 'claude' | 'codex' }> = {
  'session-start': {
    title: ['Session start', 'Старт сессии'],
    adds: ['A session-start hook that reads project context and Git status when a chat begins.', 'Hook при старте сессии: читает контекст проекта и статус Git в начале чата.'],
    note: ['Claude must be selected for automatic hook wiring; the shell hook needs POSIX tools.', 'Для автоматического подключения hook нужен Claude; shell-hook требует POSIX-утилит.'],
    needs: 'claude',
  },
  guards: {
    title: ['Git guards', 'Git-guards'],
    adds: ['Claude confirmation rules before Git commit and push.', 'Правила Claude: подтверждение перед git commit и push.'],
    note: ['Claude must be selected for native wiring. Core already requires your explicit request for commits.', 'Нужен выбранный Claude. Core и так требует вашего явного запроса на коммит.'],
    needs: 'claude',
  },
  'data-guards': {
    title: ['Data guards', 'Data-guards'],
    adds: ['Ask before rm -rf, git reset --hard, git clean, Docker prune and detected framework migrations.', 'Запрос подтверждения перед rm -rf, git reset --hard, git clean, Docker prune и миграциями фреймворка.'],
    note: ['Claude client ask rules, not a universal sandbox.', 'Это ask-правила клиента Claude, а не универсальная песочница.'],
    needs: 'claude',
  },
  'native-settings': {
    title: ['Native settings', 'Родные настройки'],
    adds: ['Allow recorded test/lint/build commands, deny secret reads, write client ignore files.', 'Разрешает записанные команды test/lint/build, запрещает чтение секретов, пишет ignore-файлы клиентов.'],
    note: ['Claude permission entries need Claude; ignore files cover Cursor, Gemini and Aider.', 'Права Claude требуют Claude; ignore-файлы — для Cursor, Gemini и Aider.'],
  },
  'scoped-rules': {
    title: ['Scoped rules', 'Правила по модулям'],
    adds: ['Path-scoped module rules for clients with a scoped format (Claude, Cursor, Copilot, Devin or legacy Windsurf, Cline).', 'Правила модулей по путям для клиентов с таким форматом (Claude, Cursor, Copilot, Devin или прежний Windsurf, Cline).'],
    note: ['Generated from the module map; rerun after reviewed module-map changes.', 'Строятся по карте модулей; перезапускайте после её изменений.'],
  },
  ci: {
    title: ['CI workflow', 'CI workflow'],
    adds: ['.github/workflows/ai-kit.yml validates the committed AI-KIT files with pinned actions: required documents, settings fields, recorded managed files and local links.', '.github/workflows/ai-kit.yml проверяет закоммиченные файлы AI-KIT закреплёнными actions: обязательные документы, поля настроек, записанные управляемые файлы и локальные ссылки.'],
    note: ['Installs nothing: no AI-KIT clone or reinstall. Meaningful in team mode, because private mode keeps those files out of Git. Does not run your application tests.', 'Ничего не устанавливает: AI-KIT не клонируется и не переустанавливается. Имеет смысл в режиме team: в private эти файлы не попадают в Git. Тесты приложения не запускает.'],
  },
  'security-audit': {
    title: ['Cloudflare security-audit', 'Cloudflare security-audit'],
    adds: ['Pinned audit method: reconnaissance, hunting, evidence validation, coverage and reporting.', 'Закреплённая методика аудита: разведка, поиск, проверка доказательств, покрытие и отчёт.'],
    note: ['Invoke explicitly with $security-audit or /security-audit. Installing starts no audit.', 'Вызывается явно: $security-audit или /security-audit. Установка аудит не запускает.'],
  },
  strix: {
    title: ['Strix', 'Strix'],
    adds: ['Nine pinned Strix skills for code, web, API and OWASP testing plus a user-invoked entry point.', 'Девять закреплённых skills Strix для тестов кода, web, API и OWASP плюс точка входа.'],
    note: ['Strix CLI, Docker, model access and authorized targets are configured separately.', 'Strix CLI, Docker, доступ к модели и разрешённые цели настраиваются отдельно.'],
  },
  context7: {
    title: ['Context7', 'Context7'],
    adds: ['Version-aware library documentation lookup and the context7-docs skill.', 'Поиск документации библиотек с учётом версий и skill context7-docs.'],
    note: ['MCP server registration and authentication are separate.', 'Регистрация MCP-сервера и аутентификация — отдельно.'],
  },
  'web-design': {
    title: ['Web Design', 'Web Design'],
    adds: ['Brief → design system → stack-aware implementation → recorded UI acceptance, with a Blade route.', 'Бриф → дизайн-система → реализация под стек → зафиксированная приёмка UI, есть маршрут для Blade.'],
    note: ['Creates docs/design/ BRIEF, SYSTEM and ACCEPTANCE when missing; external tools stay separate.', 'Создаёт docs/design/ BRIEF, SYSTEM и ACCEPTANCE, если их нет; внешние инструменты — отдельно.'],
  },
  orchestration: {
    title: ['Orchestration', 'Оркестрация'],
    adds: ['Codex helper agents and a disabled-by-default bounded OpenRouter executor.', 'Агенты-помощники Codex и отключённый по умолчанию OpenRouter-исполнитель с лимитами.'],
    note: ['Codex must be selected for native helpers. Installation launches no agents or paid calls.', 'Для родных помощников нужен Codex. Установка не запускает агентов и платных вызовов.'],
    needs: 'codex',
  },
  uuid: {
    title: ['Public UUIDs', 'Публичные UUID'],
    adds: ['Public UUID guidance for new entities exposed through URLs, APIs or integrations, in any confirmed stack, plus a short AGENTS entry.', 'Правила публичных UUID для новых сущностей, доступных через URL, API или интеграции, в любом подтверждённом стеке, плюс короткая запись в AGENTS.'],
    note: ['Off by default and independent of presets and owner/standard conventions. Installation changes no code, schema or routes; existing identifiers are preserved.', 'По умолчанию выключено и не зависит от пресетов и соглашений owner/standard. Установка не меняет код, схему и маршруты; существующие идентификаторы сохраняются.'],
  },
  'claude-github': {
    title: ['Claude GitHub identity', 'GitHub-личность в Claude'],
    adds: ['Before an authorized commit, Claude checks the active GitHub account and uses your human author and committer identity.', 'Перед разрешённым коммитом Claude проверяет активный аккаунт GitHub и использует ваше имя как автора и коммиттера.'],
    note: ['Needs Claude selected. No login, Git config change, commit or push during installation. Every Claude install already keeps human authorship and drops Claude’s commit-credit trailer.', 'Нужен выбранный Claude. При установке нет входа, изменения Git-настроек, коммита и push. Любая установка Claude и так сохраняет ваше авторство и убирает приписку Claude в коммитах.'],
    needs: 'claude',
  },
  'task-workflow': {
    title: ['Task workflow', 'Задачи и проверки'],
    adds: ['ai-kit/TASK-WORKFLOW.md, an example task JSON and aikit task: objectives, acceptance criteria and local checks bound to the exact code version, with explicit states up to acceptance.', 'ai-kit/TASK-WORKFLOW.md, пример задачи в JSON и команда aikit task: цели, критерии приёмки и локальные проверки, привязанные к точной версии кода, с явными состояниями до приёмки.'],
    note: ['Off by default and independent of presets. Installation runs no check or agent; checks run locally with your permissions, not in a sandbox. History stays private in ai-kit/.tasks/.', 'По умолчанию выключено и не зависит от пресетов. Установка не запускает проверки и агентов; проверки идут локально с вашими правами, без песочницы. История хранится приватно в ai-kit/.tasks/.'],
  },
};

/** Built-in protected model families of --model-switching-exceptions; other entries match an exact name or ID. */
export const MODEL_FAMILIES = ['astra', 'fable', 'k3.1'] as const;
export type ModelFamily = typeof MODEL_FAMILIES[number];
export const MODEL_FAMILY_INFO: Record<ModelFamily, { name: string; vendor: string }> = {
  astra: { name: 'Astra', vendor: 'OpenAI' },
  fable: { name: 'Fable', vendor: 'Anthropic' },
  'k3.1': { name: 'K3.1', vendor: 'Kimi' },
};
/** Installer limits for model exception entries. */
export const MODEL_EXCEPTIONS_MAX = 32;
export const MODEL_NAME_MAX = 160;

// --docker-cleanup values; an absent docker_cleanup setting means maximum.
export const DOCKER_CLEANUP = ['maximum', 'keep-cache'] as const;
export type DockerCleanup = typeof DOCKER_CLEANUP[number];

export const DOCKER_CLEANUP_INFO: Record<DockerCleanup, Text> = {
  maximum: ['After every Docker task, remove all eligible disposable Docker resources, including the dedicated builder cache, and reclaim host RAM and disk. Rebuilds start without a warm cache.',
    'После каждой Docker-задачи удалять все подходящие одноразовые ресурсы Docker, включая кэш выделенного builder, и возвращать RAM и диск хоста. Пересборка начинается без прогретого кэша.'],
  'keep-cache': ['Still remove task-owned containers, networks, volumes and superseded test images, but keep the dedicated project builder cache for faster rebuilds. Host RAM and disk are reclaimed only on request or under resource pressure.',
    'Контейнеры, сети, тома и устаревшие тестовые образы задачи всё равно удаляются, а кэш выделенного builder проекта остаётся для быстрой пересборки. RAM и диск хоста освобождаются только по запросу или при нехватке ресурсов.'],
};

export const PRESETS = ['minimal', 'solo', 'team', 'strict'] as const;
export type Preset = typeof PRESETS[number];
export type Mode = 'private' | 'team';

export const PRESET_INFO: Record<Preset, { mode: Mode | null; extras: readonly Extra[]; summary: Text }> = {
  minimal: { mode: null, extras: [], summary: ['Turns the five preset-managed extras off; keeps saved mode.', 'Выключает пять extras пресетов; сохраняет режим.'] },
  solo: { mode: 'private', extras: ['session-start', 'native-settings', 'scoped-rules'], summary: ['Private. Session start, native settings, scoped rules.', 'Private. Старт сессии, родные настройки, правила по модулям.'] },
  team: { mode: 'team', extras: ['session-start', 'guards', 'native-settings', 'scoped-rules'], summary: ['Team. The solo extras plus Git commit/push confirmation.', 'Team. Всё из solo плюс подтверждение commit/push.'] },
  strict: { mode: null, extras: PRESET_EXTRAS, summary: ['All five: session start, Git and data guards, settings, rules.', 'Все пять: старт, Git- и data-guards, настройки, правила.'] },
};

export const STACKS = ['Go', 'PHP', 'Laravel', 'Filament 5', 'Moodle', 'Python', 'JavaScript / Node.js', 'Frontend', 'Library/SDK', 'Rust', '.NET', 'Java', 'Terraform/Helm'] as const;

export const LANGUAGE_SUGGESTIONS = ['English', 'Russian', 'Ukrainian', 'German', 'Spanish', 'French', 'Portuguese', 'Italian', 'Polish', 'Turkish', 'Chinese', 'Japanese', 'Korean'];
