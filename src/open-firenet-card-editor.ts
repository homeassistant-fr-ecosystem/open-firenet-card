import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import { DEFAULT_EXPANDED_SECTIONS, DOMAIN } from './const';
import { ROLES, type Role } from './entities';
import { localize, pickLanguage, type SupportedLanguage, type TranslationKey } from './localize';
import {
  COLLAPSIBLE_SECTIONS,
  SECTION_IDS,
  type HomeAssistant,
  type OpenFirenetCardConfig,
  type SectionId,
} from './types';

const SECTION_LABEL_KEYS: Record<SectionId, TranslationKey> = {
  status: 'editor.section.status',
  climate: 'editor.section.climate',
  temperatures: 'editor.section.temperatures',
  fans: 'editor.section.fans',
  consumption: 'editor.section.consumption',
  mechanics: 'editor.section.mechanics',
  bridge: 'editor.section.bridge',
  schedule: 'editor.section.schedule',
};

interface AnchorOption {
  id: string;
  name: string;
}

/**
 * Visual editor for the Open Firenet card.
 * Registered as `open-firenet-card-editor` and returned by the card's
 * `getConfigElement()`. Uses only native form controls: it does not depend on
 * any `ha-*` element besides the card container itself.
 */
@customElement('open-firenet-card-editor')
export class OpenFirenetCardEditor extends LitElement {
  static override styles = css`
    .form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label.title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    input[type='text'] {
      font: inherit;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    .switch-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
    }
    .checkbox-row input {
      accent-color: var(--primary-color);
      width: 18px;
      height: 18px;
    }
    .checkbox-row.role-override input[type='text'] {
      width: auto;
      flex: 1;
      min-width: 120px;
    }
    .checkbox-row.role-override label {
      font-size: 0.8rem;
      min-width: 110px;
      color: var(--primary-text-color);
    }
    .role-overrides {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 8px;
      margin-top: 4px;
    }
    .hint {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
  `;

  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: OpenFirenetCardConfig;

  private static _datalistCounter = 0;
  private readonly _datalistId = `ofn-entities-${OpenFirenetCardEditor._datalistCounter++}`;

  public setConfig(config: OpenFirenetCardConfig): void {
    this._config = config;
  }

  private get _lang(): SupportedLanguage {
    return pickLanguage(this.hass, this._config?.language as string | undefined);
  }

  private _t(key: TranslationKey): string {
    return localize(this._lang, key);
  }

  private _nameFor(id: string): string {
    const state = this.hass?.states[id];
    if (state && this.hass && typeof this.hass.formatEntityName === 'function') {
      const formatted = this.hass.formatEntityName(state);
      if (formatted) {
        return formatted;
      }
    }
    return state?.attributes.friendly_name ?? id;
  }

