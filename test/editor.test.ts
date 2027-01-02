import { describe, expect, it } from 'vitest';

import '../src/open-firenet-card-editor';
import type { OpenFirenetCardEditor } from '../src/open-firenet-card-editor';
import { ROLES, type Role } from '../src/entities';
import type { EntityRegistryEntry, HassEntity, HomeAssistant } from '../src/types';

function reg(id: string, translationKey: string, deviceId = 'dev1'): EntityRegistryEntry {
  return { entity_id: id, device_id: deviceId, platform: 'open_firenet', translation_key: translationKey };
}

function st(id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return { entity_id: id, state, attributes, last_changed: '', last_updated: '' };
}

function makeHass(): HomeAssistant {
  const list = [
    reg('climate.open_firenet', 'open_firenet'),
    reg('sensor.open_firenet_stove_state', 'stove_state'),
    reg('switch.open_firenet_heating_schedule', 'heating_schedule'),
  ];
  const entities: Record<string, EntityRegistryEntry> = {};
  for (const e of list) {
    entities[e.entity_id] = e;
  }
  return {
    states: {
      'climate.open_firenet': st('climate.open_firenet', 'heat', {
        friendly_name: 'Poêle salon',
      }),
      'sensor.open_firenet_stove_state': st('sensor.open_firenet_stove_state', 'heating'),
      'switch.open_firenet_heating_schedule': st('switch.open_firenet_heating_schedule', 'on'),
    },
    entities,
    devices: {},
    language: 'fr',
    callService: async () => undefined,
  };
}

