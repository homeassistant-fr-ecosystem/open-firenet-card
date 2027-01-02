import { afterEach, describe, expect, it, vi } from 'vitest';

import { OpenFirenetCard } from '../src/open-firenet-card';
import type { EntityRegistryEntry, HassEntity, HomeAssistant } from '../src/types';

function reg(entityId: string, translationKey: string): EntityRegistryEntry {
  return {
    entity_id: entityId,
    device_id: 'dev1',
    platform: 'open_firenet',
    translation_key: translationKey,
  };
}

function st(entityId: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return { entity_id: entityId, state, attributes, last_changed: '', last_updated: '' };
}

/** A complete-ish stove, enough to exercise every section. */
function makeHass(): HomeAssistant {
  const entries: EntityRegistryEntry[] = [
    reg('climate.open_firenet', 'open_firenet'),
    reg('sensor.open_firenet_stove_state', 'stove_state'),
    reg('sensor.open_firenet_room_temperature', 'room_temperature'),
    reg('sensor.open_firenet_combustion_chamber_temperature', 'combustion_temperature'),
    reg('sensor.open_firenet_board_temperature', 'board_temperature'),
    reg('sensor.open_firenet_pellets_consumed', 'pellets_total_kg'),
    reg('sensor.open_firenet_pellet_operating_hours', 'pellet_hours'),
    reg('sensor.open_firenet_log_runtime', 'log_runtime'),
    reg('sensor.open_firenet_service_countdown', 'service_countdown_kg'),
    reg('sensor.open_firenet_wifi_signal_strength', 'wifi_rssi'),
    reg('sensor.open_firenet_uptime', 'uptime_seconds'),
    reg('sensor.open_firenet_flue_draft_fan_speed', 'fan_speed_rpm'),
    reg('sensor.open_firenet_pellet_auger_speed', 'auger_speed_rpm'),
    reg('binary_sensor.open_firenet_connected', 'connected'),
    reg('binary_sensor.open_firenet_combustion_active', 'burning'),
    reg('binary_sensor.open_firenet_stove_error', 'problem'),
    reg('number.open_firenet_heating_power', 'heating_power'),
    reg('fan.open_firenet_multiair_1', 'multiair_1'),
    reg('number.open_firenet_multiair_1_convection_trim', 'multiair_1_area'),
    reg('switch.open_firenet_heating_schedule', 'heating_schedule'),
    reg('switch.open_firenet_frost_protection', 'frost_protection'),
    reg('switch.open_firenet_power', 'power'),
    reg('sensor.open_firenet_target_temperature', 'target_temperature'),
  ];
  const entities: Record<string, EntityRegistryEntry> = {};
  for (const e of entries) {
    entities[e.entity_id] = e;
  }
  return {
    states: {
      'climate.open_firenet': st('climate.open_firenet', 'heat', {
        current_temperature: 21.4,
        temperature: 22,
        min_temp: 14,
        max_temp: 28,
        target_temp_step: 1,
        preset_mode: 'comfort',
        preset_modes: ['manual', 'auto', 'comfort'],
      }),
      'sensor.open_firenet_stove_state': st('sensor.open_firenet_stove_state', 'heating'),
      'sensor.open_firenet_room_temperature': st('sensor.open_firenet_room_temperature', '21.4'),
      'sensor.open_firenet_combustion_chamber_temperature': st(
        'sensor.open_firenet_combustion_chamber_temperature',
        '187',
      ),
      'sensor.open_firenet_board_temperature': st('sensor.open_firenet_board_temperature', '42'),
      'sensor.open_firenet_pellets_consumed': st('sensor.open_firenet_pellets_consumed', '1245'),
      'sensor.open_firenet_pellet_operating_hours': st(
        'sensor.open_firenet_pellet_operating_hours',
        '680',
      ),
      'sensor.open_firenet_log_runtime': st('sensor.open_firenet_log_runtime', '120'),
      'sensor.open_firenet_service_countdown': st(
        'sensor.open_firenet_service_countdown',
        '320',
      ),
      'sensor.open_firenet_wifi_signal_strength': st(
        'sensor.open_firenet_wifi_signal_strength',
        '-58',
      ),
      'sensor.open_firenet_uptime': st('sensor.open_firenet_uptime', '259200'),
      'sensor.open_firenet_flue_draft_fan_speed': st(
        'sensor.open_firenet_flue_draft_fan_speed',
        '2400',
      ),
      'sensor.open_firenet_pellet_auger_speed': st(
        'sensor.open_firenet_pellet_auger_speed',
        '3.1',
      ),
      'binary_sensor.open_firenet_connected': st('binary_sensor.open_firenet_connected', 'on'),
      'binary_sensor.open_firenet_combustion_active': st(
        'binary_sensor.open_firenet_combustion_active',
        'on',
      ),
      'binary_sensor.open_firenet_stove_error': st('binary_sensor.open_firenet_stove_error', 'off'),
      'number.open_firenet_heating_power': st('number.open_firenet_heating_power', '70', {
        min: 30,
        max: 100,
        step: 5,
      }),
      'fan.open_firenet_multiair_1': st('fan.open_firenet_multiair_1', 'on', {
        preset_mode: '3',
        friendly_name: 'MultiAir 1',
      }),
      'number.open_firenet_multiair_1_convection_trim': st(
        'number.open_firenet_multiair_1_convection_trim',
        '10',
        { min: -30, max: 30, step: 5 },
      ),
      'switch.open_firenet_heating_schedule': st(
        'switch.open_firenet_heating_schedule',
        'on',
      ),
      'switch.open_firenet_frost_protection': st(
        'switch.open_firenet_frost_protection',
        'off',
      ),
      'switch.open_firenet_power': st('switch.open_firenet_power', 'on'),
      'sensor.open_firenet_target_temperature': st(
        'sensor.open_firenet_target_temperature',
        '25',
      ),
    },
    entities,
    devices: { dev1: { id: 'dev1', name: 'Poêle salon', model: 'RIKA DOMO' } },
    language: 'fr',
    callService: async () => undefined,
  };
}

