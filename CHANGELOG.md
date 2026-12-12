# Changelog

All notable changes to the **Matrix Theme** extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] - 2026-12-12

### 🎬 Major Release — Authentic Matrix Film Colors + Full Kilo Code Integration

This release represents a **complete visual overhaul** with authentic Matrix film colors and full Kilo Code AI assistant integration. Every color has been carefully calibrated to match the phosphorescent green aesthetic from *The Matrix* (1999) while providing first-class support for the Kilo Code AI coding assistant.

### Added

#### 🎬 Authentic Matrix Film Color Palette
- **Phosphorescent Green** `#00ff41` — The exact green from *The Matrix* (1999) film
- **Hierarchical Green Scale**: `#33ff77`, `#66ff99`, `#99ffcc`, `#ccffe6`, `#e6fff2` — 6-level brightness hierarchy
- **Deep Matrix Greens**: `#001100`, `#003300`, `#004400`, `#006600` — Shadows and depth
- **True Blacks**: `#000000`, `#050505`, `#0a0a0a` — Matrix void
- **Kilo Code Integration Colors**: Brand Yellow `#faf74f`, Blue `#007acc`/`#007fd4`, Semantic tokens (Green `#89d185`, Orange `#cca700`, Red `#f48771`, Cyan `#3794ff`)

#### 🤖 Complete Kilo Code AI Assistant Integration
- **Chat System**: `chat.*`, `chatWidget.*`, `chat.slashCommand*` — Full theming for Kilo chat panels
- **Agent System**: `chat.agentIconForeground: #faf74f` (Kilo yellow), `chat.agentNameForeground: #00ff41`
- **Inline Chat**: `inlineChat.*` — Diff colors with Matrix green
- **Interactive Sessions**: `interactiveSession.*`, `interactiveSessionView.*` — Full theming
- **Reasoning/Tool Cards**: State-based colors (running/cyan, done/green, interrupted/orange, error/red)
- **Code Blocks**: Matrix borders `#00ff4140`, background `#050505`
- **Kilo Webviews**: All 6 panels (Chat, Diff Viewer, Virtual Diff, Agent Manager, Marketplace, KiloClaw)

#### 🎨 Complete Workbench Theming (687+ Colors)
Every VS Code 1.80+ surface themed with Matrix authenticity:
- **Modern UI**: Activity Bar, Tabs, Editor Tabs, Command Center, Profiles, Panels
- **Editor**: Groups, gutter, minimap, overview ruler, indent guides, bracket highlighting (6-level rainbow)
- **Terminal**: Complete ANSI 16-color palette with Matrix green as bright green
- **Panels/Notifications**: Problems, Output, Debug Console, Terminal, Search
- **Side Bar**: Sections, sticky scroll, titles
- **Status Bar**: Items, debugging, remote, prominent
- **Diff/Merge**: Inline, side-by-side, headers with Matrix colors
- **Search**: Editor, widget, results highlighting
- **Testing**: Explorer, Peek views, run actions, icons
- **Notebooks**: Cells, toolbars, outputs, status bars, scrollbars
- **AI/Chat**: Copilot, Kilo, Inline Chat, Interactive Sessions
- **Accessibility**: WCAG-compliant contrast, focus indicators, non-opaque selections

#### 🌈 Advanced Bracket & Semantic Highlighting
- **6-Level Bracket Rainbow**: `#00ff41` → `#33ff77` → `#66ff99` → `#99ffcc` → `#ccffe6` → `#e6fff2`
- **Bracket Pair Guides**: Same 6-level hierarchy for active guides
- **Semantic Tokens**: 24 base tokens + 10 custom (function/method declaration vs call, readonly variables)
- **Custom Tokens**: `function.declaration`, `function.call`, `method.declaration`, `method.call`, `class.declaration`, `type.declaration`, `interface.declaration`, `variable.readonly`, `parameter.readonly`, `property.readonly`

