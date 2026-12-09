/* ============================================================================
 * js/procedural/v11/v11_helpers.js
 * Shared builders & finalizer for V11 Deduplicated Hard+ Replacement Stages
 * (Supports all 9 skills including Range-160 portal, organic rock/basalt/crystal
 *  masses, moving platforms, jump pads, diagonal beams, and triangle slopes)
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
    if (opts.isSteel) obj.isSteel = true;
    return obj;
  }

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
    }, overrides);
  }

  function frameBorders(seed, topH = 34, bottomY = 396, opts = {}) {
    const out = [
      sculptedMass(0, 0, 38, 449, seed + 1, opts),
      sculptedMass(762, 0, 38, 449, seed + 2, opts),
      sculptedMass(38, 0, 724, topH, seed + 3, opts)
    ];
    if (bottomY < 436) {
      out.push(sculptedMass(38, bottomY, 724, 449 - bottomY, seed + 4, opts));
    }
    return out;
  }

  function finalizeStage(cfg, spec) {
    const theme = cfg.theme || spec.theme || THEMES[spec.id % THEMES.length];
    const bgList = BGS[theme] || BGS.cyan;
    const bgImg = cfg.bgImg || spec.bgImg || bgList[(spec.id + 1) % bgList.length];
    const skills = makeSkills(cfg.skills);

    const cleanEls = (cfg.elements || []).filter(Boolean);
    // polygonRock first so steel/platforms never get overwritten by rock polygons
    const polys = cleanEls.filter(e => e.type === 'polygonRock');
    const rest = cleanEls.filter(e => e.type !== 'polygonRock');

    const dna = [];
    for (const step of (cfg.plan || [])) {
      const tag = String(step.skill || '').toUpperCase();
      if (tag) dna.push(tag);
    }

    return {
      id: spec.id,
      title: `[S${String(spec.id).padStart(3, '0')}] [${spec.diffLabel}] ${cfg.name}`,
      bgImg,
      terrainTheme: theme,
      desc: cfg.desc,
      totalUnits: cfg.totalUnits || 16,
      needPercent: cfg.needPercent != null ? cfg.needPercent : 100,
      spawnRate: cfg.spawnRate || 24,
      timeLimit: cfg.timeLimit || 330,
      skills,
      spawnX: cfg.spawnX,
      spawnY: cfg.spawnY,
      gateX: cfg.gateX,
      gateY: cfg.gateY,
      solutionDna: dna,
      difficultyScore: spec.diffScore,
      elements: [...polys, ...rest],
      _meta: {
        generator: 'CausalCampaignV11',
        family: cfg.family,
        twist: cfg.twist || 'v11',
        silhouette: cfg.silhouette,
        difficulty: spec.diffKey,
        difficultyLabel: spec.diffLabel,
        difficultyScore: spec.diffScore,
        mechanics: cfg.mechanics || [],
        shortcutHint: cfg.shortcutHint || '',
        fingerprint: `v11|${cfg.family}|${spec.id}`
      },
      verification: {
        plan: cfg.plan || [],
        trapTests: cfg.trapTests || []
      }
    };
  }

  const V11Helpers = {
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
    module.exports = { V11Helpers };
  }
  if (root) root.V11Helpers = V11Helpers;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
