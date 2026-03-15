/**
 * wotr-mythic-ruleset | scripts/init.js
 * Bootstrap script: creates compendium documents on first load.
 * Re-run: localStorage.removeItem("wotr-mythic-ruleset.bootstrapped")
 */

const MODULE_ID = "wotr-mythic-ruleset";
const FLAG_KEY = `${MODULE_ID}.bootstrapped`;

Hooks.once("ready", async () => {
  if (localStorage.getItem(FLAG_KEY)) return;

  if (!game.user.isGM) return;

  ui.notifications.info(`${MODULE_ID} | Bootstrapping compendium data…`);

  // ── Feats ─────────────────────────────────────────────────────────────────
  // TODO: populate with feat document objects from design/CC-1_WotR_Callings.md
  const feats = [];

  // ── Items ─────────────────────────────────────────────────────────────────
  // TODO: populate with Calling effect item objects
  const items = [];

  // ── Macros ────────────────────────────────────────────────────────────────
  // TODO: populate with Session Start, MP Tracker, Grant Calling, Tier Advancement
  const macros = [];

  const packMap = {
    "wotr-mythic-feats": { cls: Item, docs: feats },
    "wotr-mythic-items": { cls: Item, docs: items },
    "wotr-mythic-macros": { cls: Macro, docs: macros },
  };

  for (const [packName, { cls, docs }] of Object.entries(packMap)) {
    if (!docs.length) continue;
    const pack = game.packs.get(`${MODULE_ID}.${packName}`);
    if (!pack) { console.warn(`${MODULE_ID} | Pack not found: ${packName}`); continue; }
    const existing = await pack.getDocuments();
    if (existing.length > 0) continue; // already populated
    await cls.createDocuments(docs, { pack: pack.collection, keepId: true });
    console.log(`${MODULE_ID} | Bootstrapped ${docs.length} docs into ${packName}`);
  }

  localStorage.setItem(FLAG_KEY, "1");
  ui.notifications.info(`${MODULE_ID} | Bootstrap complete.`);
});