#### 📝 Comprehensive Syntax Highlighting (95 TokenColor Rules)
Complete coverage for 18+ languages with Matrix-appropriate colors:
- **TypeScript/JavaScript**: Semantic tokens, JSX/TSX, JSDoc, decorators, JSX tags/attributes
- **Python**: Decorators, type hints, f-strings, `self`/`cls`, interpolated strings
- **Go**: Packages, error handling
- **Rust**: Macros, attributes, lifetimes, derive/macro attributes
- **C/C++**: Preprocessor, templates, namespaces
- **C#**: Attributes, LINQ, async/await, nullable, using directives
- **Java**: Annotations, generics, imports
- **HTML/XML**: Tags, attributes, entities
- **CSS/SCSS/Less/Stylus/PostCSS**: Properties, values, functions
- **JSON/JSONC**: Nested keys (8 levels)
- **Markdown/MDX**: Headings, code, tables, links, blockquotes, separators
- **Shell (Bash, PowerShell, Fish)**: Commands, variables, pipes, keywords
- **SQL**: Keywords, functions, data types
- **Dockerfile**: Instructions, args/env, strings
- **YAML**: Keys, anchors/aliases, strings
- **TOML**: Tables, arrays, keys
- **GraphQL**: Types, queries/mutations, fields, directives
- **Protobuf**: Messages/services, fields, keywords

#### ♿ Accessibility & Polish
- **WCAG-compliant contrast** on all interactive elements
- **Focus indicators**: `#00ff41` focus borders, non-opaque selection colors
- **Disabled states**: Properly styled with `#006600`
- **High contrast borders**: `contrastBorder: #00ff41`, `contrastActiveBorder: #33ff77`

#### 🔧 Development & Packaging
- **Lint script**: `npm run lint` validates theme JSON syntax
- **Package script**: `vsce package` creates optimized VSIX
- **Zero dependencies, zero telemetry, zero network calls** — pure JSON theme

---

## [1.1.3] - 2026-12-12

### Removed
- **Matrix Live View Integration** — Removed `PercivalRoberts.matrix-live-view` from `extensionDependencies` (v0.0.1, basic implementation with command bug)

### Changed
- **Version** — Bumped to `1.1.3`
- **Description** — Reverted to focus on core theme excellence
- **Extension Dependencies** — Kept only Material icon themes

---

## [1.1.2] - 2026-12-12

### Added
- **Matrix Live View Integration** — Added `PercivalRoberts.matrix-live-view` to `extensionDependencies`
- **Keywords** — Added `matrix-live-view`, `animation` for Marketplace discoverability

### Changed
- **Version** — Bumped to `1.1.2`
- **Extension Dependencies** — Added `PercivalRoberts.matrix-live-view`
- **Keywords** — Added `matrix-live-view`, `animation`
- **Description** — Updated to highlight Matrix Live View compatibility

---

## [1.1.1] - 2026-12-12

### Added
- **Extension Dependencies** — Recommended companion icon themes:
  - `PKief.material-icon-theme` — Material Design icons
  - `AtomMaterial.a-file-icon-vscode` — A File Icon theme (alternative)

### Changed
- Updated `extensionDependencies` in `package.json`

---

## [1.1.0] - 2026-12-11

### 🎉 Marketplace-Ready Release

### Added
- **Package script** — `npm run lint` validates theme JSON syntax
- **Enhanced keywords** — `syntax-highlighting`, `semantic-tokens`, `ai-chat`, `copilot`
- **Author field** — Credits both original author (Ustym Ukhman) and fork maintainer (Take-Tree-Organization)
- **GitHub Issues badge** in README

### Changed
- **Version bump** — `1.0.0` → `1.1.0`
- **Description** — More descriptive Marketplace summary
- **README** — Complete rewrite with clarified screenshots, removed duplicates
- **Repository links** — Verified all links point to Take-Tree-Organization fork

### Fixed
- **VSIX size optimization** — Confirmed 1.22 MB package
- **Theme validation** — `npm run lint` passes

---

## [1.0.0] - 2026-12-11

### 🎉 Major Release — Complete Theme Overhaul

