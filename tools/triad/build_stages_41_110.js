#!/usr/bin/env node
/* ============================================================================
 * tools/triad/build_stages_41_110.js
 *
 * V10 Causal Campaign Builder & 7-Way Verifier for Stages 41–110 (70 stages):
 *   - Strictly preserves Stages 1–40 (index 0..39) and Stages 111–124 (index 110..123)
 *   - Generates 70 unique causal deduction stages across 18 archetypes (Groups 1, 2, 3)
 *   - Enforces portal === 0, 0 pure mirror/decoy reskins, and 7-way ForgeSim audit
 *
 * Usage:
 *   node tools/triad/build_stages_41_110.js --dry-run --group=1 --only-fails
 *   node tools/triad/build_stages_41_110.js --dry-run --only=vertical_piston_lock
 *   node tools/triad/build_stages_41_110.js --dry-run
 *   node tools/triad/build_stages_41_110.js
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
const groupArg = process.argv.find(a => a.startsWith('--group='));
const ONLY_GROUP = groupArg ? Number(groupArg.split('=')[1]) : null;
const onlyFamArg = process.argv.find(a => a.startsWith('--only='));
const ONLY_FAMILY = onlyFamArg ? onlyFamArg.split('=')[1] : null;

function tryLoadGroup(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return {};
  return require(full).BUILDERS || {};
}

const GROUP1_FAMILIES = [
  'vertical_piston_lock',
  'abyssal_bounce_cushion',
  'diagonal_escalator_bastion',
  'beam_slide_catapult',
  'crusher_elevator_timing',
  'shuttle_ferry_lock'
];

const GROUP2_FAMILIES = [
  'central_fountain_split',
  'vertical_tower_ascent',
  'low_cannon_corridor',
  'swiss_cheese_monolith',
  'triangle_wedge_citadel',
  'midair_stair_catcher'
];

const GROUP3_FAMILIES = [
  'timed_fuse_courier',
  'zero_block_dam_evolution',
  'blocker_freeing_mechanics',
  'float_parachute_drop',
  'pioneer_loop_gauntlet',
  'grand_causal_citadel'
];

const ALL_FAMILIES = [...GROUP1_FAMILIES, ...GROUP2_FAMILIES, ...GROUP3_FAMILIES];

/**
 * Interleaved 70-stage schedule (Stages 41..110):
 *   - S041..S058 (18 stages, HARD 78..85): twist 'a' of all 18 archetypes
 *   - S059..S082 (24 stages, NIGHTMARE 86..91): twist 'b' (18) + twist 'c' of Group1 (6)
 *   - S083..S107 (25 stages, MASTER 92..97): twist 'c' of Group2&3 (12, excl citadel c) + twist 'd' (13)
 *     Wait: Group3 has 4 families*4 + 2 families*3 = 22 stages:
 *     - citadel has a, b, c -> S108, S109, S110 (APEX 98, 99, 100)!
 *     - pioneer_loop_gauntlet has a, b, c -> S041..58, S059..82, S083..107
 *     - remaining 16 families have a, b, c, d -> total = 16*4 + 3 + 3 = 70 stages!
 */
