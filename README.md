# BlastTrace (`v1.4.1`)

**Know what breaks before your AI agent—or your team—edits it.**

BlastTrace is a 100% local MCP (Model Context Protocol) server and standalone CLI that traces every proposed edit across your entire stack—from database schemas to backend services, REST/GraphQL/gRPC contracts, web and mobile apps, and tests. It returns `PASS`, `WARN`, or `BLOCK` before the code is written.

Everything runs locally on your machine via the **BlastTrace Native Core**. Zero bytes of source code are uploaded, and BlastTrace uses **zero AI/LLMs internally**—so it works with AI coding agents *or* completely standalone in any terminal or CI pipeline.

---

## The Problem

AI coding agents (and busy developers) read three files and miss the fourth. They rename a database column or tweak an API payload, the local tests they see pass, and ten minutes later the checkout screen or mobile app breaks in production. BlastTrace catches cross-stack contract breaks first.

---

## What It Does

- **Full-Stack Contract Tracing:** Database schema → Backend / Microservices → REST / GraphQL / gRPC → Web & Mobile UI → Tests
- **Pre-Edit Breaking-Change Gate:** Deterministic `PASS` / `WARN` / `BLOCK` verdicts before edits hit disk
- **Change-Aware Test Selection:** Pinpoints the exact tests impacted by your edit
- **Circular Dependency Interceptor:** Detects import/dependency loops and suggests surgical fixes
- **10 MCP Tools + Standalone CLI:** `blasttrace check`, `diff`, `diff --sarif`, `diff --markdown`, `pre-commit`, `init-ci`
- **No AI or Git Required for Core Checks:** All 10 MCP tools and `blasttrace check` scan any local folder directly on disk (works with Git, SVN, Perforce, Mercurial, or plain directories)

---

## Supported Stacks (`v1.4.1`)

- **Databases & ORMs:** SQL (PostgreSQL, MySQL, SQLite), Prisma, Drizzle ORM, SQLAlchemy, Django ORM, Go GORM, Eloquent, JPA/Hibernate, EF Core, ActiveRecord
- **Backends & Microservices:** Python (FastAPI, Flask, Django REST), Go (Gin, Fiber, Chi, `net/http`), Node.js / TypeScript (Express, NestJS), PHP / Laravel, Java / Spring Boot, C# / .NET, Ruby on Rails
- **API & RPC Contracts:** REST & OpenAPI/Swagger, GraphQL SDL (`.graphql`/`.gql` + Apollo/urql queries), gRPC / Protobuf (`.proto` services & messages), Next.js App Router
- **Web Frontends:** React, Next.js, Vue.js, Nuxt 3, Angular (`@Component`, `HttpClient`, templates), Svelte & SvelteKit
- **Mobile Clients:** React Native & Expo, Flutter (Dart), Native iOS (Swift `Codable`), Native Android (Kotlin / Retrofit / Ktor)
- **Tests:** Pytest, Unittest, Jest, Vitest, Flutter test

---

## Install & 1-Click Setup (13+ AI & Open-Model Clients)

```bash
pip install --upgrade blasttrace
blasttrace install-agent
```

`blasttrace install-agent` (or `blasttrace install-agent --list`) auto-configures **13+ AI IDEs, CLIs, and local open-model hosts** with zero manual JSON editing:

- **Cursor IDE**, **Claude Desktop**, **Claude Code CLI**, **Windsurf**, **Zed**
- **Google Antigravity IDE & Antigravity CLI**, **Gemini CLI**
- **VS Code Native MCP & GitHub Copilot Agent Mode**, **Cline**, **Roo Code**, **Kilo Code**
- **OpenAI Codex CLI**
- **Local Open-Model Hosts:** **LM Studio**, **OpenCode** (Ollama, DeepSeek, Qwen, Llama), **Continue.dev**, and portable **`.mcp.json`**

Supports **Windows**, **Linux (`manylinux` & `musllinux`)**, and **macOS (Apple Silicon)** on Python 3.10–3.13 via precompiled native binary wheels.

---

## Standalone CLI & Automated CI/CD PR Gate (Zero AI Required)

```bash
# Check full-stack blast radius of any symbol or file (no Git or AI needed)
blasttrace check User.balance

# Install local Git pre-commit safety gate
blasttrace pre-commit --install

# Generate a ready-to-run GitHub Actions PR Gate workflow in 1 command
blasttrace init-ci

# Run SARIF 2.1.0 (GitHub Security tab) or PR Markdown reports in any CI runner
blasttrace diff --sarif > blasttrace.sarif
blasttrace diff --markdown > blasttrace-pr.md
```

---

## Free & Paid Tiers

- **Community (`$0` forever):** Local repository topology indexing, symbol reachability (`blasttrace check`), and 1-click agent setup (`blasttrace install-agent`)
- **Pro (`$19/mo` or `$180/yr`, 7-day free trial):** All 10 MCP tools, Pre-Edit Breaking-Change Gate, full-stack contract tracing, change-aware test selection, Circular Dependency Interceptor, 1 seat, 14-day air-gapped offline mode
- **Team / CI Gate (`$99/mo` or `$990/yr`, 7-day free trial):** Everything in Pro, 5 seats (workstations & CI runners), Git pre-commit enforcement, and automated CI/CD PR Gate (`--sarif`, `--markdown`, `init-ci`)

Details and pricing: https://blasttrace.dev/#pricing

---

## Try It Yourself in 10 Seconds (Free Demo App)

Test BlastTrace's cross-stack contract tracing on the included [`demo-app/`](./demo-app) (6 dummy files across SQL, GraphQL, FastAPI, React, React Native, and Flutter — zero license required):

```bash
pip install --upgrade blasttrace
git clone https://github.com/moin85m/blasttrace-docs
blasttrace check users.balance blasttrace-docs/demo-app
```

---

## Privacy & Air-Gapped Security

All indexing and contract analysis runs **locally in volatile RAM**. Zero source code, diffs, or telemetry leave your machine. Pro and Team licenses include **14-Day Air-Gapped Offline Mode** and one-command workstation migration (`blasttrace deactivate`).

👉 **[Verify Zero Code Uploads Yourself (`VERIFY_PRIVACY.md`)](./VERIFY_PRIVACY.md)** — 2-minute airplane-mode, `tcpdump`, and firewall verification steps.

---

## Links

- **Website:** https://blasttrace.dev
- **PyPI Package:** https://pypi.org/project/blasttrace/
- **Engineering Blog & 2026 Comparisons:** https://blasttrace.dev/blog
- **Support:** support@blasttrace.dev
