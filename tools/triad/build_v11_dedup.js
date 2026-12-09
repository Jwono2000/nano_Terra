#!/usr/bin/env node
/* ============================================================================
 * tools/triad/build_v11_dedup.js
 *
 * V11 Deduplicated Campaign Builder, 7-Way Physics Verifier & 5-Rule Duplicate Gate
 *
 * Replaces the 38 duplicate/monotonous stages in Stages 41-123 while strictly
 * preserving Stages 1-40, the 45 unique kept stages in 41-123, and Stage 124.
 *
 * Usage:
 *   node tools/triad/build_v11_dedup.js --dry-run --batch=1
 *   node tools/triad/build_v11_dedup.js --dry-run --only=43
 *   node tools/triad/build_v11_dedup.js --dry-run --check-dup
 *   node tools/triad/build_v11_dedup.js
 * ==========================================================================*/
'use strict';

const fs = require('fs');
const path = require('path');

require('../forge/loadEngine.js').load();
const { ForgeSim } = require('../../js/forge/ForgeSim.js');
const LevelLint = require('../../js/editor/LevelLint.js');

const ROOT = path.resolve(__dirname, '..', '..');
const CAMPAIGN_PATH = path.join(ROOT, 'stages', 'campaign.json');

const DRY_RUN = process.argv.includes('--dry-run');
const ONLY_FAILS = process.argv.includes('--only-fails');
const CHECK_DUP = process.argv.includes('--check-dup') || !DRY_RUN;
const batchArg = process.argv.find(a => a.startsWith('--batch='));
const ONLY_BATCH = batchArg ? Number(batchArg.split('=')[1]) : null;
const onlyArg = process.argv.find(a => a.startsWith('--only='));
const ONLY_SLOTS = onlyArg ? new Set(onlyArg.split('=')[1].split(',').map(Number)) : null;

const MAX_PORTAL_RANGE = 160;

// Exact 38 replacement slot specs preserving original difficulty progression
const REPLACEMENT_SPECS = [
  // Batch 1: 5 HARD + 7 NIGHTMARE (12 stages)
  { id: 43,  batch: 1, diffKey: 'hard',      diffLabel: 'HARD',      diffScore: 80, theme: 'cyan' },
  { id: 46,  batch: 1, diffKey: 'hard',      diffLabel: 'HARD',      diffScore: 81, theme: 'red' },
  { id: 49,  batch: 1, diffKey: 'hard',      diffLabel: 'HARD',      diffScore: 82, theme: 'purple' },
  { id: 51,  batch: 1, diffKey: 'hard',      diffLabel: 'HARD',      diffScore: 83, theme: 'brown' },
  { id: 52,  batch: 1, diffKey: 'hard',      diffLabel: 'HARD',      diffScore: 84, theme: 'green' },
  { id: 60,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 86, theme: 'red' },
  { id: 63,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 87, theme: 'purple' },
  { id: 70,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 88, theme: 'cyan' },
  { id: 71,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 89, theme: 'brown' },
  { id: 75,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 90, theme: 'purple' },
  { id: 80,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 91, theme: 'green' },
  { id: 82,  batch: 1, diffKey: 'nightmare', diffLabel: 'NIGHTMARE', diffScore: 91, theme: 'red' },

  // Batch 2: 13 MASTER (13 stages)
  { id: 83,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 92, theme: 'cyan' },
  { id: 84,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 92, theme: 'purple' },
  { id: 86,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 93, theme: 'green' },
  { id: 90,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 94, theme: 'brown' },
  { id: 91,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 94, theme: 'red' },
  { id: 92,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 94, theme: 'cyan' },
  { id: 93,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 95, theme: 'purple' },
  { id: 96,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 95, theme: 'green' },
  { id: 98,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 96, theme: 'red' },
  { id: 99,  batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 96, theme: 'brown' },
  { id: 103, batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 96, theme: 'cyan' },
  { id: 105, batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 97, theme: 'purple' },
  { id: 107, batch: 2, diffKey: 'master',    diffLabel: 'MASTER',    diffScore: 97, theme: 'green' },

  // Batch 3: 13 APEX (13 stages)
  { id: 110, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 98,  theme: 'purple' },
  { id: 111, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 98,  theme: 'cyan' },
  { id: 112, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 98,  theme: 'green' },
  { id: 113, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 98,  theme: 'red' },
  { id: 114, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 99,  theme: 'brown' },
  { id: 115, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 99,  theme: 'red' },
  { id: 116, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 99,  theme: 'cyan' },
  { id: 117, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 99,  theme: 'purple' },
  { id: 118, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 99,  theme: 'brown' },
  { id: 119, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 100, theme: 'green' },
  { id: 121, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 100, theme: 'cyan' },
  { id: 122, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 100, theme: 'red' },
  { id: 123, batch: 3, diffKey: 'apex',      diffLabel: 'APEX',      diffScore: 100, theme: 'purple' }
];