function buildSchedule70() {
  const specs = [];
  const THEMES = ['cyan', 'red', 'purple', 'brown', 'green'];

  // Tier 1 (S041..S058): 18 stages — twist 'a' of all 18 archetypes (HARD)
  for (let i = 0; i < 18; i++) {
    const fam = ALL_FAMILIES[i];
    if (fam === 'grand_causal_citadel') {
      // Reserve grand_causal_citadel exclusively for S108..S110 APEX capstones;
      // use twist 'c' of zero_block_dam_evolution? No, keep 17 'a's + 1 other?
      // Wait: let's follow exact schedule: citadel 'a' can be S108 if we place 'b','c','d' earlier, OR:
      // Let's check exact 70 slots:
      // 17 non-citadel 'a' (S41..S57) + Group1 'b' #0 (S58)?
      // Actually having citadel 'a' at S108, 'b' at S109, 'c' at S110 as 3 APEX capstones is cleaner!
      continue;
    }
    const id = 41 + specs.length;
    specs.push({
      id,
      seed: 10000 + id * 41,
      family: fam,
      twist: 'a',
      group: i < 6 ? 1 : (i < 12 ? 2 : 3),
      theme: THEMES[(id + 0) % THEMES.length],
      diffKey: 'hard',
      diffLabel: 'HARD',
      diffScore: 78 + Math.floor(specs.length * 0.45)
    });
  }

  // Fill S058..S082 (25 stages, NIGHTMARE 86..91) with twist 'b' (17 non-citadel) + Group1 'c' (6) + Group2 'c' (2)
  const tier2Queue = [
    ...GROUP1_FAMILIES.map((f, idx) => ({ family: f, twist: 'b', group: 1 })),
    ...GROUP2_FAMILIES.map((f, idx) => ({ family: f, twist: 'b', group: 2 })),
    ...GROUP3_FAMILIES.filter(f => f !== 'grand_causal_citadel').map(f => ({ family: f, twist: 'b', group: 3 })),
    ...GROUP1_FAMILIES.map(f => ({ family: f, twist: 'c', group: 1 })),
    { family: GROUP2_FAMILIES[0], twist: 'c', group: 2 },
    { family: GROUP2_FAMILIES[1], twist: 'c', group: 2 }
  ];

  // Reorder tier2Queue so identical families are maximally spaced apart
  const orderedTier2 = [];
  const remaining2 = [...tier2Queue];
  while (remaining2.length > 0) {
    const last1 = orderedTier2.length >= 1 ? orderedTier2[orderedTier2.length - 1].family : null;
    const last2 = orderedTier2.length >= 2 ? orderedTier2[orderedTier2.length - 2].family : null;
    const last3 = orderedTier2.length >= 3 ? orderedTier2[orderedTier2.length - 3].family : null;
    let pickIdx = remaining2.findIndex(x => x.family !== last1 && x.family !== last2 && x.family !== last3);
    if (pickIdx < 0) pickIdx = remaining2.findIndex(x => x.family !== last1);
    if (pickIdx < 0) pickIdx = 0;
    orderedTier2.push(remaining2.splice(pickIdx, 1)[0]);
  }

  for (let i = 0; i < orderedTier2.length; i++) {
    const item = orderedTier2[i];
    const id = 41 + specs.length;
    const isHardEnd = id <= 58;
    specs.push({
      id,
      seed: 10000 + id * 41,
      family: item.family,
      twist: item.twist,
      group: item.group,
      theme: THEMES[(id + 1) % THEMES.length],
      diffKey: isHardEnd ? 'hard' : 'nightmare',
      diffLabel: isHardEnd ? 'HARD' : 'NIGHTMARE',
      diffScore: isHardEnd ? 85 : (86 + Math.floor((id - 59) * 0.25))
    });
  }

  // Tier 3 (S083..S107): 25 stages (MASTER 92..97) — remaining 'c' + all 16 'd'
  const tier3Queue = [
    ...GROUP2_FAMILIES.slice(2).map(f => ({ family: f, twist: 'c', group: 2 })),
    ...GROUP3_FAMILIES.filter(f => f !== 'grand_causal_citadel').map(f => ({ family: f, twist: 'c', group: 3 })),
    ...GROUP1_FAMILIES.map(f => ({ family: f, twist: 'd', group: 1 })),
    ...GROUP2_FAMILIES.map(f => ({ family: f, twist: 'd', group: 2 })),
    ...GROUP3_FAMILIES.filter(f => f !== 'grand_causal_citadel' && f !== 'pioneer_loop_gauntlet').map(f => ({ family: f, twist: 'd', group: 3 }))
  ];

  const orderedTier3 = [];
  const remaining3 = [...tier3Queue];
  while (remaining3.length > 0) {
    const last1 = orderedTier3.length >= 1 ? orderedTier3[orderedTier3.length - 1].family : null;
    const last2 = orderedTier3.length >= 2 ? orderedTier3[orderedTier3.length - 2].family : null;
    const last3 = orderedTier3.length >= 3 ? orderedTier3[orderedTier3.length - 3].family : null;
    let pickIdx = remaining3.findIndex(x => x.family !== last1 && x.family !== last2 && x.family !== last3);
    if (pickIdx < 0) pickIdx = remaining3.findIndex(x => x.family !== last1);
    if (pickIdx < 0) pickIdx = 0;
    orderedTier3.push(remaining3.splice(pickIdx, 1)[0]);
  }

  for (let i = 0; i < orderedTier3.length; i++) {
    const item = orderedTier3[i];
    const id = 41 + specs.length;
    specs.push({
      id,
      seed: 10000 + id * 41,
      family: item.family,
      twist: item.twist,
      group: item.group,
      theme: THEMES[(id + 2) % THEMES.length],
      diffKey: 'master',
      diffLabel: 'MASTER',
      diffScore: 92 + Math.floor((id - 83) * 0.22)
    });
  }

  // Tier 4 (S108..S110): 3 APEX Capstones — grand_causal_citadel a, b, c
  ['a', 'b', 'c'].forEach((tw, idx) => {
    const id = 41 + specs.length;
    specs.push({
      id,
      seed: 10000 + id * 41,
      family: 'grand_causal_citadel',
      twist: tw,
      group: 3,
      theme: THEMES[(id + idx) % THEMES.length],
      diffKey: 'apex',
      diffLabel: 'APEX',
      diffScore: 98 + idx
    });
  });

  if (specs.length !== 70) {
    throw new Error(`Expected 70 specs, got ${specs.length}`);
  }
  return specs;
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

  // 4. Human Trap Tests
  const traps = (stage.verification && stage.verification.trapTests) || [];
  const trapResults = [];
  for (const t of traps) {
    const tr = ForgeSim.run(prep, t.plan, { skills: stage.skills, earlyExit: false, maxTicks: 8000 });
    trapResults.push({ name: t.name, cleared: tr.cleared, rescued: tr.rescued, dead: tr.dead, need: tr.need });
  }

  // 5. Anti-Cheese Prefix Sweep
  const plan = (stage.verification && stage.verification.plan) || [];
  let cheeseCleared = false;
  let cheeseDetail = null;
  for (let len = 1; len < plan.length; len++) {
    const pr = ForgeSim.run(prep, plan.slice(0, len), { skills: stage.skills, earlyExit: false, maxTicks: 5000 });
    if (pr.cleared) {
      cheeseCleared = true;
      cheeseDetail = `prefix(${len}/${plan.length}) cleared (${pr.rescued}/${pr.need})`;
      break;
    }
  }

  // 6. Golden Plan
  const goldenRes = ForgeSim.run(prep, plan, { skills: stage.skills, earlyExit: false });

  const ok =
    lintErrors.length === 0 &&
    zeroRes.rescued === 0 &&
    !greedyRes.cleared &&
    traps.length >= 2 &&
    trapResults.every(t => !t.cleared) &&
    !cheeseCleared &&
    goldenRes.cleared &&
    goldenRes.rescued >= goldenRes.need &&
    (stage.skills.portal || 0) === 0 &&
    solidPct >= 14 && solidPct <= 68;

  return {
    slot: slotNum,
    title: stage.title,
    family: stage._meta.family,
    twist: stage._meta.twist,
    diff: stage._meta.difficultyLabel,
    ok,
    solidPct,
    lintErrors,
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
      applied: goldenRes.applied,
      deaths: goldenRes.deaths
    }
  };
}

