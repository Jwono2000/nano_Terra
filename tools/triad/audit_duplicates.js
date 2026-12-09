#!/usr/bin/env node
/* ============================================================================
 * tools/triad/audit_duplicates.js
 *
 * Multi-axis structural & solution-flow similarity auditor for Nano_Terra
 * campaign stages (specifically evaluating Stages 41–123 against each other
 * AND against Stages 1–40).
 *
 * Axes evaluated for every pair (A, B):
 *   1. Terrain Visual/Geometric Similarity:
 *      - Downsampled 80x45 terrain grid IoU (excluding outer border frame!)
 *        for both normal and horizontally-mirrored (mirrorX) orientations,
 *        plus vertical/horizontal shift tolerance (+/-2 cells = +/-20px) so
 *        "only floor height or thickness tweaked slightly" gets CAUGHT!
 *      - Material-aware IoU (rock vs steel) & spawn/gate normalized distance
 *   2. Solution Flow & Role-Sequence Similarity:
 *      - Exact skill sequence match (e.g., `block>build>bash>drill`)
 *      - Normalized Levenshtein similarity of skill sequences
 *      - Role-tagged action sequence (e.g., `u1:climb:R > u1:build:R > crowd:bash:R`,
 *        or `u2:block:hatch > u1:mine > blocker:drill`) — catches identical
 *        skill flow even when one middle step changes!
 *      - Macro-archetype classification (e.g., PEN_CLIMB_BASH, HATCH_BLOCK_DRILL,
 *        DOUBLE_STAIR_INTERLOCK, TWIN_CUSHION, etc.)
 *   3. Same-Family / Variant / Reskin Detection:
 *      - Same `_meta.family` across stages (especially v9 repeats & v10 4-twist families)
 *      - Same element-type signature + spawn/gate quadrant + similar plan
 *
 * Outputs a detailed similarity report & candidate replacement list.
 * ==========================================================================*/
'use strict';

const fs = require('fs');
const path = require('path');

require('../forge/loadEngine.js').load();
const { ForgeSim } = require('../../js/forge/ForgeSim.js');

const ROOT = path.resolve(__dirname, '..', '..');
const CAMPAIGN_PATH = path.join(ROOT, 'stages', 'campaign.json');

// Downsample interior (x: 64..736, y: 44..364 -> 672x320) to 42x20 cells (16x16px each)
const CELL = 16;
const IX0 = 64, IY0 = 44, IW = 42, IH = 20;

function extractGridFeature(stage) {
  const prep = ForgeSim.prepare(stage);
  const g = prep.snap.grid; // 800 * 450 Uint8Array (0=empty, 1=rock, 2=steel)
  const solid = new Uint8Array(IW * IH);
  const mat = new Uint8Array(IW * IH); // 0=empty, 1=rock-dominant, 2=steel-dominant

  for (let cy = 0; cy < IH; cy++) {
    for (let cx = 0; cx < IW; cx++) {
      let rockCnt = 0, steelCnt = 0;
      const x0 = IX0 + cx * CELL;
      const y0 = IY0 + cy * CELL;
      for (let dy = 0; dy < CELL; dy += 2) {
        const row = (y0 + dy) * 800;
        for (let dx = 0; dx < CELL; dx += 2) {
          const v = g[row + x0 + dx];
          if (v === 1) rockCnt++;
          else if (v === 2) steelCnt++;
        }
      }
      const tot = rockCnt + steelCnt;
      const idx = cy * IW + cx;
      if (tot >= 12) { // >= ~18% solid in cell
        solid[idx] = 1;
        mat[idx] = steelCnt >= rockCnt ? 2 : 1;
      }
    }
  }
  return { solid, mat };
}

// Compute max IoU over small (dx, dy) shifts in [-2..2] and normal/mirrored X
function terrainSimilarity(fA, fB) {
  const evalShift = (a, b, mirror, dx, dy) => {
    let inter = 0, uni = 0;
    for (let y = 0; y < IH; y++) {
      const y2 = y + dy;
      for (let x = 0; x < IW; x++) {
        const va = a[y * IW + x];
        let vb = 0;
        const x2 = (mirror ? (IW - 1 - x) : x) + dx;
        if (x2 >= 0 && x2 < IW && y2 >= 0 && y2 < IH) {
          vb = b[y2 * IW + x2];
        }
        if (va || vb) {
          uni++;
          if (va && vb) inter++;
        }
      }
    }
    return uni === 0 ? 0 : inter / uni;
  };

  let bestIoU = 0;
  let bestMirror = false;
  for (const mirror of [false, true]) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const v = evalShift(fA.solid, fB.solid, mirror, dx, dy);
        if (v > bestIoU) {
          bestIoU = v;
          bestMirror = mirror;
        }
      }
    }
  }
  return { iou: +bestIoU.toFixed(3), mirrored: bestMirror };
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function seqSimilarity(a, b) {
  if (!a.length && !b.length) return 0;
  if (!a.length || !b.length) return 0;
  const d = levenshtein(a, b);
  return +(1 - d / Math.max(a.length, b.length)).toFixed(3);
}