function tryLoadBatch(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return {};
  return require(full).BUILDERS || {};
}

function computeSolidRatio(prep) {
  const g = prep.snap.grid;
  let solid = 0;
  for (let i = 0; i < g.length; i++) if (g[i] > 0) solid++;
  return +(solid / g.length * 100).toFixed(1);
}

function verifyStage(stage, slotNum) {
  const prep = ForgeSim.prepare(stage);
  const solidPct = computeSolidRatio(prep);

  // 1. LevelLint
  const lint = LevelLint.run(stage);
  const issues = Array.isArray(lint) ? lint : (lint.issues || []);
  const lintErrors = issues.filter(x => x.level === 'error');

  // 2. Zero-Skill
  const zeroRes = ForgeSim.run(prep, [], { earlyExit: false, maxTicks: 8000 });

  // 3. Greedy-Bot
  const greedyRes = typeof ForgeSim.runGreedy === 'function'
    ? ForgeSim.runGreedy(prep, stage.skills)
    : { cleared: false, rescued: 0 };

  // 4. Portal Range Verification (must strictly be <= 156px so GameEngine never clamps unexpectedly)
  const plan = (stage.verification && stage.verification.plan) || [];
  let portalRangeOk = true;
  let portalRangeDetail = null;
  for (const act of plan) {
    if (act.skill === 'portal') {
      if (!act.entry || !act.exit) {
        portalRangeOk = false;
        portalRangeDetail = 'Missing entry/exit';
      } else {
        const d = Math.hypot(act.exit.x - act.entry.x, act.exit.y - act.entry.y);
        if (d > MAX_PORTAL_RANGE - 4) {
          portalRangeOk = false;
          portalRangeDetail = `Portal dist ${d.toFixed(1)} > ${MAX_PORTAL_RANGE - 4}`;
        }
      }
    }
  }

  // 5. Human Trap Tests
  const traps = (stage.verification && stage.verification.trapTests) || [];
  const trapResults = [];
  for (const t of traps) {
    const tr = ForgeSim.run(prep, t.plan, { skills: stage.skills, earlyExit: false, maxTicks: 8000 });
    trapResults.push({ name: t.name, cleared: tr.cleared, rescued: tr.rescued, dead: tr.dead, need: tr.need });
  }

  // 6. Anti-Cheese Prefix Sweep
  let cheeseCleared = false;
  let cheeseDetail = null;
  for (let len = 1; len < plan.length; len++) {
    const pr = ForgeSim.run(prep, plan.slice(0, len), { skills: stage.skills, earlyExit: false, maxTicks: 6000 });
    if (pr.cleared) {
      cheeseCleared = true;
      cheeseDetail = `prefix(${len}/${plan.length}) cleared (${pr.rescued}/${pr.need})`;
      break;
    }
  }

  // 7. Golden Plan
  const goldenRes = ForgeSim.run(prep, plan, { skills: stage.skills, earlyExit: false });

  const ok =
    lintErrors.length === 0 &&
    zeroRes.rescued === 0 &&
    !greedyRes.cleared &&
    portalRangeOk &&
    traps.length >= 2 &&
    trapResults.every(t => !t.cleared) &&
    !cheeseCleared &&
    goldenRes.cleared &&
    goldenRes.rescued >= goldenRes.need &&
    goldenRes.stepsApplied === plan.length &&
    solidPct >= 14 && solidPct <= 68;

  return {
    slot: slotNum,
    title: stage.title,
    family: stage._meta.family,
    diff: stage._meta.difficultyLabel,
    ok,
    solidPct,
    lintErrors,
    portalRangeOk,
    portalRangeDetail,
    zero: zeroRes.rescued,
    greedyCleared: greedyRes.cleared,
    greedyRescued: greedyRes.rescued,
    trapsCount: traps.length,
    traps: trapResults,
    cheeseCleared,
    cheeseDetail,
    planSeq: plan.map(p => p.skill).join('>'),
    golden: {
      cleared: goldenRes.cleared,
      rescued: goldenRes.rescued,
      dead: goldenRes.dead,
      need: goldenRes.need,
      total: stage.totalUnits,
      ticks: goldenRes.ticks,
      stepsApplied: goldenRes.stepsApplied,
      stepsTotal: plan.length,
      applied: goldenRes.applied,
      deaths: goldenRes.deaths
    }
  };
}