function main() {
  const builders = Object.assign(
    {},
    tryLoadGroup('js/procedural/v10/v10_group1_kinetic.js'),
    tryLoadGroup('js/procedural/v10/v10_group2_topology.js'),
    tryLoadGroup('js/procedural/v10/v10_group3_mastery.js')
  );

  let specs = buildSchedule70();
  if (ONLY_GROUP) specs = specs.filter(s => s.group === ONLY_GROUP);
  if (ONLY_FAMILY) specs = specs.filter(s => s.family === ONLY_FAMILY);

  const missing = specs.filter(s => typeof builders[s.family] !== 'function');
  if (missing.length > 0) {
    console.error('Missing builders for:', [...new Set(missing.map(m => m.family))].join(', '));
    process.exit(1);
  }

  const stages = specs.map(spec => builders[spec.family](spec));
  console.log(`\n=== V10 Causal Campaign Audit (${stages.length} stages) ===\n`);

  const reports = [];
  const fingerprints = new Set();
  const famSeqs = new Set();
  const allSeqs = new Set();
  let dupFp = 0, dupFamSeq = 0;

  const elPresence = { movingPlatform: 0, diagonalBeam: 0, mine: 0, triangleSlope: 0, jumpPad: 0 };

  for (let i = 0; i < stages.length; i++) {
    const st = stages[i];
    const fp = st._meta.fingerprint;
    if (fingerprints.has(fp)) dupFp++;
    fingerprints.add(fp);

    const r = verifyStage(st, st.id);
    reports.push(r);

    const fseq = `${r.family}|${r.planSeq}`;
    if (famSeqs.has(fseq)) dupFamSeq++;
    famSeqs.add(fseq);
    allSeqs.add(r.planSeq);

    const types = new Set((st.elements || []).map(e => e.type));
    if (types.has('movingPlatform')) elPresence.movingPlatform++;
    if (types.has('diagonalBeam')) elPresence.diagonalBeam++;
    if (types.has('triangleSlope')) elPresence.triangleSlope++;
    if (types.has('jumpPad')) elPresence.jumpPad++;
    if ((st.skills && st.skills.mine > 0) || r.planSeq.includes('mine')) elPresence.mine++;

    if (!r.ok || !ONLY_FAILS) {
      const tag = r.ok ? 'PASS' : 'FAIL';
      console.log(
        `[${tag}] S${String(r.slot).padStart(3, '0')} [${r.diff.padEnd(9)}] ${r.family.padEnd(26)} (${r.twist}) | ` +
        `solid=${String(r.solidPct).padStart(4)}% | zero=${r.zero} | greedy=${r.greedyCleared ? 'CLR!' : r.greedyRescued} | ` +
        `golden=${r.golden.rescued}/${r.golden.total}(need ${r.golden.need}, ${r.golden.dead}d, ${r.golden.ticks}t) | ${r.planSeq}`
      );
      if (!r.ok) {
        if (r.lintErrors.length) console.log('       LINT:', r.lintErrors);
        if (r.trapsCount < 2) console.log('       TRAPS: fewer than 2 trapTests');
        for (const tr of r.traps) if (tr.cleared) console.log('       TRAP CLEARED:', tr);
        if (r.cheeseCleared) console.log('       CHEESE:', r.cheeseDetail);
        if (r.solidPct < 14 || r.solidPct > 68) console.log('       SOLID PCT OUT OF RANGE:', r.solidPct);
        if (!r.golden.cleared) {
          console.log('       APPLIED:', r.golden.applied.map(a => `#${a.i}:${a.skill}(u${a.unit}@${a.x},${a.y},d${a.dir},t${a.tick})`).join(' -> '));
          if (r.golden.deaths.length) console.log('       DEATHS:', r.golden.deaths.slice(0, 5));
        }
      }
    }
  }

  const passed = reports.filter(r => r.ok).length;
  const failed = reports.filter(r => !r.ok).length;
  console.log(`\n=== SUMMARY ===`);
  console.log(`Passed: ${passed}/${reports.length} | Failed: ${failed} | DupFingerprints: ${dupFp} | DupSameFamSeq: ${dupFamSeq} | UniqueFullSeqs: ${allSeqs.size}`);
  console.log(`Element/Skill Coverage:`, elPresence);

  if (failed > 0 || dupFp > 0) {
    process.exit(1);
  }

  if (!ONLY_GROUP && !ONLY_FAMILY) {
    const quotaOk =
      elPresence.movingPlatform >= 16 &&
      elPresence.diagonalBeam >= 16 &&
      elPresence.mine >= 22 &&
      elPresence.triangleSlope >= 8 &&
      elPresence.jumpPad >= 22 &&
      allSeqs.size >= 55;
    if (!quotaOk) {
      console.error('Diversity quota not met!', elPresence, 'uniqueSeqs:', allSeqs.size);
      process.exit(1);
    }
  }

  if (DRY_RUN || ONLY_GROUP || ONLY_FAMILY) {
    console.log('\nDry-run / filtered mode: campaign.json not modified.');
    return;
  }

  // Write Stages 41..110 into existing campaign.json preserving 1..40 and 111..124 verbatim
  const rawCamp = fs.readFileSync(CAMPAIGN_PATH, 'utf8').replace(/^\uFEFF/, '');
  const existing = JSON.parse(rawCamp);
  if (existing.length !== 124) {
    throw new Error(`Expected 124 existing stages in campaign.json, got ${existing.length}`);
  }

  const finalStages = stages.map((st, idx) => {
    const r = reports[idx];
    st.verification = {
      engine: 'ForgeSim-v10',
      verifiedAt: new Date().toISOString(),
      lintErrors: 0,
      zeroRescued: r.zero,
      greedyCleared: r.greedyCleared,
      goldenRescued: r.golden.rescued,
      goldenNeed: r.golden.need,
      goldenTicks: r.golden.ticks,
      solidRatioPct: r.solidPct,
      trapsVerifiedBlocked: r.traps.length,
      plan: st.verification.plan
    };
    return st;
  });

  const updatedCampaign = [
    ...existing.slice(0, 40),   // Stages 1..40 untouched
    ...finalStages,             // Stages 41..110 new V10 stages
    ...existing.slice(110, 124) // Stages 111..124 untouched
  ];

  if (updatedCampaign.length !== 124) {
    throw new Error(`Expected 124 final stages, got ${updatedCampaign.length}`);
  }

  fs.writeFileSync(CAMPAIGN_PATH, JSON.stringify(updatedCampaign, null, 2) + '\n', 'utf8');
  console.log(`\nSuccessfully updated Stages 41..110 in ${CAMPAIGN_PATH} (124 total, 1..40 & 111..124 preserved verbatim).`);
}

main();