async function mount(config: Record<string, unknown>): Promise<OpenFirenetCard> {
  const el = document.createElement('open-firenet-card') as OpenFirenetCard;
  el.setConfig({ entity: 'climate.open_firenet', ...config });
  el.hass = makeHass();
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

function text(el: OpenFirenetCard): string {
  return el.shadowRoot?.textContent ?? '';
}

describe('open-firenet-card rendering', () => {
  it('shows the stove state, temperatures, model and device name', async () => {
    const el = await mount({});
    const content = text(el);
    expect(content).toContain('En chauffe');
    expect(content).toContain('RIKA DOMO');
    expect(content).toContain('Poêle salon');
    expect(content).toContain('Connecté');
    expect(content).toContain('Flamme');
  });

  it('renders every default section for a fully-equipped stove', async () => {
    const el = await mount({});
    const content = text(el);
    expect(content).toContain('Chauffage');
    expect(content).toContain('Températures');
    expect(content).toContain('Ventilateurs');
    expect(content).toContain('Consommation');
    expect(content).toContain('Mécanique');
    expect(content).toContain('Passerelle');
    expect(content).toContain('Planning');
  });

  it('shows the split log operating time in the consumption section', async () => {
    const el = await mount({});
    const content = text(el);
    expect(content).toContain('Fonctionnement bois');
    // 120 hours, shown with one decimal.
    expect(content).toContain('120 h');
    // The tile is clickable and opens the matching sensor's dialog.
    const tile = Array.from(
      el.shadowRoot?.querySelectorAll('.tile.clickable') ?? [],
    ).find((t) => t.textContent?.includes('Fonctionnement bois'));
    expect(tile).toBeDefined();
  });

  it('shows the target temperature tile', async () => {
    const el = await mount({});
    const tiles = Array.from(el.shadowRoot?.querySelectorAll('.tile') ?? []);
    const targetTile = tiles.find((t) =>
      t.textContent?.includes('Consigne') && t.textContent?.includes('25 °C'),
    );
    expect(targetTile).toBeDefined();
  });

  it('shows the stove power switch and toggles it', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = await mount({ expanded_sections: ['schedule'] });
    el.hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    await el.updateComplete;

    expect(text(el)).toContain('Marche-arrêt');

    const buttons = Array.from(el.shadowRoot?.querySelectorAll('button') ?? []);
    const power = buttons.find((b) =>
      b.getAttribute('aria-label')?.includes('Marche-arrêt'),
    );
    expect(power).toBeDefined();
    power!.dispatchEvent(new Event('click'));
    await el.updateComplete;

    expect(calls).toContainEqual([
      'switch',
      'turn_off',
      { entity_id: 'switch.open_firenet_power' },
    ]);
  });

  it('exposes interactive controls by default', async () => {
    const el = await mount({});
    expect(el.shadowRoot?.querySelector('input[type=range]')).not.toBeNull();
    expect(el.shadowRoot?.querySelectorAll('button').length).toBeGreaterThan(0);
  });

  it('hides controls in read-only mode', async () => {
    const el = await mount({ show_controls: false });
    const content = text(el);
    expect(content).not.toContain('Démarrer');
    expect(content).not.toContain('Arrêter');
    expect(el.shadowRoot?.querySelector('input[type=range]')).toBeNull();
    // Still shows the state.
    expect(content).toContain('En chauffe');
  });

  it('hides fan preset controls in read-only mode while showing the active preset', async () => {
    const el = await mount({
      show_controls: false,
      expanded_sections: ['fans'],
    });
    expect(el.shadowRoot?.querySelector('.fan button')).toBeNull();
    expect(el.shadowRoot?.querySelector('.fan input')).toBeNull();
    expect(text(el)).toContain('MultiAir 1');
    expect(text(el)).toContain('3');
  });

  it('limits rendering to the requested sections', async () => {
    const el = await mount({ sections: ['status'] });
    const content = text(el);
    expect(content).toContain('En chauffe');
    expect(content).not.toContain('Consommation');
    expect(content).not.toContain('Passerelle');
  });

  it('renders in English when Home Assistant is in English', async () => {
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.language = 'en';
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    const content = text(el);
    expect(content).toContain('Heating');
    expect(content).toContain('Connected');
    expect(content).toContain('Consumption & maintenance');
    expect(content).not.toContain('En chauffe');
  });

  it('lets the config force a language over the Home Assistant locale', async () => {
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet', language: 'en' });
    el.hass = makeHass(); // hass.language = 'fr'
    document.body.appendChild(el);
    await el.updateComplete;

    const content = text(el);
    expect(content).toContain('Heating');
    expect(content).not.toContain('En chauffe');
  });

  it('calls the right service when toggling the stove off', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    const buttons = Array.from(el.shadowRoot?.querySelectorAll('button') ?? []);
    const stop = buttons.find((b) => b.textContent?.includes('Arrêter'));
    expect(stop).toBeDefined();
    stop!.dispatchEvent(new Event('click'));
    await el.updateComplete;

    expect(calls).toContainEqual([
      'climate',
      'set_hvac_mode',
      { entity_id: 'climate.open_firenet', hvac_mode: 'off' },
    ]);
  });

  it('clamps the adjusted temperature and skips no-op calls at min / max', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    const buttons = Array.from(
      el.shadowRoot?.querySelectorAll('.temp-adjust button.icon') ?? [],
    );
    const increase = buttons.find((b) =>
      b.getAttribute('aria-label')?.includes('Augmenter'),
    );
    const decrease = buttons.find((b) =>
      b.getAttribute('aria-label')?.includes('Diminuer'),
    );

    // At max (28), increasing does not send a redundant service call.
    hass.states['climate.open_firenet'].attributes.temperature = 28;
    increase!.dispatchEvent(new Event('click'));
    await el.updateComplete;
    expect(calls).toHaveLength(0);

    // At min (14), decreasing does not send a redundant service call.
    hass.states['climate.open_firenet'].attributes.temperature = 14;
    decrease!.dispatchEvent(new Event('click'));
    await el.updateComplete;
    expect(calls).toHaveLength(0);

    // Just below max: the adjusted value is clamped to max.
    hass.states['climate.open_firenet'].attributes.temperature = 27.5;
    increase!.dispatchEvent(new Event('click'));
    await el.updateComplete;
    expect(calls).toContainEqual([
      'climate',
      'set_temperature',
      { entity_id: 'climate.open_firenet', temperature: 28 },
    ]);
  });

  it('ignores non-finite temperature limits and current temperature', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    const attrs = hass.states['climate.open_firenet'].attributes as Record<string, unknown>;
    attrs.min_temp = 'abc';
    attrs.max_temp = 'Infinity';
    attrs.temperature = 'not-a-number';
    const buttons = Array.from(
      el.shadowRoot?.querySelectorAll('.temp-adjust button.icon') ?? [],
    );
    const increase = buttons.find((b) =>
      b.getAttribute('aria-label')?.includes('Augmenter'),
    );
    increase!.dispatchEvent(new Event('click'));
    await el.updateComplete;
    // Falls back to the default min (14) then applies the step (1).
    expect(calls).toContainEqual([
      'climate',
      'set_temperature',
      { entity_id: 'climate.open_firenet', temperature: 15 },
    ]);
  });

  it('falls back to a step of 1 when target_temp_step is unusable', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    (hass.states['climate.open_firenet'].attributes as Record<string, unknown>).target_temp_step = 'abc';
    const buttons = Array.from(
      el.shadowRoot?.querySelectorAll('.temp-adjust button.icon') ?? [],
    );
    const increase = buttons.find((b) =>
      b.getAttribute('aria-label')?.includes('Augmenter'),
    );
    increase!.dispatchEvent(new Event('click'));
    await el.updateComplete;
    // current 22 + fallback step 1 = 23
    expect(calls).toContainEqual([
      'climate',
      'set_temperature',
      { entity_id: 'climate.open_firenet', temperature: 23 },
    ]);
  });

  it('drives the power slider from the number entity attributes', async () => {
    const calls: Array<[string, string, Record<string, unknown> | undefined]> = [];
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({
      entity: 'climate.open_firenet',
      sections: ['climate'],
      expanded_sections: ['climate'],
    });
    const hass = makeHass();
    hass.callService = async (d, s, data) => {
      calls.push([d, s, data]);
      return undefined;
    };
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    const slider = el.shadowRoot?.querySelector(
      'input[type=range]',
    ) as HTMLInputElement | null;
    expect(slider).not.toBeNull();
    expect(slider!.min).toBe('30');
    expect(slider!.max).toBe('100');
    expect(slider!.step).toBe('5');
    expect(slider!.value).toBe('70');

    slider!.dispatchEvent(new Event('change'));
    await el.updateComplete;
    expect(calls).toContainEqual([
      'number',
      'set_value',
      { entity_id: 'number.open_firenet_heating_power', value: 70 },
    ]);
  });
});

