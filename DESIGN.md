---
name: Dictum
description: A radiology reading-room interface for study worklists and dictation drafts.
colors:
  primary: "#204fca"
  primary-deep: "#173da4"
  primary-wash: "#e8efff"
  paper: "#f2f5f8"
  sheet: "#ffffff"
  ink: "#172433"
  muted: "#596a7b"
  quiet: "#536779"
  rule: "#d7dfe7"
  rule-strong: "#bdc9d5"
  success: "#17684d"
  success-wash: "#e5f3ed"
  warning: "#805100"
  warning-wash: "#fff3d8"
  danger: "#a13d39"
  danger-wash: "#fff0ee"
  focus: "#6e91ed"
  blue-foreground: "#ffffff"
  dark-paper: "#0f1720"
  dark-sheet: "#18232e"
  dark-ink: "#e8eef5"
  dark-muted: "#b7c4d2"
  dark-quiet: "#9aadc0"
  dark-rule: "#334250"
  dark-rule-strong: "#4b5c6e"
  dark-primary: "#8fb4ff"
  dark-primary-deep: "#bed1ff"
  dark-primary-wash: "#243954"
  dark-primary-foreground: "#122033"
  dark-success: "#83dcb0"
  dark-success-wash: "#1d3b31"
  dark-warning: "#f5cd7c"
  dark-warning-wash: "#40341f"
  dark-danger: "#ffaaa3"
  dark-danger-wash: "#482c2a"
  dark-focus: "#9cbaff"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(32px, 4vw, 42px)"
    fontWeight: 690
    lineHeight: 1.1
    letterSpacing: "-0.055em"
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  data:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "9px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.5
  body-small:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  body-medium:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  body-large:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  title-small:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 680
    lineHeight: 1.3
  title-compact:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 680
    lineHeight: 1.3
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 680
    lineHeight: 1.2
  title-large:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "22px"
    fontWeight: 680
    lineHeight: 1.2
  display-small:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 690
    lineHeight: 1.2
  display-compact:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "25px"
    fontWeight: 700
    lineHeight: 1.2
  display-count:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "29px"
    fontWeight: 700
    lineHeight: 1
  display-mobile:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "30px"
    fontWeight: 690
    lineHeight: 1.1
  display-mobile-large:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "34px"
    fontWeight: 690
    lineHeight: 1.1
rounded:
  square: "0px"
  mark: "7px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  input-text:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0 12px"
    height: "47px"
  tab-selected:
    textColor: "{colors.primary-deep}"
  status-saved:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success}"
---

# Design System: Dictum

## Overview

**Creative North Star: "The Clinical Accession Ledger"**

Dictum's reading-room interface treats the worklist as a working register, not a collection of floating cards. Cool paper surfaces, graphite rules, and cobalt navigation make identifiers easy to scan while keeping the current study and its draft in one continuous workspace. The system uses a restrained palette; status colors are reserved for state, and every state is named in text as well.

Typography stays workmanlike and compact: a system sans for navigation and reading, with a mono face reserved for accession identifiers. The surface is flat and deliberately legible, with selection and focus shown by contrast and rules rather than decorative depth.

**Key Characteristics:**
- Ruled, table-like study records with patient ID and accession in clear hierarchy.
- Cobalt reserved for active navigation, selection, and primary actions.
- Clinical statuses pair color with explicit text.
- Square controls and low-contrast dividers keep attention on study content.

## Colors

The light palette pairs cool neutral surfaces with cobalt interaction states and distinct clinical status inks. Dark mode composes a separate graphite surface scale with lifted text and lighter semantic accents; it does not mechanically invert the light theme.

### Primary
- **Accession Cobalt**: The primary action, selected worklist row, and active tab use cobalt; the deeper shade is reserved for hover and pressed states.

### Secondary
- **Saved Green**: A saved-draft state uses green with a pale green wash and an explicit status label.
- **Pending Amber**: A study awaiting dictation uses amber with a pale amber wash and a matching text label.
- **Error Red**: Invalid form feedback uses red and a pale red field for visibility without relying on color alone.
- **Dark Reading Surfaces**: The dark theme uses its own graphite surfaces, text hierarchy, cobalt action, and status tints.

### Neutral
- **Cool Paper**: The full-page ground separates the reading workspace from the browser canvas.
- **White Sheet**: The primary work surface and form fields remain white.
- **Graphite Ink**: Main headings and identifiers use a blue-black ink rather than pure black.
- **Muted Ink**: Supporting text remains readable while secondary to study identifiers.
- **Hairline Rule**: Thin dividers structure the ledger rows and split-pane workspace.