async function mountEditor(
  config: Record<string, unknown> = { entity: 'climate.open_firenet', show_controls: true },
): Promise<OpenFirenetCardEditor> {
  const el = document.createElement('open-firenet-card-editor') as OpenFirenetCardEditor;
  el.setConfig(config as never);
  el.hass = makeHass();
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

function rolePickers(el: OpenFirenetCardEditor): Array<HTMLElement & Record<string, unknown>> {
  return Array.from(
    el.shadowRoot?.querySelectorAll('ha-entity-picker') ?? [],
  ) as Array<HTMLElement & Record<string, unknown>>;
}

describe('open-firenet-card-editor', () => {
  it('renders a domain-filtered ha-entity-picker for every role', async () => {
    const el = await mountEditor();
    const roles = Object.keys(ROLES) as Role[];
    const pickers = rolePickers(el);
    expect(pickers).toHaveLength(roles.length);
    roles.forEach((role, index) => {
      expect(pickers[index].includeDomains).toEqual([ROLES[role].domain]);
      expect(pickers[index].label).toBe(role);
    });
  });

  it('keeps role overrides collapsed by default and opens them when one is set', async () => {
    const collapsed = await mountEditor();
    const details = collapsed.shadowRoot?.querySelector(
      'details.role-overrides-panel',
    ) as HTMLDetailsElement;
    expect(details.hasAttribute('open')).toBe(false);

    const withOverride = await mountEditor({
      entity: 'climate.open_firenet',
      room_temperature: 'sensor.custom_room',
    });
    const openDetails = withOverride.shadowRoot?.querySelector(
      'details.role-overrides-panel',
    ) as HTMLDetailsElement;
    expect(openDetails.hasAttribute('open')).toBe(true);
  });

  it('shows the configured override and the auto-detected entity as helper', async () => {
    const el = await mountEditor({
      entity: 'climate.open_firenet',
      room_temperature: 'sensor.custom_room',
    });
    const roles = Object.keys(ROLES) as Role[];
    const pickers = rolePickers(el);
    expect(pickers[roles.indexOf('room_temperature')].value).toBe('sensor.custom_room');
    const statePicker = pickers[roles.indexOf('stove_state')];
    expect(statePicker.value).toBe('');
    expect(String(statePicker.helper)).toContain('sensor.open_firenet_stove_state');
  });

  it('fires config-changed with the role override and removes it when cleared', async () => {
    const el = await mountEditor();
    let received: Record<string, unknown> | undefined;
    el.addEventListener('config-changed', (ev) => {
      received = (ev as CustomEvent).detail.config;
    });
    const roles = Object.keys(ROLES) as Role[];
    const index = roles.indexOf('room_temperature');

    rolePickers(el)[index].dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: 'sensor.custom_room' } }),
    );
    expect(received?.room_temperature).toBe('sensor.custom_room');
    expect(received?.entity).toBe('climate.open_firenet');

    el.setConfig(received as never);
    await el.updateComplete;
    rolePickers(el)[index].dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: '' } }),
    );
    expect(received).toBeDefined();
    expect('room_temperature' in (received as object)).toBe(false);
  });

  it('does not expose a stored bridge password field', async () => {
    const el = await mountEditor();
    expect(el.shadowRoot?.querySelector('input[type=password]')).toBeNull();
    expect(el.shadowRoot?.textContent).not.toContain('Mot de passe');
  });

  it('offers the open_firenet entities as anchor suggestions', async () => {
    const el = await mountEditor();
    const options = Array.from(el.shadowRoot?.querySelectorAll('datalist option') ?? []).map(
      (o) => (o as HTMLOptionElement).value,
    );
    expect(options).toContain('climate.open_firenet');
    expect(options).toContain('sensor.open_firenet_stove_state');
  });

  it('shows the configured anchor entity', async () => {
    const el = await mountEditor();
    const input = el.shadowRoot?.querySelector('input[type=text]') as HTMLInputElement;
    expect(input.value).toBe('climate.open_firenet');
  });

  it('fires config-changed with the full config when a section is toggled', async () => {
    const el = await mountEditor();
    let received: Record<string, unknown> | undefined;
    el.addEventListener('config-changed', (ev) => {
      received = (ev as CustomEvent).detail.config;
    });

    const checkbox = el.shadowRoot?.querySelector('#section-consumption') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    checkbox.checked = false;
    checkbox.dispatchEvent(new Event('change'));

    expect(received).toBeDefined();
    expect(received!.entity).toBe('climate.open_firenet');
    expect(received!.sections).not.toContain('consumption');
    expect(received!.sections).toContain('status');
  });

  it('fires config-changed when the anchor entity changes', async () => {
    const el = await mountEditor();
    let received: Record<string, unknown> | undefined;
    el.addEventListener('config-changed', (ev) => {
      received = (ev as CustomEvent).detail.config;
    });

    const input = el.shadowRoot?.querySelector('input[type=text]') as HTMLInputElement;
    input.value = 'climate.other';
    input.dispatchEvent(new Event('change'));

    expect(received?.entity).toBe('climate.other');
  });

  it('offers expanded-by-default checkboxes reflecting the config', async () => {
    const el = await mountEditor();
    expect(el.shadowRoot?.querySelector('#expanded-climate')).not.toBeNull();
    // `status` is always visible, so it is not offered as a collapsible section.
    expect(el.shadowRoot?.querySelector('#expanded-status')).toBeNull();

    const climate = el.shadowRoot?.querySelector('#expanded-climate') as HTMLInputElement;
    const fans = el.shadowRoot?.querySelector('#expanded-fans') as HTMLInputElement;
    expect(climate.checked).toBe(true); // default
    expect(fans.checked).toBe(false); // default
  });

  it('fires config-changed with expanded_sections when a section is toggled', async () => {
    const el = await mountEditor();
    let received: Record<string, unknown> | undefined;
    el.addEventListener('config-changed', (ev) => {
      received = (ev as CustomEvent).detail.config;
    });

    const fans = el.shadowRoot?.querySelector('#expanded-fans') as HTMLInputElement;
    fans.checked = true;
    fans.dispatchEvent(new Event('change'));

    expect(received?.expanded_sections).toContain('fans');
    expect(received?.expanded_sections).toContain('climate'); // defaults preserved
  });
});
