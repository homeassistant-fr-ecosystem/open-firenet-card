# Translating the card

The card and visual editor support English, French, Spanish and Italian and follow the Home Assistant language by default (falling back to English).

## Adding a language

1. Copy [`src/locales/en.json`](../src/locales/en.json) to `src/locales/xx.json`, where `xx` is the language code.
2. Translate every value, preserving all keys and placeholders such as `{value}` and `{entity}`.
3. In [`src/locales/index.ts`](../src/locales/index.ts), import the JSON dictionary and add it to the exports, `SUPPORTED_LANGUAGES`, `TRANSLATIONS` and `DURATION_UNITS`.
4. Run `npm test`, `npm run typecheck`, `npm run lint` and `npm run build`.

The completeness test (`test/localize.test.ts`) checks that every dictionary has the same keys and no empty values.

## Forcing a language

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
language: it
```