  /** Anchor candidates: every open_firenet entity the frontend knows about. */
  private get _anchorOptions(): AnchorOption[] {
    const hass = this.hass;
    if (!hass?.entities) {
      return [];
    }
    return Object.keys(hass.entities)
      .filter((id) => hass.entities[id].platform === DOMAIN && hass.states[id])
      .map((id) => ({ id, name: this._nameFor(id) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  private _update(patch: Partial<OpenFirenetCardConfig>): void {
    if (!this._config) {
      return;
    }
    const config: OpenFirenetCardConfig = { ...this._config, ...patch };
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private get _selectedSections(): SectionId[] {
    const configured = this._config?.sections;
    return configured && configured.length ? configured : [...SECTION_IDS];
  }

  private _toggleSection(id: SectionId, checked: boolean): void {
    const current = this._selectedSections;
    const next = checked
      ? [...new Set([...current, id])]
      : current.filter((section) => section !== id);
    this._update({ sections: next });
  }

  private get _expandedSections(): SectionId[] {
    const configured = this._config?.expanded_sections;
    return configured ? configured : [...DEFAULT_EXPANDED_SECTIONS];
  }

  private _toggleExpanded(id: SectionId, checked: boolean): void {
    const current = this._expandedSections;
    const next = checked
      ? [...new Set([...current, id])]
      : current.filter((section) => section !== id);
    this._update({ expanded_sections: next });
  }

  private _setRoleOverride(role: Role, value: string): void {
    this._update({ [role]: value || undefined });
  }

  protected override render(): TemplateResult | typeof nothing {
    if (!this._config) {
      return nothing;
    }
    const options = this._anchorOptions;
    return html`
      <div class="form">
        <div class="field">
          <label class="title">${this._t('editor.anchor')}</label>
          <input
            type="text"
            list=${this._datalistId}
            .value=${this._config.entity ?? ''}
            placeholder="climate.open_firenet"
            @change=${(ev: Event) =>
              this._update({ entity: (ev.target as HTMLInputElement).value || undefined })}
          />
          <datalist id=${this._datalistId}>
            ${options.map((o) => html`<option value=${o.id}>${o.name}</option>`)}
          </datalist>
          <span class="hint">${this._t('editor.anchor_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.title')}</label>
          <input
            type="text"
            .value=${this._config.title ?? ''}
            placeholder=${this._t('editor.title_placeholder')}
            @input=${(ev: Event) =>
              this._update({ title: (ev.target as HTMLInputElement).value })}
          />
        </div>

        <div class="switch-row">
          <input
            id="show-controls"
            type="checkbox"
            .checked=${this._config.show_controls !== false}
            @change=${(ev: Event) =>
              this._update({
                show_controls: (ev.target as HTMLInputElement).checked,
              })}
          />
          <label for="show-controls">${this._t('editor.show_controls')}</label>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.language')}</label>
          <input
            type="text"
            .value=${this._config.language ?? ''}
            placeholder="en"
            @input=${(ev: Event) =>
              this._update({ language: (ev.target as HTMLInputElement).value || undefined })}
          />
          <span class="hint">${this._t('editor.language_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.service_interval')}</label>
          <input
            type="number"
            min="0"
            .value=${String(this._config.service_interval ?? '')}
            @input=${(ev: Event) => {
              const raw = (ev.target as HTMLInputElement).value;
              this._update({ service_interval: raw === '' ? undefined : Number(raw) });
            }}
          />
          <span class="hint">${this._t('editor.service_interval_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('bridge_password')}</label>
          <input
            type="password"
            .value=${this._config.bridge_password ?? ''}
            @input=${(ev: Event) =>
              this._update({ bridge_password: (ev.target as HTMLInputElement).value })}
          />
          <span class="hint">${this._t('bridge_password_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.sections')}</label>
          ${COLLAPSIBLE_SECTIONS.map(
            (id) => html`<div class="checkbox-row">
              <input
                id=${`section-${id}`}
                type="checkbox"
                .checked=${this._selectedSections.includes(id)}
                @change=${(ev: Event) =>
                  this._toggleSection(id, (ev.target as HTMLInputElement).checked)}
              />
              <label for=${`section-${id}`}>${this._t(SECTION_LABEL_KEYS[id])}</label>
            </div>`,
          )}
          <span class="hint">${this._t('editor.sections_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.expanded_sections')}</label>
          ${COLLAPSIBLE_SECTIONS.map(
            (id) => html`<div class="checkbox-row">
              <input
                id=${`expanded-${id}`}
                type="checkbox"
                .checked=${this._expandedSections.includes(id)}
                @change=${(ev: Event) =>
                  this._toggleExpanded(id, (ev.target as HTMLInputElement).checked)}
              />
              <label for=${`expanded-${id}`}>${this._t(SECTION_LABEL_KEYS[id])}</label>
            </div>`,
          )}
          <span class="hint">${this._t('editor.expanded_sections_hint')}</span>
        </div>

        <div class="field">
          <label class="title">${this._t('editor.role_overrides')}</label>
          <span class="hint">${this._t('editor.role_overrides_hint')}</span>
          <div class="role-overrides">
            ${Object.keys(ROLES).map(
              (role) => html`<div class="checkbox-row role-override">
                <label for=${`role-override-${role}`}>${role}</label>
                <input
                  id=${`role-override-${role}`}
                  type="text"
                  .value=${String(this._config?.[role] ?? '')}
                  @input=${(ev: Event) =>
                    this._setRoleOverride(role as Role, (ev.target as HTMLInputElement).value)}
                />
              </div>`,
            )}
          </div>
        </div>
      </div>
    `;
  }
}