describe('card conformance to the Lovelace API', () => {
  it('declares grid options for the sections view', () => {
    const options = new OpenFirenetCard().getGridOptions();
    expect(options.columns).toBe(12);
    expect(options.min_columns).toBe(6);
  });

  it('sizes the card from the visible sections', () => {
    const card = new OpenFirenetCard();
    expect(card.getCardSize()).toBe(6); // no config yet
    card.setConfig({
      entity: 'climate.open_firenet',
      sections: ['status', 'climate'],
      expanded_sections: ['climate'],
    });
    // header (2) + status (3) + expanded climate (3)
    expect(card.getCardSize()).toBe(8);
  });

  it('builds a stub config from the open_firenet entities', () => {
    const config = OpenFirenetCard.getStubConfig(
      makeHass(),
      ['light.kitchen', 'climate.open_firenet'],
      [],
    );
    expect(config.entity).toBe('climate.open_firenet');
    expect(config.show_controls).toBe(true);
  });

  it('falls back to a usable stub config without candidates', () => {
    const config = OpenFirenetCard.getStubConfig(makeHass(), [], []);
    expect(config.entity).toBe('climate.open_firenet');
  });

  it('registers in the card picker with a preview and documentation link', () => {
    const entry = (window.customCards ?? []).find((c) => c.type === 'open-firenet-card');
    expect(entry).toBeDefined();
    expect(entry?.preview).toBe(true);
    expect(entry?.documentationURL).toContain('http');
  });

  it('suggests the card for the stove climate entity only', () => {
    const entry = (window.customCards ?? []).find((c) => c.type === 'open-firenet-card');
    const suggestion = entry?.getEntitySuggestion?.(makeHass(), 'climate.open_firenet');
    expect(suggestion?.config).toEqual({
      type: 'custom:open-firenet-card',
      entity: 'climate.open_firenet',
    });
    expect(entry?.getEntitySuggestion?.(makeHass(), 'light.kitchen')).toBeNull();
    expect(
      entry?.getEntitySuggestion?.(makeHass(), 'binary_sensor.open_firenet_connected'),
    ).toBeNull();
  });

  it('prefers the Home Assistant state formatter when available', async () => {
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet' });
    const hass = makeHass();
    hass.formatEntityState = (state) =>
      state.entity_id.includes('stove_state') ? 'FORMATTED STATE' : '';
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(text(el)).toContain('FORMATTED STATE');
  });
});

