/* ============================================================================
 * v10_helpers.js — Shared geometry, physics constants, and stage finalizer
 *                  for Causal Campaign V10 (Stages 41–110)
 *
 * Verified Engine Physics Reference:
 *   - Canvas: 800x450, Abyss kill Y >= 425, Screen top climb bounce Y <= 22
 *   - Walk speed: 1.25 px/f | Climb speed: 1.15 px/f | Beam slide: 1.38 px/f
 *   - maxSafeFall: 96px (> 96px lethal unless hasAntiGrav/FLOATING or JumpPad)
 *   - build: 12 steps = +48px horizontal (4px/step), -24px vertical (2px/step), 14f/step
 *   - mine: 40deg downward (dx=1.25, dy=1.05 every 2 steps -> dy/dx=0.84 <= 1.05, walkable uphill!)
 *   - bomb: 240 ticks fuse (300px flat walk), radius 32px, carves rock(1) & stairs(3), steel(2) immune
 *   - block: two-way barrier (|dx|<18, |dy|<18), freed alive by applying bash/drill/mine/build/block to blocker
 *   - jumpPad: dir='up'|'up-right'|'up-left'|'right'|'left', power 4..18, cushions all fall damage
 *   - diagonalBeam: dir='downRight'(slope:1)|'downLeft'(slope:-1), thickness:16, bottom launch vx=dir*1.38, vy=0.8
 *   - movingPlatform: axis='horizontal'|'vertical', range>=20, speed:0.2..1.0, rising into solid kills rider
 *   - triangleSlope: direction='up-right'|'up-left', walkable uphill when h/w <= 0.85
 *   - portal: STRICTLY 0 on all Stages 41-110
 * ==========================================================================*/
(function (root) {
  'use strict';

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  const THEMES = ['cyan', 'red', 'purple', 'brown', 'green'];
  const BGS = {
    cyan:   ['assets/bg_level_1.jpg', 'assets/bg_level_6.jpg'],
    red:    ['assets/bg_level_2.jpg', 'assets/bg_level_7.jpg'],
    purple: ['assets/bg_level_3.jpg', 'assets/bg_level_8.jpg'],
    brown:  ['assets/bg_level_4.jpg', 'assets/bg_level_9.jpg'],
    green:  ['assets/bg_level_5.jpg', 'assets/bg_level_1.jpg']
  };

  function polyRock(pts, opts = {}) {
    const clean = pts.map(([x, y]) => ({
      x: clamp(Math.round(x), 1, 799),
      y: clamp(Math.round(y), 1, 449)
    }));
    let minX = 800, minY = 450, maxX = 0, maxY = 0;
    for (const p of clean) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    const obj = {
      type: 'polygonRock',
      x: minX,
      y: minY,
      w: Math.max(12, maxX - minX),
      h: Math.max(12, maxY - minY),
      points: clean
    };
    if (opts.material) obj.material = opts.material;
    if (opts.palette) obj.palette = opts.palette;
    return obj;
  }

  /**
   * Organic sculpted rock mass whose vertices stay strictly inside [x+2..x+w-2] x [y+2..y+h-2].
   */
  function sculptedMass(x, y, w, h, seed, opts = {}) {
    if (w < 14 || h < 14) return null;
    const r = (k) => {
      const s = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const ix = Math.min(7, Math.floor(w * 0.08));
    const iy = Math.min(7, Math.floor(h * 0.08));
    const x2 = x + w;
    const y2 = y + h;
    return polyRock([
      [x + 2, y + 2],
      [x + w * 0.33, y + r(1) * iy],
      [x + w * 0.67, y + r(2) * iy],
      [x2 - 2, y + 2],
      [x2 - r(3) * ix, y + h * 0.33],
      [x2 - r(4) * ix, y + h * 0.67],
      [x2 - 2, y2 - 2],
      [x + w * 0.67, y2 - r(5) * iy],
      [x + w * 0.33, y2 - r(6) * iy],
      [x + 2, y2 - 2],
      [x + r(7) * ix, y + h * 0.67],
      [x + r(8) * ix, y + h * 0.33]
    ], opts);
  }

  function makeSkills(overrides) {
    return Object.assign({
      climb: 0, float: 0, bomb: 0, block: 0,
      build: 0, bash: 0, mine: 0, drill: 0, portal: 0
    }, overrides, { portal: 0 });
  }

  /**
   * Standard outer border frame (left/right/top/bottom organic rock + optional steel inner liner).
   */
  function frameBorders(seed, topH = 38, bottomY = 360) {
    const out = [
      sculptedMass(0, 0, 44, 449, seed + 1),
      sculptedMass(756, 0, 44, 449, seed + 2),
      sculptedMass(44, 0, 712, topH, seed + 3)
    ];
    if (bottomY < 436) {
      out.push(sculptedMass(44, bottomY, 712, 449 - bottomY, seed + 4));
    }
    return out;
  }

  function finalizeStage(cfg, spec) {
    const theme = spec.theme || cfg.theme || THEMES[spec.seed % THEMES.length];
    const bgList = BGS[theme] || BGS.cyan;
    const bgImg = spec.bgImg || cfg.bgImg || bgList[spec.seed % bgList.length];

    const skills = makeSkills(cfg.skills);

    const cleanEls = (cfg.elements || []).filter(Boolean);
    // CRITICAL: polygonRock MUST precede steel/platform elements so rock never overwrites steel grid cells!
    const polys = cleanEls.filter(e => e.type === 'polygonRock');
    const rest = cleanEls.filter(e => e.type !== 'polygonRock');

    const dna = [];
    for (const step of (cfg.plan || [])) {
      const tag = String(step.skill || '').toUpperCase();
      if (tag) dna.push(tag);
    }

    return {
      id: spec.id,
      title: `[S${String(spec.id).padStart(3, '0')}] [${spec.diffLabel}] ${cfg.name || spec.name}`,
      bgImg,
      terrainTheme: theme,
      desc: cfg.desc,
      totalUnits: cfg.totalUnits || spec.totalUnits || 16,
      needPercent: cfg.needPercent != null ? cfg.needPercent : (spec.needPercent != null ? spec.needPercent : 100),
      spawnRate: cfg.spawnRate || spec.spawnRate || 24,
      timeLimit: cfg.timeLimit || spec.timeLimit || 330,
      skills,
      spawnX: cfg.spawnX,
      spawnY: cfg.spawnY,
      gateX: cfg.gateX,
      gateY: cfg.gateY,
      solutionDna: dna,
      difficultyScore: spec.diffScore,
      elements: [...polys, ...rest],
      _meta: {
        generator: 'CausalCampaignV10',
        family: cfg.family,
        twist: spec.twist,
        silhouette: cfg.silhouette,
        difficulty: spec.diffKey,
        difficultyLabel: spec.diffLabel,
        difficultyScore: spec.diffScore,
        mechanics: cfg.mechanics || [],
        shortcutHint: cfg.shortcutHint || '',
        fingerprint: `${cfg.family}|${spec.twist}`
      },
      verification: {
        plan: cfg.plan || [],
        trapTests: cfg.trapTests || []
      }
    };
  }

  const V10Helpers = {
    clamp,
    THEMES,
    BGS,
    polyRock,
    sculptedMass,
    makeSkills,
    frameBorders,
    finalizeStage
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { V10Helpers };
  }
  if (root) {
    root.V10Helpers = V10Helpers;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