## Typography

**Display Font:** System sans (`ui-sans-serif`, system UI, Segoe UI fallback)<br>
**Body Font:** The same system sans stack
**Label/Mono Font:** System monospace for accession identifiers only

**Character:** Neutral, sturdy sans-serif forms keep the interface familiar and fast to scan. Monospaced identifiers are a functional distinction, not a general technical decoration.

### Hierarchy
- **Display** (690, responsive 32–42px, 1.1 line-height): The Reading room page title.
- **Headline** (680–690, 18–22px): Worklist and create-study section headings.
- **Title** (620–680, 12–15px): Study names, statuses, and field values.
- **Body** (400, 14px, 1.5 line-height): Supporting copy and form instructions.
- **Label** (700, 9–10px, uppercase with tracked lettering): Study metadata captions.
- **Data** (400, 10–11px): Accession numbers and other record identifiers.

### Named Rules
**The Identifier Rule.** Patient IDs and accession numbers must remain visually distinct from descriptive exam text; use the mono face only for accession-like values.

## Layout

The page uses a centered work surface capped at 1320px, with a safety note and page title above a two-tab workspace. The Worklist is split into a queue and a study-detail/dictation pane; the selected study remains visible while its text draft is edited. A header toggle switches between separately composed light and dark palettes. At widths below 700px, the panes stack in work order and form fields become one column. Spacing is compact within study records and broader between page-level regions.

## Elevation & Depth

The system is flat by default in both themes and uses tonal separation, borders, and a single inset selection outline instead of shadows. The page canvas, main sheet, and detail pane create just enough depth to distinguish work areas without suggesting a modal layer.

**The Flat Register Rule.** Do not add ambient shadows to ledger rows, tabs, or the main workspace; use rules and state contrast.

## Shapes

The form language is square-cornered: fields, tabs, buttons, and workspace edges use no rounding. The small brand mark has a restrained rounded corner; status dots are circular. Focus is communicated with a visible outline, not a change to the control's silhouette.

## Components

### Buttons
- **Character:** Direct, compact actions with a clear label.
- **Primary:** Cobalt background, white text, square corners, and a 42px minimum height.
- **Hover / Focus:** Hover deepens the cobalt; keyboard focus has a high-contrast outline with offset.
- **Disabled:** Neutral gray fill and text; disabled actions remain visibly unavailable.

### Chips
- **Style:** Compact text-and-dot status marks; no pill-shaped container.
- **State:** Pending and saved statuses use amber or green with explicit status wording.

### Cards / Containers
- **Corner Style:** Square.
- **Background:** White worklist and cool-toned study-detail pane.
- **Shadow Strategy:** No shadows; use thin dividers and tonal surfaces.
- **Border:** A one-pixel structural rule separates columns and list entries.
- **Internal Padding:** 16–28px in work areas, with tighter row padding.

### Inputs / Fields
- **Style:** White fill, one-pixel cool-gray border, square corners, and comfortable text inset.
- **Focus:** Cobalt border and a pale blue focus ring.
- **Error / Disabled:** Error text includes a symbol and recovery context; disabled actions use neutral styling.

### Navigation
- **Style:** Horizontal text tabs with a short cobalt underline for the selected view.
- **Interaction:** Worklist and Create study are keyboard-operable tabs; arrow keys move between them.
- **Theme:** A labeled header toggle switches palette and native control color scheme.
- **Mobile:** Tabs stay horizontal while the study panes and form content reflow vertically.

### Study Row
- **Character:** A ruled register entry with identifiers first, exam text second, and status/time aligned at the edge.
- **Selected:** Pale cobalt surface and a fine inset outline; do not use a thick colored side stripe.
- **Responsive:** Keep identifiers and status visible; allow exam text to truncate rather than forcing horizontal page scroll.

## Do's and Don'ts

### Do:
- **Do** keep patient ID, accession number, exam, and status in stable, scannable positions.
- **Do** reserve monospace for accession-like identifiers.
- **Do** pair every state color with readable text.
- **Do** preserve visible keyboard focus on tabs, buttons, and fields.

### Don't:
- **Don't** turn the register into a grid of nested cards or decorative dashboard metrics.
- **Don't** use a thick accent stripe to mark selected study rows.
- **Don't** use color as the sole status or validation signal.
- **Don't** decorate clinical labels with monospace or uppercase styling when they are not measurements or metadata.