describe('states context (P4)', () => {
  function answerContextRequests(
    provider: HTMLElement,
    initialStates: HomeAssistant['states'],
  ): { subscribed: () => boolean; push: (states: HomeAssistant['states']) => void } {
    let subscribed = false;
    let push: (states: HomeAssistant['states']) => void = () => {};
    provider.addEventListener('context-request', (ev) => {
      const e = ev as CustomEvent & {
        context?: unknown;
        subscribe?: boolean;
        callback?: (states: HomeAssistant['states'], unsubscribe: () => void) => void;
      };
      if (e.context !== 'states' || !e.callback) {
        return;
      }
      subscribed = e.subscribe === true;
      push = (states) => e.callback!(states, () => {});
      e.callback(initialStates, () => {});
    });
    return { subscribed: () => subscribed, push: (states) => push(states) };
  }

  it('requests the states context with subscribe and renders from it', async () => {
    const contextStates = makeHass().states;
    contextStates['sensor.open_firenet_stove_state'] = st(
      'sensor.open_firenet_stove_state',
      'cleaning',
    );
    const provider = document.createElement('div');
    const { subscribed } = answerContextRequests(provider, contextStates);
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet', sections: ['status'] });
    el.hass = makeHass(); // hass.states says 'heating'
    await el.updateComplete;

    expect(subscribed()).toBe(true);
    expect(text(el)).toContain('Nettoyage'); // taken from the context
    expect(text(el)).not.toContain('En chauffe');
  });

  it('re-renders when the context pushes new states', async () => {
    const provider = document.createElement('div');
    const { push } = answerContextRequests(provider, makeHass().states);
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet', sections: ['status'] });
    el.hass = makeHass();
    await el.updateComplete;
    expect(text(el)).toContain('En chauffe');

    const next = makeHass().states;
    next['sensor.open_firenet_stove_state'] = st('sensor.open_firenet_stove_state', 'off');
    push(next);
    await el.updateComplete;
    expect(text(el)).toContain('Éteint');
  });

  it('ignores hass state changes while the context is active', async () => {
    const provider = document.createElement('div');
    answerContextRequests(provider, makeHass().states);
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet', sections: ['status'] });
    el.hass = makeHass();
    await el.updateComplete;
    expect(text(el)).toContain('En chauffe');

    const next = makeHass();
    next.states['sensor.open_firenet_stove_state'] = st('sensor.open_firenet_stove_state', 'off');
    el.hass = next;
    await el.updateComplete;

    // The context still holds 'heating': the card must not follow hass.states.
    expect(text(el)).toContain('En chauffe');
    expect(text(el)).not.toContain('Éteint');
  });

  it('unsubscribes from the states context when removed', async () => {
    let unsubscribed = false;
    const provider = document.createElement('div');
    provider.addEventListener('context-request', (ev) => {
      const e = ev as CustomEvent & {
        context?: unknown;
        callback?: (states: HomeAssistant['states'], unsubscribe: () => void) => void;
      };
      if (e.context !== 'states' || !e.callback) {
        return;
      }
      e.callback(makeHass().states, () => {
        unsubscribed = true;
      });
    });
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet' });
    el.hass = makeHass();
    await el.updateComplete;

    el.remove();
    expect(unsubscribed).toBe(true);
  });

  it('drops a duplicate provider response and keeps the first subscription', async () => {
    let firstUnsubscribed = false;
    let secondUnsubscribed = false;
    const provider = document.createElement('div');
    provider.addEventListener('context-request', (ev) => {
      const e = ev as CustomEvent & {
        context?: unknown;
        callback?: (states: HomeAssistant['states'], unsubscribe: () => void) => void;
      };
      if (e.context !== 'states' || !e.callback) {
        return;
      }
      const first = makeHass().states;
      first['sensor.open_firenet_stove_state'] = st(
        'sensor.open_firenet_stove_state',
        'cleaning',
      );
      const second = makeHass().states;
      second['sensor.open_firenet_stove_state'] = st(
        'sensor.open_firenet_stove_state',
        'off',
      );
      e.callback(first, () => {
        firstUnsubscribed = true;
      });
      e.callback(second, () => {
        secondUnsubscribed = true;
      });
    });
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet', sections: ['status'] });
    el.hass = makeHass();
    await el.updateComplete;

    expect(secondUnsubscribed).toBe(true);
    expect(firstUnsubscribed).toBe(false);
    expect(text(el)).toContain('Nettoyage');

    el.remove();
    expect(firstUnsubscribed).toBe(true);
  });

  it('ignores and unsubscribes a context response arriving after disconnect', async () => {
    let pending:
      | ((states: HomeAssistant['states'], unsubscribe: () => void) => void)
      | undefined;
    const provider = document.createElement('div');
    provider.addEventListener('context-request', (ev) => {
      const e = ev as CustomEvent & {
        context?: unknown;
        callback?: (states: HomeAssistant['states'], unsubscribe: () => void) => void;
      };
      if (e.context === 'states' && e.callback) {
        pending = e.callback;
      }
    });
    document.body.appendChild(provider);

    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    provider.appendChild(el);
    el.setConfig({ entity: 'climate.open_firenet', sections: ['status'] });
    el.hass = makeHass();
    await el.updateComplete;

    el.remove();
    expect(pending).toBeDefined();

    let unsubscribed = false;
    const staleStates = makeHass().states;
    staleStates['sensor.open_firenet_stove_state'] = st(
      'sensor.open_firenet_stove_state',
      'cleaning',
    );
    pending!(staleStates, () => {
      unsubscribed = true;
    });

    expect(unsubscribed).toBe(true);
    expect(
      (el as unknown as { _states?: HomeAssistant['states'] })._states,
    ).toBeUndefined();
  });
});

