import { DOMAIN } from './const';
import type { HomeAssistant, OpenFirenetCardConfig } from './types';

/**
 * Logical roles the card displays. Each role maps to one entity of the stove.
 * The integration sets `translation_key` on every entity, so roles are resolved
 * by translation key first (stable across renames), with an entity-id suffix as a
 * fallback and an explicit config override on top.
 */
export type Role =
  | 'climate'
  | 'stove_state'
  | 'connected'
  | 'burning'
  | 'problem'
  | 'hopper_lid'
  | 'room_temperature'
  | 'combustion_temperature'
  | 'board_temperature'
  | 'pellets_total_kg'
  | 'pellet_hours'
  | 'log_runtime'
  | 'service_countdown_kg'
  | 'fan_speed_rpm'
  | 'auger_speed_rpm'
  | 'power'
  | 'power_actual_percent'
  | 'air_flaps_percent'
  | 'air_flaps_target_percent'
  | 'wifi_rssi'
  | 'uptime_seconds'
  | 'heating_power'
  | 'target_temperature'
  | 'multiair_1'
  | 'multiair_2'
  | 'multiair_1_area'
  | 'multiair_2_area'
  | 'heating_schedule'
  | 'frost_protection';

interface RoleSpec {
  domain: string;
  /** `translation_key` set by the integration. */
  key: string;
}

export const ROLES: Record<Role, RoleSpec> = {
  climate: { domain: 'climate', key: 'open_firenet' },
  stove_state: { domain: 'sensor', key: 'stove_state' },
  connected: { domain: 'binary_sensor', key: 'connected' },
  burning: { domain: 'binary_sensor', key: 'burning' },
  problem: { domain: 'binary_sensor', key: 'problem' },
  hopper_lid: { domain: 'binary_sensor', key: 'hopper_lid' },
  room_temperature: { domain: 'sensor', key: 'room_temperature' },
  combustion_temperature: { domain: 'sensor', key: 'combustion_temperature' },
  board_temperature: { domain: 'sensor', key: 'board_temperature' },
  pellets_total_kg: { domain: 'sensor', key: 'pellets_total_kg' },
  pellet_hours: { domain: 'sensor', key: 'pellet_hours' },
  log_runtime: { domain: 'sensor', key: 'log_runtime' },
  service_countdown_kg: { domain: 'sensor', key: 'service_countdown_kg' },
  fan_speed_rpm: { domain: 'sensor', key: 'fan_speed_rpm' },
  auger_speed_rpm: { domain: 'sensor', key: 'auger_speed_rpm' },
  power_actual_percent: { domain: 'sensor', key: 'power_actual_percent' },
  air_flaps_percent: { domain: 'sensor', key: 'air_flaps_percent' },
  air_flaps_target_percent: { domain: 'sensor', key: 'air_flaps_target_percent' },
  wifi_rssi: { domain: 'sensor', key: 'wifi_rssi' },
  uptime_seconds: { domain: 'sensor', key: 'uptime_seconds' },
  heating_power: { domain: 'number', key: 'heating_power' },
  target_temperature: { domain: 'sensor', key: 'target_temperature' },
  multiair_1: { domain: 'fan', key: 'multiair_1' },
  multiair_2: { domain: 'fan', key: 'multiair_2' },
  multiair_1_area: { domain: 'number', key: 'multiair_1_area' },
  multiair_2_area: { domain: 'number', key: 'multiair_2_area' },
  heating_schedule: { domain: 'switch', key: 'heating_schedule' },
  power: { domain: 'switch', key: 'power' },
  frost_protection: { domain: 'switch', key: 'frost_protection' },
};

export type DiscoveredEntities = Partial<Record<Role, string>>;

/** The card's anchor entity: explicit config, else the open_firenet climate. */
export function findAnchorEntity(
  hass: HomeAssistant,
  config: OpenFirenetCardConfig,
): string | undefined {
  if (config.entity) {
    return config.entity;
  }
  const registry = hass.entities ?? {};
  const climates = Object.entries(registry)
    .filter(([id, entry]) => entry.platform === DOMAIN && id.startsWith('climate.'))
    .map(([id]) => id);
  if (climates.includes('climate.open_firenet')) {
    return 'climate.open_firenet';
  }
  if (climates.length === 1) {
    return climates[0];
  }
  if (climates.length > 1) {
    // Several stoves are installed: do not guess which one the card is for.
    return undefined;
  }
  if (hass.states['climate.open_firenet']) {
    return 'climate.open_firenet';
  }
  return undefined;
}

