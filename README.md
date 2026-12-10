# BlastTrace

**Know what breaks before your AI agent edits it.**

BlastTrace is a local MCP (Model Context Protocol) server and CLI that checks every edit your AI coding agent proposes and traces its impact across your whole stack, from database to backend to API to web and mobile apps to tests. It returns PASS, WARN, or BLOCK before the code is written.

Everything runs on your machine. Your code is never uploaded.

## The problem

AI agents read three files and miss the fourth. They rename a database column, the tests they can see pass, and then the checkout page breaks. BlastTrace catches it first.

## What it does

- Traces changes from database schema to backend to API to frontend to tests
- Pre-edit safety gate with PASS / WARN / BLOCK
- Shows which tests you actually need to run
- Detects circular dependencies
- 10 MCP tools plus a CLI (`blasttrace check`, `diff`, `pre-commit`)

## Supported stacks

- **Databases:** SQL, Prisma, Drizzle, SQLAlchemy, Django ORM, GORM, Eloquent, JPA, EF Core, ActiveRecord
- **Backends:** Python, Go, Node.js / TypeScript, PHP / Laravel, Java / Spring Boot, C# / .NET, Ruby on Rails
- **Frontends:** React, Next.js, Vue, Nuxt
- **Mobile:** Flutter, iOS (Swift), Android (Kotlin)
- **Tests:** Pytest, Jest, Vitest

## Install

```bash
pip install blasttrace
blasttrace install-agent
```

`install-agent` automatically sets up Cursor, Claude Desktop, Claude Code, Windsurf, VS Code (Cline/Roo), and Zed. No manual config editing.

Supports Windows, Linux, and macOS (Apple Silicon) on Python 3.10 to 3.13.

## Free and Pro

- **Community (free):** repository indexing and symbol reachability
- **Pro and Team (7-day free trial):** the full pre-edit gate, full-stack contract tracing, test selection, and CI / pre-commit enforcement

Details and pricing: https://blasttrace.dev

## Privacy

Analysis runs 100% locally. The only network call is license activation for Pro and Team.

## Links

- Website: https://blasttrace.dev
- Support: support@blasttrace.dev
