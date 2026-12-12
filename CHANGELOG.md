# Changelog

All notable changes to the **Matrix Theme** extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.1.2] - 2026-12-12

### Added
- **Matrix Live View Integration** — Added `PercivalRoberts.matrix-live-view` to `extensionDependencies` for animated split-screen Matrix rain companion
- **Keywords** — Added `matrix-live-view`, `animation` for Marketplace discoverability
- **Description** — Updated to mention Matrix Live View compatibility

### Changed
- **Version** — Bumped to `1.1.2`
- **Extension Dependencies** — Added `PercivalRoberts.matrix-live-view` to `extensionDependencies` for animated split-screen Matrix rain companion
- **Keywords** — Added `matrix-live-view`, `animation` for better discoverability
- **Description** — Updated to highlight Matrix Live View compatibility

---

## [1.1.1] - 2026-12-12

### Added
- **Extension Dependencies** — Recommended companion icon themes in `package.json`:
  - `PKief.material-icon-theme` — Material Design icons for files/folders
  - `AtomMaterial.a-file-icon-vscode` — A File Icon theme (alternative)

### Changed
- Updated `extensionDependencies` in `package.json` to recommend Material icon themes for optimal Matrix aesthetic

---

## [1.0.0] - 2026-12-11

### 🎉 Major Release — Complete Theme Overhaul

