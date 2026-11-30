import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const treeFile = process.argv[2] 
  ? path.resolve(process.argv[2])
  : path.join(ROOT, '.data', 'argoslive_tree_latest.json');

const baseOut = path.join(ROOT, 'data', 'argos-live-base.json');

if (!fs.existsSync(treeFile)) {
  console.log(`[make-kadastr-base] Daraxt fayli topilmadi: ${treeFile}`);
  console.log('Avval brauzerdagi xatcho\'pni bosing (ma\'lumotlar .data/ ga tushishi uchun), so\'ng ushbu skriptni ishga tushiring.');
  process.exit(0);
}

const treeData = JSON.parse(fs.readFileSync(treeFile, 'utf8'));
const rows = treeData.rows || [];

const REGION_RULES = [
  ['андижан', 'Андижон вилояти'],
  ['бухар', 'Бухоро вилояти'],
  ['джизак', 'Жиззах вилояти'],
  ['кашкадар', 'Қашқадарё вилояти'],
  ['навои', 'Навоий вилояти'],
  ['наманган', 'Наманган вилояти'],
  ['самарканд', 'Самарқанд вилояти'],
  ['сурхандар', 'Сурхондарё вилояти'],
  ['сырдар', 'Сирдарё вилояти'],
  ['ферган', 'Фарғона вилояти'],
  ['хорезм', 'Хоразм вилояти'],
  ['каракалпак', 'Қорақалпоғистон Республикаси'],
  ['город ташкент', 'Тошкент шаҳри'],
  ['города ташкент', 'Тошкент шаҳри'],
  ['ташкентское городск', 'Тошкент шаҳри'],
  ['ташкент шаҳар', 'Тошкент шаҳри'],
  ['ташкент вилоят', 'Тошкент вилояти'],
  ['ташкентской област', 'Тошкент вилояти'],
  ['ташкентское област', 'Тошкент вилояти'],
];

function detectRegion(label, parentLabel) {
  const text = `${label || ''} ${parentLabel || ''}`.toLowerCase();
  for (const [kw, reg] of REGION_RULES) {
    if (text.includes(kw)) return reg;
  }
  return 'Республика муассасалари';
}

const parentMap = new Map();
for (const [tin, b, label] of rows) {
  if (tin) parentMap.set(String(tin).trim(), label || '');
}

const orgs = [];
for (const [tin, billing, label, parentTin] of rows) {
  const pLabel = parentTin ? parentMap.get(String(parentTin).trim()) : '';
  const reg = detectRegion(label, pLabel);
  orgs.push({
    region: reg,
    district: null,
    hudud: reg === 'Республика муассасалари' ? 'Respublika (bosh muassasa)' : null,
    name: label || `Tashkilot ${tin}`,
    stir: String(tin).trim(),
    reestr: billing === 1 ? 'ulangan' : 'ulanmagan',
    override: null,
    contract: null,
    pay: billing === 1 ? 100.0 : 0.0,
    sub: 'Кадастр агентлиги',
    note: null,
  });
}

const baseFile = {
  source: `KADASTR_ARGOS_${new Date().toISOString().slice(0, 10)}`,
  orgs,
  excluded: [],
  removed: [],
  ignoreStir: [],
};

fs.writeFileSync(baseOut, JSON.stringify(baseFile, null, 2), 'utf8');
console.log(`[make-kadastr-base] Muvaffaqiyatli yaratildi: ${orgs.length} ta tashkilot data/argos-live-base.json ga yozildi.`);
