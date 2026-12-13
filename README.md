# Matrix Theme

> **Personal fork** of the original [Matrix Theme](https://github.com/UstymUkhman/matrix-theme) by [Ustym Ukhman](https://github.com/UstymUkhman). This fork is a **complete ground-up rewrite** for the modern VS Code ecosystem (1.80+), including first-class support for AI-assisted editors like **Kilo**, **Cursor**, and **GitHub Copilot**. The preview screenshots below are from the original fork by Ustym Ukhman — preserved to showcase the authentic Matrix aesthetic that made this theme iconic.

![Matrix Theme Preview](images/project.jpg)
![Matrix Theme Languages](images/languages.jpg)

*The images above originate from the original fork by Ustym Ukhman and are retained as a tribute to the theme's heritage.*

---

## About This Fork

Matrix Theme began as an excellent dark color theme by Ustym Ukhman, capturing the iconic green-on-black terminal aesthetic from *The Matrix* (1999). While the original was solid, VS Code 1.80+ introduced entirely new UI surfaces — Modern Tabs, Chat/Copilot integration, Notebooks, Testing Explorer, Profiles, Command Center, Agent Sessions — that the original didn't cover.

This fork is a **ground-up rewrite** targeting modern VS Code (1.80+) and AI-first editors (Kilo, Cursor, Copilot):

| Area | Coverage |
|------|----------|
| **Workbench** | 735+ color definitions — every modern surface |
| **Syntax** | 53 tokenColor rules (zero duplicates) + full semantic highlighting |
| **AI/Chat** | Copilot, Kilo, Cursor, Inline Chat, Interactive Sessions, Agent Sessions |
| **Notebooks** | Jupyter & VS Code: cells, toolbars, outputs, status bars |
| **Testing** | Test Explorer, Peek views, run actions, message colors |
| **Terminal** | Complete ANSI 16-color palette, Matrix-optimized |
| **SCM/Graph** | Source Control Graph colors, Git decorations |
| **Accessibility** | WCAG-compliant contrast, focus indicators, non-opaque selections |
| **Architecture** | Zero dependencies, zero telemetry, zero network calls — pure JSON |
| **Background Animation** | Optional Matrix Rain Background extension (separate install) |

---

## Features

### Complete Workbench Theming (735+ Colors)
Every VS Code 1.148+ surface is themed: Activity Bar (modern + classic), Side Bar, Editor Groups, Tabs (modern + classic), Terminal, Panels, Status Bar, Command Center, Notifications, Diff/Merge, Search, Profiles, Window borders, Welcome page, Walkthrough, **Agent Sessions**, **Source Control Graph**, **Editor Action List**, **Radio buttons**.

### Semantic Highlighting (Enabled by Default)
Full `semanticTokenColors` for types, variables, functions, keywords, plus custom mappings for declarations vs calls, readonly variables, and more.

### AI/Chat Integration (First-Class)
- GitHub Copilot Chat (`chat.*`, `chatWidget.*`)
- Inline Chat diff colors (`inlineChat.*`)
- Interactive Sessions (`interactiveSession.*`, `interactiveSessionView.*`)
- **Agent Sessions** (`agents.*`, `agentsPanel.*`, `agentsChatInput.*`, `agentsNewSessionButton.*`, `agentsBadge.*`, `agentsUnreadBadge.*`, `activeSessionView.*`, `inactiveSessionView.*`, `agentsMobileDiff.*`, `agentSessionReadIndicator.*`, `agentSessionSelectedBadge.*`, `agentStatusIndicator.*`, `aiCustomizationManagement.*`)
- Compatible with **Kilo**, **Cursor**, **VS Code Insiders**, **GitHub Codespaces**

### Kilo Code AI Assistant Integration (Complete)
- **Chat System**: `chat.*`, `chatWidget.*`, `chat.slashCommand*` — Full theming for Kilo chat panels
- **Agent System**: `chat.agentIconForeground: #faf74f` (Kilo yellow), `chat.agentNameForeground: #00ff41`
- **Inline Chat**: `inlineChat.*` — Diff colors with Matrix green
- **Interactive Sessions**: `interactiveSession.*`, `interactiveSessionView.*` — Full theming
- **Reasoning/Tool Cards**: State-based colors (running/cyan, done/green, interrupted/orange, error/red)
- **Code Blocks**: Matrix borders `#00ff4140`, background `#050505`
- **Kilo Webviews**: All panels (Chat, Diff Viewer, Virtual Diff, Agent Manager, Marketplace, KiloClaw)

### Notebook Support
Jupyter & VS Code notebooks: cells, toolbars, status bars, outputs, scrollbars, symbol highlights.

### Testing UI
Test Explorer, Peek views, run actions, message colors, status icons.

### Terminal (Complete ANSI Palette)
All 16 ANSI colors optimized for Matrix green workflow.

### Source Control & Graph
Complete Git decorations, SCM provider colors, Source Control Graph with 16 distinct colors for history visualization.

### Accessibility
High contrast borders (`contrastBorder`, `contrastActiveBorder`), focus indicators (`focusBorder`, `list.focusOutline`), non-opaque selection colors, properly styled disabled states.

### Matrix Rain Background (Optional Companion)
Install one of these working extensions for an authentic film-accurate digital rain animation behind your code:

**Option 1: Rain Background** (injects animation into VS Code)
- `code --install-extension tobe.rain-background`
- Enable via `Ctrl+Shift+P` → **Rain Background: Enable** and restart VS Code
- Configure color to `#00ff41` (Matrix green) in settings
- Note: Shows "corrupted" warning after VS Code updates (harmless)

**Option 2: Matrix Mint** (theme with built-in typing-triggered animation)
- `code --install-extension Barkerbg001.matrix-mint-vscode`
- Animation appears automatically when typing continuously for 3 seconds
- Uses authentic Matrix green `#00ff41` with Katakana + Latin + Symbols
- Non-intrusive overlay that doesn't interfere with workflow

**Option 3: Code Screensaver** (full-screen overlay)
- `code --install-extension rich-1e.code-screensaver`
- Run `Ctrl+Shift+P` → **Matrix Overlay: Start** for full-screen rain
- Press `ESC` to exit instantly

> The previously referenced `take-tree-organization.matrix-rain-background` extension is not yet published. Use one of the above alternatives for Matrix rain animation.

---

## Installation

### From VS Code Marketplace (Recommended)
1. Open **Extensions** (`Ctrl+Shift+X` / `Cmd+Shift+X`)
2. Search **Matrix Theme**
3. Click **Install**
4. Open **Color Theme** picker (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`)
5. Select **Matrix**

### From VSIX (Manual)
```bash
code --install-extension matrix-theme-1.2.1.vsix
```

### From Source (Development)
```bash
git clone https://github.com/Take-Tree-Organization/matrix-theme.git
cd matrix-theme
npm install -g @vscode/vsce
vsce package
code --install-extension matrix-theme-1.2.1.vsix
```

### Companion: Matrix Rain Background (Optional)
**Option 1: Rain Background** (injects animation into VS Code)
```bash
code --install-extension tobe.rain-background
```
Then enable via `Ctrl+Shift+P` → **Rain Background: Enable** and restart VS Code. Configure color to `#00ff41` in settings.

**Option 2: Matrix Mint** (theme with built-in typing-triggered animation)
```bash
code --install-extension Barkerbg001.matrix-mint-vscode
```

**Option 3: Code Screensaver** (full-screen overlay)
```bash
code --install-extension rich-1e.code-screensaver
```
Then run `Ctrl+Shift+P` → **Matrix Overlay: Start**.

---

## Screenshots

| Editor | Terminal | Side Bar | Command Palette |
|--------|----------|----------|-----------------|
| ![Editor](images/project.jpg) | ![Terminal](images/languages.jpg) | *Side Bar* | *Command Center* |

*Screenshots are from the original fork by Ustym Ukhman.*

---

## Customization

Override colors in `settings.json`:

```json
{
  "workbench.colorCustomizations": {
    "[Matrix]": {
      "editor.background": "#000000",
      "activityBar.background": "#000000",
      "statusBar.background": "#000000",
      "tab.activeBackground": "#000000"
    }
  },
  "editor.tokenColorCustomizations": {
    "[Matrix]": {
      "comments": "#004400",
      "keywords": "#33ff77",
      "functions": "#00ff41",
      "strings": "#33ff77",
      "numbers": "#33ff77"
    }
  }
}
```

---

## Supported Languages (Syntax Highlighting)

| Language | Status | Highlights |
|----------|--------|------------|
| **TypeScript / JavaScript** | ✅ Complete | Semantic tokens, JSX/TSX, JSDoc, decorators, JSX tags/attributes |
| **Python** | ✅ Complete | Decorators, type hints, f-strings, `self`/`cls`, interpolated strings |
| **Go** | ✅ Complete | Packages, error handling |
| **Rust** | ✅ Complete | Macros, attributes, lifetimes, derive/macro attributes |
| **C / C++** | ✅ Complete | Preprocessor, templates, namespaces |
| **C#** | ✅ Complete | Attributes, LINQ, async/await, nullable, using directives |
| **Java** | ✅ Complete | Annotations, generics, imports |
| **HTML / XML** | ✅ Complete | Tags, attributes, entities |
| **CSS / SCSS / Less / Stylus / PostCSS** | ✅ Complete | Properties, values, functions |
| **JSON / JSONC** | ✅ Complete | Nested keys (8 levels) |
| **Markdown / MDX** | ✅ Complete | Headings, code, tables, links, blockquotes, separators |
| **Shell (Bash, PowerShell, Fish)** | ✅ Complete | Commands, variables, pipes, keywords |
| **SQL** | ✅ Complete | Keywords, functions, data types |
| **Dockerfile** | ✅ Complete | Instructions, args/env, strings |
| **YAML** | ✅ Complete | Keys, anchors/aliases, strings |
| **TOML** | ✅ Complete | Tables, arrays, keys |
| **GraphQL** | ✅ Complete | Types, queries/mutations, fields, directives |
| **Protobuf** | ✅ Complete | Messages/services, fields, keywords |

---

## Requirements

- **Visual Studio Code** ≥ 1.80.0 (tested on 1.148.0)
- **Kilo** / **Cursor** / **VS Code Insiders** / **GitHub Codespaces** — fully compatible

---

## Development

### Prerequisites
- Node.js ≥ 18
- VS Code (≥ 1.80.0)
- `@vscode/vsce` for packaging/publishing

### Setup
```bash
git clone https://github.com/Take-Tree-Organization/matrix-theme.git
cd matrix-theme
npm install -g @vscode/vsce
```

### Run Extension Host (F5)
Open in VS Code → Press `F5` → New window loads with theme active.

### Package
```bash
vsce package
# Creates matrix-theme-1.2.1.vsix
```

### Lint
```bash
npm run lint
# Validates theme JSON syntax
```

### Publish
```bash
vsce login Take-Tree-Organization
vsce publish
```

---

## Project Structure

```
matrix-theme/
├── .vscode/
│   └── launch.json          # Extension development launch config
├── .vscodeignore            # Files excluded from .vsix
├── images/
│   ├── icon.png             # Marketplace icon (128×128)
│   ├── project.jpg          # Editor preview (from original fork)
│   └── languages.jpg        # Multi-language preview (from original fork)
├── themes/
│   └── Matrix-color-theme.json  # Complete theme definition (735 colors + 53 rules)
├── CHANGELOG.md             # Version history (Keep a Changelog format)
├── LICENSE                  # MIT License
├── package.json             # Extension manifest
└── README.md                # This file
```

---

## Color Palette Reference

### Authentic Matrix Film Colors (Phosphorescent Green)

| Role | Hex | Usage |
|------|-----|-------|
| **Matrix Void** | `#000000` | Deep black, editor void |
| **Matrix Deep** | `#050505` | Editor background |
| **Matrix Surface** | `#0a0a0a` | Side bar, elevated surfaces |
| **Matrix Elevated** | `#001100` | Active tabs, focused elements |
| **Matrix Selection** | `#003300` | Selections, highlights |
| **Matrix Dim Green** | `#004400` | Comments, inactive |
| **Matrix Dark Green** | `#006600` | Line numbers, borders |
| **Matrix Phosphorescent** | `#00ff41` | **Primary** — Phosphorescent green (film-exact) |
| **Matrix Bright** | `#33ff77` | Functions, keywords |
| **Matrix Lighter** | `#66ff99` | Selections, highlights |
| **Matrix Lightest** | `#99ffcc` | Types, classes |
| **Matrix Pale** | `#ccffe6` | Subtle highlights |
| **Matrix Palest** | `#e6fff2` | Faintest highlights |

### Kilo Code Integration Colors

| Role | Hex | Usage |
|------|-----|-------|
| **Kilo Brand Yellow** | `#faf74f` | Primary brand, agent icons |
| **Kilo Brand Yellow Hover** | `#fbf86f` | Hover states |
| **Kilo Blue** | `#007acc` / `#007fd4` | Interactive, links |
| **Kilo Success Green** | `#89d185` | Done, success |
| **Kilo Warning Orange** | `#cca700` | Interrupted, warnings |
| **Kilo Error Red** | `#f48771` | Errors, failures |
| **Kilo Info Cyan** | `#3794ff` | Info, links |

### Semantic Colors

| Role | Hex | Usage |
|------|-----|-------|
| **Red (Error)** | `#f48771` | Errors, deletions, critical |
| **Yellow (Warning)** | `#cca700` | Warnings, modified |
| **Blue (Info)** | `#3794ff` | Info, links |
| **Magenta** | `#880088` | Special keywords, regex |
| **Cyan** | `#008888` | Types, interfaces (terminal) |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-change`)
3. Make changes to `themes/Matrix-color-theme.json`
4. Test in Extension Development Host (`F5`)
5. Update `CHANGELOG.md`
6. Commit (`git commit -m 'feat: amazing change'`)
7. Push and open a Pull Request

### Theme Development Tips
- **Developer: Inspect Editor Tokens and Scopes** (`Ctrl+Shift+Alt+I`) to find TextMate scopes
- Modify `workbench.colorCustomizations` live in Settings to prototype
- **Developer: Generate Color Theme from Current Settings** to export
- Test with multiple languages and file types

---

## Credits

| Role | Author |
|------|--------|
| **Original Theme Creator** | [Ustym Ukhman](https://github.com/UstymUkhman) — [UstymUkhman/matrix-theme](https://github.com/UstymUkhman/matrix-theme) |
| **Fork Maintainer & v1.2.0 Rewrite** | [Take-Tree-Organization](https://github.com/Take-Tree-Organization) |
| **Kilo Code Integration Reference** | [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode) |
| **Inspiration** | *The Matrix* (1999) — Warner Bros. / Wachowskis |

**Preview images** (`project.jpg`, `languages.jpg`, `icon.png`) originate from the original fork by Ustym Ukhman and are preserved as a tribute to the theme's heritage.

---

## License

[MIT License](LICENSE) — Copyright (c) 2020-2024 Ustym Ukhman (original), 2026 Take-Tree-Organization (fork)

---

## Links

- **Repository**: [github.com/Take-Tree-Organization/matrix-theme](https://github.com/Take-Tree-Organization/matrix-theme)
- **Marketplace**: [Take-Tree-Organization.matrix-theme](https://marketplace.visualstudio.com/items?itemName=Take-Tree-Organization.matrix-theme)
- **Issues**: [Report a bug / Request a feature](https://github.com/Take-Tree-Organization/matrix-theme/issues)
- **Changelog**: [CHANGELOG.md](CHANGELOG.md)
- **Original Repo**: [github.com/UstymUkhman/matrix-theme](https://github.com/UstymUkhman/matrix-theme)
- **Issue notifying original author**: [#5](https://github.com/UstymUkhman/matrix-theme/issues/5)
- **Discord Webhook Bot**: [ByteStalker00/github-discord-webhook](https://github.com/ByteStalker00/github-discord-webhook) — Org activity → Discord
- **Matrix Rain Background Alternatives**: 
  - [tobe.rain-background](https://marketplace.visualstudio.com/items?itemName=tobe.rain-background)
  - [Barkerbg001.matrix-mint-vscode](https://marketplace.visualstudio.com/items?itemName=Barkerbg001.matrix-mint-vscode)
  - [rich-1e.code-screensaver](https://marketplace.visualstudio.com/items?itemName=rich-1e.code-screensaver)