This is a **complete rewrite** of the theme, forked from the original [UstymUkhman/matrix-theme](https://github.com/UstymUkhman/matrix-theme) to the **Take-Tree-Organization** organization. Every aspect has been modernized for VS Code 1.80+.

### Added

#### Workbench Colors (Modern UI)
- **Activity Bar** — `modernActivityBar.*`, `activityBarTop.*`, `activityBarBadge.*`, `activityWarningBadge.*`, `activityErrorBadge.*`
- **Side Bar** — `sideBarStickyScroll.*`, `sideBarActivityBarTop.*`, `sideBarTitle.*`
- **Tabs & Editor Groups** — `modernTab.*`, `modernEditorTab.*`, `editorGroupHeader.*`, `editorGroup.dropIntoPrompt.*`
- **Command Center** — `commandCenter.*` (Cmd/Ctrl+Shift+P palette)
- **Profiles** — `profileBadge.*`, `profiles.sashBorder`
- **Panels** — `modernPanel.*`, `modernSash.*`, `surface.*`, `editor.border`
- **Notifications** — `notificationCenterHeader.*`, `notificationToast.*`
- **Status Bar** — `statusBarItem.remoteBackground`, `statusBarItem.remoteForeground`
- **Title Bar** — `titleBar.activeBackground`, `titleBar.inactiveBackground`
- **Window** — `window.activeBorder`, `window.inactiveBorder`

#### AI / Chat Integration (GitHub Copilot, Kilo, Cursor)
- `chat.*` — Chat view colors (request, response, agent icons, actions)
- `chatWidget.*` — Chat widget (input, toolbar, history, empty state)
- `inlineChat.*` — Inline chat diff colors (inserted/removed)
- `interactiveSession.*` — Interactive session views
- `interactiveSessionView.*` — Session view backgrounds/borders

#### Notebook Support
- `notebook.cellHoverBackground`, `notebook.cellInsertionIndicator`
- `notebook.cellStatusBar*`, `notebook.cellToolbarSeparator`
- `notebook.focusedCell*`, `notebook.focusedEditorBorder`
- `notebook.outputContainerBackgroundColor`, `notebook.symbolHighlightBackground`
- `notebookScrollbarSlider.*`, `notebook.globalToolbar*`, `notebook.scrollingIndicatorBackground`

#### Testing UI
- `testing.iconPassed/Failed/Queued/Skipped/Unset`
- `testing.runAction*`, `testing.peek*`, `testing.message.*`
- `testView.*`

#### Semantic Highlighting (`semanticTokenColors`)
Complete semantic token mapping for:
- **Types**: `namespace`, `type`, `class`, `enum`, `interface`, `struct`, `typeParameter`
- **Variables**: `parameter`, `variable`, `property`, `enumMember`
- **Functions**: `function`, `method`, `macro`
- **Keywords**: `keyword`, `modifier`, `comment`, `string`, `number`, `regexp`, `operator`, `decorator`
- **Custom**: `function.declaration`, `function.call`, `method.declaration`, `method.call`, `class.declaration`, `type.declaration`, `interface.declaration`, `variable.readonly`, `parameter.readonly`, `property.readonly`

#### Comprehensive Syntax Highlighting (`tokenColors`)
New/improved language-specific rules:
- **TypeScript/JavaScript**: Module imports, class methods, JSX tags, decorators
- **Python**: Decorators, `self`/`cls`, type hints, f-strings
- **Go**: Package declarations, error handling patterns
- **Rust**: Macros (`macro_rules!`, `macro`), attributes (`#[...]`)
- **C/C++**: Preprocessor directives (`#define`, `#include`, `#ifdef`)
- **JSON**: Nested keys (8 levels deep) with consistent coloring
- **Markdown**: Headings, inline/block code, tables, links, blockquotes, separators
- **CSS/SCSS/Less/Stylus/PostCSS**: Property names
- **HTML/XML**: Tags, attributes, entities
- **Shell**: Commands, variables, operators

#### Terminal
Complete ANSI 16-color palette with Matrix greens:
- `terminal.ansiBlack` → `#003300`
- `terminal.ansiGreen` → `#00cc00`
- `terminal.ansiBrightGreen` → `#88ff88`
- `terminal.ansiBrightBlack` → `#006600`
- All other ANSI colors appropriately themed

#### Diff/Merge Editor
- `diffEditor.insertedTextBorder`, `diffEditor.removedTextBorder`
- `merge.currentContentBackground`, `merge.incomingContentBackground`
- `merge.currentHeaderBackground`, `merge.incomingHeaderBackground`

#### Accessibility & Polish
- High contrast borders: `contrastBorder`, `contrastActiveBorder`
- Focus indicators: `focusBorder`, `list.focusOutline`, `editorGroup.focusedEmptyBorder`
- Selection colors with proper opacity (non-opaque for highlights)
- Disabled states: `disabledForeground`, `checkbox.disabled.*`, `button.secondary*`

### Changed

- **Publisher**: `UstymUkhman` → `Take-Tree-Organization`
- **Minimum VS Code Version**: `^1.47.0` → `^1.80.0`
- **Version**: `0.1.3` → `1.0.0` (SemVer major bump for breaking changes)
- **Theme File**: Complete restructure — organized by UI component, deduplicated, all modern color IDs added
- **Color Palette**: Refined for better contrast and consistency across all UI surfaces
- **Token Colors**: Deduplicated scopes (removed 12 duplicate entries), consolidated overlapping rules
- **Semantic Highlighting**: Enabled by default (`"semanticHighlighting": true`)

### Removed

- Deprecated color IDs no longer used in VS Code 1.80+
- Duplicate `tokenColors` entries (12 scopes appeared in multiple rules)
- Redundant `editorBracketHighlight.foreground1-6` all set to same color → now distinct rainbow
- Legacy `vsc-extension-quickstart.md` (boilerplate, not needed for published extension)

### Fixed

- `editorBracketHighlight.unexpectedBracket.foreground` now properly red (`#b40000`)
- `editorIndentGuide.activeBackground1-6` now use primary green for active guide
- `minimap.foregroundOpacity` set to numeric `0.75` (was string)
- `inputValidation.*` backgrounds now have proper error/warning/info colors
- `list.filterMatchBackground/Border` use error colors for visibility
- `peekViewEditor.matchHighlightBorder` uses `#008800` for contrast

### Security

- No malicious code, no external dependencies, no telemetry, no network requests
- Theme is pure JSON + manifest — zero runtime code execution
- `.vsix` contains only: `package.json`, `themes/Matrix-color-theme.json`, `images/*`, `LICENSE`, `README.md`, `CHANGELOG.md`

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
- Initial release of Matrix Theme

---

## Migration Guide (0.x → 1.0.0)

If you had custom `workbench.colorCustomizations` or `editor.tokenColorCustomizations` for Matrix Theme, you may need to update them:

```json
// Old (0.x) publisher ID
"[Matrix Theme]": { ... }

// New (1.0.0) publisher ID
"[Matrix]": { ... }
```

The theme `label` in `package.json` remains `"Matrix"`, so the theme name in the Color Theme picker is unchanged.

---

## Links

- **Repository**: https://github.com/Take-Tree-Organization/matrix-theme
- **Marketplace**: https://marketplace.visualstudio.com/items?itemName=Take-Tree-Organization.matrix-theme
- **Original Fork Source**: https://github.com/UstymUkhman/matrix-theme
- **Issues**: https://github.com/Take-Tree-Organization/matrix-theme/issues