// ---------- 5-Rule Duplicate & Monotony Verification Gate ----------
const CELL = 16, IX0 = 64, IY0 = 44, IW = 42, IH = 20;

function gridFeat(st) {
  const prep = ForgeSim.prepare(st);
  const g = prep.snap.grid;
  const solid = new Uint8Array(IW * IH);
  for (let cy = 0; cy < IH; cy++) {
    for (let cx = 0; cx < IW; cx++) {
      let c = 0;
      for (let dy = 0; dy < CELL; dy += 2) {
        const row = (IY0 + cy * CELL + dy) * 800;
        for (let dx = 0; dx < CELL; dx += 2) {
          if (g[row + IX0 + cx * CELL + dx] > 0) c++;
        }
      }
      if (c >= 12) solid[cy * IW + cx] = 1;
    }
  }
  return solid;
}

function terrainIoU(a, b) {
  let best = 0;
  for (const mir of [false, true]) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        let inter = 0, uni = 0;
        for (let y = 0; y < IH; y++) {
          const y2 = y + dy;
          for (let x = 0; x < IW; x++) {
            const va = a[y * IW + x];
            const x2 = (mir ? IW - 1 - x : x) + dx;
            const vb = (x2 >= 0 && x2 < IW && y2 >= 0 && y2 < IH) ? b[y2 * IW + x2] : 0;
            if (va || vb) { uni++; if (va && vb) inter++; }
          }
        }
        const v = uni ? inter / uni : 0;
        if (v > best) best = v;
      }
    }
  }
  return best;
}

