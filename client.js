/**
 * Obsidian AnuPpuccin theme for the DeepSeek Harness web client.
 *
 * Source palette: Catppuccin Mocha as shipped by AnuPpuccin 1.6.0.  Light
 * mode offers the two AnuPpuccin light flavors used here: Atom Light (its
 * blue accent) and Solarized Light (its default rosewater accent).  The
 * vault on this computer uses "obsidian" (dark) with AnuPpuccin; its accent
 * resolves to rosewater rgb(245, 224, 220).
 *
 * Only the public theme service is used.  Values are passed as { light, dark }
 * pairs, as required by ctx.theme.overrideTokens.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-theme-obsidian',
  factory(require) {
    const React = require('react');

    // Colours are [r, g, b] triples so translucent variants stay easy to derive.
    const MOCHA = {
      rosewater: [245, 224, 220],
      flamingo: [242, 205, 205],
      pink: [245, 194, 231],
      mauve: [203, 166, 247],
      red: [243, 139, 168],
      maroon: [235, 160, 172],
      peach: [250, 179, 135],
      yellow: [249, 226, 175],
      green: [166, 227, 161],
      teal: [148, 226, 213],
      sky: [137, 220, 235],
      sapphire: [116, 199, 236],
      blue: [135, 176, 249],
      lavender: [180, 190, 254],
      text: [198, 208, 245],
      subtext1: [179, 188, 223],
      subtext0: [161, 168, 201],
      overlay2: [142, 149, 179],
      overlay1: [123, 129, 157],
      overlay0: [105, 109, 134],
      surface2: [86, 89, 112],
      surface1: [67, 70, 90],
      surface0: [49, 50, 68],
      base: [30, 30, 46],
      mantle: [24, 24, 37],
      crust: [17, 17, 27],
      white: [255, 255, 255],
      accent: [245, 224, 220],
    };

    // Values from the vault's AnuPpuccin theme.css:
    // .theme-light.ctp-atom-light { --ctp-accent: var(--ctp-blue); }
    const ATOM_LIGHT = {
      rosewater: [229, 148, 121],
      flamingo: [197, 103, 131],
      pink: [166, 37, 104],
      mauve: [166, 37, 164],
      red: [231, 85, 69],
      maroon: [231, 101, 69],
      peach: [227, 86, 73],
      yellow: [152, 104, 0],
      green: [78, 162, 76],
      teal: [0, 188, 182],
      sky: [0, 132, 188],
      sapphire: [0, 119, 188],
      blue: [61, 116, 246],
      lavender: [152, 84, 151],
      text: [56, 58, 66],
      subtext1: [77, 80, 91],
      subtext0: [99, 102, 116],
      overlay2: [123, 124, 138],
      overlay1: [148, 148, 158],
      overlay0: [174, 173, 179],
      surface2: [201, 197, 197],
      surface1: [218, 216, 216],
      surface0: [237, 237, 237],
      base: [250, 250, 250],
      mantle: [234, 234, 235],
      crust: [219, 219, 220],
      white: [255, 255, 255],
      accent: [61, 116, 246],
    };

    // .theme-light.ctp-solarized-light comes from AnuPpuccin's ext palette.
    // Solarized does not override --ctp-accent, so the default rosewater accent
    // resolves to this palette's rosewater (227, 131, 89).
    const SOLARIZED_LIGHT = {
      rosewater: [227, 131, 89],
      flamingo: [241, 142, 168],
      pink: [211, 54, 130],
      mauve: [108, 113, 196],
      red: [220, 50, 47],
      maroon: [220, 60, 46],
      peach: [203, 75, 22],
      yellow: [181, 137, 0],
      green: [133, 153, 0],
      teal: [42, 161, 152],
      sky: [42, 145, 161],
      sapphire: [39, 168, 211],
      blue: [38, 139, 210],
      lavender: [139, 143, 222],
      text: [0, 43, 54],
      subtext1: [7, 54, 66],
      subtext0: [10, 76, 92],
      overlay2: [77, 96, 102],
      overlay1: [88, 110, 117],
      overlay0: [101, 123, 131],
      surface2: [131, 148, 150],
      surface1: [145, 160, 161],
      surface0: [173, 184, 184],
      base: [253, 246, 227],
      mantle: [237, 232, 214],
      crust: [224, 215, 184],
      white: [255, 255, 255],
      accent: [227, 131, 89],
    };

    const LIGHT_PALETTES = {
      atom: { label: 'Atom', palette: ATOM_LIGHT },
      solarized: { label: 'Solarized', palette: SOLARIZED_LIGHT },
    };
    const LIGHT_PALETTE_STORAGE_KEY = 'dsh.obsidian-theme.lightPalette';
    let lightPaletteId = 'atom';
    try {
      const saved = window.localStorage.getItem(LIGHT_PALETTE_STORAGE_KEY);
      if (saved !== null && Object.prototype.hasOwnProperty.call(LIGHT_PALETTES, saved)) lightPaletteId = saved;
    } catch {
      // Storage may be unavailable in hardened webviews; Atom stays the default.
    }

    const UI_ZOOM_STORAGE_KEY = 'dsh.obsidian-theme.uiZoom';
    const UI_ZOOM_MIN = 0.75;
    const UI_ZOOM_MAX = 1.5;
    const UI_ZOOM_STEP = 0.05;
    const UI_ZOOM_DEFAULT = 1;
    /** Round to the 5% grid and clamp to the supported 75–150% range. */
    const normalizeZoom = (value) => {
      const parsed = Number(value);
      if (!Number.isFinite(parsed)) return UI_ZOOM_DEFAULT;
      const clamped = Math.min(UI_ZOOM_MAX, Math.max(UI_ZOOM_MIN, parsed));
      const steps = Math.round(clamped * 100 / (UI_ZOOM_STEP * 100));
      return Math.round(steps * UI_ZOOM_STEP * 100) / 100;
    };
    let uiZoom = UI_ZOOM_DEFAULT;
    try {
      const savedZoom = window.localStorage.getItem(UI_ZOOM_STORAGE_KEY);
      if (savedZoom !== null) uiZoom = normalizeZoom(savedZoom);
    } catch {
      // Keep 100% for this page lifetime when storage is unavailable.
    }

    const c = (p, name) => `rgb(${p[name].join(', ')})`;
    const a = (p, name, opacity) => `rgba(${p[name].join(', ')}, ${opacity})`;
    const mix = (first, percent, second) => `color-mix(in srgb, ${first} ${percent}%, ${second})`;

    /**
     * Build one palette's value for every token we customise.  The semantic
     * roles mirror the AnuPpuccin CSS: base/mantle/crust for backgrounds,
     * surface0-2 for raised controls and borders, overlay/subtext/text for
     * labels, and the accent (rosewater in Mocha, blue in Atom Light) for
     * interactive and selected states.
     */
    function build(p, dark) {
      const accent = c(p, 'accent');
      const base = c(p, 'base');
      const mantle = c(p, 'mantle');
      const crust = c(p, 'crust');
      const surface0 = c(p, 'surface0');
      const surface1 = c(p, 'surface1');
      const surface2 = c(p, 'surface2');
      const text = c(p, 'text');
      const white = c(p, 'white');
      const hoverLight = mix(white, 76, base);
      const hoverDarker = mix(accent, 86, 'rgb(0, 0, 0)');

      return {
        '--dsw-alias-appearance-selected-border': accent,
        '--dsw-alias-appearance-selected-fill': dark ? surface0 : mantle,

        // ---- Page and raised surfaces (AnuPpuccin card layout colours) ----
        '--dsw-alias-bg-base': base,
        '--dsw-alias-bg-document-preview': base,
        '--dsw-alias-bg-document-selection': a(p, 'accent', dark ? 0.25 : 0.22),
        '--dsw-alias-bg-layer-1': dark ? mix(surface0, 30, base) : hoverLight,
        '--dsw-alias-bg-layer-2': dark ? mix(surface0, 58, base) : white,
        '--dsw-alias-bg-layer-3': dark ? surface0 : white,
        '--dsw-alias-bg-layer-4': dark ? surface1 : mantle,
        '--dsw-alias-bg-mask-1': dark ? a(p, 'crust', 0.6) : a(p, 'text', 0.28),
        '--dsw-alias-bg-mask-2': dark ? a(p, 'crust', 0.3) : a(p, 'text', 0.15),
        '--dsw-alias-bg-mask-3': dark ? a(p, 'crust', 0.55) : a(p, 'text', 0.33),
        '--dsw-alias-bg-mask-drop': dark ? a(p, 'crust', 0.72) : a(p, 'base', 0.72),
        '--dsw-alias-bg-mask-photo': 'rgba(17, 17, 27, 0.88)',
        '--dsw-alias-bg-module-platform': dark ? mix(surface0, 45, base) : hoverLight,
        '--dsw-alias-bg-multi-select': dark ? surface0 : mantle,
        '--dsw-alias-bg-overlay': dark ? surface0 : white,
        '--dsw-alias-bg-presentation-stage': crust,
        '--dsw-alias-bg-skeleton': a(p, 'text', dark ? 0.08 : 0.07),

        // ---- Hairlines, cards and separators ----
        '--dsw-alias-border-inverted': a(p, 'text', 0.08),
        '--dsw-alias-border-inverted2': a(p, 'text', 0.11),
        '--dsw-alias-border-l1': a(p, 'text', dark ? 0.07 : 0.1),
        '--dsw-alias-border-l2': surface0,
        '--dsw-alias-border-l2-darkmode-thin': dark ? a(p, 'text', 0.07) : surface0,
        '--dsw-alias-border-l3': surface1,
        '--dsw-alias-border-l4': surface2,
        '--dsw-alias-border-selected': accent,
        '--dsw-alias-card-fill': dark ? mix(surface0, 30, base) : mix(white, 60, base),
        '--dsw-alias-card-fill-hover': dark ? mix(surface0, 48, base) : white,
        '--dsw-alias-card-tile-fill': dark ? a(p, 'text', 0.06) : a(p, 'white', 0.6),

        // ---- Brand and accent family ----
        '--dsw-alias-brand-primary': accent,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
        '--dsw-alias-brand-text': text,
        '--dsw-alias-button-contrast-fill': text,
        '--dsw-alias-button-elevated-fill': dark ? surface0 : white,
        '--dsw-alias-button-floating-fill': dark ? surface0 : white,
        '--dsw-alias-button-floating-hover': dark ? surface1 : hoverLight,
        '--dsw-alias-button-ghost-active-border': surface2,
        '--dsw-alias-button-ghost-active-fill': dark ? surface0 : mantle,
        '--dsw-alias-button-ghost-active-hover': dark ? surface1 : crust,
        '--dsw-alias-button-info-fill': accent,
        '--dsw-alias-button-info-hover': dark ? mix(accent, 85, white) : hoverDarker,
        '--dsw-alias-button-primary-dimmed': dark ? surface0 : mantle,
        '--dsw-alias-button-primary-fill': accent,
        '--dsw-alias-button-primary-hover': dark ? mix(accent, 86, white) : hoverDarker,
        '--dsw-alias-button-tool-bar-fill': dark ? a(p, 'crust', 0.6) : a(p, 'base', 0.62),
        '--dsw-alias-button-tool-bar-fill-invisible': dark ? a(p, 'crust', 0.36) : a(p, 'base', 0.36),
        '--dsw-alias-button-tool-bar-hover': dark ? a(p, 'crust', 0.72) : a(p, 'mantle', 0.75),

        // ---- Interactive hovers and selections ----
        '--dsw-alias-interactive-bg-active': a(p, 'text', dark ? 0.14 : 0.12),
        '--dsw-alias-interactive-bg-hover': a(p, 'text', dark ? 0.075 : 0.065),
        '--dsw-alias-interactive-bg-hover-accent': a(p, 'accent', dark ? 0.22 : 0.18),
        '--dsw-alias-interactive-bg-hover-danger': a(p, 'red', dark ? 0.16 : 0.1),
        '--dsw-alias-interactive-bg-hover-solid': dark ? surface0 : mantle,

        // ---- Text hierarchy ----
        '--dsw-alias-label-primary': text,
        '--dsw-alias-label-primary-bluish': dark ? text : c(p, 'blue'),
        '--dsw-alias-label-primary-dimmed': c(p, 'subtext1'),
        '--dsw-alias-label-primary-foreground': dark ? crust : white,
        '--dsw-alias-label-secondary': c(p, 'subtext1'),
        '--dsw-alias-label-tertiary': c(p, 'subtext0'),
        '--dsw-alias-label-caption': c(p, 'overlay2'),
        '--dsw-alias-label-dimmed': c(p, 'overlay0'),
        '--dsw-alias-label-on-color': white,
        '--dsw-alias-label-shimmer': a(p, 'text', dark ? 0.45 : 0.3),
        '--dsw-alias-label-document-preview': c(p, 'subtext1'),
        '--dsw-alias-label-deep-diving': dark ? mix(c(p, 'mauve'), 55, c(p, 'blue')) : mix(c(p, 'blue'), 70, c(p, 'mauve')),
        '--dsw-alias-label-deep-diving-shimmer': dark ? mix(c(p, 'lavender'), 65, c(p, 'blue')) : mix(c(p, 'blue'), 65, c(p, 'lavender')),
        '--dsw-alias-menu-icon': c(p, 'subtext1'),
        '--dsw-alias-link': dark ? c(p, 'lavender') : c(p, 'blue'),
        '--dsw-alias-toast-action': dark ? c(p, 'lavender') : c(p, 'blue'),

        // ---- Markdown and code ----
        '--dsw-alias-markdown-citation': dark ? surface0 : mantle,
        '--dsw-alias-markdown-code-block': dark ? crust : mantle,
        '--dsw-alias-markdown-code-block-banner': dark ? mantle : crust,
        '--dsw-alias-markdown-code-segment-selected': dark ? surface0 : white,
        '--dsw-alias-markdown-code-segment-unselected': dark ? crust : mantle,
        '--dsw-alias-markdown-inline-code': dark ? surface0 : mantle,
        '--dsw-alias-markdown-placeholder': mantle,
        '--dsw-alias-markdown-tag': dark ? surface0 : mantle,

        // ---- Status colours (Catppuccin green / red / yellow / mauve) ----
        '--dsw-alias-state-business-primary': accent,
        '--dsw-alias-state-business-tertiary': dark ? mix(accent, 16, base) : mix(accent, 14, base),
        '--dsw-alias-state-done-primary': c(p, 'mauve'),
        '--dsw-alias-state-error-primary': c(p, 'red'),
        '--dsw-alias-state-error-secondary': c(p, 'red'),
        '--dsw-alias-state-idle-primary': c(p, 'overlay0'),
        '--dsw-alias-state-success-primary': c(p, 'green'),
        '--dsw-alias-state-success-secondary': c(p, 'green'),
        '--dsw-alias-state-success-tertiary': dark ? mix(c(p, 'green'), 16, base) : mix(c(p, 'green'), 14, base),
        '--dsw-alias-state-warn-label': c(p, 'yellow'),
        '--dsw-alias-state-warn-primary': c(p, 'yellow'),
        '--dsw-alias-state-warn-secondary': c(p, 'peach'),
        '--dsw-alias-state-warn-tertiary': dark ? mix(c(p, 'yellow'), 16, base) : mix(c(p, 'yellow'), 18, base),
        '--dsw-alias-switch-thumb': dark ? text : white,

        // ---- Diffs ----
        '--dsw-alias-code-diff-added': a(p, 'green', dark ? 0.14 : 0.12),
        '--dsw-alias-code-diff-deleted': a(p, 'red', dark ? 0.14 : 0.12),
        '--dsw-alias-file-diff-added-bg': dark ? mix(c(p, 'green'), 16, base) : mix(c(p, 'green'), 14, white),
        '--dsw-alias-file-diff-added-gutter': dark ? mix(c(p, 'green'), 10, base) : mix(c(p, 'green'), 10, white),
        '--dsw-alias-file-diff-added-marker': c(p, 'green'),
        '--dsw-alias-file-diff-deleted-bg': dark ? mix(c(p, 'red'), 16, base) : mix(c(p, 'red'), 12, white),
        '--dsw-alias-file-diff-deleted-gutter': dark ? mix(c(p, 'red'), 10, base) : mix(c(p, 'red'), 9, white),
        '--dsw-alias-file-diff-deleted-marker': c(p, 'red'),

        // ---- Charts and JSON trees ----
        '--dsw-alias-chart-messages': c(p, 'blue'),
        '--dsw-alias-chart-system': c(p, 'overlay2'),
        '--dsw-alias-chart-tools': c(p, 'mauve'),
        '--dsw-alias-trajectory-accent': c(p, 'blue'),
        '--dsw-alias-json-tree-hover': a(p, 'text', 0.05),
        '--dsw-alias-json-tree-icon': c(p, 'overlay2'),
        '--dsw-alias-json-tree-keyword': dark ? c(p, 'lavender') : c(p, 'mauve'),
        '--dsw-alias-json-tree-number': c(p, 'peach'),
        '--dsw-alias-json-tree-property': dark ? c(p, 'sky') : c(p, 'sapphire'),
        '--dsw-alias-json-tree-punctuation': text,
        '--dsw-alias-json-tree-string': c(p, 'green'),

        // ---- Hover cards and illustrations ----
        '--dsw-alias-hovercard-bg': dark ? surface0 : white,
        '--dsw-alias-hovercard-label-primary': text,
        '--dsw-alias-hovercard-label-secondary': c(p, 'subtext1'),
        '--dsw-alias-hovercard-label-tertiary': c(p, 'subtext0'),
        '--dsw-alias-hovercard-state-done': c(p, 'mauve'),
        '--dsw-alias-hovercard-state-error': c(p, 'red'),
        '--dsw-alias-illustration-background': dark ? mix(surface0, 30, base) : mantle,
        '--dsw-alias-illustration-backing': dark ? surface0 : crust,
        '--dsw-alias-illustration-detail': c(p, 'overlay1'),
        '--dsw-alias-illustration-inset': dark ? surface1 : crust,
        '--dsw-alias-illustration-shadow': dark ? surface1 : crust,
        '--dsw-alias-illustration-surface': dark ? surface1 : crust,

        // ---- Menus, tooltips, toasts and scrollbars ----
        '--dsw-menu-surface-fill': dark ? a(p, 'surface0', 0.95) : 'rgba(250, 251, 253, 0.96)',
        '--dsw-alias-menu-group-header-fill': dark ? a(p, 'surface0', 0.96) : a(p, 'base', 0.96),
        '--dsw-alias-toast-bg': dark ? surface0 : text,
        '--dsw-alias-toast-label': white,
        '--dsw-alias-tooltip-bg': dark ? surface1 : text,
        '--dsw-alias-tooltip-key-bg': dark ? surface2 : mix(text, 80, white),
        '--dsw-alias-tooltip-label': white,
        '--dsw-alias-scrollbar-bg-l1': dark ? surface0 : surface1,
        '--dsw-alias-scrollbar-bg-l2': surface1,
        '--dsw-alias-scrollbar-hover-l1': dark ? c(p, 'overlay0') : c(p, 'overlay1'),
        '--dsw-alias-scrollbar-hover-l2': dark ? c(p, 'overlay0') : c(p, 'overlay1'),

        // ---- Composer, sidebar, inputs and other specific surfaces ----
        '--dsw-specific-bubble': dark ? mix(surface0, 60, base) : mix(accent, 10, base),
        '--dsw-specific-bubble-highlight': dark ? surface0 : mix(accent, 16, base),
        '--dsw-specific-file-upload-track': a(p, 'text', 0.08),
        '--dsw-specific-guide-hero': dark ? surface1 : mantle,
        '--dsw-specific-input-major': dark ? mix(surface0, 42, base) : white,
        '--dsw-specific-login-input': dark ? mix(surface0, 30, base) : white,
        '--dsw-specific-selector': dark ? mix(surface0, 50, base) : white,
        // The Obsidian AnuPpuccin card layout keeps the file tree on the base
        // surface and lets tinted folder cards supply the hierarchy.
        '--dsw-specific-sidebar-fill': base,
        '--dsw-specific-sidebar-nav-item-active': dark ? surface0 : crust,
        '--dsw-specific-sidebar-nav-item-active-accent': dark ? mix(surface0, 82, accent) : mix(accent, 14, base),
        '--dsw-specific-sidebar-right-flash': dark ? white : c(p, 'blue'),
        '--dsw-specific-tip': dark ? surface0 : crust,

        // Used by the scoped folder-card and Cards-layout rules below; carried
        // through the theme layer so the selected light flavor supplies its own
        // lavender and crust.
        '--dsh-obsidian-lavender': c(p, 'lavender'),
        '--dsh-obsidian-crust': crust,
      };
    }

    const darkTokens = build(MOCHA, true);
    /** Build the complete { light, dark } layer for the selected light flavor. */
    function buildOverrides() {
      const flavor = LIGHT_PALETTES[lightPaletteId] ?? LIGHT_PALETTES.atom;
      const lightTokens = build(flavor.palette, false);
      const result = {};
      for (const name of Object.keys(darkTokens)) {
        result[name] = { dark: darkTokens[name], light: lightTokens[name] ?? darkTokens[name] };
      }
      return result;
    }

    const paletteListeners = new Set();
    const subscribePalette = (listener) => {
      paletteListeners.add(listener);
      return () => paletteListeners.delete(listener);
    };
    const getLightPalette = () => lightPaletteId;
    const zoomListeners = new Set();
    const subscribeZoom = (listener) => {
      zoomListeners.add(listener);
      return () => zoomListeners.delete(listener);
    };
    const getUiZoom = () => uiZoom;

    // A little structure on top of the token palette, in the spirit of the
    // vault's clear-tabs.css and clear-folders.css snippets.  Tokens keep this
    // automatically in step with the active Light / Dark palette.
    const WORKSPACE_CSS = `
      /* Obsidian clear-tabs, adapted to the conversation view tabs (对话 / 轨迹). */
      [data-conversation-tabs] {
        align-items: center;
        gap: 8px;
      }
      [data-conversation-tabs] > button[role="tab"] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        min-height: 32px;
        margin: 0;
        padding: 5px 14px;
        border: none;
        border-radius: var(--dsw-radius-sm);
        background-color: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent);
        color: var(--dsw-alias-label-secondary);
        font-size: 16px;
        line-height: 22px;
        font-weight: 500;
        transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease;
      }
      [data-conversation-tabs] > button[role="tab"]::after {
        display: none;
      }
      [data-conversation-tabs] > button[role="tab"] > * {
        max-width: none;
      }
      [data-conversation-tabs] > button[role="tab"]:hover {
        background-color: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      [data-conversation-tabs] > button[role="tab"][aria-selected="true"],
      [data-conversation-tabs] > button[role="tab"][aria-selected="true"]:hover {
        background-color: var(--dsw-alias-brand-primary);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 16%, transparent);
        color: var(--dsw-alias-label-primary-foreground);
        font-weight: 600;
      }
      [data-conversation-tabs] > button[role="tab"]:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      [data-conversation-tabs] > button[role="tab"][aria-selected="true"]:focus-visible {
        outline-color: var(--dsw-alias-brand-primary);
      }

      /* Workspace sidebar: raise its section label and row titles to 16px. */
      [data-sidebar-workspace-header] [class*="_sectionLabel"] {
        font-size: 16px;
        line-height: 22px;
      }
      [data-row-key^="workspace:"] [class*="_title"],
      [data-row-key^="session:"] [class*="_title"] {
        font-size: 16px;
        line-height: 22px;
      }

      /* Obsidian clear-folders: rounded, tinted folder cards with an inset hairline.
         Collapsed folders use AnuPpuccin's lavender at 8% fill / 23% stroke;
         expanded ones switch to the accent at 13% / 46%, like the vault's CSS. */
      div[data-row-key^="workspace:"] {
        --dsh-obsidian-card-tint: var(--dsh-obsidian-lavender);
        border-radius: 7px;
        margin-bottom: 4px;
        background-color: color-mix(in srgb, var(--dsh-obsidian-card-tint) 8%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-obsidian-card-tint) 23%, transparent);
        transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease;
      }
      div[data-row-key^="workspace:"]:hover {
        background-color: color-mix(in srgb, var(--dsh-obsidian-card-tint) 19%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-obsidian-card-tint) 58%, transparent);
      }
      div[data-row-key^="workspace:"][aria-expanded="true"] {
        --dsh-obsidian-card-tint: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-brand-primary);
        background-color: color-mix(in srgb, var(--dsh-obsidian-card-tint) 13%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-obsidian-card-tint) 46%, transparent);
      }
      div[data-row-key^="workspace:"][aria-expanded="true"] > [class*="_slot"] {
        color: var(--dsw-alias-brand-primary);
      }
      div[data-row-key^="workspace:"][aria-expanded="true"]:hover {
        background-color: color-mix(in srgb, var(--dsh-obsidian-card-tint) 19%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsh-obsidian-card-tint) 58%, transparent);
      }

      /* Session rows sit in the same workspace tree: quiet by default, tinted
         lavender on hover, and accented with a hairline when they are selected. */
      div[data-row-key^="session:"] {
        border-radius: 7px;
        transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease;
      }
      div[data-row-key^="session:"]:hover {
        background-color: color-mix(in srgb, var(--dsh-obsidian-lavender) 12%, transparent);
      }
      div[data-row-key^="session:"][aria-selected="true"] {
        background-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, transparent);
      }

      /* Workspace Layout variant = Cards (AnuPpuccin anp-card-layout).
         The frame is the crust gutter; the sidebar, conversation and right
         sidebar are separate 16px-rounded base cards with a surface0 hairline. */
      div[class$="_frame"]:has(> div[class$="_sidebarCol"]) {
        background-color: var(--dsh-obsidian-crust);
      }
      html[data-windows-titlebar] div[class$="_frame"]:has(> div[class$="_sidebarCol"]),
      html[data-windows-titlebar] div[class$="_frame"]:has(> div[class$="_sidebarCol"])::before {
        background-color: var(--dsh-obsidian-crust);
      }
      div[class$="_sidebarCol"],
      div[class$="_centerCol"] {
        background-color: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        box-shadow: 0 3px 4px rgba(0, 0, 0, 0.05);
      }
      /* AppFrame ships a higher-specificity Windows rule that rounds only the
         centre card's top-left corner. Repeat the card shape at matching
         specificity so all four corners stay rounded on Windows desktop. */
      html[data-windows-titlebar] div[class$="_sidebarCol"],
      html[data-windows-titlebar] div[class$="_centerCol"] {
        background-color: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        box-shadow: 0 3px 4px rgba(0, 0, 0, 0.05);
      }
      /* macOS desktop: AppFrame normally paints a translucent vibrancy wash on
         the sidebar, a centre left separator, and a base ground for the right
         track. Those [data-platform='darwin'] rules outrank the generic card
         selectors above, so restate the opaque card treatment here. The
         sidebar is excluded only while it is a narrow-window drawer overlay. */
      html[data-platform="darwin"] div[class$="_frame"]:has(> div[class$="_sidebarCol"]) {
        background-color: var(--dsh-obsidian-crust);
      }
      html[data-platform="darwin"] div[class$="_frame"]:not([data-sidebar-drawer]) > div[class$="_sidebarCol"] {
        background: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l2);
      }
      html[data-platform="darwin"] div[class$="_centerCol"] {
        background-color: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        box-shadow: 0 3px 4px rgba(0, 0, 0, 0.05);
      }
      html[data-platform="darwin"] div[class$="_frame"][data-sidebar-collapsed] > div[class$="_centerCol"] {
        border-left: 1px solid var(--dsw-alias-border-l2);
      }
      html[data-platform="darwin"] div[class$="_rightbarCol"] {
        background-color: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        margin: 0;
      }
      div[class$="_sidebarCol"] {
        margin: 8px 0 8px 8px;
      }
      div[class$="_centerCol"] {
        margin: 8px;
      }
      /* The right sidebar is painted by SidebarRight's absolutely positioned
         DockKit panel, not by the empty grid column. That panel keeps the
         original track width (from --dsh-sidebar-right-panel-width), so leave
         the column un-margined and inset/shrink the real panel instead. */
      div[class$="_rightbarCol"] {
        background-color: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        margin: 0;
      }
      /* DockKit keeps the collapsed panel mounted but slides and hides its
         contents. Paint the card only while the panel is open, otherwise the
         recoloured panel is an empty card covering the conversation after close. */
      div[class$="_rightbarCol"] [data-sidebar-right-panel="push"][data-sidebar-right-open] {
        top: 8px;
        right: 8px;
        bottom: 8px;
        width: calc(var(--dsh-sidebar-right-panel-width) - 8px);
        box-sizing: border-box;
        background-color: var(--dsw-alias-bg-base);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        box-shadow: 0 3px 4px rgba(0, 0, 0, 0.05);
      }
      /* DockKit's pane normally paints an opaque base rectangle (and a left
         seam). Inside the right card it must be transparent so the inset,
         rounded panel shows through without a second square surface. */
      div[class$="_rightbarCol"] [data-sidebar-right-panel="push"][data-sidebar-right-open] section[class*="_tabHost"][data-dockkit-pane] {
        background: transparent;
        border-left: none;
      }
      /* Keep the built-in drag handles centred in the new 8px card gutters.
         (The right handle's stock JS left mixes the zoomed viewport with the
         unscaled column width at UI zoom != 100%; the plugin measures both
         column boxes and publishes the unscaled gutter centres as variables.)
         A 16px hit strip makes the whole visible gutter easy to grab. */
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"] {
        width: 16px;
        margin-left: -8px;
      }
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"][data-side="sidebar"] {
        left: var(--dsh-obsidian-sidebar-handle-left) !important;
      }
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"][data-side="rightbar"] {
        left: var(--dsh-obsidian-rightbar-handle-left) !important;
      }
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"]::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 4px;
        height: 36px;
        border-radius: 999px;
        background: var(--dsw-alias-brand-primary);
        opacity: 0;
        pointer-events: none;
        transform: translate(-50%, -50%) scaleY(0.7);
        transition: opacity 120ms ease, transform 120ms ease;
      }
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"]:hover::after,
      div[class$="_frame"][data-dsh-obsidian-handles] > div[class$="_handle"][data-dragging]::after {
        opacity: 0.65;
        transform: translate(-50%, -50%) scaleY(1);
      }
      /* Do not draw a card around the zero-width collapsed tracks. */
      div[class$="_frame"]:has(> div[class$="_sidebarCol"])[data-sidebar-collapsed] > div[class$="_sidebarCol"] {
        margin: 0;
        border: 0;
        border-radius: 0;
        box-shadow: none;
      }

      /* Settings → General → Preferences: light flavor selector (Atom / Solarized). */
      .dsh-obsidian-palette-row {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px 0;
        border-bottom: 0.5px solid var(--dsw-alias-border-l2);
      }
      .dsh-obsidian-palette-title {
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-obsidian-palette-desc {
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-obsidian-palette-options {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .dsh-obsidian-palette-option {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px 8px 10px;
        border: 1px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 14px;
        line-height: 22px;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease;
      }
      .dsh-obsidian-palette-option:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        border-color: var(--dsw-alias-border-l4);
      }
      .dsh-obsidian-palette-option[aria-pressed="true"] {
        border-color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent);
        font-weight: 600;
      }
      .dsh-obsidian-palette-option:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .dsh-obsidian-palette-swatch {
        flex: none;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent);
      }
      .dsh-obsidian-palette-swatch[data-palette="atom"] {
        background: linear-gradient(135deg, #fafafa 0 48%, #3d74f6 48% 100%);
      }
      .dsh-obsidian-palette-swatch[data-palette="solarized"] {
        background: linear-gradient(135deg, #fdf6e3 0 48%, #e38359 48% 100%);
      }

      /* Interface zoom controls (settings row, order 13). */
      .dsh-obsidian-zoom-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .dsh-obsidian-zoom-slider {
        flex: 1 1 160px;
        min-width: 120px;
        height: 24px;
        accent-color: var(--dsw-alias-brand-primary);
        cursor: pointer;
      }
      .dsh-obsidian-zoom-value {
        min-width: 4.5ch;
        text-align: right;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-obsidian-zoom-button {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 34px;
        height: 34px;
        padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-bg-module-platform);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 14px;
        line-height: 22px;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease;
      }
      .dsh-obsidian-zoom-button:hover:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover);
        border-color: var(--dsw-alias-border-l4);
      }
      .dsh-obsidian-zoom-button:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .dsh-obsidian-zoom-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
    `;

    /** Install the scoped rule set and return an exact disposer for it. */
    function installWorkspaceStyles() {
      if (typeof CSSStyleSheet === 'function' && 'adoptedStyleSheets' in document) {
        try {
          const sheet = new CSSStyleSheet();
          sheet.replaceSync(WORKSPACE_CSS);
          document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
          return () => {
            document.adoptedStyleSheets = document.adoptedStyleSheets.filter(candidate => candidate !== sheet);
          };
        } catch {
          // Older engines fall through to a regular <style> element.
        }
      }
      const style = document.createElement('style');
      style.dataset.dshObsidianWorkspace = '';
      style.textContent = WORKSPACE_CSS;
      document.head.appendChild(style);
      return () => style.remove();
    }

    return {
      inject: ['theme', 'locale', 'slots'],
      apply(ctx) {
        let removeTokenLayer = null;

        /** Install (or replace) the theme layer for the selected light flavor. */
        const installTokens = () => {
          removeTokenLayer = ctx.theme.overrideTokens('@local/dsh-theme-obsidian', buildOverrides());
        };
        const setLightPalette = (id) => {
          if (!Object.prototype.hasOwnProperty.call(LIGHT_PALETTES, id)) return;
          if (id === lightPaletteId) return;
          lightPaletteId = id;
          try {
            window.localStorage.setItem(LIGHT_PALETTE_STORAGE_KEY, id);
          } catch {
            // The in-memory choice still applies for this page lifetime.
          }
          installTokens();
          for (const listener of paletteListeners) listener();
        };

        ctx.effect(() => {
          installTokens();
          return () => {
            if (removeTokenLayer !== null) removeTokenLayer();
            removeTokenLayer = null;
          };
        });
        ctx.effect(() => installWorkspaceStyles());

        /**
         * Apply the UI zoom on the document root. The zoom is deliberately
         * scoped to this page/profile (not Electron's global zoom factor), so
         * every panel including portals scales together. The previous inline
         * value is restored exactly when the plugin or its effect is disposed.
         */
        ctx.effect(() => {
          const root = document.documentElement;
          const previousZoom = root.style.zoom;
          let frame = null;
          let sidebarCol = null;
          let rightbarCol = null;
          let resizeObserver = null;
          let mutationObserver = null;

          /** Centre both DSH drag handles in the actual card gutters. */
          const updateHandleGeometry = () => {
            if (!frame || !frame.isConnected || !sidebarCol || !rightbarCol) return;
            const z = uiZoom;
            const sidebarRight = sidebarCol.getBoundingClientRect().right / z;
            const rightbarLeft = rightbarCol.getBoundingClientRect().left / z;
            frame.style.setProperty('--dsh-obsidian-sidebar-handle-left', (sidebarRight + 4) + 'px');
            frame.style.setProperty('--dsh-obsidian-rightbar-handle-left', (rightbarLeft - 4) + 'px');
            frame.setAttribute('data-dsh-obsidian-handles', '');
          };

          const bind = () => {
            if (frame && frame.isConnected) return true;
            const next = document.querySelector('div[class$="_frame"]');
            if (!next) return false;
            const nextSidebar = next.querySelector('div[class$="_sidebarCol"]');
            const nextRightbar = next.querySelector('div[class$="_rightbarCol"]');
            if (!nextSidebar || !nextRightbar) return false;
            frame = next;
            sidebarCol = nextSidebar;
            rightbarCol = nextRightbar;
            if (typeof ResizeObserver !== 'undefined') {
              resizeObserver = new ResizeObserver(updateHandleGeometry);
              resizeObserver.observe(frame);
              resizeObserver.observe(sidebarCol);
              resizeObserver.observe(rightbarCol);
            }
            updateHandleGeometry();
            return true;
          };

          const sync = () => {
            if (uiZoom === 1) root.style.removeProperty('zoom');
            else root.style.zoom = String(uiZoom);
            if (bind()) updateHandleGeometry();
          };
          zoomListeners.add(sync);
          window.addEventListener('resize', updateHandleGeometry);
          if (!bind() && typeof MutationObserver !== 'undefined') {
            mutationObserver = new MutationObserver(() => {
              if (!bind()) return;
              if (mutationObserver) mutationObserver.disconnect();
              mutationObserver = null;
            });
            mutationObserver.observe(root, { childList: true, subtree: true });
          }
          sync();
          return () => {
            zoomListeners.delete(sync);
            window.removeEventListener('resize', updateHandleGeometry);
            if (resizeObserver) resizeObserver.disconnect();
            if (mutationObserver) mutationObserver.disconnect();
            if (frame) {
              frame.style.removeProperty('--dsh-obsidian-sidebar-handle-left');
              frame.style.removeProperty('--dsh-obsidian-rightbar-handle-left');
              frame.removeAttribute('data-dsh-obsidian-handles');
            }
            root.style.zoom = previousZoom;
          };
        });
        const setUiZoom = (value) => {
          const next = normalizeZoom(value);
          if (next === uiZoom) return;
          uiZoom = next;
          try {
            window.localStorage.setItem(UI_ZOOM_STORAGE_KEY, String(next));
          } catch {
            // The live zoom still applies for this page lifetime.
          }
          for (const listener of zoomListeners) listener();
        };

        ctx.effect(() => ctx.locale.register('dshObsidianTheme', {
          zh: {
            title: '浅色模式配色',
            description: '仅在选择「浅色」外观时生效；「深色」保持 Catppuccin Mocha。',
            options: '可选浅色配色',
            'atom.label': 'Atom 浅色',
            'solarized.label': 'Solarized 浅色',
            'zoom.title': '界面缩放',
            'zoom.description': '缩放整个 Harness 界面与文字（75%–150%，每档 5%）。只保存在当前浏览器。',
            'zoom.sliderLabel': '界面缩放比例',
            'zoom.decrease': '缩小界面',
            'zoom.increase': '放大界面',
            'zoom.reset': '恢复 100%',
          },
          en: {
            title: 'Light palette',
            description: 'Used when appearance is Light. Dark keeps Catppuccin Mocha.',
            options: 'Available light palettes',
            'atom.label': 'Atom light',
            'solarized.label': 'Solarized light',
            'zoom.title': 'Interface zoom',
            'zoom.description': 'Scales the whole Harness interface, including text and controls (75–150%, 5% steps). Saved in this browser only.',
            'zoom.sliderLabel': 'Interface zoom percentage',
            'zoom.decrease': 'Zoom out interface',
            'zoom.increase': 'Zoom in interface',
            'zoom.reset': 'Reset to 100%',
          },
        }));

        const PaletteRow = function PaletteRow({ t }) {
          const selected = React.useSyncExternalStore(subscribePalette, getLightPalette, getLightPalette);
          return React.createElement('section', { className: 'dsh-obsidian-palette-row' },
            React.createElement('div', { className: 'dsh-obsidian-palette-title' }, t('title')),
            React.createElement('div', { className: 'dsh-obsidian-palette-desc' }, t('description')),
            React.createElement('div', { className: 'dsh-obsidian-palette-options', role: 'group', 'aria-label': t('options') },
              ['atom', 'solarized'].map(id => React.createElement('button', {
                key: id,
                type: 'button',
                className: 'dsh-obsidian-palette-option',
                'aria-pressed': selected === id,
                onClick: () => setLightPalette(id),
              },
              React.createElement('span', { className: 'dsh-obsidian-palette-swatch', 'data-palette': id, 'aria-hidden': 'true' }),
              React.createElement('span', null, t(id + '.label'))))));
        };

        ctx.effect(() => ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'obsidian-light-palette',
          order: 12,
          locale: 'dshObsidianTheme',
        }, PaletteRow)));

        const ZoomRow = function ZoomRow({ t }) {
          const zoom = React.useSyncExternalStore(subscribeZoom, getUiZoom, getUiZoom);
          const percent = Math.round(zoom * 100);
          const change = (delta) => setUiZoom(percent / 100 + delta / 100);
          const button = (label, ariaLabel, onClick, disabled) => React.createElement('button', {
            type: 'button',
            className: 'dsh-obsidian-zoom-button',
            'aria-label': ariaLabel,
            disabled,
            onClick,
          }, label);
          return React.createElement('section', { className: 'dsh-obsidian-palette-row dsh-obsidian-zoom-row' },
            React.createElement('div', { className: 'dsh-obsidian-palette-title' }, t('zoom.title')),
            React.createElement('div', { className: 'dsh-obsidian-palette-desc' }, t('zoom.description')),
            React.createElement('div', { className: 'dsh-obsidian-zoom-controls' },
              button('−', t('zoom.decrease'), () => change(-5), percent <= Math.round(UI_ZOOM_MIN * 100)),
              React.createElement('input', {
                type: 'range',
                className: 'dsh-obsidian-zoom-slider',
                min: Math.round(UI_ZOOM_MIN * 100),
                max: Math.round(UI_ZOOM_MAX * 100),
                step: Math.round(UI_ZOOM_STEP * 100),
                value: percent,
                'aria-label': t('zoom.sliderLabel'),
                'aria-valuetext': percent + '%',
                onChange: (event) => setUiZoom(Number(event.currentTarget.value) / 100),
              }),
              React.createElement('span', { className: 'dsh-obsidian-zoom-value', 'aria-live': 'polite' }, percent + '%'),
              button('+', t('zoom.increase'), () => change(5), percent >= Math.round(UI_ZOOM_MAX * 100)),
              button(t('zoom.reset'), t('zoom.reset'), () => setUiZoom(UI_ZOOM_DEFAULT), percent === 100)));
        };

        ctx.effect(() => ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'obsidian-ui-zoom',
          order: 13,
          locale: 'dshObsidianTheme',
        }, ZoomRow)));

        // The Obsidian vault uses the dark AnuPpuccin palette.  Harness is
        // currently on "follow system", so take that one-time decision now;
        // later Light / Dark choices in Settings remain untouched on reload.
        if (ctx.theme.getTheme().preference === 'system') ctx.theme.setTheme('dark');

      },
    };
  },
});