describe('collapsible sections', () => {
  function toggleFor(el: OpenFirenetCard, title: string): HTMLButtonElement {
    const button = Array.from(el.shadowRoot?.querySelectorAll('.section-toggle') ?? []).find((b) =>
      b.textContent?.includes(title),
    );
    expect(button, `toggle for "${title}"`).toBeDefined();
    return button as HTMLButtonElement;
  }

  it('expands the main sections and collapses the secondary ones by default', async () => {
    const el = await mount({});
    const root = el.shadowRoot!;

    // Headers of collapsed sections are still shown…
    expect(text(el)).toContain('Ventilateurs');
    expect(text(el)).toContain('Mécanique');
    expect(text(el)).toContain('Passerelle');
    expect(text(el)).toContain('Planning');
    // …but their content is not rendered.
    expect(text(el)).not.toContain('MultiAir 1');
    expect(text(el)).not.toContain('Tirage');

    // The main sections are open.
    expect(text(el)).toContain('Puissance'); // climate body
    expect(root.querySelector('.section.collapsed')).not.toBeNull();
    expect(root.querySelectorAll('.section.expanded').length).toBeGreaterThan(0);
  });

  it('expands a collapsed section when its header is clicked', async () => {
    const el = await mount({});
    expect(text(el)).not.toContain('MultiAir 1');

    toggleFor(el, 'Ventilateurs').dispatchEvent(new Event('click'));
    await el.updateComplete;

    expect(text(el)).toContain('MultiAir 1');
  });

  it('collapses an expanded section when its header is clicked again', async () => {
    const el = await mount({});
    expect(text(el)).toContain('Puissance');

    toggleFor(el, 'Chauffage').dispatchEvent(new Event('click'));
    await el.updateComplete;

    expect(text(el)).not.toContain('Puissance');
    // The header remains visible.
    expect(text(el)).toContain('Chauffage');
  });

  it('honours expanded_sections from the configuration', async () => {
    const el = await mount({ expanded_sections: ['fans'] });
    expect(text(el)).toContain('MultiAir 1'); // fans expanded
    expect(text(el)).not.toContain('Puissance'); // climate collapsed
  });

  it('collapses every section when expanded_sections is empty', async () => {
    const el = await mount({ expanded_sections: [] });
    expect(el.shadowRoot?.querySelectorAll('.section.collapsed').length).toBe(7);
    expect(el.shadowRoot?.querySelectorAll('.section.expanded').length).toBe(0);
  });

  it('keeps sections toggleable in read-only mode', async () => {
    const el = await mount({ show_controls: false });
    toggleFor(el, 'Ventilateurs').dispatchEvent(new Event('click'));
    await el.updateComplete;
    expect(text(el)).toContain('MultiAir 1');
  });
});

