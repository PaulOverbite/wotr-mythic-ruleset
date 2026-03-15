# Contributing

## Prerequisites

- Node.js 18+
- FoundryVTT v13 (local install for testing)
- PF2e system v7.11.1
- `fvtt` CLI (`npm install -g @foundryvtt/foundryvtt-cli`)

## Setup

```bash
git clone https://github.com/PaulOverbite/wotr-PF2E-Conversion.git wotr-mythic-ruleset
cd wotr-mythic-ruleset
git checkout dev
ln -s /path/to/wotr-mythic-ruleset \
      /path/to/foundrydata/Data/modules/wotr-mythic-ruleset
```

## Branch Workflow

```
main          ← stable releases
  └── dev     ← integration
        ├── feature/mythic-campaign-traits
        ├── feature/mythic-righteous-medals
        └── ...

release       ← built LevelDB packs only
```

## Commit Convention

```
<scope>: <short description>

feats: add Champion's Calling enhanced ability
macros: fix Tier Advancement flag write
journals: expand Mythic Trials catalog book 4
meta: update module.json version to 0.3.0
```

Scopes: `feats` `items` `journals` `macros` `scripts` `meta`

## Packing

```bash
# Unpack for editing
fvtt package unpack --type Module --id wotr-mythic-ruleset \
  --compendium wotr-mythic-feats --outputDirectory packs/feats/

# Pack back
fvtt package pack --type Module --id wotr-mythic-ruleset \
  --compendium wotr-mythic-feats --inputDirectory packs/feats/
```

Push built packs to `release` branch only — never to `main` or `dev`.
