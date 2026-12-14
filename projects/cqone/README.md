# cqone Project Skills

This archive contains workflows specific to the cqone Laya/FairyGUI project and its local tooling. It is intentionally isolated from the generic `skills/` library.

## Archived Variants

| Agent | Skills | Source snapshot |
| --- | ---: | --- |
| Cursor | 9 | `skills/cursor/` |
| VS Code / Copilot | 9 | `skills/vscode/` |
| Codex | 10 | `skills/codex/` |
| WorkBuddy | 10 | `skills/workbuddy/` |
| CodeBuddy | 10 | `skills/codebuddy/` |

The Codex archive additionally contains `gain-reward-prize-type`. Several same-named skills differ between agents, so the two directories are preserved independently and must not be overwritten by bulk synchronization.

The WorkBuddy and CodeBuddy archives are derived from the Codex archive (same 9 skills, same rule bodies) with platform-specific path adaptations, so WorkBuddy, CodeBuddy, and Codex stay on identical skill content.

**Editing rule**: a change to any variant must be applied to **all five** variants in the same session (`codebuddy` / `codex` / `cursor` / `vscode` / `workbuddy`), including the VS Code `<skill>.instructions.md` and the Cursor `cursor/rules/*.mdc` summaries. Never bulk-copy one variant over another. Adding a skill also means updating the `$skillNames` whitelist in every `scripts/install-*.ps1`. See the generic skill `skill-variant-sync`.

Cursor-specific rules are under `cursor/rules/`. VS Code / Copilot project instructions are under `skills/vscode/`; install them with `scripts/install-vscode.ps1`. The cqone VS Code setup guide is [VSCODE.md](VSCODE.md).

## Explicit Installation

Project skills are never installed by the root global installer. Use one of these commands only while working on cqone:

```powershell
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-cursor.ps1
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-codex.ps1
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-vscode.ps1
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-workbuddy.ps1
powershell -ExecutionPolicy Bypass -File projects/cqone/scripts/install-codebuddy.ps1
```

Both scripts refuse to replace a non-link skill by default. After reviewing the target, pass `-ReplaceExisting` to replace it with the archived project variant.

## Reuse Policy

When another project needs one of these workflows, copy the skill into that project's archive. Do not make the new project depend on this archive or add the skill to the generic library without explicit confirmation that it is project-independent.

## Dungeon workflow

`dungeon-module` covers cqone dungeon development and conditional D1–D10 review. `code-check` routes matching gameplay changes to it. Knowledge/process: `C:/Users/lu/Desktop/MyFeatures/features/Dungeon.md`. Install only this addition with `-OnlySkills dungeon-module`; installers retain their normal full-install behavior when omitted.