describe('more-info on sensor values', () => {
  function captureMoreInfo(el: OpenFirenetCard): { last: () => string | undefined } {
    let entityId: string | undefined;
    el.addEventListener('hass-more-info', (ev) => {
      entityId = (ev as CustomEvent<{ entityId: string }>).detail.entityId;
    });
    return { last: () => entityId };
  }

  function clickableFor(el: OpenFirenetCard, label: string): HTMLElement {
    const tile = Array.from(el.shadowRoot?.querySelectorAll('.clickable') ?? []).find((t) =>
      t.textContent?.includes(label),
    );
    expect(tile, `clickable "${label}"`).toBeDefined();
    return tile as HTMLElement;
  }

  it('opens the modal of a temperature sensor tile', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    clickableFor(el, 'Chambre de combustion').dispatchEvent(new Event('click'));
    expect(events.last()).toBe('sensor.open_firenet_combustion_chamber_temperature');
  });

  it('opens the stove-state modal from the status chip', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    (el.shadowRoot?.querySelector('.state-chip') as HTMLElement).dispatchEvent(new Event('click'));
    expect(events.last()).toBe('sensor.open_firenet_stove_state');
  });

  it('opens the climate modal from the target temperature', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    const target = Array.from(el.shadowRoot?.querySelectorAll('.temp.clickable') ?? []).find((t) =>
      t.textContent?.includes('Consigne'),
    ) as HTMLElement;
    target.dispatchEvent(new Event('click'));
    expect(events.last()).toBe('climate.open_firenet');
  });

  it('opens the climate modal from a collapsed section summary', async () => {
    const el = await mount({ expanded_sections: [] });
    const events = captureMoreInfo(el);
    const summary = Array.from(
      el.shadowRoot?.querySelectorAll('.section-summary.clickable') ?? [],
    ).find((s) => s.textContent?.includes('22')) as HTMLElement;
    expect(summary).toBeDefined();
    summary.dispatchEvent(new Event('click'));
    expect(events.last()).toBe('climate.open_firenet');
  });

  it('opens the maintenance modal from the service bar', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    (el.shadowRoot?.querySelector('.slider-row.clickable') as HTMLElement).dispatchEvent(
      new Event('click'),
    );
    expect(events.last()).toBe('sensor.open_firenet_service_countdown');
  });

  it('opens the log runtime modal from its tile', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    const tile = Array.from(el.shadowRoot?.querySelectorAll('.tile') ?? []).find(
      (t) => t.textContent?.includes('Fonctionnement bois'),
    );
    expect(tile).toBeDefined();
    tile!.dispatchEvent(new Event('click'));
    expect(events.last()).toBe('sensor.open_firenet_log_runtime');
  });

  it('supports keyboard activation (Enter / Space)', async () => {
    const el = await mount({});
    const events = captureMoreInfo(el);
    const tile = clickableFor(el, 'Granulés consommés');
    tile.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(events.last()).toBe('sensor.open_firenet_pellets_consumed');
    tile.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(events.last()).toBe('sensor.open_firenet_pellets_consumed');
  });

  it('leaves the schedule rows non-clickable', async () => {
    const el = await mount({ expanded_sections: ['schedule'] });
    const events = captureMoreInfo(el);
    expect(text(el)).toContain('Chauffage programmé');

    const clickable = Array.from(el.shadowRoot?.querySelectorAll('.clickable') ?? []).find((t) =>
      t.textContent?.includes('Chauffage programmé'),
    );
    expect(clickable).toBeUndefined();

    const tile = Array.from(el.shadowRoot?.querySelectorAll('.tile') ?? []).find((t) =>
      t.textContent?.includes('Chauffage programmé'),
    ) as HTMLElement;
    tile.dispatchEvent(new Event('click'));
    expect(events.last()).toBeUndefined();
  });
});

