/**
 * Minimal Home Assistant mock used by the local demo page.
 * It provides the states/entities/devices the card discovers and implements
 * just enough of `callService` for its controls to be interactive.
 */

const DEVICE_ID = 'demo_stove';

function entity(entityId, translationKey, platform = 'open_firenet') {
  return { entity_id: entityId, device_id: DEVICE_ID, platform, translation_key: translationKey };
}

function state(entityId, value, attributes = {}) {
  return {
    entity_id: entityId,
    state: String(value),
    attributes,
    last_changed: new Date().toISOString(),
    last_updated: new Date().toISOString(),
  };
}

export function createMockHass({ language = 'fr', onChange } = {}) {
  const entries = [
    entity('climate.open_firenet', 'open_firenet'),
    entity('sensor.open_firenet_stove_state', 'stove_state'),
    entity('binary_sensor.open_firenet_connected', 'connected'),
    entity('binary_sensor.open_firenet_combustion_active', 'burning'),
    entity('binary_sensor.open_firenet_stove_error', 'problem'),
    entity('binary_sensor.open_firenet_hopper_lid', 'hopper_lid'),
    entity('sensor.open_firenet_room_temperature', 'room_temperature'),
    entity('sensor.open_firenet_combustion_chamber_temperature', 'combustion_temperature'),
    entity('sensor.open_firenet_board_temperature', 'board_temperature'),
    entity('sensor.open_firenet_pellets_consumed', 'pellets_total_kg'),
    entity('sensor.open_firenet_pellet_operating_hours', 'pellet_hours'),
    entity('sensor.open_firenet_log_runtime', 'log_runtime'),
    entity('sensor.open_firenet_service_countdown', 'service_countdown_kg'),
    entity('sensor.open_firenet_flue_draft_fan_speed', 'fan_speed_rpm'),
    entity('sensor.open_firenet_pellet_auger_speed', 'auger_speed_rpm'),
    entity('sensor.open_firenet_power_actual', 'power_actual_percent'),
    entity('sensor.open_firenet_air_flaps', 'air_flaps_percent'),
    entity('sensor.open_firenet_air_flaps_target', 'air_flaps_target_percent'),
    entity('sensor.open_firenet_wifi_signal_strength', 'wifi_rssi'),
    entity('sensor.open_firenet_uptime', 'uptime_seconds'),
    entity('number.open_firenet_heating_power', 'heating_power'),
    entity('number.open_firenet_setback_temperature', 'setback_temperature'),
    entity('number.open_firenet_frost_protection_temperature', 'frost_protection_temperature'),
    entity('number.open_firenet_room_temperature_offset', 'room_temperature_offset'),
    entity('number.open_firenet_bake_target_temperature', 'bake_target_temperature'),
    entity('sensor.open_firenet_target_temperature', 'target_temperature'),
    entity('fan.open_firenet_multiair_1', 'multiair_1'),
    entity('fan.open_firenet_multiair_2', 'multiair_2'),
    entity('number.open_firenet_multiair_1_convection_trim', 'multiair_1_area'),
    entity('number.open_firenet_multiair_2_convection_trim', 'multiair_2_area'),
    entity('switch.open_firenet_heating_schedule', 'heating_schedule'),
    entity('switch.open_firenet_frost_protection', 'frost_protection'),
    entity('switch.open_firenet_power', 'power'),
    entity('sensor.open_firenet_pellet_hopper_level', 'pellet_hopper_level'),
  ];

  const entities = {};
  for (const entry of entries) {
    entities[entry.entity_id] = entry;
  }

  const states = {
    'climate.open_firenet': state('climate.open_firenet', 'heat', {
      friendly_name: 'Poêle salon',
      current_temperature: 21.4,
      temperature: 22,
      min_temp: 14,
      max_temp: 28,
      target_temp_step: 1,
      preset_mode: 'comfort',
      preset_modes: ['manual', 'auto', 'comfort'],
      hvac_modes: ['off', 'heat'],
    }),
    'sensor.open_firenet_stove_state': state('sensor.open_firenet_stove_state', 'heating'),
    'binary_sensor.open_firenet_connected': state('binary_sensor.open_firenet_connected', 'on'),
    'binary_sensor.open_firenet_combustion_active': state(
      'binary_sensor.open_firenet_combustion_active',
      'on',
    ),
    'binary_sensor.open_firenet_stove_error': state(
      'binary_sensor.open_firenet_stove_error',
      'off',
    ),
    'binary_sensor.open_firenet_hopper_lid': state(
      'binary_sensor.open_firenet_hopper_lid',
      'off',
    ),
    'sensor.open_firenet_room_temperature': state(
      'sensor.open_firenet_room_temperature',
      '21.4',
    ),
    'sensor.open_firenet_combustion_chamber_temperature': state(
      'sensor.open_firenet_combustion_chamber_temperature',
      '187',
    ),
    'sensor.open_firenet_board_temperature': state(
      'sensor.open_firenet_board_temperature',
      '42',
    ),
    'sensor.open_firenet_pellets_consumed': state(
      'sensor.open_firenet_pellets_consumed',
      '1245',
    ),
    'sensor.open_firenet_pellet_operating_hours': state(
      'sensor.open_firenet_pellet_operating_hours',
      '680',
    ),
    'sensor.open_firenet_log_runtime': state('sensor.open_firenet_log_runtime', '120'),
    'sensor.open_firenet_service_countdown': state(
      'sensor.open_firenet_service_countdown',
      '320',
    ),
    'sensor.open_firenet_flue_draft_fan_speed': state(
      'sensor.open_firenet_flue_draft_fan_speed',
      '2400',
    ),
    'sensor.open_firenet_pellet_auger_speed': state(
      'sensor.open_firenet_pellet_auger_speed',
      '3.1',
    ),
    'sensor.open_firenet_power_actual': state('sensor.open_firenet_power_actual', '70'),
    'sensor.open_firenet_air_flaps': state('sensor.open_firenet_air_flaps', '45'),
    'sensor.open_firenet_air_flaps_target': state('sensor.open_firenet_air_flaps_target', '50'),
    'sensor.open_firenet_wifi_signal_strength': state(
      'sensor.open_firenet_wifi_signal_strength',
      '-58',
    ),
    'sensor.open_firenet_uptime': state('sensor.open_firenet_uptime', '259200'),
    'number.open_firenet_heating_power': state('number.open_firenet_heating_power', '70', {
      min: 30,
      max: 100,
      step: 5,
    }),
    'number.open_firenet_setback_temperature': state(
      'number.open_firenet_setback_temperature',
      '16',
      { min: 10, max: 25, step: 0.5 },
    ),
    'number.open_firenet_frost_protection_temperature': state(
      'number.open_firenet_frost_protection_temperature',
      '5',
      { min: 2, max: 15, step: 0.5 },
    ),
    'number.open_firenet_room_temperature_offset': state(
      'number.open_firenet_room_temperature_offset',
      '0',
      { min: -5, max: 5, step: 0.5 },
    ),
    'number.open_firenet_bake_target_temperature': state(
      'number.open_firenet_bake_target_temperature',
      '220',
      { min: 150, max: 280, step: 5 },
    ),
    'sensor.open_firenet_target_temperature': state(
      'sensor.open_firenet_target_temperature',
      '25',
    ),
    'fan.open_firenet_multiair_1': state('fan.open_firenet_multiair_1', 'on', {
      preset_mode: '3',
      friendly_name: 'MultiAir 1',
    }),
    'fan.open_firenet_multiair_2': state('fan.open_firenet_multiair_2', 'off', {
      preset_mode: '1',
      friendly_name: 'MultiAir 2',
    }),
    'number.open_firenet_multiair_1_convection_trim': state(
      'number.open_firenet_multiair_1_convection_trim',
      '10',
      { min: -30, max: 30, step: 5 },
    ),
    'number.open_firenet_multiair_2_convection_trim': state(
      'number.open_firenet_multiair_2_convection_trim',
      '0',
      { min: -30, max: 30, step: 5 },
    ),
    'switch.open_firenet_heating_schedule': state('switch.open_firenet_heating_schedule', 'on'),
    'switch.open_firenet_frost_protection': state(
      'switch.open_firenet_frost_protection',
      'off',
    ),
    'switch.open_firenet_power': state('switch.open_firenet_power', 'on'),
    'sensor.open_firenet_pellet_hopper_level': state(
      'sensor.open_firenet_pellet_hopper_level',
      '64',
    ),
  };

  function touch(entityId, update) {
    const current = states[entityId];
    if (!current) {
      return;
    }
    const next = typeof update === 'function' ? update(current) : update;
    states[entityId] = { ...current, ...next, last_updated: new Date().toISOString() };
  }

  function callService(domain, service, data = {}) {
    const entityId = typeof data.entity_id === 'string' ? data.entity_id : undefined;
    if (!entityId) {
      return Promise.resolve();
    }
    switch (domain) {
      case 'climate':
        if (service === 'set_hvac_mode') {
          touch(entityId, { state: String(data.hvac_mode) });
        } else if (service === 'set_temperature') {
          touch(entityId, (current) => ({
            attributes: { ...current.attributes, temperature: Number(data.temperature) },
          }));
        } else if (service === 'set_preset_mode') {
          touch(entityId, (current) => ({
            attributes: { ...current.attributes, preset_mode: String(data.preset_mode) },
          }));
        }
        break;
      case 'number':
        if (service === 'set_value') {
          touch(entityId, { state: String(data.value) });
        }
        break;
      case 'switch':
        if (service === 'turn_on' || service === 'turn_off') {
          touch(entityId, { state: service === 'turn_on' ? 'on' : 'off' });
        }
        break;
      case 'fan':
        if (service === 'turn_on' || service === 'turn_off') {
          touch(entityId, { state: service === 'turn_on' ? 'on' : 'off' });
        } else if (service === 'set_preset_mode') {
          touch(entityId, (current) => ({
            attributes: { ...current.attributes, preset_mode: String(data.preset_mode) },
          }));
        }
        break;
      default:
        break;
    }
    console.info(`[mock hass] ${domain}.${service}`, data);
    onChange?.();
    return Promise.resolve();
  }

  return {
    states,
    entities,
    devices: {
      [DEVICE_ID]: {
        id: DEVICE_ID,
        name: 'Poêle salon',
        model: 'RIKA DOMO',
        manufacturer: 'RIKA',
        sw_version: '6.0',
      },
    },
    language,
    locale: { language, number_format: language },
    callService,
  };
}
