# dsh-overdue-theme

A warm palette for the DeepSeek Harness Web UI: cream surfaces with ink-black primary buttons and a soft purple accent in light mode, warm charcoal surfaces with an amber accent in dark mode.

It is a **theme token layer**, not a theme entry: `Settings → Appearance` gains no extra row. Pick Light, Dark, or System there and the palette follows. Text stays on its own tokens, so nothing is drawn on a wash.

<p>
  <img src="docs/preview.svg" alt="Light and dark palette preview" width="640">
</p>

## Install

From this repository:

```sh
dsh plugin --profile <your-profile> add https://github.com/Le-Overdue/DSH-theme
```

After the package is published to npm, the short form works too:

```sh
dsh plugin --profile <your-profile> add dsh-overdue-theme
```

Installed bundles load after a reload of the Web UI. Turn it off in `Settings → Plugins`; turning it off removes the token layer.

## What it changes

- The `--dsw-*` colour tokens for both color schemes: surfaces, borders, brand and buttons, labels, states, charts, Markdown and code blocks, scrollbars, and the illustration family.
- One small `<style>` rule that scales icon glyphs on hover (transform only, honours `prefers-reduced-motion`).

Tokens that later dsh releases add are not overridden and keep the built-in palette.

## Liquid glass layer (optional)

The bundle's own page in `Settings → Plugins` offers three presets for an additive glass layer:

| Preset | What it adds |
|---|---|
| Soft | 22 px frost on overlays (dialogs, menus, menu surfaces) and a gentle pop |
| Strong | 30 px frost, palette-derived rim light, springier pop, and dialogs that reveal from the click point as a circle |
| Panel | The shell itself: frame and all three columns get a 26 px frost over a palette-derived ambient sheet; panel fills drop to about 56% opacity, so contrast drops slightly by design |
| Off | No effect at all; only the palette remains |

The layer only adds `backdrop-filter`, rim light and motion. It changes **no colour value** in the palette, registers no theme, and leaves the built-in light/dark themes untouched. Buttons compress on press (transform only). Everything honours `prefers-reduced-motion`.

The shell frame and its columns ship behind build-time CSS-module hashes. The Panel preset reads the current hash out of the injected AppFrame stylesheet at runtime and matches the stable semantic suffixes (`_frame`, `_sidebarCol`, `_centerCol`, `_rightbarCol`), so an upgrade re-resolves names instead of pinning a build; if the hash cannot be found the preset silently does nothing rather than restyling the wrong element.


## What it does not do

- No network access, no telemetry.
- No settings surface, no stored data.
- No host-side code: `index.js` is an empty `apply()`, the whole feature lives in `client.js`.

## Compatibility

Built against dsh `0.2.2-rc.5`. It only uses the public `ctx.theme.overrideTokens` Client service, so it should keep working across 0.2.x releases; reinstall or reload after upgrading dsh.

## License

MIT

---

## 中文说明

用 Overdue 暖色系重绘 DSH 网页界面：浅色是奶油底色、墨黑主按钮配柔和紫强调，深色是暖炭底色配琥珀强调。

它是一个**变量图层**而不是一个主题条目，所以「设置 → 外观」里不会多出一项：在那里选浅色 / 深色 / 跟随系统，配色自动跟随。要停用在「设置 → 插件」里关掉本项。

不联网、不加设置项、不保存数据；Host 半边是空实现，全部逻辑在 `client.js` 里。
