# Changelog

Notable changes to the Open Firenet Card. The headings follow the convention
used by the other Open Firenet repositories (`## Non publié`, `### New` /
`### Changes` / `### Fixes`); the text is written for users.

## Non publié

### New
- **Domain-filtered role pickers.** The visual editor now uses Home Assistant's
  `ha-entity-picker` for role overrides, filtered to the entity domain of each
  role.
- **Local demo pages.** `npm run demo` serves a standalone card preview and an
  editor preview backed by a mocked Home Assistant.

### Changes
- **Version handling.** `package.json`, the console banner and the release
  workflow now use the same version; the release workflow stamps the requested
  tag into the built bundle.
- **Security audit.** CI now audits all dependencies (including development
  tools) and fails on moderate or higher findings.
- **Documentation.** The README options, sections and roles are aligned across
  the three guides, the required entity ids are corrected in the main README,
  and the translation docs mention Italian.
- **Repository cleanup.** Removed the unused `pnpm-lock.yaml`, an unreferenced
  screenshot, and the redundant direct `playwright` dependency.
- **Changelog.** Restored the release history and removed duplicate headings.
- **Tests.** Added unit and end-to-end regression coverage for the fixes above.

### Fixes
- **Wrong-stove discovery.** Auto-discovery no longer mixes entities from
  another stove when the anchor has no `device_id`, and the card does not guess
  when several stoves are installed.
- **Read-only fan presets.** Fan preset controls are no longer rendered in
  read-only mode (`show_controls: false`); the active preset is shown as text.
- **Stored bridge password removed.** The editor no longer renders or stores a
  `bridge_password` option, so the card matches `SECURITY.md`.
- **Dead roles removed.** Unused roles, translations and demo entities that the
  card never displayed were dropped from discovery, the editor and the docs.
- **Temperature controls.** Non-finite limits and current temperatures are
  ignored, and the card no longer sends a redundant `set_temperature` call when
  already at the minimum or maximum.
- **Service error banner.** A failed service call now shows its error alongside
  the card content instead of replacing the whole card.
- **Error timer.** A new error replaces the previous auto-clear timer, and the
  timer is cleared on success and when the card is detached.
- **States context.** Duplicate or stale `states` context responses are dropped
  and unsubscribed, including responses arriving after the card is removed.

## 1.0.3-b6 (2026-12-31)

### Fixes
- Remaining French strings in the Italian translation were translated.

## 1.0.3-b5 (2026-12-31)

### New
- Warning and error messages from the stove are shown in the status section.
- A firmware update queue indicator is shown while the stove waits to cool down.

### Fixes
- JSON locale imports work with `require()` in lint-staged.
- The custom element is registered so E2E tests can load the bundle.
- Role override inputs render as text fields, and missing Italian keys were added.

## 1.03-b3 (2026-12-31)

### New
- The editor exposes a bridge password field (later removed; see Non publié).

## 1.03-b2 (2026-12-10)

### New
- The card shows the stove power switch in the Schedule & protection section.
- The card shows the comfort-mode target temperature in the Temperatures
  section (open-firenet integration v2.20+).

## 1.0.3-b1 (2026-11-23)

### New
- **Editor options.** The visual editor exposes `language`,
  `service_interval` and per-role entity overrides.
- **Italian translation.** The card and editor are available in Italian.
- **Split log operating time.** The "runtime log" sensor is shown in the
  Consumption & maintenance section (open-firenet integration v2.15+).

### Changes
- Locales are split into JSON files per language under `src/locales/`.
- Toolchain updated: ESLint 10, Vitest 5, happy-dom 21, Vite 8 and the Rollup
  plugins. Node.js 22.12+ is required; CI runs on Node 22 and 24.

### Fixes
- Power slider progress respects the configured `[min, max]` range.
- Uptime caption translations in French and Spanish.
- Collapsed Fans header links to the first available fan.
- Last-resort entity discovery respects the anchor `device_id`.
- Action methods share a single `_callServiceForRole` helper.
- `_adjustTemp` falls back to a step of 1 when `target_temp_step` is unusable.
- The `status` section is no longer offered as a toggleable section in the editor.

## v1.0.2 (2026-11-20)

### New
- **Split log operating time.** The "runtime log" sensor shows the value in
  hours as reported by open-firenet v2.15+.
- **Spanish translation.** The card and editor are available in Spanish.

### Changes
- The card logs its version to the browser console on load.
- `getCardSize` follows the visible and expanded sections.

### Fixes
- A missing configured `entity` is reported instead of rendering an empty card.
- A non-numeric or ≤ 0 `service_interval` falls back to the default instead of
  drawing a `NaN%` maintenance bar.
- The ambient temperature uses the dedicated `room_temperature` sensor.
- Action controls carry accessible names, Wi-Fi bars are hidden from screen
  readers, and animations respect `prefers-reduced-motion`.
- GitHub Actions bumped to v7 (checkout, upload-artifact).

## v1.0.1 (2026-10-16)

### New
- **Collapsible sections** keep their key value in the collapsed header and
  values open Home Assistant's more-info dialog when clicked.
- **Coloured icons** follow the Home Assistant theme per domain.

### Changes
- The target-temperature badge was removed from the card header.

### Fixes
- Resolve the climate entity even when the entity registry is unavailable.

## v1.0.0 (2026-10-16)

### New
- First release: a Lovelace card for the
  [Open Firenet](https://github.com/openfirenet/open-firenet) integration. It
  shows the RIKA pellet stove status, temperatures, consumption, maintenance,
  MultiAir fans, mechanics and bridge, and can control the stove (on/off, target
  temperature, mode, power, fans).
- **Auto-discovery**: from a single anchor entity, the card finds every entity of
  the same device.
- Visual editor (no YAML needed) and English/French localisation.
- HACS validation, CI and manual release workflows.