describe('icon accents', () => {
  function tileIcon(el: OpenFirenetCard, label: string): Element | undefined {
    const tile = Array.from(el.shadowRoot?.querySelectorAll('.tile') ?? []).find((t) =>
      t.textContent?.includes(label),
    );
    return tile?.querySelector('ha-icon') ?? undefined;
  }

  it('colours fire and temperature icons by domain', async () => {
    const el = await mount({});
    expect(tileIcon(el, 'Chambre de combustion')?.classList.contains('tone-heat')).toBe(true);
    expect(tileIcon(el, 'Ambiante')?.classList.contains('tone-warm')).toBe(true);
    expect(tileIcon(el, 'Granulés consommés')?.classList.contains('tone-heat')).toBe(true);
  });

  it('colours mechanics icons cool', async () => {
    const el = await mount({ expanded_sections: ['mechanics'] });
    expect(tileIcon(el, 'Tirage')?.classList.contains('tone-cool')).toBe(true);
  });

  it('colours the schedule and frost rows', async () => {
    const el = await mount({ expanded_sections: ['schedule'] });
    expect(tileIcon(el, 'Chauffage programmé')?.classList.contains('tone-schedule')).toBe(true);
    expect(tileIcon(el, 'Hors-gel')?.classList.contains('tone-frost')).toBe(true);
  });

  it('tints the wifi bars by signal quality', async () => {
    const el = await mount({ expanded_sections: ['bridge'] });
    // makeHass RSSI is -58 dBm → "good" → ok tone.
    expect(el.shadowRoot?.querySelector('.bars')?.classList.contains('tone-ok')).toBe(true);
  });
});

function headerFor(el: OpenFirenetCard, title: string): HTMLElement | undefined {
  return Array.from(el.shadowRoot?.querySelectorAll('.section-header') ?? []).find((h) =>
    h.querySelector('.section-title')?.textContent?.includes(title),
  ) as HTMLElement | undefined;
}

function summaryFor(el: OpenFirenetCard, title: string): string | undefined {
  return headerFor(el, title)?.querySelector('.section-summary')?.textContent?.trim();
}

describe('collapsed section summaries', () => {
  it('keeps the target temperature in the collapsed heating header', async () => {
    const el = await mount({ expanded_sections: [] });
    expect(summaryFor(el, 'Chauffage')).toBe('22°C');
  });

  it('hides the summary while the section is expanded', async () => {
    // climate, temperatures and consumption are expanded by default.
    const el = await mount({});
    expect(headerFor(el, 'Chauffage')?.querySelector('.section-summary')).toBeNull();
    expect(headerFor(el, 'Températures')?.querySelector('.section-summary')).toBeNull();
  });

  it('summarises every other collapsed section', async () => {
    const el = await mount({ expanded_sections: [] });
    expect(summaryFor(el, 'Températures')).toBe('21,4°C');
    expect(summaryFor(el, 'Ventilateurs')).toBe('1/1');
    expect(summaryFor(el, 'Consommation')).toContain('245');
    expect(summaryFor(el, 'Consommation')).toContain('kg');
    expect(summaryFor(el, 'Mécanique')).toContain('rpm');
    expect(summaryFor(el, 'Passerelle')).toContain('dBm');
    expect(summaryFor(el, 'Planning')).toBe('Activé');
  });

  it('replaces the summary with the content when expanding', async () => {
    const el = await mount({ expanded_sections: [] });
    const toggle = headerFor(el, 'Ventilateurs')?.querySelector('.section-toggle') as HTMLElement;
    toggle.dispatchEvent(new Event('click'));
    await el.updateComplete;
    expect(summaryFor(el, 'Ventilateurs')).toBeUndefined();
    expect(text(el)).toContain('MultiAir 1');
  });
});

describe('room temperature source', () => {
  it('shows the dedicated room_temperature sensor when it differs from climate.current_temperature', async () => {
    const hass = makeHass();
    hass.states['sensor.open_firenet_room_temperature'] = st(
      'sensor.open_firenet_room_temperature',
      '20.1',
    );
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet', expanded_sections: [] });
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;
    // climate says 21.4, the room_temperature sensor says 20.1: the sensor wins.
    expect(summaryFor(el, 'Températures')).toBe('20,1°C');
    // The status header also reflects the sensor value.
    expect(text(el)).toContain('20,1°C');
    expect(text(el)).not.toContain('21,4°C');
  });

  it('falls back to climate.current_temperature when the room_temperature sensor is unavailable', async () => {
    const hass = makeHass();
    hass.states['sensor.open_firenet_room_temperature'] = st(
      'sensor.open_firenet_room_temperature',
      'unavailable',
    );
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({ entity: 'climate.open_firenet', expanded_sections: [] });
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(summaryFor(el, 'Températures')).toBe('21,4°C');
  });
});

