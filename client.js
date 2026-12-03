window.__ModuleLoader__.load({
  id: 'dsh-overdue-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const PACKAGE_ID = 'dsh-overdue-theme';
    const GLASS_STORE_KEY = PACKAGE_ID + ':glass';
    const GLASS_MODES = ['soft', 'strong', 'panel', 'calib', 'off'];

    /**
     * Micro-interaction for icon glyphs inside controls: a small scale-up reads
     * as "slightly bolder and a touch larger" at 14-18px without recolouring
     * anything, so it composes with every palette and with the host's own hover
     * styles. Transform-only and reduced-motion aware.
     */
    const ICON_HOVER_CSS = `
button svg, a[href] svg, [role='button'] svg, [role='menuitem'] svg,
[role='tab'] svg, [role='option'] svg, [role='treeitem'] svg {
  transition: scale 120ms ease-out;
  transform-origin: center;
}
button:hover svg, a[href]:hover svg, [role='button']:hover svg,
[role='menuitem']:hover svg, [role='tab']:hover svg, [role='option']:hover svg,
[role='treeitem']:hover svg,
button:focus-visible svg, a[href]:focus-visible svg, [role='button']:focus-visible svg {
  scale: 1.08;
}
@media (prefers-reduced-motion: reduce) {
  button svg, a[href] svg, [role='button'] svg, [role='menuitem'] svg,
  [role='tab'] svg, [role='option'] svg, [role='treeitem'] svg { transition: none; }
}
`;

    // @@PALETTE@@
    const palette = [
      // ── Surfaces ───────────────────────────────────────────────────────────
      ['--dsw-alias-bg-base', '#f7f3ec', '#302e2a'],
      ['--dsw-alias-bg-document-preview', '#f1ece3', '#262420'],
      ['--dsw-alias-bg-document-selection', 'rgb(132 104 187 / 30%)', 'rgb(230 154 99 / 28%)'],
      ['--dsw-alias-label-document-preview', '#5d5a52', '#cac7bf'],
      ['--dsw-alias-bg-layer-1', '#fdfbf6', '#363430'],
      ['--dsw-alias-bg-layer-2', '#f2ede4', '#3e3b36'],
      ['--dsw-alias-bg-layer-3', '#eae5dc', '#45423c'],
      ['--dsw-alias-bg-mask-1', 'rgb(36 36 38 / 24%)', 'rgb(0 0 0 / 50%)'],
      ['--dsw-alias-bg-mask-2', 'rgb(36 36 38 / 12%)', 'rgb(0 0 0 / 20%)'],
      ['--dsw-alias-bg-mask-3', 'rgb(0 0 0 / 48%)', 'rgb(0 0 0 / 48%)'],
      ['--dsw-alias-bg-mask-photo', 'rgb(0 0 0 / 88%)', 'rgb(0 0 0 / 88%)'],
      ['--dsw-alias-bg-mask-drop', 'rgb(253 251 246 / 70%)', 'rgb(41 39 35 / 70%)'],
      ['--dsw-alias-bg-module-platform', '#f2ede4', '#2c2a26'],
      ['--dsw-alias-bg-multi-select', '#f2ede4', '#2c2a26'],
      ['--dsw-alias-bg-overlay', '#fdfbf6', '#403d38'],
      ['--dsw-alias-bg-skeleton', 'rgb(36 36 38 / 5%)', 'rgb(238 233 226 / 8%)'],
      ['--dsw-alias-card-fill', '#fdfbf6', '#35332e'],
      ['--dsw-alias-card-fill-hover', '#f3eee5', '#3b3833'],
      ['--dsw-alias-card-tile-fill', 'rgb(253 251 246 / 60%)', 'rgb(238 233 226 / 5%)'],
      ['--dsw-specific-input-major', '#fdfbf6', '#363430'],
      ['--dsw-specific-login-input', '#f2ede4', '#2a2824'],
      ['--dsw-specific-selector', '#f1ece3', '#3e3b36'],
      ['--dsw-specific-tip', '#f1ece3', '#2c2a26'],
      ['--dsw-specific-guide-hero', '#e4ded4', '#45423c'],
      ['--dsw-specific-bubble', '#e9e1d1', '#413d37'],
      ['--dsw-specific-bubble-highlight', '#dfd6c2', '#4d4842'],
      ['--dsw-specific-file-upload-track', 'rgb(36 36 38 / 8%)', 'rgb(238 233 226 / 10%)'],
      ['--dsw-menu-surface-fill', 'rgb(253 251 246 / 72%)', 'rgb(76 73 68 / 90%)'],
      ['--dsw-alias-menu-group-header-fill', 'rgb(250 247 241 / 94%)', 'rgb(74 71 66 / 96%)'],
      ['--dsw-specific-menu', 'rgb(253 251 246 / 72%)', 'rgb(76 73 68 / 90%)'],
      ['--dsw-specific-sidebar-fill', '#f1ece3', '#2a2824'],
      ['--dsw-specific-sidebar-nav-item-active', '#f1ecf9', '#383530'],
      ['--dsw-specific-sidebar-nav-item-active-accent', '#e6dcf4', '#423f39'],
      ['--dsw-specific-sidebar-right-flash', '#9a82c8', '#e69a63'],

      // ── Borders ────────────────────────────────────────────────────────────
      ['--dsw-alias-border-inverted', 'rgb(0 0 0 / 0%)', 'rgb(238 233 226 / 6%)'],
      ['--dsw-alias-border-inverted2', 'rgb(0 0 0 / 0%)', 'rgb(238 233 226 / 8%)'],
      // Borders are drawn at 0.5px, which halves their apparent strength once
      // the line is blended into the surface: these values are deliberately
      // darker than the palette's own divider (#ded8c9) so a hairline still
      // reads on the cream surface.
      ['--dsw-alias-border-l1', '#d2c9b6', 'rgb(238 233 226 / 15%)'],
      ['--dsw-alias-border-l2', '#c6bca8', 'rgb(238 233 226 / 22%)'],
      ['--dsw-alias-border-l2-darkmode-thin', '#c6bca8', 'rgb(238 233 226 / 14%)'],
      ['--dsw-alias-border-l3', '#b8ad97', 'rgb(238 233 226 / 26%)'],
      ['--dsw-alias-border-l4', '#aba084', 'rgb(238 233 226 / 33%)'],
      ['--dsw-alias-border-selected', '#bda8e0', '#b08ad6'],

      // ── Brand and buttons ──────────────────────────────────────────────────
      ['--dsw-alias-brand-primary', '#7a5fb0', '#e69a63'],
      ['--dsw-alias-brand-primary-invert', '#242426', '#e69a63'],
      ['--dsw-alias-brand-primary-new-colorprimary-new-color', '#7a5fb0', '#e69a63'],
      ['--dsw-alias-brand-text', '#242426', '#ececea'],
      ['--dsw-alias-button-primary-fill', '#242426', '#e69a63'],
      ['--dsw-alias-button-primary-hover', '#3d3b36', '#f0ae7d'],
      ['--dsw-alias-button-primary-dimmed', '#eae5dc', '#3a3229'],
      ['--dsw-alias-button-contrast-fill', '#3d3b36', '#ececea'],
      ['--dsw-alias-button-elevated-fill', '#fdfbf6', '#3c3934'],
      ['--dsw-alias-button-floating-fill', '#fdfbf6', '#35332e'],
      ['--dsw-alias-button-floating-hover', '#f3eee5', '#3e3b36'],
      ['--dsw-alias-button-ghost-active-border', '#aaa398', '#706d67'],
      ['--dsw-alias-button-ghost-active-fill', '#eae5dc', '#3c3934'],
      ['--dsw-alias-button-ghost-active-hover', '#e4ded4', '#45423e'],
      ['--dsw-alias-button-info-fill', '#8f74c4', '#e69a63'],
      ['--dsw-alias-button-info-hover', '#9f85ce', '#f0ae7d'],
      ['--dsw-alias-button-tool-bar-fill', 'rgb(84 85 87 / 50%)', 'rgb(84 85 87 / 50%)'],
      ['--dsw-alias-button-tool-bar-fill-invisible', 'rgb(31 31 31 / 36%)', 'rgb(31 31 31 / 36%)'],
      ['--dsw-alias-button-tool-bar-hover', 'rgb(84 85 87 / 60%)', 'rgb(84 85 87 / 60%)'],

      // ── Labels ─────────────────────────────────────────────────────────────
      ['--dsw-alias-label-primary', '#242426', '#ececea'],
      ['--dsw-alias-label-primary-dimmed', '#242426', '#dcd9d3'],
      ['--dsw-alias-label-primary-foreground', '#fdfbf6', '#241a12'],
      ['--dsw-alias-label-primary-inverted', '#fdfbf6', '#302e2a'],
      ['--dsw-alias-label-primary-bluish', '#3f5a70', '#c9d6dd'],
      ['--dsw-alias-label-secondary', '#6f6c65', '#a5a29b'],
      ['--dsw-alias-label-tertiary', '#8a857b', '#959187'],
      ['--dsw-alias-label-caption', '#8a857b', '#908c82'],
      ['--dsw-alias-label-dimmed', '#ded9cf', '#403d38'],
      // Dark ink in the dark palette: the two consumers paint it on the amber
      // send circle and on the error chip. Anything that paints it on a dark
      // fill instead would be invisible — use label-primary-* for those.
      ['--dsw-alias-label-on-color', '#fdfbf6', '#241a12'],
      ['--dsw-alias-label-shimmer', 'rgb(36 36 38 / 30%)', 'rgb(238 233 226 / 45%)'],
      ['--dsw-alias-label-deep-diving', '#7a5fb0', '#e8b48c'],
      ['--dsw-alias-label-deep-diving-shimmer', 'rgb(154 130 200 / 45%)', 'rgb(230 154 99 / 45%)'],
      ['--dsw-alias-menu-icon', '#3d3b36', '#dad7d1'],
      ['--dsw-alias-link', '#7d60b3', '#e9a06c'],
      ['--dsw-alias-hovercard-bg', '#33302c', '#4c4944'],
      ['--dsw-alias-hovercard-label-primary', '#fdfbf6', '#fbfbf9'],
      ['--dsw-alias-hovercard-label-secondary', '#d6d3c8', '#cfccc5'],
      ['--dsw-alias-hovercard-label-tertiary', '#b3b0a5', '#a9a79e'],
      ['--dsw-alias-hovercard-state-done', '#c9b3ea', '#e0c9f7'],
      ['--dsw-alias-hovercard-state-error', '#e58e80', '#f0a094'],
      ['--dsw-alias-toast-bg', '#33302c', '#4c4944'],
      ['--dsw-alias-toast-label', '#fdfbf6', '#fbfbf9'],
      ['--dsw-alias-toast-action', '#c3a9ee', '#f0ae7d'],
      ['--dsw-alias-tooltip-bg', '#33302c', '#4c4944'],
      ['--dsw-alias-tooltip-label', '#fdfbf6', '#fbfbf9'],
      ['--dsw-alias-tooltip-key-bg', 'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)', 'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)'],

      // ── States ─────────────────────────────────────────────────────────────
      ['--dsw-alias-state-error-primary', '#c94d3d', '#de6b5f'],
      ['--dsw-alias-state-error-secondary', '#d9705f', '#de6b5f'],
      ['--dsw-alias-state-idle-primary', '#c9c2b2', '#67645e'],
      ['--dsw-alias-state-success-primary', '#3f876a', '#63b587'],
      ['--dsw-alias-state-success-secondary', '#5f9d80', '#7cc49b'],
      ['--dsw-alias-state-success-tertiary', '#e9f0e3', '#22302a'],
      ['--dsw-alias-state-warn-primary', '#d9a52e', '#d9a52e'],
      ['--dsw-alias-state-warn-secondary', '#f7c742', '#f7c742'],
      ['--dsw-alias-state-warn-tertiary', '#fbf0cc', '#382f1c'],
      ['--dsw-alias-state-warn-label', '#a8791f', '#e8a95a'],
      ['--dsw-alias-state-done-primary', '#8468bb', '#c9a3f2'],
      ['--dsw-alias-state-business-primary', '#7a5fb0', '#e69a63'],
      ['--dsw-alias-state-business-tertiary', '#efe8f8', '#3b2c1f'],
      ['--dsw-alias-switch-thumb', '#fdfbf6', '#a5a29b'],

      // ── Interaction ────────────────────────────────────────────────────────
      ['--dsw-alias-interactive-bg-hover', 'rgb(36 36 38 / 5%)', 'rgb(238 233 226 / 7%)'],
      ['--dsw-alias-interactive-bg-hover-solid', '#f2ede4', '#3e3b36'],
      ['--dsw-alias-interactive-bg-hover-accent', 'rgb(132 104 187 / 12%)', 'rgb(230 154 99 / 18%)'],
      ['--dsw-alias-interactive-bg-hover-danger', 'rgb(201 77 61 / 6%)', 'rgb(222 107 95 / 15%)'],
      ['--dsw-alias-interactive-bg-active', 'rgb(36 36 38 / 9%)', 'rgb(238 233 226 / 14%)'],
      ['--dsw-alias-turn-trigger-bg', '#f1ede4', 'rgb(238 233 226 / 7%)'],
      ['--dsw-alias-turn-trigger-bg-hover', 'rgb(36 36 38 / 5%)', 'rgb(238 233 226 / 14%)'],

      // ── Charts and trajectory ──────────────────────────────────────────────
      ['--dsw-alias-chart-messages', '#557b91', '#7b9aa4'],
      ['--dsw-alias-chart-system', '#8a857b', '#a5a29b'],
      ['--dsw-alias-chart-tools', '#9a82c8', '#e69a63'],
      ['--dsw-alias-trajectory-accent', '#9a82c8', '#e69a63'],

      // ── Markdown and code ──────────────────────────────────────────────────
      ['--dsw-alias-markdown-citation', '#f1ece3', '#45423c'],
      ['--dsw-alias-markdown-code-block', '#f1ede4', '#272520'],
      ['--dsw-alias-markdown-code-block-banner', '#f1ede4', '#2c2a26'],
      ['--dsw-alias-markdown-code-segment-selected', '#fdfbf6', '#45423c'],
      ['--dsw-alias-markdown-code-segment-unselected', '#eae5dc', '#272520'],
      ['--dsw-alias-markdown-inline-code', '#f1ede4', '#2d2b27'],
      ['--dsw-alias-markdown-placeholder', '#f1ece3', '#2c2a26'],
      ['--dsw-alias-markdown-tag', '#f1ece3', '#2c2a26'],
      ['--dsw-alias-json-tree-hover', 'rgb(36 36 38 / 4%)', 'rgb(238 233 226 / 5%)'],
      ['--dsw-alias-json-tree-icon', '#6f6c65', '#9b988f'],
      ['--dsw-alias-json-tree-keyword', '#6a4aa8', '#c4a9ee'],
      ['--dsw-alias-json-tree-number', '#6a4aa8', '#c4a9ee'],
      ['--dsw-alias-json-tree-property', '#8a4a6b', '#d7a3bd'],
      ['--dsw-alias-json-tree-punctuation', '#242426', '#e9e6e0'],
      ['--dsw-alias-json-tree-string', '#a1402f', '#f0a08e'],
      ['--dsw-alias-code-diff-added', 'rgb(63 135 106 / 10%)', 'rgb(99 181 135 / 12%)'],
      ['--dsw-alias-code-diff-deleted', 'rgb(201 77 61 / 10%)', 'rgb(222 107 95 / 12%)'],
      ['--dsw-alias-file-diff-added-bg', '#e9efdd', '#26382c'],
      ['--dsw-alias-file-diff-added-gutter', '#eff4e7', '#1d2a20'],
      ['--dsw-alias-file-diff-added-marker', '#3f876a', '#41c977'],
      ['--dsw-alias-file-diff-deleted-bg', '#f8e9e5', '#3f2621'],
      ['--dsw-alias-file-diff-deleted-gutter', '#fbf1ee', '#2c1a15'],
      ['--dsw-alias-file-diff-deleted-marker', '#b8452f', '#fa423e'],

      // ── Scrollbars and illustration ────────────────────────────────────────
      ['--dsw-alias-scrollbar-bg-l1', '#e6e0d7', '#585550'],
      ['--dsw-alias-scrollbar-bg-l2', '#e6e0d7', '#615e58'],
      ['--dsw-alias-scrollbar-hover-l1', '#d4cec4', '#615e58'],
      ['--dsw-alias-scrollbar-hover-l2', '#c8c1b4', '#6c6962'],
      ['--dsw-alias-illustration-background', '#f2ede4', '#2c2a26'],
      ['--dsw-alias-illustration-backing', '#d9d3ca', '#4c4944'],
      ['--dsw-alias-illustration-detail', '#cac4ba', '#706d67'],
      ['--dsw-alias-illustration-inset', '#eae5dc', '#4c4944'],
      ['--dsw-alias-illustration-shadow', '#eae5dc', '#4c4944'],
      ['--dsw-alias-illustration-surface', '#eae5dc', '#57544f'],

      // ── macOS vibrancy sidebar (inert on Windows; kept so the palette is
      //    complete on every platform) ───────────────────────────────────────
      ['--dsw-specific-sidebar-glass-collapsed-fill', 'transparent', 'rgb(255 255 255 / 15%)'],
      ['--dsw-specific-sidebar-glass-collapsed-hover', 'rgb(36 36 38 / 5%)', 'rgb(255 255 255 / 20%)'],
      ['--dsw-specific-sidebar-glass-fill', 'rgb(253 251 246 / 55%)', 'rgb(255 255 255 / 15%)'],
      ['--dsw-specific-sidebar-glass-hover', 'rgb(253 251 246 / 30%)', 'rgb(255 255 255 / 20%)'],
      ['--dsw-specific-sidebar-tint', 'color-mix(in srgb, #f1ece3 40%, transparent)', 'color-mix(in srgb, #2a2824 50%, transparent)'],
      ['--dsw-specific-sidebar-wash-bottom', 'rgb(154 130 200 / 7%)', 'rgb(230 154 99 / 6%)'],
      ['--dsw-specific-sidebar-wash-bottom-clear', 'rgb(154 130 200 / 0%)', 'rgb(230 154 99 / 0%)'],
      ['--dsw-specific-sidebar-wash-top', 'rgb(154 130 200 / 9%)', 'rgb(230 154 99 / 7%)'],
      ['--dsw-specific-sidebar-wash-top-clear', 'rgb(154 130 200 / 0%)', 'rgb(230 154 99 / 0%)'],
    ];
const tokens = {};
    for (const [name, light, dark] of palette) tokens[name] = { light, dark };

    /**
     * Liquid glass — an additive layer, never a palette.
     *
     * Design rules it follows, in the user's terms:
     *  - the two Overdue palettes above keep every colour value untouched; this
     *    layer only adds blur, rim light, and motion, and reads the active
     *    scheme through the host's own --dsw-* tokens;
     *  - nothing about the built-in themes is registered or replaced: the theme
     *    registry is never written, only the user's own palette layer is;
     *  - surfaces without a public hook (the shipped columns paint their own
     *    backgrounds behind hashed module classes) are left exactly as shipped,
     *    so a DSH upgrade cannot silently restyle the wrong element.
     *
     * The two user-facing versions:
     *  - soft   : overlays get a 22px frost and a gentle pop; buttons compress.
     *  - strong : 30px frost + saturated rim light + springier pop + the
     *             bubble-from-click dialog reveal.
     *  - off    : no effect at all.
     */
    const GLASS_CSS = `
html[data-dsh-glass='soft'], html[data-dsh-glass='strong'] {
  --lg-blur: 26px;
  --lg-sat: 1.5;
  --lg-pop: 240ms;
  --lg-ease: cubic-bezier(.22,1.06,.36,1);
}
html[data-dsh-glass='strong'] {
  --lg-blur: 42px;
  --lg-sat: 1.75;
  --lg-pop: 320ms;
  --lg-ease: cubic-bezier(.16,1.12,.36,1);
}

/* 1. Frost the layer surfaces that are already translucent overlays. */
html[data-dsh-glass='soft'] [role='dialog'],
html[data-dsh-glass='soft'] [role='menu'],
html[data-dsh-glass='soft'] [data-menu-material],
html[data-dsh-glass='soft'] [data-portal] > [role='dialog'],
html[data-dsh-glass='strong'] [role='dialog'],
html[data-dsh-glass='strong'] [role='menu'],
html[data-dsh-glass='strong'] [data-menu-material],
html[data-dsh-glass='strong'] [data-portal] > [role='dialog'] {
  -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat)) contrast(1.03);
  backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat)) contrast(1.03);
}

/* 2. Rim light — derived from the palette's own border token, no new hue. */
html[data-dsh-glass='strong'] [role='dialog'],
html[data-dsh-glass='strong'] [data-menu-material] {
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-border-l2) 78%, transparent),
    inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-inverted) 10%, transparent),
    0 26px 60px -32px rgb(0 0 0 / 42%);
}

/* 3. Liquid pop for menus and dialogs (retract is the component's own exit). */
@keyframes dshLgPop {
  from { opacity: .55; transform: scale(.955) translateY(-3px); filter: blur(5px); }
  to   { opacity: 1;    transform: scale(1)    translateY(0);    filter: blur(0); }
}
html[data-dsh-glass='strong'] [role='dialog'] {
  animation: dshLgPop var(--lg-pop) var(--lg-ease) both;
  transform-origin: top left;
}

/* 4. Button press: compress and rebound. Transform only, so no colour moves. */
html:is([data-dsh-glass='soft'], [data-dsh-glass='strong'])
  button:not(:disabled):not([aria-disabled='true']) {
  transition: transform 190ms cubic-bezier(.34,1.46,.64,1);
}
html:is([data-dsh-glass='soft'], [data-dsh-glass='strong'])
  button:not(:disabled):not([aria-disabled='true']):active {
  transform: scale(.972);
}
html[data-dsh-glass='strong']
  button:not(:disabled):not([aria-disabled='true']):active {
  transform: scale(.955);
}

@media (prefers-reduced-motion: reduce) {
  html[data-dsh-glass] [role='menu'],
  html[data-dsh-glass] [role='dialog'],
  html[data-dsh-glass] [data-menu-material] {
    animation: none !important;
  }
  html[data-dsh-glass] button { transition: none !important; transform: none !important; }
}

/* 5. "panel" — the whole shell becomes glass.
      This is the only preset that touches surface opacity: the shipped shell
      frame and column wrappers are re-tinted from their own tokens with an
      alpha, so hue stays the palette's. Text contrast drops slightly by
      definition; it is opt-in and reversible. */
#dsh-lg-wall {
  position: fixed;
  inset: -6%;
  z-index: 0;
  display: none;
  pointer-events: none;
  background:
    radial-gradient(42% 40% at 14% 10%,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent) 0%, transparent 72%),
    radial-gradient(38% 36% at 88% 16%,
      color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent) 0%, transparent 74%),
    radial-gradient(50% 46% at 62% 96%,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent) 0%, transparent 76%),
    linear-gradient(160deg,
      var(--dsw-alias-bg-base) 0%,
      color-mix(in srgb, var(--dsw-specific-sidebar-fill) 76%, var(--dsw-alias-bg-base)) 52%,
      var(--dsw-alias-bg-base) 100%);
  filter: saturate(1.12);
}
html[data-dsh-glass='panel'] { --lg-blur: 26px; --lg-sat: 1.46; }
html[data-dsh-glass='panel'] #dsh-lg-wall { display: block; }
html[data-dsh-glass='panel'] .dsh-lg-shell {
  background: transparent !important;
  position: relative;
  z-index: 1;
}
/* Every ancestor between the frame and body paints an opaque fill too; without
   this the ambient sheet hides behind them and the preset looks like a no-op. */
html[data-dsh-glass='panel'] .dsh-lg-root {
  background: transparent !important;
}
html[data-dsh-glass='panel'] .dsh-lg-panel {
  background-color: color-mix(in srgb, var(--dsw-alias-bg-base) 56%, transparent) !important;
  -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat)) contrast(1.02);
  backdrop-filter: blur(var(--lg-blur)) saturate(var(--lg-sat)) contrast(1.02);
}
/* Column wrappers only lay out; their own opaque fill would hide the sheet. */
html[data-dsh-glass='panel'] .dsh-lg-panel > * {
  background-color: transparent !important;
}
/* The card look: rounded shell + rim light + an edge refraction ring, the same
   three pieces the demo template uses. */
html[data-dsh-glass='panel'] .dsh-lg-panel {
  position: relative;
  isolation: isolate;
  border-radius: 18px;
  overflow: hidden;
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-border-l2) 72%, transparent),
    inset 0 1px 0 color-mix(in srgb, #ffffff 16%, transparent),
    0 26px 60px -34px rgb(0 0 0 / 55%);
}
html[data-dsh-glass='panel'] .dsh-lg-panel::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  pointer-events: none;
  transform: scale(1.06);
  -webkit-backdrop-filter: blur(10px) saturate(1.7) contrast(1.05);
  backdrop-filter: blur(10px) saturate(1.7) contrast(1.05);
  -webkit-mask-image: radial-gradient(closest-side,
      transparent 82%, rgba(0, 0, 0, .55) 95%, #000 100%);
  mask-image: radial-gradient(closest-side,
      transparent 82%, rgba(0, 0, 0, .55) 95%, #000 100%);
  background:
    conic-gradient(from 200deg at 50% 50%,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, transparent) 0%,
      transparent 22%,
      color-mix(in srgb, var(--dsw-alias-state-business-primary) 40%, transparent) 46%,
      transparent 68%,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, transparent) 86%),
    linear-gradient(150deg,
      color-mix(in srgb, #ffffff 18%, transparent) 0%,
      transparent 28%, transparent 74%,
      color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent) 100%);
  mix-blend-mode: overlay;
  opacity: .85;
}
/* 6. "calib" — draws exactly what the plugin recognised, so a screenshot can
      prove the detection instead of guessing. No colour or blur changes. */
html[data-dsh-glass='calib'] .dsh-lg-shell {
  outline: 3px dashed #ff5a5a !important;
  outline-offset: -3px;
}
html[data-dsh-glass='calib'] .dsh-lg-panel {
  outline: 2px dashed #43d17a !important;
  outline-offset: -2px;
}
html[data-dsh-glass='calib'] .dsh-lg-surface {
  outline: 2px dotted #4d8dff !important;
  outline-offset: -2px;
}
html[data-dsh-glass='calib'] .dsh-lg-surfacegrad {
  outline: 2px dotted #b06bff !important;
  outline-offset: -2px;
}
`;

    /* ---------- persisted version choice ---------- */
    function readGlassMode() {
      try {
        const raw = window.localStorage.getItem(GLASS_STORE_KEY);
        if (raw && GLASS_MODES.includes(raw)) return raw;
      } catch (error) { /* storage may be unavailable on non-loopback pages */ }
      return 'soft';
    }

    function writeGlassMode(mode) {
      if (!GLASS_MODES.includes(mode)) return;
      try { window.localStorage.setItem(GLASS_STORE_KEY, mode); } catch (error) { /* ignore */ }
      document.documentElement.setAttribute('data-dsh-glass', mode);
      document.dispatchEvent(new CustomEvent(GLASS_EVENT, { detail: mode }));
    }

    const GLASS_EVENT = 'dsh-overdue-theme:glass';
    const SHELL_WALL_ID = 'dsh-lg-wall';

    /**
     * Shell detection WITHOUT build hashes.
     *
     * The layout renders a stable `data-shell-overlay` child inside the frame
     * element (it is app code, not hashed CSS). Its parent is the frame, and the
     * frame's remaining element children are the sidebar / center / rightbar
     * columns. Hash-derived names are kept only as a fallback.
     */
    function tagShell() {
      const taggedShells = new Set();

      const overlay = document.querySelector('[data-shell-overlay]');
      const frame = overlay && overlay.parentElement;
      if (frame) {
        frame.classList.add('dsh-lg-shell');
        taggedShells.add(frame);
        for (const child of frame.children) {
          if (child === overlay) continue;
          if (child.hasAttribute('data-shell-leading')) continue;
          if (child.hasAttribute('data-shell-overlay')) continue;
          if (child.offsetWidth < 60 || child.offsetHeight < 60) continue;
          child.classList.add('dsh-lg-panel');
        }
      }

      // Fallback: build-time module hashes (harmless when absent).
      const hashes = new Set();
      document.querySelectorAll('style[data-plugin-css]').forEach((tag) => {
        const id = tag.getAttribute('data-plugin-css') || '';
        const match = /(?:^|\/)([A-Za-z0-9]+)_frame\b/.exec(tag.textContent || '');
        if (id.indexOf('AppFrame') === -1) return;
        if (match) hashes.add(match[1]);
      });
      hashes.forEach((hash) => {
        document.querySelectorAll('[class*="' + hash + '_"]').forEach((el) => {
          const className = typeof el.className === 'string' ? el.className : '';
          if (className.indexOf(hash + '_frame') !== -1) {
            el.classList.add('dsh-lg-shell');
            taggedShells.add(el);
          }
          if (className.indexOf(hash + '_sidebarCol') !== -1 ||
              className.indexOf(hash + '_centerCol') !== -1 ||
              className.indexOf(hash + '_rightbarCol') !== -1) {
            el.classList.add('dsh-lg-panel');
          }
        });
      });

      // Opaque ancestors above the frame would hide the ambient sheet.
      taggedShells.forEach((element) => {
        let node = element.parentElement;
        while (node && node !== document.body) {
          node.classList.add('dsh-lg-root');
          node = node.parentElement;
        }
      });
    }

    function ensureWallpaper() {
      if (document.getElementById(SHELL_WALL_ID)) return;
      const wall = document.createElement('div');
      wall.id = SHELL_WALL_ID;
      wall.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(wall, document.body.firstChild);
    }

    function clearShell() {
      document.querySelectorAll('.dsh-lg-shell, .dsh-lg-panel, .dsh-lg-root').forEach((el) => {
        el.classList.remove('dsh-lg-shell');
        el.classList.remove('dsh-lg-panel');
        el.classList.remove('dsh-lg-root');
      });
      const wall = document.getElementById(SHELL_WALL_ID);
      if (wall) wall.remove();
    }

    /* ---------- dialog reveal from the click point ---------- */
    const reducedMotion = () =>
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function bubbleFromPoint(dialog, point) {
      if (!dialog || !point || reducedMotion()) return;
      if (document.documentElement.getAttribute('data-dsh-glass') === 'off') return;
      const rect = dialog.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ox = Math.min(Math.max(point.x - rect.left, 6), rect.width - 6);
      const oy = Math.min(Math.max(point.y - rect.top, 6), rect.height - 6);
      const far = Math.hypot(
        Math.max(ox, rect.width - ox),
        Math.max(oy, rect.height - oy)
      ) * 1.06;
      try {
        const animation = dialog.animate(
          [
            { clipPath: 'circle(0px at ' + ox + 'px ' + oy + 'px)', opacity: 0.4 },
            { clipPath: 'circle(' + far + 'px at ' + ox + 'px ' + oy + 'px)', opacity: 1 },
          ],
          { duration: 420, easing: 'cubic-bezier(.16,1.12,.36,1)' }
        );
        animation.finished.then(() => animation.cancel()).catch(() => {});
      } catch (error) { /* animate is optional */ }
    }

    /* ---------- runtime tagging ---------- */
    const OVERLAY_SELECTOR = "[role='dialog'], [aria-modal='true'], [role='menu'], [role='listbox'], [data-menu-material]";

    function tagOverlays(root, pointer) {
      const scope = root && root.querySelectorAll ? root : document;
      const candidates = [];
      if (scope.nodeType === 1 && scope.matches && scope.matches(OVERLAY_SELECTOR)) {
        candidates.push(scope);
      }
      scope.querySelectorAll(OVERLAY_SELECTOR).forEach((el) => candidates.push(el));
        candidates.forEach((el) => {
        if (el.dataset.dshLgTagged === '1') return;
        el.dataset.dshLgTagged = '1';
        if (el.getAttribute('role') === 'dialog' || el.getAttribute('aria-modal') === 'true') {
          bubbleFromPoint(el, pointer);
        }
      });
    }

    /**
     * The config page the bundle gets from Plugin Manager
     * (`plugins.bundle.config`, keyed by this package name).
     */
    const GLASS_LABELS = {
      soft: '玻璃·柔和',
      strong: '玻璃·明显',
      panel: '玻璃·全面',
      calib: '玻璃·校准',
      off: '玻璃·关闭',
    };

    /**
     * A one-click cycle in the sidebar foot: the most discoverable surface in the
     * app, and it needs no page, no form, and no reload.
     */
    function GlassCycleButton() {
      const mode = React.useState(readGlassMode);
      const current = mode[0];
      const setCurrent = mode[1];
      const status = React.useState(shellStatus);
      const shell = status[0];
      const setShell = status[1];
      React.useEffect(() => {
        const timer = window.setInterval(() => {
          try { setShell(shellStatus()); } catch (error) { /* ignore */ }
        }, 1200);
        return () => window.clearInterval(timer);
      }, []);
      const cycle = () => {
        const order = ['soft', 'strong', 'panel', 'calib', 'off'];
        const next = order[(order.indexOf(current) + 1) % order.length];
        writeGlassMode(next);
        setCurrent(next);
      };
      return h(
        'button',
        {
          type: 'button',
          onClick: cycle,
          title: '点击切换液态玻璃：柔和 → 明显 → 全面 → 关闭',
          'aria-label': '切换液态玻璃效果',
          style: {
            padding: '5px 9px',
            borderRadius: '9px',
            border: '1px solid var(--dsw-alias-border-l1)',
            background: 'transparent',
            color: 'var(--dsw-alias-label-secondary)',
            font: 'inherit',
            fontSize: '11px',
            lineHeight: 1.4,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          },
        },
        (GLASS_LABELS[current] || GLASS_LABELS.soft) + ' ' +
          shell.shell + '/' + shell.panels + '/' + (shell.color + shell.grad)
          + (shell.grad ? 'g' : '')
      );
    }

    const SURFACE_MIN_AREA = 1600;
    const SURFACE_MAX_PER_COLUMN = 1200;

    /** Elements whose own fill we rewrote, with the inline style to restore. */
    const surfaceRecords = new Map();

    function restoreSurfaces() {
      surfaceRecords.forEach((cssText, el) => { el.style.cssText = cssText; });
      surfaceRecords.clear();
    }

    function rgbaWithAlpha(color, alpha) {
      const match = /rgba?\(([^)]+)\)/.exec(color);
      if (!match) return null;
      const parts = match[1].split(',').map((part) => part.trim());
      if (parts.length < 3) return null;
      const hadAlpha = parts.length === 4 ? parseFloat(parts[3]) : 1;
      if (!(hadAlpha > 0.6)) return null;
      return 'rgba(' + parts[0] + ', ' + parts[1] + ', ' + parts[2] + ', ' + alpha + ')';
    }

    const surfaceStats = { color: 0, gradient: 0 };

    /**
     * The columns are layout wrappers: the opaque fill a user actually sees is
     * painted one or more levels below them. In the panel preset, walk each
     * column and translucify the large, fully opaque, gradient-free surfaces so
     * the ambient sheet behind becomes visible.
     */
    function clearSurfaceMarks() {
      document.querySelectorAll('.dsh-lg-surface').forEach((el) => el.classList.remove('dsh-lg-surface'));
    }

    function paintSurfaces() {
      const mode = document.documentElement.getAttribute('data-dsh-glass');
      clearSurfaceMarks();
      const active = mode === 'panel' || mode === 'calib' || mode === 'strong';
      surfaceStats.color = 0;
      surfaceStats.gradient = 0;
      if (!active) { restoreSurfaces(); return 0; }

      const columns = mode === 'strong' ? [] : document.querySelectorAll('.dsh-lg-panel');
      columns.forEach((column) => {
        let processed = 0;
        column.querySelectorAll('*').forEach((el) => {
          if (processed >= SURFACE_MAX_PER_COLUMN) return;
          if (el.classList.contains('dsh-lg-panel') || el.classList.contains('dsh-lg-shell')) return;
          const rect = el.getBoundingClientRect();
          if (rect.width * rect.height < SURFACE_MIN_AREA) return;
          const style = window.getComputedStyle(el);
          const hasGradient = style.backgroundImage !== 'none';
          const translucent = rgbaWithAlpha(style.backgroundColor, 0.62);
          if (!hasGradient && !translucent) return;
          processed += 1;
          if (mode === 'calib') {
            if (hasGradient) { el.classList.add('dsh-lg-surfacegrad'); surfaceStats.gradient += 1; }
            else { el.classList.add('dsh-lg-surface'); surfaceStats.color += 1; }
            return;
          }
          if (!surfaceRecords.has(el)) surfaceRecords.set(el, el.style.cssText);
          if (hasGradient) {
            el.style.setProperty('background-image', 'none', 'important');
            el.style.setProperty('background-color',
              'color-mix(in srgb, var(--dsw-alias-bg-base) 62%, transparent)', 'important');
          } else {
            el.style.setProperty('background-color', translucent, 'important');
          }
          el.style.setProperty('backdrop-filter', 'blur(26px) saturate(1.5)', 'important');
          el.style.setProperty('-webkit-backdrop-filter', 'blur(26px) saturate(1.5)', 'important');
        });
      });
      // Dialogs and modals ship a near-opaque fill; translucify it in this
      // preset so the frost behind actually reads.
      document.querySelectorAll("[role='dialog'], [aria-modal='true'], [data-menu-material], [role='menu']").forEach((dialog) => {
        const style = window.getComputedStyle(dialog);
        const hasGradient = style.backgroundImage !== 'none';
        const translucent = rgbaWithAlpha(style.backgroundColor, 0.86);
        if (!hasGradient && !translucent) return;
        if (mode === 'calib') {
          if (hasGradient) { dialog.classList.add('dsh-lg-surfacegrad'); surfaceStats.gradient += 1; }
          else { dialog.classList.add('dsh-lg-surface'); surfaceStats.color += 1; }
          return;
        }
        if (!surfaceRecords.has(dialog)) surfaceRecords.set(dialog, dialog.style.cssText);
        if (hasGradient) {
          dialog.style.setProperty('background-image', 'none', 'important');
          dialog.style.setProperty('background-color',
            'color-mix(in srgb, var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-base)) 86%, transparent)', 'important');
        } else {
          dialog.style.setProperty('background-color', translucent, 'important');
        }
        dialog.style.setProperty('backdrop-filter', 'blur(30px) saturate(1.5)', 'important');
        dialog.style.setProperty('-webkit-backdrop-filter', 'blur(30px) saturate(1.5)', 'important');
      });
      return surfaceRecords.size;
    }
    /** Live self-check so the page itself can prove what it found in this build. */
    function shellStatus() {
      return {
        shell: document.querySelectorAll('.dsh-lg-shell').length,
        panels: document.querySelectorAll('.dsh-lg-panel').length,
        wall: document.getElementById(SHELL_WALL_ID) ? 1 : 0,
        surfaces: surfaceRecords.size,
        grad: surfaceStats.gradient,
        color: surfaceStats.color,
      };
    }

    function GlassSettings(props) {
      const mode = React.useState(readGlassMode);
      const current = mode[0];
      const setCurrent = mode[1];
      const status = React.useState(shellStatus);
      const shell = status[0];
      const setShell = status[1];
      const choose = (next) => { writeGlassMode(next); setCurrent(next); };

      React.useEffect(() => {
        const timer = window.setInterval(() => {
          try { setShell(shellStatus()); } catch (error) { /* ignore */ }
        }, 1200);
        return () => window.clearInterval(timer);
      }, []);

      const options = [
        ['soft', '柔和', '玻璃模糊 22px，浮层轻微弹起，按钮轻压缩'],
        ['strong', '明显', '玻璃模糊 30px、边缘光与更强弹起，弹窗从点击点展开'],
        ['panel', '全面', '连侧栏、中栏、右栏一起玻璃化：会调低面板底色不透明度（约 56%）并铺一层同色系环境光，对比度会下降一点，可随时切回'],
        ['calib', '校准', '不改变观感，只用虚线框把插件识别到的外壳/栏/表层画出来，用来排查'],
        ['off', '关闭', '完全不加效果，只保留 Overdue 配色'],
      ];

      if (props && props.view === 'summary') {
        const found = options.find((item) => item[0] === current);
        return h('span', null, '液态玻璃：' + (found ? found[1] : current));
      }

      return h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '4px 0' } },
        h(
          'div',
          { style: { fontSize: '12px', opacity: 0.72, lineHeight: 1.6 } },
          '两个效果版本，只增加模糊与动效，不改动 Overdue 配色和 DSH 自带主题。选完立即生效，无需重启。'
        ),
        h(
          'div',
          { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
          options.map((option) =>
            h(
              'button',
              {
                key: option[0],
                type: 'button',
                onClick: () => choose(option[0]),
                style: {
                  padding: '7px 12px',
                  borderRadius: '9px',
                  cursor: 'pointer',
                  font: 'inherit',
                  fontSize: '12px',
                  border: '1px solid ' + (current === option[0]
                    ? 'color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)'
                    : 'var(--dsw-alias-border-l1)'),
                  background: current === option[0]
                    ? 'color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent)'
                    : 'transparent',
                  color: 'var(--dsw-alias-label-primary)',
                },
              },
              option[1]
            )
          )
        ),
        h(
          'div',
          { style: { fontSize: '11.5px', opacity: 0.6, lineHeight: 1.6 } },
          (options.find((item) => item[0] === current) || options[0])[2]
        ),
        h(
          'div',
          { style: { fontSize: '11px', opacity: 0.45, fontVariantNumeric: 'tabular-nums' } },
          '自检：外壳 ' + shell.shell + ' · 面板 ' + shell.panels + ' · 环境层 ' + shell.wall
        )
      );
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        // 1. The palette layer. The disposer goes through ctx.effect so that
        //    disabling the bundle really removes the layer and restores the
        //    built-in palette. Without this the override outlives its plugin.
        ctx.effect(
          () => ctx.theme.overrideTokens('overdue-palette', tokens),
          'overdue-theme: palette layer'
        );

        // 2. Icon hover polish, unchanged.
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = PACKAGE_ID;
          tag.dataset.pluginCss = PACKAGE_ID + '/icon-hover';
          tag.textContent = ICON_HOVER_CSS;
          document.head.appendChild(tag);
          return () => { tag.remove(); };
        }, 'overdue-theme: icon hover polish');

        // 3. Liquid glass: markup-free, colour-free, and removable.
        ctx.effect(() => {
          const styleTag = document.createElement('style');
          styleTag.dataset.plugin = PACKAGE_ID;
          styleTag.dataset.pluginCss = PACKAGE_ID + '/liquid-glass';
          styleTag.textContent = GLASS_CSS;
          document.head.appendChild(styleTag);

          let lastPointer = null;
          const onPointerDown = (event) => {
            lastPointer = { x: event.clientX, y: event.clientY };
          };
          document.addEventListener('pointerdown', onPointerDown, true);

          document.documentElement.setAttribute('data-dsh-glass', readGlassMode());
          ensureWallpaper();
          try { tagShell(); } catch (error) { /* shell tagging is optional */ }
          try { tagOverlays(document, null); } catch (error) { /* tagging is optional */ }

          const onModeChange = () => {
            try { tagShell(); } catch (error) { /* ignore */ }
            try { paintSurfaces(); } catch (error) { /* ignore */ }
          };
          document.addEventListener(GLASS_EVENT, onModeChange);

          let shellFrame = 0;
          const scheduleShellTag = () => {
            if (shellFrame) return;
            shellFrame = window.requestAnimationFrame(() => {
              shellFrame = 0;
              onModeChange();
            });
          };

          let observer = null;
          // The shell mounts after this plugin applies, so retag for the first
          // few seconds instead of trusting a single early pass.
          let ticks = 0;
          const retagTimer = window.setInterval(() => {
            ticks += 1;
            try { tagShell(); paintSurfaces(); } catch (error) { /* ignore */ }
            if (ticks >= 25) window.clearInterval(retagTimer);
          }, 400);
          if (typeof MutationObserver === 'function') {
            observer = new MutationObserver((records) => {
              for (const record of records) {
                for (const node of record.addedNodes) {
                  if (node && node.nodeType === 1) tagOverlays(node, lastPointer);
                }
              }
              if (document.documentElement.getAttribute('data-dsh-glass') === 'panel') {
                scheduleShellTag();
              }
            });
            observer.observe(document.body, { childList: true, subtree: true });
          }

          return () => {
            observer && observer.disconnect();
            window.clearInterval(retagTimer);
            if (shellFrame) window.cancelAnimationFrame(shellFrame);
            document.removeEventListener(GLASS_EVENT, onModeChange);
            document.removeEventListener('pointerdown', onPointerDown, true);
            document.documentElement.removeAttribute('data-dsh-glass');
            document.querySelectorAll('[data-dsh-lg-tagged]').forEach((el) => {
              delete el.dataset.dshLgTagged;
            });
            try { clearShell(); } catch (error) { /* ignore */ }
            try { restoreSurfaces(); } catch (error) { /* ignore */ }
            styleTag.remove();
          };
        }, 'overdue-theme: liquid glass');

        // 4. The two-effect picker on this bundle's own Plugin Manager page.
        //    Guarded: a slot-registration problem must never take the palette
        //    (and therefore the whole UI) down with it.
        try {
          ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
            name: 'plugins.bundle.config',
            key: PACKAGE_ID,
          }, GlassSettings));
        } catch (error) {
          console.warn('[overdue-theme] glass settings page unavailable:', error);
        }

        // 5. The same picker as a tab on the Plugins page. This slot always
        //    renders, so the choice exists even when a bundle page has no
        //    Host-config form for the config cell above.
        try {
          ctx.slots.inject('plugins.tab', () => ctx.slots.register({
            name: 'plugins.tab',
            id: 'overdue-theme',
            order: 40,
            label: () => '液态玻璃',
          }, GlassSettings));
        } catch (error) {
          console.warn('[overdue-theme] glass tab unavailable:', error);
        }

        // 6. A one-click cycle in the sidebar foot — the entry point that needs
        //    nothing from the Plugins page to work.
        try {
          ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
            name: 'sidebar.footer.action',
            id: 'overdue-glass',
            order: 20,
            label: () => '液态玻璃',
          }, GlassCycleButton));
        } catch (error) {
          console.warn('[overdue-theme] glass footer action unavailable:', error);
        }
      },
    };
  },
});