Complete rewrite forked from original [UstymUkhman/matrix-theme](https://github.com/UstymUkhman/matrix-theme) to **Take-Tree-Organization**.

### Added

#### Workbench Colors (Modern UI)
- **Activity Bar** — Modern + classic, badges, warnings, errors
- **Side Bar** — Sticky scroll, section headers, titles
- **Tabs & Editor Groups** — Modern + classic tabs, editor group headers
- **Command Center** — Palette (Cmd/Ctrl+Shift+P)
- **Profiles** — Profile badges, sash borders
- **Panels** — Modern panels, sash, surface colors
- **Notifications** — Toasts, center, progress
- **Status Bar** — Items, debugging, remote, prominent
- **Title Bar** — Active/inactive backgrounds
- **Window** — Active/inactive borders

#### AI / Chat Integration (GitHub Copilot, Kilo, Cursor)
- `chat.*` — Chat view colors
- `chatWidget.*` — Chat widget (input, toolbar, history)
- `inlineChat.*` — Inline chat diff colors
- `interactiveSession.*` — Interactive session views

#### Notebook Support
- Cells, toolbars, status bars, outputs, scrollbars

#### Testing UI
- Test Explorer, Peek views, run actions, message colors, icons

#### Semantic Highlighting (`semanticTokenColors`)
Complete semantic token mapping for types, variables, functions, keywords, custom tokens

#### Comprehensive Syntax Highlighting (`tokenColors`)
Language-specific rules for TypeScript, Python, Go, Rust, C/C++, JSON, Markdown, CSS, HTML, Shell

#### Terminal
Complete ANSI 16-color palette with Matrix greens

#### Diff/Merge Editor
Borders, headers with Matrix colors

#### Accessibility & Polish
High contrast borders, focus indicators, non-opaque selections, disabled states

### Changed
- **Publisher**: `UstymUkhman` → `Take-Tree-Organization`
- **Minimum VS Code Version**: `^1.47.0` → `^1.80.0`
- **Version**: `0.1.3` → `1.0.0` (SemVer major)
- **Theme File**: Complete restructure, deduplicated, all modern color IDs
- **Color Palette**: Refined for better contrast and consistency
- **Token Colors**: Deduplicated scopes (removed 12 duplicates)
- **Semantic Highlighting**: Enabled by default

### Removed
- Deprecated color IDs no longer used in VS Code 1.80+
- Duplicate `tokenColors` entries (12 scopes)
- Redundant `editorBracketHighlight.foreground1-6` (now distinct rainbow)
- Legacy `vsc-extension-quickstart.md`

### Fixed
- `editorBracketHighlight.unexpectedBracket.foreground` → proper red `#f48771`
- `editorIndentGuide.activeBackground1-6` → primary green for active guide
- `minimap.foregroundOpacity` → numeric `0.75` (was string)
- `inputValidation.*` backgrounds → proper semantic colors
- `list.filterMatchBackground/Border` → error colors for visibility
- `peekViewEditor.matchHighlightBorder` → `#008800` for contrast

### Security
- No malicious code, no external dependencies, no telemetry, no network requests
- Pure JSON + manifest — zero runtime code execution

---

## [0.1.3] - 2023-09-30

### Changed
- Removed brackets colorization ([#2](https://github.com/UstymUkhman/matrix-theme/issues/2))
- Reduced solid lines brightness ([#3](https://github.com/UstymUkhman/matrix-theme/issues/3))
- Removed deprecated settings
- Updated preview and icon images
- Updated README.md and `package.json` files

---

## [0.1.2] - 2023-09-30

### Changed
- `icon.png` resized properly (128x128)
- Images moved to `images/` folder
- `package.json` updates
- README.md updates

---

## [0.1.1] - 2023-09-30

### Changed
- README.md update

---

## [0.1.0] - 2023-09-30

### Added
- Initial release of Matrix Theme by Ustym Ukhman

---

## Migration Guide (0.x → 1.2.0)

If you had custom `workbench.colorCustomizations` or `editor.tokenColorCustomizations`:

```json
// Old (0.x) publisher ID
"[Matrix Theme]": { ... }

// New (1.0.0+) publisher ID
"[Matrix]": { ... }
```

The theme `label` remains `"Matrix"`, so the Color Theme picker name is unchanged.

---

## Credits

| Role | Author |
|------|--------|
| **Original Theme Creator** | [Ustym Ukhman](https://github.com/UstymUkhman) — [UstymUkhman/matrix-theme](https://github.com/UstymUkhman/matrix-theme) |
| **Fork Maintainer & v1.2.0 Rewrite** | [Take-Tree-Organization](https://github.com/Take-Tree-Organization) |
| **Kilo Code Integration Reference** | [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode) |
| **Inspiration** | *The Matrix* (1999) — Warner Bros. / Wachowskis |

---

## Links

- **Repository**: https://github.com/Take-Tree-Organization/matrix-theme
- **Marketplace**: https://marketplace.visualstudio.com/items?itemName=Take-Tree-Organization.matrix-theme
- **Issues**: https://github.com/Take-Tree-Organization/matrix-theme/issues
- **Original Repo**: https://github.com/UstymUkhman/matrix-theme
- **Kilo Code**: https://kilo.ai
- **Matrix Rain Background**: https://github.com/Take-Tree-Organization/matrix-rain-background