describe('accessibility', () => {
  it('gives the icon-only temperature buttons an accessible name', async () => {
    const el = await mount({ sections: ['climate'] });
    const buttons = el.shadowRoot?.querySelectorAll('.temp-adjust button.icon') ?? [];
    expect(buttons).toHaveLength(2);
    expect(buttons[0].getAttribute('aria-label')).toBe('Diminuer la consigne');
    expect(buttons[1].getAttribute('aria-label')).toBe('Augmenter la consigne');
    // The glyph itself is decorative, so it must not leak into the name.
    expect(buttons[0].querySelector('ha-icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('names the fan toggle with the fan and the action', async () => {
    const el = await mount({ sections: ['fans'], expanded_sections: ['fans'] });
    const button = el.shadowRoot?.querySelector('.fan button.icon');
    expect(button?.getAttribute('aria-label')).toContain('MultiAir 1');
    expect(button?.getAttribute('aria-label')).toContain('Désactiver'); // the fan is on
  });

  it('names the schedule switches', async () => {
    const el = await mount({ sections: ['schedule'], expanded_sections: ['schedule'] });
    const buttons = el.shadowRoot?.querySelectorAll('.tile button.icon') ?? [];
    expect(buttons[0].getAttribute('aria-label')).toBe('Chauffage programmé — Désactiver');
    expect(buttons[1].getAttribute('aria-label')).toBe('Hors-gel — Activer');
  });

  it('hides the decorative wifi bars from assistive tech', async () => {
    const el = await mount({ sections: ['bridge'], expanded_sections: ['bridge'] });
    expect(el.shadowRoot?.querySelector('.bars')?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('error handling', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  async function flush(el: OpenFirenetCard): Promise<void> {
    await Promise.resolve();
    await Promise.resolve();
    await el.updateComplete;
  }

  function stopButton(el: OpenFirenetCard): HTMLButtonElement {
    const button = Array.from(el.shadowRoot?.querySelectorAll('button') ?? []).find((b) =>
      b.textContent?.includes('Arrêter'),
    );
    expect(button).toBeDefined();
    return button as HTMLButtonElement;
  }

  it('explains a configured anchor entity that does not exist', async () => {
    const el = await mount({ entity: 'climate.does_not_exist' });
    expect(text(el)).toContain('climate.does_not_exist');
    expect(text(el)).toContain('introuvable');
  });

  it('explains when no Open Firenet entity is found', async () => {
    const el = document.createElement('open-firenet-card') as OpenFirenetCard;
    el.setConfig({});
    el.hass = {
      states: {},
      entities: {},
      devices: {},
      language: 'fr',
      callService: async () => undefined,
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(text(el)).toContain('Aucune entité Open Firenet');
  });

  it('falls back to a sane interval instead of rendering NaN%', async () => {
    const el = await mount({
      sections: ['consumption'],
      expanded_sections: ['consumption'],
      service_interval: 'abc',
    });
    const style =
      (el.shadowRoot?.querySelector('.progress > span') as HTMLElement | null)?.getAttribute(
        'style',
      ) ?? '';
    expect(style).not.toContain('NaN');
  });

  it('shows a service error banner alongside the card content', async () => {
    const el = await mount({ sections: ['status', 'climate'], expanded_sections: ['climate'] });
    const hass = el.hass;
    hass.callService = () => Promise.reject(new Error('service failed'));
    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);

    expect(text(el)).toContain('service failed');
    expect(text(el)).toContain('En chauffe');
    expect(text(el)).toContain('Chauffage');
    el.remove();
  });

  it('replaces the auto-clear timer when a second error arrives', async () => {
    vi.useFakeTimers();
    const el = await mount({ sections: ['status', 'climate'], expanded_sections: ['climate'] });
    const hass = el.hass;
    let message = 'first failure';
    hass.callService = () => Promise.reject(new Error(message));

    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);
    expect(text(el)).toContain('first failure');
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(3000);
    message = 'second failure';
    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);
    expect(text(el)).toContain('second failure');
    expect(vi.getTimerCount()).toBe(1);

    // 6s after the first error, its stale timer must not clear the second one.
    vi.advanceTimersByTime(3000);
    await el.updateComplete;
    expect(text(el)).toContain('second failure');

    // The second error still clears 5s after it appeared.
    vi.advanceTimersByTime(2000);
    await el.updateComplete;
    expect(text(el)).not.toContain('second failure');
    expect(vi.getTimerCount()).toBe(0);
    el.remove();
  });

  it('clears a pending error timer when a later service call succeeds', async () => {
    vi.useFakeTimers();
    const el = await mount({ sections: ['status', 'climate'], expanded_sections: ['climate'] });
    const hass = el.hass;
    let shouldFail = true;
    hass.callService = () =>
      shouldFail ? Promise.reject(new Error('temporary failure')) : Promise.resolve();

    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);
    expect(text(el)).toContain('temporary failure');
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(1000);
    shouldFail = false;
    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);
    expect(text(el)).not.toContain('temporary failure');
    expect(vi.getTimerCount()).toBe(0);
    el.remove();
  });

  it('clears a pending error timer when the card is removed', async () => {
    vi.useFakeTimers();
    const el = await mount({ sections: ['status', 'climate'], expanded_sections: ['climate'] });
    const hass = el.hass;
    hass.callService = () => Promise.reject(new Error('failure before removal'));

    stopButton(el).dispatchEvent(new Event('click'));
    await flush(el);
    expect(text(el)).toContain('failure before removal');
    expect(vi.getTimerCount()).toBe(1);

    el.remove();
    expect(vi.getTimerCount()).toBe(0);
  });
});
