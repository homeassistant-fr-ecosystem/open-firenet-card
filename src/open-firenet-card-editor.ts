import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import { DEFAULT_EXPANDED_SECTIONS, DOMAIN } from './const';
import { discoverEntities, ROLES, type Role } from './entities';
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
 * `getConfigElement()`. Native form controls are used for the general options;
 * role overrides use Home Assistant's `ha-entity-picker`, filtered to the
 * entity domain of each role.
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
    .role-overrides-panel {
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 8px;
      padding: 8px 12px;
    }
    .role-overrides-panel > summary {
      cursor: pointer;
      padding: 4px 0;
    }
    .role-overrides-panel > summary .title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .role-overrides-panel > .hint {
      display: block;
      margin-top: 2px;
    }
    .role-overrides {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
      margin-top: 8px;
    }
    .role-override {
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .role-override ha-entity-picker {
      display: block;
      width: 100%;
    }
    .hint {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
  `;

  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: OpenFirenetCardConfig;

  @state() private _overridesOpen = false;

  private static _datalistCounter = 0;
  private readonly _datalistId = `ofn-entities-${OpenFirenetCardEditor._datalistCounter++}`;

  public setConfig(config: OpenFirenetCardConfig): void {
    const hadOverrides = this._roleOverrideCount > 0;
    this._config = config;
    if (!hadOverrides && this._roleOverrideCount > 0) {
      this._overridesOpen = true;
    }
  }

  private get _lang(): SupportedLanguage {
    return pickLanguage(this.hass, this._config?.language as string | undefined);
  }

  private _t(key: TranslationKey, params?: Record<string, string | number>): string {
    return localize(this._lang, key, params);
  }

  private get _roleOverrideCount(): number {
    const config = this._config;
    if (!config) {
      return 0;
    }
    return (Object.keys(ROLES) as Role[]).filter(
      (role) => typeof config[role] === 'string' && config[role],
    ).length;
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
    if (!this._config) {
      return;
    }
    const config: OpenFirenetCardConfig = { ...this._config };
    if (value) {
      config[role] = value;
    } else {
      delete config[role];
    }
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected override render(): TemplateResult | typeof nothing {
    if (!this._config) {
      return nothing;
    }
    const options = this._anchorOptions;
    const discovered = this.hass ? discoverEntities(this.hass, this._config) : {};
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

        <details
          class="field role-overrides-panel"
          ?open=${this._overridesOpen}
          @toggle=${(ev: Event) => {
            this._overridesOpen = (ev.target as HTMLDetailsElement).open;
          }}
        >
          <summary>
            <span class="title">
              ${this._t('editor.role_overrides')}${this._roleOverrideCount
                ? ` (${this._roleOverrideCount})`
                : ''}
            </span>
          </summary>
          <span class="hint">${this._t('editor.role_overrides_hint')}</span>
          <div class="role-overrides">
            ${(Object.keys(ROLES) as Role[]).map((role) => {
              const configured = this._config?.[role];
              const override = typeof configured === 'string' ? configured : '';
              const auto = discovered[role];
              const helper =
                !override && auto
                  ? this._t('editor.role_overrides_auto', { entity: auto })
                  : undefined;
              return html`<div class="role-override">
                <ha-entity-picker
                  .hass=${this.hass}
                  .value=${override}
                  .label=${role}
                  .includeDomains=${[ROLES[role].domain]}
                  .helper=${helper}
                  allow-custom-entity
                  @value-changed=${(ev: CustomEvent<{ value?: string }>) => {
                    ev.stopPropagation();
                    this._setRoleOverride(role, ev.detail?.value ?? '');
                  }}
                ></ha-entity-picker>
              </div>`;
            })}
          </div>
        </details>
      </div>
    `;
  }
}