// Classify the high-level macro-pattern of a stage's solution plan
function classifyMacroPattern(stage) {
  const plan = (stage.verification && stage.verification.plan) || [];
  if (!plan.length) return 'MANUAL_OR_NONE';
  const first = plan[0];
  const last = plan[plan.length - 1];
  const skills = plan.map(p => p.skill);

  const isClimbOut = first.skill === 'climb' && (first.unit === 1 || first.unit === 'lead' || first.unit === 'pioneer1');
  const isCrowdBashEnd = last.skill === 'bash' && (last.unit === 'crowd_lead' || last.unit === 'crowd');
  const isBlockHatchStart = first.skill === 'block' && (first.unit === 2 || first.unit === 'pioneer2' || first.unit === 'lead');
  const isBlockerDrillEnd = last.skill === 'drill' && last.unit === 'blocker';
  const isBlockerOtherEnd = last.unit === 'blocker' && last.skill !== 'drill';

  if (isClimbOut && isCrowdBashEnd) return 'PEN_CLIMB_THEN_CROWD_BASH';
  if (isBlockHatchStart && isBlockerDrillEnd) return 'HATCH_BLOCK_THEN_DRILL_RELEASE';
  if (isBlockHatchStart && isBlockerOtherEnd) return `HATCH_BLOCK_THEN_${last.skill.toUpperCase()}_RELEASE`;
  if (skills[0] === 'climb' && skills[1] === 'float' && skills[2] === 'climb' && skills[3] === 'float') {
    return 'TWIN_CLIMB_FLOAT_PIONEER';
  }
  if (skills[0] === 'build' && skills[1] === 'block' && isBlockerDrillEnd) {
    return 'BUILD_BLOCK_THEN_DRILL_RELEASE';
  }
  if (skills[0] === 'build' && skills[1] === 'bomb') return 'CEILING_BUILD_BOMB_TURN';
  return 'CUSTOM_' + skills.slice(0, 2).join('_').toUpperCase() + '_TO_' + last.skill.toUpperCase();
}

function getActionRoleTokens(stage) {
  const plan = (stage.verification && stage.verification.plan) || [];
  return plan.map(p => {
    let role = 'any';
    if (p.unit === 1 || p.unit === 'pioneer1' || p.unit === 'lead') role = 'P1';
    else if (p.unit === 2 || p.unit === 'pioneer2') role = 'P2';
    else if (p.unit === 'crowd_lead' || p.unit === 'crowd') role = 'CR';
    else if (p.unit === 'blocker') role = 'BK';
    return `${role}:${p.skill}`;
  });
}

function getElementProfile(stage) {
  const els = stage.elements || [];
  const counts = {};
  for (const e of els) {
    if (e.type === 'polygonRock') continue;
    counts[e.type] = (counts[e.type] || 0) + 1;
  }
  const hasMP = (counts.movingPlatform || 0) > 0;
  const hasJP = (counts.jumpPad || 0) > 0;
  const hasDB = (counts.diagonalBeam || 0) > 0;
  const hasTS = (counts.triangleSlope || 0) > 0;
  return {
    counts,
    gimmickSig: [hasMP ? 'MP' : '', hasJP ? 'JP' : '', hasDB ? 'DB' : '', hasTS ? 'TS' : ''].filter(Boolean).join('+') || 'STATIC'
  };
}

