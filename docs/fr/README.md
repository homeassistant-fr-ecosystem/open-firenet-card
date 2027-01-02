# Open Firenet Card

[English](../README.md) · **Français**

![Open Firenet Card — Poêle à granulés RIKA pour Home Assistant](../images/banner.svg)

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![CI](https://github.com/homeassistant-fr-ecosystem/open-firenet-card/actions/workflows/ci.yml/badge.svg)](https://github.com/homeassistant-fr-ecosystem/open-firenet-card/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/homeassistant-fr-ecosystem/open-firenet-card)](https://github.com/homeassistant-fr-ecosystem/open-firenet-card/releases/latest)
[![Validate](https://github.com/homeassistant-fr-ecosystem/open-firenet-card/actions/workflows/validate.yml/badge.svg)](https://github.com/homeassistant-fr-ecosystem/open-firenet-card/actions/workflows/validate.yml)
[![Ajouter à Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=homeassistant-fr-ecosystem&repository=open-firenet-card&category=plugin)

<p align="center">
  <b>Libre et open source.</b> Supportez le projet avec une ⭐ sur
  <a href="https://github.com/homeassistant-fr-ecosystem/open-firenet-card">GitHub</a> —
  cela aide d'autres utilisateurs à le découvrir.
</p>

Carte Lovelace pour l'intégration Home Assistant
[open-firenet-ha](https://github.com/openfirenet/open-firenet-ha) : affiche l'état
d'un poêle à granulés RIKA piloté par le bridge [Open Firenet](https://github.com/openfirenet/open-firenet)
et, en option, permet de le contrôler.

Une seule carte regroupe le statut du poêle, les températures, la consommation,
l'entretien, les ventilateurs MultiAir, la mécanique et la passerelle.

<p align="center">
  <img src="../images/card-preview.svg" alt="Illustration schématique de la carte Open Firenet" width="380">
</p>

*Illustration schématique, pas une capture d'écran : la carte suit le thème et la
langue de votre Home Assistant.*

## Fonctionnalités

- **Statut en un coup d'œil** : état du poêle traduit (chauffe, veille, nettoyage…),
  flamme animée, température ambiante et consigne.
- **Sections repliables** : seules les sections essentielles (Chauffage,
  Températures, Consommation) sont dépliées au démarrage ; cliquez sur l'en-tête
  d'une section pour la déplier ou la replier. Une section repliée garde sa
  valeur clé dans l'en-tête (ex. Chauffage → la consigne), qui reste cliquable.
  Les sections importantes restent visibles, le reste est à portée de clic.
- **Détails au clic** : cliquez sur une valeur (températures, consommation,
  mécanique, passerelle), le statut ou la barre d'entretien pour ouvrir la boîte
  de dialogue de l'entité correspondante dans Home Assistant.
- **Icônes colorées** : chaque domaine a sa teinte (feu en orange, températures en
  ambre, mécanique en bleu, liaison en vert, planner en violet…), avec des
  variables de thème Home Assistant pour s'adapter au thème choisi.
- **Contrôle** (désactivable) : marche/arrêt, consigne ±, mode (Manuel / Auto /
  Confort), puissance de chauffe, ventilateurs MultiAir et leurs trims.
- **Découverte automatique** : à partir d'une seule entité ancre, la carte
  retrouve toutes les entités du même appareil. Aucune liste d'entités à saisir.
- **Robuste** : les entités absentes (modèle sans MultiAir, option non activée,
  firmware ancien) sont simplement masquées.
- **Éditeur visuel** : configurez l'entité, les sections et les contrôles depuis
  l'interface, sans écrire de YAML.

## Prérequis

Avant d'installer la carte, assurez-vous d'avoir :

- **Home Assistant** avec l'intégration
  [open-firenet-ha](https://github.com/openfirenet/open-firenet-ha) installée et
  configurée.
- Un **pont Open Firenet** connecté à un **poêle à granulés RIKA** fonctionnel.
- Au moins une **entité ancre** (par défaut `climate.open_firenet`) pour que la
  carte découvre toutes les entités du même appareil.

## Installation

Voir le guide détaillé : [`installation.md`](installation.md).

### Via HACS (recommandé)

[![Ouvrez votre instance Home Assistant et ajoutez un dépôt depuis le Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=homeassistant-fr-ecosystem&repository=open-firenet-card&category=plugin)

1. Cliquez sur le badge ci-dessus (ou allez dans HACS → **Tableau de bord** →
   ⋮ → **Dépôts personnalisés**) pour ajouter le dépôt
   `https://github.com/homeassistant-fr-ecosystem/open-firenet-card` en catégorie
   **Lovelace / Dashboard**.
2. Cherchez **Open Firenet Card** et installez-la.
3. La ressource est ajoutée automatiquement. Sinon, ajoutez-la manuellement :
   `/hacsfiles/open-firenet-card/open-firenet-card.js`, type **module
   JavaScript**.

### Installation manuelle

1. Copiez `dist/open-firenet-card.js` dans `<config>/www/`.
2. Paramètres → **Tableaux de bord** → ⋮ → **Ressources** → **Ajouter** :
   URL `/local/open-firenet-card.js`, type **Module JavaScript**.
3. Rechargez la page (Ctrl+F5).

## Utilisation

### Éditeur visuel (recommandé)

1. Ouvrez votre tableau de bord et cliquez sur ⋮ → **Modifier le tableau de bord**.
2. Cliquez sur **+ AJOUTER UNE CARTE**.
3. Descendez jusqu'à la section **Personnalisé** et sélectionnez **Open Firenet Card**.
4. Choisissez l'entité ancre (par défaut `climate.open_firenet`) et définissez les
   options souhaitées (titre, sections, contrôles…).
5. Cliquez sur **ENREGISTRER**.

### Configuration YAML

Ajoutez la carte directement dans l'éditeur YAML du tableau de bord :

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
title: Poêle à granulés
```

## Options

| Option | Type | Défaut | Description |
|---|---|---|---|
| `type` | `string` | **Requis** | `custom:open-firenet-card` |
| `entity` | `string` | `climate.open_firenet` | Entité **ancre** : la carte en déduit toutes les autres entités du même appareil. |
| `title` | `string` | nom de l'appareil | Titre affiché en haut de la carte. |
| `show_controls` | `bool` | `true` | Affiche les commandes. `false` = carte en lecture seule. |
| `sections` | `string[]` | toutes | Ordre et visibilité des sections (voir ci-dessous). |
| `expanded_sections` | `string[]` | `climate`, `temperatures`, `consumption` | Sections dépliées au démarrage. Les autres démarrent repliées (en-tête cliquable). `[]` = tout replié. |
| `service_interval` | `number` | `1500` | Intervalle d'entretien en kg, pour la barre de la section « Entretien ». |
| `language` | `string` | locale HA | Force la langue de la carte (`en`, `fr`, `es`, `it`). Sinon suit la locale de Home Assistant, avec repli sur l'anglais. |
| *(rôle)* | `string` | auto | N'importe quel rôle ci-dessous peut recevoir un `entity_id` explicite pour forcer la source. |

### Sections

| Id | Contenu |
|---|---|
| `status` | État du poêle, flamme, température ambiante, consigne |
| `climate` | Marche/arrêt, consigne ±, mode, puissance |
| `temperatures` | Ambiante, chambre de combustion, carte mère, consigne |
| `fans` | Ventilateurs MultiAir 1 & 2 (marche, vitesse, trim) |
| `consumption` | Granulés consommés, heures de fonctionnement, fonctionnement bois, entretien |
| `mechanics` | Tirage (rpm), vis sans fin (rpm), volets d'air |
| `bridge` | Wi-Fi (RSSI), uptime, liaison poêle |
| `schedule` | Chauffage programmé, protection hors-gel, marche/arrêt du poêle |

La section **`status`** est toujours visible. Toutes les autres sont **repliables** :
seules celles listées dans `expanded_sections` sont dépliées au démarrage, les
autres n'affichent que leur en-tête. Un clic sur l'en-tête déplie/replie la
section (même en lecture seule, `show_controls: false`). Une section repliée
garde aussi sa valeur clé — la consigne pour Chauffage, la température ambiante,
les granulés consommés, le tirage, le niveau Wi-Fi ou l'état du planning — et un
clic dessus ouvre la boîte de dialogue de l'entité correspondante.

Exemple en lecture seule, trois sections :

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
show_controls: false
sections:
  - status
  - temperatures
  - consumption
expanded_sections:
  - temperatures
  - consumption
```

### Rôles surchargeables

`climate`, `stove_state`, `connected`, `burning`, `problem`, `hopper_lid`,
`room_temperature`, `combustion_temperature`, `board_temperature`,
`pellets_total_kg`, `pellet_hours`, `log_runtime`, `service_countdown_kg`,
`fan_speed_rpm`, `auger_speed_rpm`, `power`, `power_actual_percent`,
`air_flaps_percent`, `air_flaps_target_percent`, `wifi_rssi`, `uptime_seconds`,
`heating_power`, `target_temperature`, `multiair_1`, `multiair_2`,
`multiair_1_area`, `multiair_2_area`, `heating_schedule`, `frost_protection`.

## Entités requises

La carte repose sur l'intégration
[open-firenet-ha](https://github.com/openfirenet/open-firenet-ha). À partir de
l'entité ancre, elle découvre automatiquement toutes les entités du même
appareil :

- `climate.open_firenet` — contrôle du poêle (ancre)
- `sensor.open_firenet_stove_state` — état
- `sensor.open_firenet_room_temperature` — température ambiante
- `sensor.open_firenet_combustion_chamber_temperature` — chambre de combustion
- `sensor.open_firenet_board_temperature` — carte mère
- `sensor.open_firenet_pellets_consumed` — granulés consommés
- `sensor.open_firenet_pellet_operating_hours` — heures de fonctionnement
- `sensor.open_firenet_log_runtime` — temps de fonctionnement fractionné
- `sensor.open_firenet_target_temperature` — température cible
- `binary_sensor.open_firenet_connected` — liaison Wi-Fi
- `sensor.open_firenet_wifi_signal_strength` — puissance du signal
- `fan.open_firenet_multiair_1` / `fan.open_firenet_multiair_2` — ventilateurs MultiAir
- …et plus encore (mécanique, planning, compteurs d'entretien)

Les entités que le poêle ou le firmware ne fournit pas (par exemple MultiAir sur
un modèle sans) sont simplement masquées.

## Exemples d'utilisation

### Vue par défaut (affichage + contrôles)

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
title: Poêle à granulés
```

### Vue compacte en lecture seule

Seules les sections `status`, `temperatures` et `consumption`, avec
`temperatures` et `consumption` dépliées au démarrage :

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
title: Résumé
show_controls: false
sections:
  - status
  - temperatures
  - consumption
expanded_sections:
  - temperatures
  - consumption
```

### Langue forcée

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
language: en
```

### Entretien / consommation

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
title: Consommation & entretien
show_controls: false
service_interval: 1500
sections:
  - consumption
  - mechanics
  - bridge
```

## Langue

L'interface de la carte et de l'éditeur suit la langue de Home Assistant. Les
traductions suivantes sont fournies, avec repli sur l'anglais pour toute autre
langue :

| Langue | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Español | `es` |
| Italiano | `it` |

Pour forcer une langue, utilisez l'option `language` :

```yaml
type: custom:open-firenet-card
entity: climate.open_firenet
language: en
```

Chaque langue a son propre fichier sous `src/locales/` (par exemple
`src/locales/fr.json`). `src/locales/en.json` est le dictionnaire de référence ;
chaque autre langue doit définir toutes ses clés, et un test vérifie la
complétude. Le guide pas à pas est dans
[`docs/TRANSLATING.md`](../TRANSLATING.md).

Les contributions pour ajouter une langue sont les bienvenues !

## Crédits

**RIKA** est une marque de RIKA Innovative Ofentechnik ; **Open Firenet** est
une marque du projet Open Firenet. Cette carte utilise leurs noms et logos
uniquement pour identifier le poêle et le pont pris en charge. Ce projet n'est
ni affilié, ni endorsed par RIKA ou Open Firenet.

## Support

Ce projet est gratuit et open source. Si vous le trouvez utile, merci de
[mettre une étoile au dépôt sur GitHub ⭐](https://github.com/homeassistant-fr-ecosystem/open-firenet-card),
cela aide d'autres utilisateurs à le découvrir.

## Développement

```bash
npm install
npm run build     # produit dist/open-firenet-card.js
npm test          # tests unitaires + tests de rendu (Vitest)
npm run typecheck # vérification TypeScript
npm run lint      # ESLint (src et tests)
npm run watch     # build en continu
npm run demo      # page de démo locale (sans Home Assistant nécessaire)
```

Pendant le développement, pointez la ressource Lovelace vers `dist/open-firenet-card.js`.

Pour prévisualiser la carte en dehors de Home Assistant, exécutez `npm run demo` et ouvrez
<http://localhost:5173/demo/> : la page monte la carte construite contre un `hass`
simulé (toutes les sections remplies, contrôles interactifs, sélecteurs de langue et
de thème sombre). <http://localhost:5173/demo/editor.html> prévisualise l'éditeur
visuel avec un stub local pour `ha-entity-picker` ; Home Assistant réel utilise son
propre composant.

Consultez [`CONTRIBUTING.md`](../CONTRIBUTING.md) pour le workflow, et
[`CHANGELOG.md`](../CHANGELOG.md) pour l'historique.

## Documentation

- **[README.md](../README.md)** — ce fichier : installation, configuration et usage
- **[docs/installation.md](installation.md)** — guide d'installation détaillé
- **[docs/example-dashboard.yaml](example-dashboard.yaml)** — exemple de tableau de bord multi-cartes
- **[CONTRIBUTING.md](../CONTRIBUTING.md)** — comment contribuer
- **[docs/TRANSLATING.md](../TRANSLATING.md)** — comment ajouter une langue

## Licence

MIT — voir [LICENSE](../../LICENSE).