function lev(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

function seqSim(a, b) {
  if (!a.length || !b.length) return 0;
  return 1 - lev(a, b) / Math.max(a.length, b.length);
}

function roleTokens(st) {
  return ((st.verification && st.verification.plan) || []).map(p => {
    let r = 'any';
    if (p.unit === 1 || p.unit === 'pioneer1' || p.unit === 'lead') r = 'P1';
    else if (p.unit === 2 || p.unit === 'pioneer2') r = 'P2';
    else if (p.unit === 'crowd_lead' || p.unit === 'crowd') r = 'CR';
    else if (p.unit === 'blocker') r = 'BK';
    return `${r}:${p.skill}`;
  });
}

function classifyMacro(st) {
  const plan = (st.verification && st.verification.plan) || [];
  if (!plan.length) return 'NONE';
  const f = plan[0], l = plan[plan.length - 1];
  if (f.skill === 'climb' && (f.unit === 1 || f.unit === 'lead') && l.skill === 'bash' && (l.unit === 'crowd_lead' || l.unit === 'crowd')) return 'PEN_CLIMB_BASH';
  if (f.skill === 'block' && (f.unit === 2 || f.unit === 'lead') && l.skill === 'drill' && l.unit === 'blocker') return 'HATCH_BLOCK_DRILL';
  if (f.skill === 'block' && l.skill === 'block' && l.unit === 'blocker') return 'STEEL_BLOCK_TOGGLE';
  if (f.skill === 'block' && l.skill === 'bomb' && l.unit === 'blocker') return 'BLOCKER_BOMB_DROP';
  if (plan.some(p => p.skill === 'portal')) return 'PORTAL_MECHANIC';
  return 'CUSTOM_' + (st._meta && st._meta.family ? st._meta.family.toUpperCase() : plan.map(p => p.skill).slice(0, 2).join('_').toUpperCase());
}

function runDuplicateGate(fullCampaign) {
  const F = fullCampaign.map((st, idx) => ({
    slot: idx + 1,
    fam: (st._meta && st._meta.family) || '',
    tw: (st._meta && (st._meta.twist || st._meta.variant)) || '',
    seq: ((st.verification && st.verification.plan) || []).map(p => p.skill),
    roles: roleTokens(st),
    macro: classifyMacro(st),
    grid: gridFeat(st)
  }));

  const violations = [];
  for (let i = 40; i < 123; i++) {
    const A = F[i];
    for (let j = 24; j < i; j++) {
      const B = F[j];
      const tIoU = terrainIoU(A.grid, B.grid);
      const sSim = seqSim(A.seq, B.seq);
      const rSim = seqSim(A.roles, B.roles);
      const sameFam = Boolean(A.fam && A.fam === B.fam);
      const sameMac = (A.macro === 'PEN_CLIMB_BASH' || A.macro === 'HATCH_BLOCK_DRILL') && A.macro === B.macro;
      const comp = tIoU * 38 + rSim * 28 + sSim * 14 + (sameFam ? 15 : 0) + (sameMac ? 5 : 0);

      const reasons = [];
      if (tIoU >= 0.55) reasons.push(`R1_IoU=${tIoU.toFixed(2)}`);
      if (A.seq.length > 0 && B.seq.length > 0 && sSim === 1.0) reasons.push(`R2_EXACT_SEQ(${A.seq.join('>')})`);
      if (sameFam && (rSim >= 0.65 || tIoU >= 0.45 || comp >= 56)) reasons.push(`R3_SAME_FAM(${A.fam},r=${rSim.toFixed(2)},iou=${tIoU.toFixed(2)})`);
      if (comp >= 58) reasons.push(`R4_COMP=${comp.toFixed(1)}`);

      if (reasons.length > 0) {
        violations.push({ a: A.slot, b: B.slot, aFam: A.fam, bFam: B.fam, comp: +comp.toFixed(1), tIoU: +tIoU.toFixed(2), rSim: +rSim.toFixed(2), sSim: +sSim.toFixed(2), reasons });
      }
    }
  }

  // Rule 5: Macro-pattern cap in Stages 41-123
  const macroCounts = {};
  for (let i = 40; i < 123; i++) {
    macroCounts[F[i].macro] = (macroCounts[F[i].macro] || 0) + 1;
  }
  const maxMacro = Math.max(...Object.values(macroCounts));
  const macroOverCap = Object.entries(macroCounts).filter(([, c]) => c > 20);

  return { violations, macroCounts, maxMacro, macroOverCap };
}

function main() {
  const builders = Object.assign(
    {},
    tryLoadBatch('js/procedural/v11/v11_batch1.js'),
    tryLoadBatch('js/procedural/v11/v11_batch2.js'),
    tryLoadBatch('js/procedural/v11/v11_batch3.js')
  );

  let specs = REPLACEMENT_SPECS;
  if (ONLY_BATCH) specs = specs.filter(s => s.batch === ONLY_BATCH);
  if (ONLY_SLOTS) specs = specs.filter(s => ONLY_SLOTS.has(s.id));

  const missing = specs.filter(s => typeof builders[s.id] !== 'function');
  if (missing.length > 0) {
    console.error('Missing V11 builders for slots:', missing.map(m => m.id).join(', '));
    process.exit(1);
  }

  const builtMap = new Map();
  const reports = [];
  console.log(`\n=== V11 Deduplicated Stage Audit (${specs.length} replacement stages) ===\n`);

  for (const spec of specs) {
    const st = builders[spec.id](spec);
    builtMap.set(spec.id, st);
    const r = verifyStage(st, spec.id);
    reports.push(r);

    if (!r.ok || !ONLY_FAILS) {
      const tag = r.ok ? 'PASS' : 'FAIL';
      console.log(
        `[${tag}] S${String(r.slot).padStart(3, '0')} [${r.diff.padEnd(9)}] ${r.family.padEnd(28)} | ` +
        `solid=${String(r.solidPct).padStart(4)}% | zero=${r.zero} | greedy=${r.greedyCleared ? 'CLR!' : r.greedyRescued} | ` +
        `golden=${r.golden.rescued}/${r.golden.total}(need ${r.golden.need}, ${r.golden.dead}d, ${r.golden.ticks}t, ${r.golden.stepsApplied}/${r.golden.stepsTotal}st) | ${r.planSeq}`
      );
      if (!r.ok) {
        if (r.lintErrors.length) console.log('       LINT:', r.lintErrors);
        if (!r.portalRangeOk) console.log('       PORTAL RANGE:', r.portalRangeDetail);
        if (r.zero > 0) console.log('       ZERO RESCUED:', r.zero);
        if (r.greedyCleared) console.log('       GREEDY CLEARED:', r.greedyRescued);
        if (r.trapsCount < 2) console.log('       TRAPS: fewer than 2 trapTests');
        for (const tr of r.traps) if (tr.cleared) console.log('       TRAP CLEARED:', tr);
        if (r.cheeseCleared) console.log('       CHEESE:', r.cheeseDetail);
        if (r.solidPct < 14 || r.solidPct > 68) console.log('       SOLID PCT:', r.solidPct);
        if (!r.golden.cleared || r.golden.stepsApplied !== r.golden.stepsTotal) {
          console.log('       APPLIED:', r.golden.applied.map(a => `#${a.i}:${a.skill}(u${a.unit}@${a.x},${a.y},d${a.dir},t${a.tick})`).join(' -> '));
          if (r.golden.deaths.length) console.log('       DEATHS:', r.golden.deaths.slice(0, 6));
        }
      }
    }
  }

  const passed = reports.filter(r => r.ok).length;
  const failed = reports.filter(r => !r.ok).length;
  console.log(`\nPhysics Audit: Passed ${passed}/${reports.length} | Failed ${failed}`);

  if (failed > 0) {
    process.exit(1);
  }

  // Merge into existing campaign for DuplicateGate check and/or final write
  const rawCamp = fs.readFileSync(CAMPAIGN_PATH, 'utf8').replace(/^\uFEFF/, '');
  const existing = JSON.parse(rawCamp);
  if (existing.length !== 124) throw new Error(`Expected 124 stages, got ${existing.length}`);

  const merged = existing.map((st, idx) => {
    const slot = idx + 1;
    if (!builtMap.has(slot)) return st;
    const newSt = builtMap.get(slot);
    const r = reports.find(x => x.slot === slot);
    newSt.verification = {
      engine: 'ForgeSim-v11',
      verifiedAt: new Date().toISOString(),
      lintErrors: 0,
      zeroRescued: r.zero,
      greedyCleared: r.greedyCleared,
      goldenRescued: r.golden.rescued,
      goldenNeed: r.golden.need,
      goldenTicks: r.golden.ticks,
      solidRatioPct: r.solidPct,
      trapsVerifiedBlocked: r.traps.length,
      plan: newSt.verification.plan
    };
    return newSt;
  });

  if (CHECK_DUP && !ONLY_BATCH && !ONLY_SLOTS) {
    console.log('\n=== 5-Rule Duplicate & Monotony Verification Gate (Full Campaign 41-123 vs 25-123) ===');
    const dg = runDuplicateGate(merged);
    console.log(`Pairwise Violations (Rules 1-4): ${dg.violations.length}`);
    for (const v of dg.violations) {
      console.log(`  [DUP] S${String(v.a).padStart(3, '0')}(${v.aFam}) <-> S${String(v.b).padStart(3, '0')}(${v.bFam}) | comp=${v.comp} iou=${v.tIoU} role=${v.rSim} seq=${v.sSim} | ${v.reasons.join(', ')}`);
    }
    console.log(`Macro-Pattern Over-Cap (>20 of 83): ${dg.macroOverCap.length}`);
    const sortedMac = Object.entries(dg.macroCounts).sort((a, b) => b[1] - a[1]);
    console.log(`Distinct Macro Categories in 41-123: ${sortedMac.length}`);
    sortedMac.slice(0, 8).forEach(([k, c]) => console.log(`  ${k.padEnd(32)}: ${c} (${(c / 83 * 100).toFixed(1)}%)`));

    if (dg.violations.length > 0 || dg.macroOverCap.length > 0) {
      console.error('\nDuplicateGate FAILED! Fix violations before writing campaign.json.');
      process.exit(1);
    }
    console.log('DuplicateGate PASSED 100%!');
  }

  if (DRY_RUN || ONLY_BATCH || ONLY_SLOTS) {
    console.log('\nDry-run / filtered mode: campaign.json not modified.');
    return;
  }

  fs.writeFileSync(CAMPAIGN_PATH, JSON.stringify(merged, null, 2) + '\n', 'utf8');
  console.log(`\nSuccessfully updated ${builtMap.size} stages in ${CAMPAIGN_PATH} (124 total).`);
}

main();