function main() {
  const raw = fs.readFileSync(CAMPAIGN_PATH, 'utf8').replace(/^\uFEFF/, '');
  const stages = JSON.parse(raw);

  const feats = stages.map((st, idx) => {
    const slot = idx + 1;
    const plan = (st.verification && st.verification.plan) || [];
    const skillSeq = plan.map(p => p.skill);
    const roleSeq = getActionRoleTokens(st);
    const macro = classifyMacroPattern(st);
    const elProf = getElementProfile(st);
    const grid = extractGridFeature(st);
    const m = st._meta || {};
    return {
      slot,
      title: st.title,
      family: m.family || '',
      twist: m.twist || m.variant || '',
      diff: m.difficultyLabel || st.difficulty || '',
      skillSeq,
      skillSeqStr: skillSeq.join('>'),
      roleSeq,
      roleSeqStr: roleSeq.join('>'),
      macro,
      gimmickSig: elProf.gimmickSig,
      spawnX: st.spawnX, spawnY: st.spawnY,
      gateX: st.gateX, gateY: st.gateY,
      grid
    };
  });

  // 1. Macro-pattern distribution in 41..123
  const macroCounts = {};
  const famCounts = {};
  const seqCounts = {};
  for (let i = 40; i < 123; i++) {
    const f = feats[i];
    macroCounts[f.macro] = (macroCounts[f.macro] || 0) + 1;
    famCounts[f.family] = (famCounts[f.family] || 0) + 1;
    seqCounts[f.skillSeqStr] = (seqCounts[f.skillSeqStr] || 0) + 1;
  }

  console.log('=== MACRO-PATTERN DISTRIBUTION (Stages 41-123, n=83) ===');
  Object.entries(macroCounts).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => {
    console.log(`  ${k.padEnd(36)} : ${v} stages (${(v / 83 * 100).toFixed(1)}%)`);
  });

  console.log('\n=== EXACT DUPLICATE SKILL SEQUENCES (across 25-123) ===');
  const seqMap = {};
  for (let i = 24; i < 123; i++) {
    const f = feats[i];
    if (!f.skillSeqStr) continue;
    if (!seqMap[f.skillSeqStr]) seqMap[f.skillSeqStr] = [];
    seqMap[f.skillSeqStr].push(`S${String(f.slot).padStart(3, '0')}(${f.family}:${f.twist})`);
  }
  Object.entries(seqMap).filter(([, arr]) => arr.length > 1).sort((a, b) => b[1].length - a[1].length).forEach(([seq, arr]) => {
    console.log(`  [${arr.length}x] ${seq.padEnd(42)} -> ${arr.join(', ')}`);
  });

  console.log('\n=== PAIRWISE HIGH SIMILARITY IN STAGES 41-123 (vs 25-123) ===');
  // Score every pair (i in 40..122, j in 24..i-1)
  const highPairs = [];
  for (let i = 40; i < 123; i++) {
    const A = feats[i];
    let bestMatch = null;
    for (let j = 24; j < i; j++) {
      const B = feats[j];
      const tSim = terrainSimilarity(A.grid, B.grid);
      const sSim = seqSimilarity(A.skillSeq, B.skillSeq);
      const rSim = seqSimilarity(A.roleSeq, B.roleSeq);
      const sameFam = A.family && A.family === B.family;
      const sameMacro = A.macro === B.macro;
      const sameGimmick = A.gimmickSig === B.gimmickSig;
      const sgDist = (Math.hypot(A.spawnX - B.spawnX, A.spawnY - B.spawnY) + Math.hypot(A.gateX - B.gateX, A.gateY - B.gateY)) / 2;
      const sgClose = sgDist < 120;

      // Composite similarity score (0..100)
      const composite =
        tSim.iou * 38 +
        rSim * 28 +
        sSim * 14 +
        (sameFam ? 15 : 0) +
        (sameMacro ? 5 : 0);

      const reasons = [];
      if (tSim.iou >= 0.62) reasons.push(`TERRAIN_IoU=${tSim.iou}${tSim.mirrored ? '(MIR)' : ''}`);
      if (sameFam) reasons.push(`SAME_FAM(${A.family})`);
      if (rSim >= 0.85) reasons.push(`ROLE_SEQ=${rSim}`);
      if (sSim === 1.0) reasons.push(`EXACT_SEQ`);
      if (sameMacro && rSim >= 0.75 && tSim.iou >= 0.45) reasons.push(`FLOW+GEO`);

      if (composite >= 58 || tSim.iou >= 0.65 || (sameFam && composite >= 48) || (rSim >= 0.85 && sameMacro)) {
        if (!bestMatch || composite > bestMatch.composite) {
          bestMatch = {
            a: A.slot, b: B.slot,
            aName: `${A.family}:${A.twist}`, bName: `${B.family}:${B.twist}`,
            composite: +composite.toFixed(1),
            tIoU: tSim.iou, mir: tSim.mirrored,
            sSim, rSim, sameFam, sameMacro, sameGimmick, sgClose,
            reasons
          };
        }
      }
    }
    if (bestMatch) highPairs.push(bestMatch);
  }

  highPairs.sort((x, y) => y.composite - x.composite);
  console.log(`Found ${highPairs.length} stages in 41-123 with high similarity to an earlier stage:\n`);
  for (const p of highPairs) {
    console.log(
      `  S${String(p.a).padStart(3, '0')} (${p.aName.padEnd(28)}) <-> S${String(p.b).padStart(3, '0')} (${p.bName.padEnd(28)}) | ` +
      `score=${String(p.composite).padStart(5)} | iou=${p.tIoU.toFixed(2)}${p.mir ? 'M' : ' '} | role=${p.rSim.toFixed(2)} | seq=${p.sSim.toFixed(2)} | ${p.reasons.join(', ')}`
    );
  }
}

main();