/** Candidate entity ids belonging to the same device (or, failing that, the integration). */
function collectCandidates(hass: HomeAssistant, anchor?: string): string[] {
  const registry = hass.entities ?? {};
  const anchorEntry = anchor ? registry[anchor] : undefined;
  const deviceId = anchorEntry?.device_id ?? undefined;

  if (deviceId) {
    const byDevice = Object.keys(registry).filter(
      (id) => registry[id].device_id === deviceId,
    );
    if (byDevice.length) {
      return byDevice;
    }
  }

  const byPlatform = Object.keys(registry).filter(
    (id) => registry[id].platform === DOMAIN,
  );
  if (byPlatform.length) {
    if (anchorEntry) {
      // The anchor is registered but has no device binding. Only pair it with
      // other unbound entities so another stove on the platform is never mixed in.
      const unassigned = byPlatform.filter((id) => !registry[id].device_id);
      if (unassigned.length) {
        return unassigned;
      }
      return [];
    }
    // The anchor is missing from the registry. Only trust the platform when it
    // maps to a single unambiguous device (or to unbound entities).
    const devices = new Set(
      byPlatform.map((id) => registry[id].device_id).filter((id): id is string => !!id),
    );
    if (devices.size === 1) {
      const [onlyDevice] = devices;
      return byPlatform.filter((id) => registry[id].device_id === onlyDevice);
    }
    if (devices.size > 1) {
      return [];
    }
    return byPlatform;
  }

  // Last resort: entity ids that look like ours. The climate entity is named
  // after the integration itself (`climate.open_firenet`, no role suffix).
  return Object.keys(hass.states).filter((id) => {
    const objectId = id.split('.')[1] ?? '';
    const matchName =
      objectId === DOMAIN || objectId.startsWith(`${DOMAIN}_`);
    if (!deviceId) {
      return matchName;
    }
    return (
      matchName && (registry[id]?.device_id === deviceId)
    );
  });
}

/** Resolve every role to an entity id for this stove. */
export function discoverEntities(
  hass: HomeAssistant,
  config: OpenFirenetCardConfig,
): DiscoveredEntities {
  const result: DiscoveredEntities = {};
  const anchor = findAnchorEntity(hass, config);
  const candidates = collectCandidates(hass, anchor);
  const candidateSet = new Set(candidates);
  const registry = hass.entities ?? {};

  const byTranslationKey = new Map<string, string>();
  for (const id of candidates) {
    const entry = registry[id];
    const key = entry?.translation_key;
    if (key) {
      byTranslationKey.set(`${id.split('.')[0]}.${key}`, id);
    }
  }

  for (const [role, spec] of Object.entries(ROLES) as [Role, RoleSpec][]) {
    const override = config[role];
    if (typeof override === 'string' && override) {
      result[role] = override;
      continue;
    }
    const byKey = byTranslationKey.get(`${spec.domain}.${spec.key}`);
    if (byKey) {
      result[role] = byKey;
      continue;
    }
    const suffix = `.${DOMAIN}_${spec.key}`;
    const match = candidates.find((id) => candidateSet.has(id) && id.endsWith(suffix));
    if (match) {
      result[role] = match;
      continue;
    }
    // The climate entity is named after the integration itself
    // (`climate.open_firenet`), so it carries no role suffix to match on.
    if (spec.key === DOMAIN) {
      const plainId = `${spec.domain}.${DOMAIN}`;
      if (candidateSet.has(plainId)) {
        result[role] = plainId;
      }
    }
  }

  // The climate may be renamed and carry no translation key at all; there is only
  // ever one climate per stove, so the anchor (or any climate candidate) is it.
  if (!result.climate) {
    const climate =
      anchor && anchor.startsWith('climate.') && candidateSet.has(anchor)
        ? anchor
        : candidates.find((id) => candidateSet.has(id) && id.startsWith('climate.'));
    if (climate) {
      result.climate = climate;
    }
  }

  return result;
}
