/**
 * Demo-only stand-in for Home Assistant's `ha-entity-picker`.
 * The real component only exists in the Home Assistant frontend; this mock
 * implements the subset used by the card editor (hass/value/label/includeDomains/
 * helper properties + `value-changed` event) so the editor can be previewed
 * locally with a plain <select>.
 */
class MockHaEntityPicker extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._value = '';
    this._label = '';
    this._helper = '';
    this._includeDomains = [];
    this._hass = undefined;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .field { display: flex; flex-direction: column; gap: 4px; }
        .label {
          font-size: 0.78rem;
          color: var(--secondary-text-color, #727272);
        }
        select {
          font: inherit;
          font-size: 0.85rem;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
          background: var(--card-background-color, #fff);
          color: var(--primary-text-color, #212121);
        }
        .helper {
          font-size: 0.72rem;
          color: var(--secondary-text-color, #727272);
        }
        .badge {
          align-self: flex-start;
          font-size: 0.65rem;
          padding: 1px 5px;
          border-radius: 4px;
          background: var(--secondary-background-color, #eee);
          color: var(--secondary-text-color, #727272);
        }
      </style>
      <div class="field">
        <span class="label"></span>
        <span class="badge" title="Stub local — remplacé par le composant Home Assistant">ha-entity-picker (démo)</span>
        <select></select>
        <span class="helper"></span>
      </div>
    `;

    this.shadowRoot.querySelector('select').addEventListener('change', (ev) => {
      this._value = ev.target.value;
      this.dispatchEvent(
        new CustomEvent('value-changed', {
          detail: { value: this._value },
          bubbles: true,
          composed: true,
        }),
      );
    });
  }

  set hass(value) {
    this._hass = value;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  set value(value) {
    this._value = value ?? '';
    this._render();
  }

  get value() {
    return this._value;
  }

  set label(value) {
    this._label = value ?? '';
    this._render();
  }

  get label() {
    return this._label;
  }

  set helper(value) {
    this._helper = value ?? '';
    this._render();
  }

  get helper() {
    return this._helper;
  }

  set includeDomains(value) {
    this._includeDomains = value ?? [];
    this._render();
  }

  get includeDomains() {
    return this._includeDomains;
  }

  _render() {
    if (!this.shadowRoot) {
      return;
    }
    const select = this.shadowRoot.querySelector('select');
    const label = this.shadowRoot.querySelector('.label');
    const helper = this.shadowRoot.querySelector('.helper');
    label.textContent = this._label;
    helper.textContent = this._helper ?? '';
    helper.hidden = !this._helper;

    const states = this._hass?.states ?? {};
    const ids = Object.keys(states)
      .filter(
        (id) => !this._includeDomains.length || this._includeDomains.includes(id.split('.')[0]),
      )
      .sort();
    if (this._value && !ids.includes(this._value)) {
      ids.unshift(this._value);
    }

    const options = [new Option('— Auto (découverte automatique) —', '')];
    for (const id of ids) {
      const name = states[id]?.attributes?.friendly_name;
      options.push(new Option(name ? `${name} (${id})` : id, id));
    }
    select.replaceChildren(...options);
    select.value = this._value ?? '';
  }
}

if (!customElements.get('ha-entity-picker')) {
  customElements.define('ha-entity-picker', MockHaEntityPicker);
}
