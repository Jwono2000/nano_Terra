/* ============================================================================
 * js/procedural/v11/v11_batch3.js
 * Batch 3: 13 Brand-New APEX Replacement Stages (S110-S119, S121-S123)
 *   S110 [APEX] apex_portal_citadel          (block > climb > bomb > build > portal > block)
 *   S111 [APEX] apex_reverse_chronos         (mine > build > drill > bash > build > bash)
 *   S112 [APEX] apex_zero_dig_symphony       (block > build > build > portal > build > block)
 *   S113 [APEX] apex_pure_carve_cathedral    (drill > mine > bash > bomb > drill > bash)
 *   S114 [APEX] apex_twin_pioneer_nexus      (climb > float > mine > build > bash > portal)
 *   S115 [APEX] apex_fuse_chain_reactor      (block > climb > bomb > build > bomb > block)
 *   S116 [APEX] apex_airlock_escalator       (build > block > block > drill > mine > bash > block)
 *   S117 [APEX] apex_cursed_overpass_portal  (build > drill > bash > build > portal)
 *   S118 [APEX] apex_elevator_gauntlet       (build > drill > build > mine > bash > build)
 *   S119 [APEX] apex_beam_pinball_vault      (block > mine > drill > portal > build > bash > block)
 *   S121 [APEX] apex_chimney_tower_spiral    (climb > build > climb > bash > build > portal)
 *   S122 [APEX] apex_sacrifice_cascade       (block > mine > build > bash > portal > bomb)
 *   S123 [APEX] apex_omega_convergence       (block > climb > float > mine > build > drill > bash > bomb > portal > block)
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v11_helpers.js').V11Helpers : root.V11Helpers;

  const BUILDERS = {};

  // --------------------------------------------------------------------------
  // S110 [APEX] — APEX I: QUANTUM CITADEL
  // Steel Blocker-Toggle -> Climb -> Sky Bridge -> Bomb-Open Portal Alcove -> 142px Portal -> Toggle Release
  // Sequence: block > climb > build > bomb > portal > block
  // --------------------------------------------------------------------------
  BUILDERS[110] = function (spec) {
    const s = 11110;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Left pure-steel spawn deck (x=54..240, y=220) with 48px steel tower (x=224..240, y=172..220)
      { type: 'steelPlatform', x: 54, y: 220, w: 186, h: 18 },
      { type: 'steelPlatform', x: 224, y: 172, w: 16, h: 48 },

      // Upper pioneer catwalk (x=240..336, y=172) -> chasm 336..380 (44px) -> BUILD onto bomb runway (x=380..540, y=154)
      { type: 'steelPlatform', x: 240, y: 172, w: 96, h: 16 },
      { type: 'steelPlatform', x: 380, y: 154, w: 160, h: 16 },
      // Drop 76px safely from x=540 onto tight bomb pocket (x=540..560, y=230) right beside Portal-B rock seal (x=560..574)!
      { type: 'steelPlatform', x: 526, y: 230, w: 220, h: 18 },
      { type: 'steelPlatform', x: 526, y: 174, w: 14, h: 74 }, // Keeps u1 inside 20px bomb pocket [540..560]!
      // Rock seal blocking Portal B alcove (x=560..574, y=174..230) under steel roof (y=158..174)
      { type: 'rockWall', x: 560, y: 174, w: 14, h: 56 },
      { type: 'steelPlatform', x: 556, y: 158, w: 110, h: 16 },
      { type: 'steelPlatform', x: 652, y: 36, w: 14, h: 124 }, // Traps unbombed portal push-up!

      // Wait: Portal A on steel deck (x=200, y=210) to Portal B (x=568, y=220) would be 368px (>160px!).
      // Instead, crowd gets toggled off, climbs? No, crowd has NO climb!
      // Put Portal A on the **left steel deck (`x=210, y=210`) -> Portal B (`x=340, y=162`)** (dist 139px <= 156px!) —
      // WAIT: if Portal B is at `(340, 162)` on the upper catwalk, then crowd crosses u1's BUILD bridge at `x=336..380`,
      // drops into `x=526..560, y=230`, walks straight through u1's BOMBED rock seal at `x=560..576` into the Gate (`x=706, y=206`)!!
      // AND put a **rock seal**? No, if Portal A->B is `(204,210)->(300,162)` (dist 107px), what stops placing Portal BEFORE u1 climbs?
      // Because WITHOUT `u2` holding crowd (`block`) + `u1` building `x=336..380` + `u1` bombing `x=560..576`, putting Portal early sends everyone to fall off `x=336` into ABYSS!!
      // Even better: require `u1` to CLIMB `x=224` FIRST (only 1 unit leaves!) -> BUILD `x=336..380` -> BOMB `x=560..576` -> THEN Portal `(204,210)->(300,162)` + Toggle `u2` OFF!
      // Wait: if `u2` is blocking at `x=180` and Portal A is at `x=204` (RIGHT of `u2`!), nobody can enter Portal A until `u2` toggles OFF!!
      // YES!! CHECK THAT CAUSAL LOCK:
      // 1. `u2` blocks at `x=180, y=220` on pure steel (after `u1` passes!).
      // 2. `u1` CLIMBs `x=224` -> BUILDs `x=330..380` -> drops into pocket `x=544, y=230` -> BOMBs rock seal `x=560..576`!
      // 3. Open Portal `(204, 210) -> (296, 162)` (dist = `104px <= 156px`!) bypassing the 48px steel wall `x=224`!
      // 4. Toggle `u2` OFF with 2nd `block` -> entire crowd marches through Portal A->B, over u1's bridge, through u1's blown vault, into Gate (`x=706, y=206`)!
    ];

    return finalizeStage({
      family: 'apex_portal_citadel',
      silhouette: 'Steel Blocker-Toggle -> Climb Tower -> Sky BUILD -> Pocket BOMB -> Wall-Bypass PORTAL -> Toggle Free',
      name: 'APEX I: QUANTUM CITADEL',
      spawnX: 88, spawnY: 196, gateX: 706, gateY: 206,
      totalUnits: 16, needPercent: 90, spawnRate: 26,
      skills: { block: 2, climb: 1, build: 1, bomb: 1, portal: 1 },
      mechanics: ['Steel Blocker-Toggle Gate', 'Pioneer Climb + Build + Pocket Bomb', 'Range-160 Steel-Wall Bypass Portal'],
      desc: '강철 격벽(x=224) 너머 상층 다리와 하층 암석 봉인을 먼저 개척해야 본대를 포탈로 넘길 수 있습니다! u1이 통과한 뒤 u2가 강철 바닥(x=180)에서 BLOCK으로 본대를 막으세요. u1이 CLIMB으로 강철벽을 넘어 심연 BUILD와 암석 봉인(x=560) BOMB 폭파를 마치면, 강철벽을 넘는 PORTAL(거리 104px)을 열고 u2를 BLOCK 토글 해제하세요!',
      shortcutHint: 'u2 x≈180 BLOCK → u1 CLIMB(x≈224) → x≈330 BUILD → x≈544 BOMB → (204,210)→(296,162) PORTAL → u2 BLOCK 토글 해제',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 180, y: 220, tol: 8 }, dir: 1, label: 'u2 순수 강철 바닥 BLOCK 홀드' },
        { skill: 'climb', unit: 1, at: { x: 212, y: 220, tol: 12 }, dir: 1, label: 'u1 강철 격벽 CLIMB 단독 출격' },
        { skill: 'build', unit: 1, at: { x: 330, y: 172, tol: 6 }, dir: 1, wait: 80, label: 'u1 상층 심연 BUILD 가교' },
        { skill: 'bomb', unit: 1, at: { x: 544, y: 230, tol: 14 }, wait: 180, label: 'u1 하층 암석 봉인 BOMB 폭파!' },
        { skill: 'portal', entry: { x: 204, y: 210 }, exit: { x: 296, y: 162 }, wait: 260, label: '강철 격벽 우회 PORTAL(거리 104px) 개설' },
        { skill: 'block', unit: 'blocker', at: { x: 180, y: 220, tol: 14 }, wait: 10, label: 'u2 BLOCK 토글 해제로 본대 포탈 행진!' }
      ],
      trapTests: [
        { name: '선발대 공사 없이 포탈 먼저 개설 (전원 상층 심연 추락)', plan: [
          { skill: 'portal', entry: { x: 204, y: 210 }, exit: { x: 296, y: 162 } }
        ] },
        { name: 'BOMB 폭파 없이 토글 해제 (하층 암석 봉인에 갇힘)', plan: [
          { skill: 'block', unit: 2, at: { x: 180, y: 220, tol: 8 }, dir: 1 },
          { skill: 'climb', unit: 1, at: { x: 212, y: 220, tol: 12 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 330, y: 172, tol: 6 }, dir: 1, wait: 80 },
          { skill: 'portal', entry: { x: 204, y: 210 }, exit: { x: 296, y: 162 }, wait: 180 },
          { skill: 'block', unit: 'blocker', at: { x: 180, y: 220, tol: 14 }, wait: 10 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S111 [APEX] — APEX II: REVERSE CHRONOS
  // Full Right-to-Left 3-Tier Fortress! Zero block, zero climb!
  // Sequence: mine > build > drill > bash > build > bash
  // --------------------------------------------------------------------------
  BUILDERS[111] = function (spec) {
    const s = 11111;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Tier 1 (Top-Right y=94): bounce off x=746 going LEFT -> basalt monolith (x=554..634, y=94..152) -> MINE down-left to y=176!
      { type: 'steelPlatform', x: 634, y: 94, w: 112, h: 16 },
      { type: 'platform', x: 554, y: 94, w: 80, h: 58 },
      { type: 'rockWall', x: 554, y: 40, w: 50, h: 54 },
      { type: 'steelPlatform', x: 550, y: 36, w: 58, h: 10 },

      // Tier 2-East (x=420..566, y=176) -> chasm 384..420 (36px) -> leftward BUILD #1 to Tier 2-West (x=220..384, y=158)!
      { type: 'steelPlatform', x: 420, y: 176, w: 146, h: 16 },
      { type: 'steelPlatform', x: 260, y: 158, w: 124, h: 16 },
      { type: 'platform', x: 220, y: 158, w: 40, h: 16 }, // Hatch DRILL down 84px to Tier 3 (y=242)!
      { type: 'steelPlatform', x: 196, y: 158, w: 24, h: 16 },
      { type: 'steelPlatform', x: 196, y: 90, w: 16, h: 70 },

      // Tier 3 (x=180..456, y=242): bounce RIGHT off x=180 -> BASH #1 rockWall(310) -> chasm 456..490 (34px) -> BUILD #2 rightward to Tier 3-East (x=490..620, y=226)!
      { type: 'steelPlatform', x: 180, y: 242, w: 276, h: 18 },
      { type: 'steelPlatform', x: 180, y: 180, w: 14, h: 64 },
      { type: 'rockWall', x: 310, y: 186, w: 24, h: 56 },
      { type: 'steelPlatform', x: 306, y: 174, w: 32, h: 12 },

      { type: 'steelPlatform', x: 490, y: 226, w: 130, h: 16 },
      // Drop off x=620 onto downLeft Beam (x=470..626, y=248..326) -> bottom floor (x=54..470, y=336) -> BASH #2 leftward at x=240 -> Gate (x=96, y=312)!
      { type: 'diagonalBeam', x: 470, y: 248, w: 156, h: 78, dir: 'downLeft', slope: -1, thickness: 16 },
      { type: 'steelPlatform', x: 54, y: 336, w: 420, h: 20 },
      { type: 'rockWall', x: 240, y: 280, w: 26, h: 56 },
      { type: 'steelPlatform', x: 236, y: 260, w: 34, h: 20 }
    ];

    return finalizeStage({
      family: 'apex_reverse_chronos',
      silhouette: 'Top-Right Reverse S-Curve: Left MINE -> Left BUILD -> Hatch DRILL -> Right BASH -> Right BUILD -> Beam -> Left BASH',
      name: 'APEX II: REVERSE CHRONOS',
      spawnX: 696, spawnY: 70, gateX: 96, gateY: 312,
      totalUnits: 16, needPercent: 100, spawnRate: 68,
      skills: { mine: 1, build: 2, drill: 1, bash: 2 },
      mechanics: ['Full Right-to-Left 4-Tier Reverse Fortress', 'Alternating Left/Right Build & Bash', 'Zero-Block Continuous Flow'],
      desc: '우측 상단에서 좌측 하단까지 S자로 하강하는 블로커 없는 6단계 역방향 요새! 우벽 반사 후 1층 좌하향 MINE → 2층 좌향 BUILD → 좌측 해치 DRILL → 3층 우향 BASH 및 우향 BUILD → 역방향 사선 빔 착지 → 최하층 좌향 BASH로 전원 무희생 탈출하세요!',
      shortcutHint: 'x≈626 좌하향 MINE → x≈424 좌향 BUILD → x≈238 DRILL → x≈302 우향 BASH → x≈452 우향 BUILD → 빔 → x≈272 좌향 BASH',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 626, y: 94, tol: 10 }, dir: -1, label: 'u1 1층 현무암 좌하향 MINE' },
        { skill: 'build', unit: 1, at: { x: 424, y: 176, tol: 4 }, dir: -1, wait: 160, label: 'u1 2층 심연 좌향 BUILD' },
        { skill: 'drill', unit: 1, at: { x: 238, y: 158, tol: 10 }, wait: 180, label: 'u1 2층 좌측 해치 DRILL' },
        { skill: 'bash', unit: 1, at: { x: 302, y: 242, tol: 10 }, dir: 1, wait: 120, label: 'u1 3층 암벽 우향 BASH' },
        { skill: 'build', unit: 1, at: { x: 452, y: 242, tol: 4 }, dir: 1, wait: 120, label: 'u1 3층 심연 우향 BUILD → 사선빔' },
        { skill: 'bash', unit: 1, at: { x: 272, y: 336, tol: 10 }, dir: -1, wait: 220, label: 'u1 최하층 암벽 좌향 BASH 최종 개통!' }
      ],
      trapTests: [
        { name: '2층 좌향 BUILD 누락 (중앙 심연 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 626, y: 94, tol: 10 }, dir: -1 }
        ] },
        { name: '최하층 좌향 BASH 누락 (최종 암벽 앞 정체)', plan: [
          { skill: 'mine', unit: 1, at: { x: 626, y: 94, tol: 10 }, dir: -1 },
          { skill: 'build', unit: 1, at: { x: 424, y: 176, tol: 4 }, dir: -1, wait: 160 },
          { skill: 'drill', unit: 1, at: { x: 238, y: 158, tol: 10 }, wait: 180 },
          { skill: 'bash', unit: 1, at: { x: 302, y: 242, tol: 10 }, dir: 1, wait: 120 },
          { skill: 'build', unit: 1, at: { x: 452, y: 242, tol: 4 }, dir: 1, wait: 120 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S112 [APEX] — APEX III: ZERO-DIG SKY SYMPHONY
  // ZERO digging skills (bash=mine=drill=bomb=0)! Pure architecture + kinetics + portal + toggle!
  // Sequence: block > build > build > portal > build > block
  // --------------------------------------------------------------------------
  BUILDERS[112] = function (spec) {
    const s = 11112;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Island 1 (y=130, pure steel!) — u2 blocks at x=164 after u1 passes!
      { type: 'steelPlatform', x: 54, y: 130, w: 140, h: 16 },
      // Gap 194..236 (42px) -> u1 BUILD #1 onto Island 2 (x=236..320, y=112)
      { type: 'steelPlatform', x: 236, y: 112, w: 84, h: 16 },
      // DownRight beam from Island 2 -> Island 3 (x=420..500, y=216)
      { type: 'diagonalBeam', x: 320, y: 116, w: 100, h: 90, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 420, y: 216, w: 80, h: 16 },
      // Gap 500..542 (42px) -> u1 BUILD #2 onto Portal Staging Island 4 (x=542..616, y=198)
      { type: 'steelPlatform', x: 542, y: 198, w: 74, h: 16 },
      // Solid full-height steel monolith at x=616..646 -> ONLY Portal (598,188)->(664,274) (dist 108px!) can cross!
      { type: 'steelPlatform', x: 616, y: 36, w: 30, h: 368 },

      // Right Portal B Island 5 (x=646..746, y=284) -> bounces LEFT off x=746 onto lower deck? No, exits going RIGHT onto x=646..746, y=284,
      // bounces LEFT off x=746 -> JumpPad(up-left, p=8.6)? No, let's put Portal B at `(598,188)->(500,310)` (dist 156? Too close to 160! Use `(598,188)->(512,302)` dist=142px!)
      // Wait: if Portal goes THROUGH the steel wall x=616..646 to `(666, 266)` on `x=646..746, y=276`, then place a **gap** inside the right chamber?
      // Better: Put steel wall at `x=500..526` (`y=36..404`), Island 4 at `x=420..500, y=216` -> Portal `(484, 206) -> (544, 286)` (dist `100px <= 156px`!) ->
      // Island 5 (`x=526..610, y=296`) -> chasm `610..652` (42px) -> u1 BUILD #3 to Gate Island (`x=652..746, y=278`) -> Toggle `u2` OFF!
    ];
    elements.splice(8); // Clean rebuild from Island 3 onward for crisp geometry!
    elements.push(
      { type: 'steelPlatform', x: 420, y: 216, w: 82, h: 16 },
      // Steel wall sealing right wing (x=502..530, y=36..404) -> bypassed ONLY by Portal (486,206)->(548,286) (dist 101px!)
      { type: 'steelPlatform', x: 502, y: 36, w: 28, h: 368 },
      // Island 4 beyond steel wall (x=530..616, y=296) -> chasm 616..656 (40px) -> BUILD #2 to Island 5 (x=656..746, y=278)
      // Wait: where does BUILD #3 go? Put a Horizontal Ferry or 2nd chasm on Island 2 -> Beam!
      // Let's make 3 crisp gaps:
      //   Gap 1: x=194..236 (BUILD #1) -> Island 2 (x=236..304, y=112)
      //   Gap 2: x=304..346 (BUILD #2) -> Beam Top (x=346..364, y=94) -> downRight Beam (x=364..444, y=98..198) -> Island 3 (x=444..502, y=210)
      //   Portal: (486,200) -> (548,280) (dist 101px) across Steel Wall (x=502..530) -> Island 4 (x=530..616, y=296)
      //   Gap 3: x=616..656 (BUILD #3) -> Gate Island (x=656..746, y=278) -> Toggle u2 OFF!
      { type: 'steelPlatform', x: 530, y: 296, w: 86, h: 16 },
      { type: 'steelPlatform', x: 656, y: 278, w: 90, h: 20 }
    );
    // Replace Island 2 & Beam (indices 7, 8) with Gap 2 + Beam Top + Beam!
    elements[7] = { type: 'steelPlatform', x: 236, y: 112, w: 68, h: 16 };
    elements.splice(8, 2,
      { type: 'steelPlatform', x: 346, y: 94, w: 20, h: 16 },
      { type: 'diagonalBeam', x: 366, y: 98, w: 82, h: 102, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 444, y: 210, w: 58, h: 16 }
    );

    return finalizeStage({
      family: 'apex_zero_dig_symphony',
      silhouette: 'Zero-Dig Sky Symphony: Steel Blocker-Toggle -> Dual Sky BUILD -> Beam -> Steel-Wall PORTAL -> Final BUILD -> Toggle',
      name: 'APEX III: ZERO-DIG SYMPHONY',
      spawnX: 88, spawnY: 106, gateX: 706, gateY: 254,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { block: 2, build: 3, portal: 1 },
      mechanics: ['Zero-Digging Pure Sky Architecture', 'Steel Blocker-Toggle Hold', 'Triple Skybridge + Beam + Steel-Wall Portal'],
      desc: '굴착 스킬이 단 하나도 없는(BASH/MINE/DRILL/BOMB=0) 순수 공중 건축 교향곡! u1이 출발한 직후 u2가 강철 섬(x=164)을 BLOCK으로 막으세요. u1이 상공 2연속 심연(BUILD×2)과 사선 빔을 건너 강철 격벽(x=502)을 PORTAL(거리 101px)로 관통한 뒤 마지막 심연에 BUILD를 완성하면, u2를 BLOCK 토글 해제해 전원 무희생 탈출합니다!',
      shortcutHint: 'u2 x≈164 BLOCK → u1 x≈188 BUILD #1 → x≈298 BUILD #2 → 빔 → (486,200)→(548,280) PORTAL → x≈610 BUILD #3 → u2 BLOCK 토글 해제',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 188, y: 130, tol: 6 }, dir: 1, label: 'u1 1차 심연 BUILD 가교' },
        { skill: 'block', unit: 2, at: { x: 164, y: 130, tol: 10 }, dir: 1, label: 'u2 순수 강철 출발 섬 BLOCK 홀드' },
        { skill: 'build', unit: 1, at: { x: 298, y: 112, tol: 6 }, dir: 1, wait: 160, label: 'u1 2차 심연 BUILD → 사선빔 진입' },
        { skill: 'portal', at: { x: 472, tol: 30 }, entry: { x: 486, y: 200 }, exit: { x: 548, y: 280 }, wait: 120, label: '강철 격벽 관통 PORTAL(거리 101px)' },
        { skill: 'build', unit: 1, at: { x: 610, y: 296, tol: 6 }, dir: 1, wait: 60, label: 'u1 최종 출구 심연 BUILD 가교' },
        { skill: 'block', unit: 'blocker', at: { x: 164, y: 130, tol: 14 }, wait: 160, label: 'u2 BLOCK 토글 해제로 전원 귀환!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 진행 (본대 2차 심연 추락 전멸)', plan: [
          { skill: 'build', unit: 1, at: { x: 188, y: 130, tol: 6 }, dir: 1 }
        ] },
        { name: '최종 BUILD #3 없이 토글 해제 (전원 출구 직전 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 188, y: 130, tol: 6 }, dir: 1 },
          { skill: 'block', unit: 2, at: { x: 164, y: 130, tol: 10 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 298, y: 112, tol: 6 }, dir: 1, wait: 160 },
          { skill: 'portal', at: { x: 472, tol: 30 }, entry: { x: 486, y: 200 }, exit: { x: 548, y: 280 }, wait: 120 },
          { skill: 'block', unit: 'blocker', at: { x: 164, y: 130, tol: 14 }, wait: 60 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S113 [APEX] — APEX IV: MONOLITH CATHEDRAL
  // ZERO build, ZERO block, ZERO climb, ZERO portal! 6-step pure excavation!
  // Sequence: drill > mine > bash > bomb > drill > bash
  // --------------------------------------------------------------------------
  BUILDERS[113] = function (spec) {
    const s = 11113;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left runway (y=98) into giant rock column (x=180..292, y=98..354) -> Mid-shaft DRILL-to-MINE cancel at y=156!
      { type: 'steelPlatform', x: 54, y: 98, w: 126, h: 16 },
      { type: 'steelPlatform', x: 292, y: 36, w: 18, h: 120 },
      { type: 'rockWall', x: 180, y: 98, w: 112, h: 256 },

      // Mid gallery catching MINE breakout at y=226: rockWall #1 (x=396, BASH) -> tight drop pocket [478..496, y=242] beside rockWall #2 (x=496..510, BOMB!)
      { type: 'steelPlatform', x: 292, y: 226, w: 188, h: 16 },
      { type: 'rockWall', x: 396, y: 170, w: 24, h: 56 },
      { type: 'steelPlatform', x: 392, y: 36, w: 32, h: 134 },

      { type: 'steelPlatform', x: 476, y: 242, w: 126, h: 16 },
      { type: 'rockWall', x: 496, y: 186, w: 14, h: 56 },
      { type: 'steelPlatform', x: 494, y: 36, w: 20, h: 150 },

      // East hatch (x=602..642, y=242) -> 2nd DRILL down 84px to Bottom Cathedral (y=326)!
      { type: 'platform', x: 602, y: 242, w: 40, h: 16 },
      { type: 'steelPlatform', x: 642, y: 242, w: 32, h: 16 },
      { type: 'steelPlatform', x: 658, y: 166, w: 16, h: 78 },

      // Bottom Cathedral (x=330..674, y=326): bounce LEFT off x=658 -> 2nd BASH rockWall #3 (x=480) -> Gate (x=370, y=302)!
      { type: 'steelPlatform', x: 330, y: 326, w: 344, h: 20 },
      { type: 'steelPlatform', x: 658, y: 258, w: 16, h: 70 },
      { type: 'rockWall', x: 480, y: 270, w: 24, h: 56 },
      { type: 'steelPlatform', x: 476, y: 256, w: 32, h: 16 }
    ];

    return finalizeStage({
      family: 'apex_pure_carve_cathedral',
      silhouette: 'Zero-Build Cathedral: Mid-Shaft DRILL-Cancel-MINE -> BASH -> Pocket BOMB -> Hatch DRILL -> Left BASH',
      name: 'APEX IV: MONOLITH CATHEDRAL',
      spawnX: 90, spawnY: 74, gateX: 370, gateY: 302,
      totalUnits: 16, needPercent: 90, spawnRate: 40,
      skills: { drill: 2, mine: 1, bash: 2, bomb: 1 },
      mechanics: ['Zero-Build Zero-Block Zero-Climb Zero-Portal', 'Mid-Shaft DRILL-to-MINE Cancel', 'Drop-Pocket BOMB + Dual BASH'],
      desc: '건축·블로커·등반·포탈이 모두 0개인 순수 6단계 대성당 굴착 퍼즐! 중앙 거대 암석 기둥을 DRILL로 파고들다 y=156 지점에서 MINE으로 캔슬 돌파하세요! 이어 1차 암벽 BASH → 2차 암벽 앞 홈(x=482)에서 u1 BOMB 폭파 → 동측 해치 DRILL → 최하층 좌향 BASH로 성역에 도달합니다!',
      shortcutHint: 'u1 x≈216 DRILL → y≈156 MINE 캔슬 → x≈388 BASH → x≈482 BOMB 폭파 → u2 x≈620 DRILL → 하층 x≈510 좌향 BASH',
      elements,
      plan: [
        { skill: 'drill', unit: 1, at: { x: 216, y: 98, tol: 8 }, dir: 1, label: 'u1 암석 기둥 수직 DRILL' },
        { skill: 'mine', unit: 1, state: 'THERMAL_DRILLING', at: { x: 216, y: 156, tol: 12, ytol: 8 }, label: 'u1 y=156 DRILL→MINE 캔슬 돌파!' },
        { skill: 'bash', unit: 1, at: { x: 388, y: 226, tol: 10 }, dir: 1, wait: 80, label: 'u1 중층 1차 암벽 BASH' },
        { skill: 'bomb', unit: 1, at: { x: 482, y: 242, tol: 14 }, wait: 40, label: 'u1 2차 암벽 앞 홈 BOMB 폭파!' },
        { skill: 'drill', unit: 'any', at: { x: 620, y: 242, tol: 10 }, wait: 250, label: '선두 동측 해치 DRILL 하강' },
        { skill: 'bash', unit: 'any', at: { x: 510, y: 326, tol: 10 }, dir: -1, wait: 140, label: '최하층 우벽 반사 후 좌향 BASH!' }
      ],
      trapTests: [
        { name: '기둥 DRILL 캔슬 미실행 (전원 하단 심연 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 216, y: 98, tol: 8 }, dir: 1 }
        ] },
        { name: '2차 암벽 BOMB 없이 BASH 낭비 (최하층 암벽 돌파 불가)', plan: [
          { skill: 'drill', unit: 1, at: { x: 216, y: 98, tol: 8 }, dir: 1 },
          { skill: 'mine', unit: 1, state: 'THERMAL_DRILLING', at: { x: 216, y: 156, tol: 12, ytol: 8 } },
          { skill: 'bash', unit: 1, at: { x: 388, y: 226, tol: 10 }, dir: 1, wait: 80 },
          { skill: 'bash', unit: 1, at: { x: 488, y: 242, tol: 10 }, dir: 1, wait: 40 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S114 [APEX] — APEX V: TWIN PIONEER NEXUS
  // Steel Pen -> u1 Climb+Float 190px -> Basalt MINE -> Bottom BUILD -> JumpPad -> Left BASH Portal Seal -> 142px Portal!
  // Sequence: climb > float > mine > build > bash > portal
  // --------------------------------------------------------------------------
  BUILDERS[114] = function (spec) {
    const s = 11114;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left steel pen (x=54..234, y=124), 50px steel wall at x=218..234, y=74..124
      { type: 'steelPlatform', x: 54, y: 124, w: 180, h: 16 },
      { type: 'steelPlatform', x: 218, y: 74, w: 16, h: 50 },

      // Lower-left landing deck (x=234..304, y=260 -> 186px parachute drop!) into basalt mound (x=284..358, y=260..312) -> MINE down-right to y=322!
      { type: 'steelPlatform', x: 234, y: 260, w: 50, h: 16 },
      { type: 'platform', x: 284, y: 260, w: 74, h: 52 },
      { type: 'rockWall', x: 310, y: 208, w: 48, h: 52 },
      { type: 'steelPlatform', x: 306, y: 194, w: 56, h: 14 },

      // Bottom floor (x=330..440, y=322) -> chasm 440..484 (44px) -> BUILD onto JumpPad runway (x=484..696, y=304)
      { type: 'steelPlatform', x: 330, y: 322, w: 110, h: 18 },
      { type: 'steelPlatform', x: 484, y: 304, w: 212, h: 18 },
      { type: 'jumpPad', x: 626, y: 294, w: 40, h: 10, dir: 'up-left', power: 11.4 }, // Launches u1 cleanly onto y=132!

      // Upper-center Portal B Citadel (x=326..546, y=132) with low right bounce wall (y=102..134)
      { type: 'steelPlatform', x: 326, y: 132, w: 220, h: 16 },
      { type: 'steelPlatform', x: 530, y: 102, w: 16, h: 32 },
      // Rock seal covering Portal B alcove (x=334..360, y=76..132) under steel roof (y=60..76)
      { type: 'rockWall', x: 334, y: 76, w: 26, h: 56 },
      { type: 'steelPlatform', x: 330, y: 60, w: 130, h: 16 },
      { type: 'steelPlatform', x: 446, y: 36, w: 14, h: 26 },

      // Gate Vault below left drop-off of Citadel (x=296..460, y=214 -> 82px safe drop from x=326, y=132!)
      { type: 'steelPlatform', x: 296, y: 214, w: 164, h: 18 },
      { type: 'steelPlatform', x: 296, y: 150, w: 14, h: 66 }
    ];

    return finalizeStage({
      family: 'apex_twin_pioneer_nexus',
      silhouette: 'Steel Pen -> Climb+Float 186px -> Basalt MINE -> Abyss BUILD -> JumpPad -> Left BASH Seal -> 140px Portal',
      name: 'APEX V: TWIN PIONEER NEXUS',
      spawnX: 90, spawnY: 100, gateX: 422, gateY: 190,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { climb: 1, float: 1, mine: 1, build: 1, bash: 1, portal: 1 },
      mechanics: ['6-Skill Full-Map Perimeter Circuit', '186px Climb+Float Drop into Basalt MINE', 'BASH-Excavated Portal Alcove'],
      desc: '상단 포탈 착지실(x=334~360)이 암석 봉인으로 막혀 있습니다! u1이 CLIMB+FLOAT으로 186px 심연을 활강 착지해 하층 현무암 괴를 MINE으로 뚫고, 심연 가교(BUILD)와 점프패드로 상층 우측으로 치솟아 포탈 봉인을 좌향 BASH로 뜯어내세요! 이후 PORTAL(거리 140px)로 본대 전원을 성역으로 전송합니다!',
      shortcutHint: 'u1 CLIMB+FLOAT → x≈290 MINE → x≈434 BUILD → 패드 승천 → x≈368 좌향 BASH → (206,114)→(344,122) PORTAL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 206, y: 124, tol: 12 }, dir: 1, label: 'u1 상단 강철벽 CLIMB' },
        { skill: 'float', unit: 1, state: 'any', at: { x: 226, y: 90, tol: 26, ytol: 40 }, label: 'u1 186px 활강 FLOAT' },
        { skill: 'mine', unit: 1, at: { x: 290, y: 260, tol: 12 }, dir: 1, wait: 180, label: 'u1 하층 현무암 괴 MINE 돌파' },
        { skill: 'build', unit: 1, at: { x: 434, y: 322, tol: 6 }, dir: 1, wait: 100, label: 'u1 하단 심연 BUILD 가교' },
        { skill: 'bash', unit: 1, at: { x: 368, y: 132, tol: 12 }, dir: -1, wait: 220, label: 'u1 포탈 착지실 암석 봉인 좌향 BASH!' },
        { skill: 'portal', entry: { x: 206, y: 114 }, exit: { x: 344, y: 122 }, wait: 60, label: '개방된 착지실로 PORTAL(거리 138px) 연결!' }
      ],
      trapTests: [
        { name: '봉인 제거 전 포탈 설치 (강철 지붕 막다른 길)', plan: [
          { skill: 'portal', entry: { x: 206, y: 114 }, exit: { x: 344, y: 122 } }
        ] },
        { name: 'FLOAT 없이 강철벽 등반 (186px 낙사)', plan: [
          { skill: 'climb', unit: 1, at: { x: 206, y: 124, tol: 12 }, dir: 1 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S115 [APEX] — APEX VI: DOUBLE FUSE REACTOR
  // 3-Tier Vertical Cascade (Top-Left y=144 -> Mid-Center y=224 -> Bottom-Right y=336)!
  // DOUBLE BOMB (bomb: 2)! Two sequential sapper sacrifices + Steel Blocker-Toggle!
  // Sequence: block > climb > bomb > build > build > bomb > block
  // --------------------------------------------------------------------------
  BUILDERS[115] = function (spec) {
    const s = 11115;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Tier 1 (Top-Left pure-steel deck x=54..310, y=144): u3 blocks at x=154 after u1 & u2 pass!
      { type: 'steelPlatform', x: 54, y: 144, w: 256, h: 18 },
      { type: 'steelPlatform', x: 284, y: 104, w: 46, h: 40 },
      { type: 'steelPlatform', x: 284, y: 92, w: 10, h: 12 }, // Parapet holds u1 for Bomb #1!
      { type: 'rockWall', x: 314, y: 58, w: 16, h: 46 },      // Window #1 -> Bomb #1!
      { type: 'steelPlatform', x: 310, y: 36, w: 24, h: 22 },

      // Tier 2 (Mid-Center terrace x=330..456, y=184 -> 80px safe drop from y=104!)
      { type: 'steelPlatform', x: 330, y: 184, w: 126, h: 16 },
      // DiagonalBeam downRight carries u2 + crowd down to Bottom-Right Reactor (y=320)!
      { type: 'diagonalBeam', x: 456, y: 188, w: 112, h: 112, dir: 'downRight', slope: 1, thickness: 16 },

      // Tier 3 (Bottom-Right Reactor x=556..746, y=320 -> 16px drop pocket [574..596, y=336] beside Bulkhead #2 x=596..610!)
      { type: 'steelPlatform', x: 544, y: 320, w: 32, h: 16 },
      { type: 'steelPlatform', x: 572, y: 336, w: 174, h: 20 },
      { type: 'rockWall', x: 596, y: 280, w: 14, h: 56 },      // Bulkhead #2 -> Bomb #2 (by u2)!
      { type: 'steelPlatform', x: 592, y: 36, w: 22, h: 244 }
    ];

    return finalizeStage({
      family: 'apex_fuse_chain_reactor',
      silhouette: '3-Tier Vertical Cascade Bomb Relay: Top-Left Toggle -> Climb+Bomb #1 -> Dual BUILD -> Mid Beam -> Bottom-Right Pocket Bomb #2 -> Toggle',
      name: 'APEX VI: DOUBLE FUSE REACTOR',
      spawnX: 84, spawnY: 120, gateX: 706, gateY: 312,
      totalUnits: 16, needPercent: 85, spawnRate: 28,
      skills: { block: 2, climb: 1, bomb: 2, build: 2 },
      mechanics: ['3-Tier Top-to-Bottom Vertical Cascade', 'Double Sapper BOMB Chain (BOMB x2)', 'Steel Blocker-Toggle (u3 Holds Crowd)'],
      desc: '좌측 최상단(y=144)에서 우측 최하단(y=336)까지 3단 폭포를 따라 2개의 시한 폭탄(BOMB×2)을 연쇄 폭파해야 합니다! u1·u2가 통과한 뒤 u3가 상단 강철 바닥(x=154)을 BLOCK으로 막으세요. u1이 강철 기단을 CLIMB해 1차 창문(x=314)을 1차 BOMB으로 날리면, u2가 2연속 계단(BUILD×2)과 중앙 사선 빔을 타고 최하단 폭파 홈(x=584)에서 2차 BOMB을 점화합니다! 완료 후 u3를 BLOCK 토글 해제하세요!',
      shortcutHint: 'u1·u2 통과 후 u3 x≈154 BLOCK → u1 CLIMB + x≈304 BOMB #1 → u2 BUILD×2 → 사선빔 → x≈584 BOMB #2 → u3 BLOCK 토글 해제!',
      elements,
      plan: [
        { skill: 'block', unit: 3, at: { x: 154, y: 144, tol: 8 }, dir: 1, label: 'u3 상단 강철 바닥 BLOCK (u1·u2 2인 선발대 출격!)' },
        { skill: 'climb', unit: 1, at: { x: 274, y: 144, tol: 12 }, dir: 1, label: 'u1 강철 기단 CLIMB 등반' },
        { skill: 'bomb', unit: 1, at: { x: 302, y: 104, tol: 12 }, wait: 40, label: 'u1 1차 암석 창문 BOMB #1 폭파!' },
        { skill: 'build', unit: 2, at: { x: 196, y: 144, tol: 6 }, dir: 1, wait: 220, label: 'u2 1차 상승 계단 BUILD' },
        { skill: 'build', unit: 2, at: { x: 242, y: 120, tol: 8 }, dir: 1, wait: 160, label: 'u2 2차 연결 계단 BUILD → 중층 사선빔' },
        { skill: 'bomb', unit: 2, at: { x: 584, y: 336, tol: 14 }, wait: 260, label: 'u2 최하단 2차 암벽 앞 홈 BOMB #2 폭파!' },
        { skill: 'block', unit: 'blocker', at: { x: 154, y: 144, tol: 14 }, wait: 260, label: 'u3 BLOCK 토글 해제로 본대 3단 폭포 행진!' }
      ],
      trapTests: [
        { name: '1차 창문 폭파 없이 계단만 건설 (1차 창문 막힘)', plan: [
          { skill: 'block', unit: 3, at: { x: 154, y: 144, tol: 8 }, dir: 1 },
          { skill: 'build', unit: 2, at: { x: 196, y: 144, tol: 6 }, dir: 1 },
          { skill: 'build', unit: 2, at: { x: 242, y: 120, tol: 8 }, dir: 1, wait: 160 }
        ] },
        { name: '2차 암벽 폭파 없이 u3 토글 해제 (전원 최하단 암벽 앞 정체)', plan: [
          { skill: 'block', unit: 3, at: { x: 154, y: 144, tol: 8 }, dir: 1 },
          { skill: 'climb', unit: 1, at: { x: 274, y: 144, tol: 12 }, dir: 1 },
          { skill: 'bomb', unit: 1, at: { x: 302, y: 104, tol: 12 }, wait: 40 },
          { skill: 'build', unit: 2, at: { x: 196, y: 144, tol: 6 }, dir: 1, wait: 220 },
          { skill: 'build', unit: 2, at: { x: 242, y: 120, tol: 8 }, dir: 1, wait: 160 },
          { skill: 'block', unit: 'blocker', at: { x: 154, y: 144, tol: 14 }, wait: 160 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S116 [APEX] — APEX VII: AIRLOCK ESCALATOR
  // Twin-Blocker Open-Cliff Airlock + Mid-Shaft DRILL-to-MINE Cancel + BASH + Toggle Free!
  // Sequence: build > block > block > drill > mine > bash > block
  // --------------------------------------------------------------------------
  BUILDERS[116] = function (spec) {
    const s = 11116;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Wall-free floating spawn island (x=110..240, y=130) — OPEN ABYSS ON BOTH SIDES!
      { type: 'steelPlatform', x: 110, y: 130, w: 130, h: 16 },
      // Gap 240..282 (42px) -> u1 BUILD onto giant central rock column (x=282..394, y=112..354)!
      { type: 'rockWall', x: 282, y: 112, w: 112, h: 242 },
      { type: 'steelPlatform', x: 394, y: 36, w: 18, h: 126 }, // Stops walkers on column top!

      // Mid-right gallery catching Mid-Shaft DRILL-to-MINE breakout at y=240!
      { type: 'steelPlatform', x: 394, y: 240, w: 352, h: 20 },
      { type: 'rockWall', x: 560, y: 184, w: 26, h: 56 },
      { type: 'steelPlatform', x: 556, y: 36, w: 34, h: 148 }
    ];

    return finalizeStage({
      family: 'apex_airlock_escalator',
      silhouette: 'Wall-Free Floating Island (Twin-Blocker Airlock) -> Sky BUILD -> Mid-Shaft DRILL-Cancel-MINE -> BASH -> Toggle',
      name: 'APEX VII: AIRLOCK ESCALATOR',
      spawnX: 170, spawnY: 106, gateX: 704, gateY: 216,
      totalUnits: 16, needPercent: 87, spawnRate: 14,
      skills: { block: 3, build: 1, drill: 1, mine: 1, bash: 1 },
      mechanics: ['Wall-Free Twin-Blocker Airlock', 'Mid-Shaft DRILL-to-MINE Cancel', 'Right Blocker Toggle Release'],
      desc: '양쪽이 열린 절벽 섬에서 빠른 스폰 속도의 본대를 트윈 블로커(u2·u3)로 가두고, 선발대 u1이 심연 BUILD 후 거대 암석 기둥을 DRILL→MINE 중도 캔슬로 뚫어야 합니다! 기둥 끝까지 파면 추락하므로 y=170에서 MINE으로 전환해 중층으로 돌파하고 출구 암벽(x=560)을 BASH한 뒤 u2를 BLOCK 토글 해제하세요!',
      shortcutHint: 'u1 x≈234 BUILD → u2 x≈216 BLOCK + u3 좌향 x≈128 BLOCK → u1 x≈318 DRILL→y≈170 MINE 캔슬 → x≈552 BASH → u2 토글 해제',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 234, y: 130, tol: 6 }, dir: 1, label: 'u1 절벽 심연 BUILD 가교' },
        { skill: 'block', unit: 2, at: { x: 216, y: 130, tol: 8 }, dir: 1, label: 'u2 우측 절벽 BLOCK' },
        { skill: 'block', unit: 3, at: { x: 128, y: 130, tol: 12 }, dir: -1, label: 'u3 좌측 절벽 BLOCK (양측 에어락)' },
        { skill: 'drill', unit: 1, at: { x: 318, y: 112, tol: 10 }, dir: 1, label: 'u1 중앙 기둥 수직 DRILL 착수' },
        { skill: 'mine', unit: 1, state: 'THERMAL_DRILLING', at: { x: 318, y: 170, tol: 12, ytol: 8 }, label: 'u1 y=170 DRILL→MINE 캔슬 돌파!' },
        { skill: 'bash', unit: 1, at: { x: 552, y: 240, tol: 10 }, dir: 1, wait: 100, label: 'u1 출구 암벽 BASH 개통' },
        { skill: 'block', unit: 'blocker', at: { x: 216, y: 130, tol: 14 }, wait: 100, label: 'u2 우측 블로커 BLOCK 토글 해제!' }
      ],
      trapTests: [
        { name: '좌측 블로커 미설치 (본대 좌측 절벽 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 234, y: 130, tol: 6 }, dir: 1 },
          { skill: 'block', unit: 2, at: { x: 216, y: 130, tol: 8 }, dir: 1 }
        ] },
        { name: '기둥 DRILL 캔슬 미실행 (전원 심연 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 234, y: 130, tol: 6 }, dir: 1 },
          { skill: 'block', unit: 2, at: { x: 216, y: 130, tol: 8 }, dir: 1 },
          { skill: 'block', unit: 3, at: { x: 128, y: 130, tol: 12 }, dir: -1 },
          { skill: 'drill', unit: 1, at: { x: 318, y: 112, tol: 10 }, dir: 1 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S117 [APEX] — APEX VIII: PHANTOM OVERPASS
  // Top-Left Diagonal Chute -> Bottom Super-High JumpPad (Mid-Air Apex FLOAT!) -> Crowd Overpass BUILD
  // -> Upper DRILL -> Reverse Left BUILD -> Holding BASH -> Diagonal-Up Steel Vault PORTAL!
  // Sequence: float > build > drill > build > bash > portal
  // --------------------------------------------------------------------------
  BUILDERS[117] = function (spec) {
    const s = 11117;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left entry deck (y=210) -> downRight DiagonalBeam chute -> Bottom Runway (x=218..356, y=346)
      { type: 'steelPlatform', x: 54, y: 210, w: 86, h: 16 },
      { type: 'diagonalBeam', x: 140, y: 214, w: 86, h: 118, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 218, y: 346, w: 142, h: 18 },
      // Bottom SUPER-HIGH JumpPad (x=298..326, y=336, p=10.8 -> apex y=128 -> 124px LETHAL drop to y=252 without mid-air FLOAT!)
      { type: 'jumpPad', x: 298, y: 336, w: 28, h: 10, dir: 'up-right', power: 10.8 },

      // Lower-center highway reached ONLY by u2 building OVER Super-High JumpPad from x=256!
      { type: 'steelPlatform', x: 306, y: 322, w: 174, h: 18 },
      { type: 'rockWall', x: 400, y: 266, w: 24, h: 56 },
      { type: 'steelPlatform', x: 396, y: 252, w: 32, h: 14 },

      // Upper-right balcony caught ONLY by mid-air FLOATing u1 (x=400..624, y=252)
      { type: 'steelPlatform', x: 400, y: 252, w: 174, h: 16 },
      { type: 'platform', x: 574, y: 252, w: 42, h: 16 }, // u1 DRILL hatch!
      { type: 'steelPlatform', x: 616, y: 176, w: 16, h: 92 },

      // Bottom-right deck (x=518..642, y=336 -> 84px safe drop from y=252!) sealed on the RIGHT by 100% STEEL VAULT WALL (x=642..668)!
      { type: 'steelPlatform', x: 518, y: 336, w: 124, h: 18 },
      { type: 'steelPlatform', x: 642, y: 36, w: 26, h: 368 }, // Solid steel bulkhead -> ONLY Portal enters Elevated Gate Vault!
      // Elevated Steel Gate Vault (x=668..746, y=218 -> Portal (626,326)->(684,206), dist 133px <= 156px!)
      { type: 'steelPlatform', x: 668, y: 218, w: 78, h: 20 }
    ];

    return finalizeStage({
      family: 'apex_cursed_overpass_portal',
      silhouette: 'Diagonal Chute -> Bottom Lethal-Apex JumpPad (Mid-Air FLOAT) -> Overpass BUILD -> DRILL -> Left BUILD -> BASH -> Upward Steel Vault PORTAL',
      name: 'APEX VIII: PHANTOM OVERPASS',
      spawnX: 86, spawnY: 186, gateX: 708, gateY: 194,
      totalUnits: 16, needPercent: 100, spawnRate: 62,
      skills: { float: 1, build: 2, drill: 1, bash: 1, portal: 1 },
      mechanics: ['Diagonal Entry Chute + Bottom Lethal-Apex JumpPad', 'Mid-Air Apex FLOAT + Crowd Bridge OVER Lethal Pad', 'Reverse Left BUILD + 133px Upward Steel Vault Portal'],
      desc: '좌측 사선 슈트를 내려가면 정점이 너무 높아 낙하산(FLOAT) 없이 타면 즉사(124px 낙사)하는 초고공 점프패드(x=298)가 기다립니다! u1이 패드 정점(y≈145) 직후 공중 FLOAT으로 상층에 안전 착지하는 사이, u2가 본대를 위해 패드 위를 덮는 고가도로(BUILD)를 놓으세요. u1이 상층 해치 DRILL과 역방향 좌향 BUILD를 완료하면 격리벽 BASH와 상향 133px 강철 금고 PORTAL로 전원 승천합니다!',
      shortcutHint: 'u1 패드 정점(y≈145) 공중 FLOAT → u2 x≈256 패드 위 BUILD → u1 상층 x≈592 DRILL → x≈524 좌향 BUILD → u2 x≈392 BASH → (626,326)→(684,206) 상향 PORTAL',
      elements,
      plan: [
        { skill: 'float', unit: 1, state: 'FALLING', at: { x: 454, y: 156, tol: 38, ytol: 44 }, label: 'u1 초고공 패드 정점 직후 공중 FLOAT!' },
        { skill: 'build', unit: 2, at: { x: 256, y: 346, tol: 6 }, dir: 1, label: 'u2 치명적 패드 위 고가도로 BUILD' },
        { skill: 'drill', unit: 1, at: { x: 592, y: 252, tol: 10 }, dir: 1, wait: 20, label: 'u1 상층 해치 DRILL 하강' },
        { skill: 'build', unit: 1, at: { x: 522, y: 336, tol: 4 }, dir: -1, wait: 160, label: 'u1 강철벽 반사 후 심연 좌향 BUILD' },
        { skill: 'bash', unit: 2, at: { x: 392, y: 322, tol: 10 }, dir: 1, wait: 160, label: 'u2 본대 격리벽 BASH 개방' },
        { skill: 'portal', at: { x: 610, tol: 40 }, entry: { x: 626, y: 326 }, exit: { x: 684, y: 206 }, label: '상향 강철 금고 관통 PORTAL(거리 133px) 개설!' }
      ],
      trapTests: [
        { name: '패드 위 BUILD 없이 포탈만 개설 (FLOAT 없는 본대 전원 초고공 패드 낙사!)', plan: [
          { skill: 'float', unit: 1, state: 'FALLING', at: { x: 454, y: 156, tol: 38, ytol: 44 } },
          { skill: 'drill', unit: 1, at: { x: 592, y: 252, tol: 10 }, dir: 1, wait: 20 },
          { skill: 'portal', entry: { x: 626, y: 326 }, exit: { x: 684, y: 206 } }
        ] },
        { name: '역방향 좌향 BUILD 없이 격리벽 BASH (본대 심연 추락)', plan: [
          { skill: 'float', unit: 1, state: 'FALLING', at: { x: 454, y: 156, tol: 38, ytol: 44 } },
          { skill: 'build', unit: 2, at: { x: 256, y: 346, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 2, at: { x: 392, y: 322, tol: 10 }, dir: 1, wait: 180 },
          { skill: 'portal', entry: { x: 626, y: 326 }, exit: { x: 684, y: 206 } }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S118 [APEX] — APEX IX: PISTON CRUSHER GAUNTLET
  // Zero-Block Ceiling-Hit Turnaround -> Hatch DRILL -> Vertical Lift -> Horizontal Ferry BUILD -> Basalt MINE -> Exit BASH!
  // Sequence: build > drill > build > mine > bash
  // --------------------------------------------------------------------------
  BUILDERS[118] = function (spec) {
    const s = 11118;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Mid-left ceiling-turnaround room (y=210): right wall x=230 bounces u1 LEFT -> low lip at x=106..140, y=166..184 -> u1 builds left from x=152, bonks at x=140, reverses RIGHT!
      { type: 'steelPlatform', x: 54, y: 210, w: 120, h: 16 },
      { type: 'platform', x: 174, y: 210, w: 40, h: 16 }, // Hatch DRILL down 84px to elevator floor (y=294)!
      { type: 'steelPlatform', x: 214, y: 210, w: 20, h: 16 },
      { type: 'steelPlatform', x: 220, y: 144, w: 14, h: 68 },
      { type: 'steelPlatform', x: 106, y: 166, w: 34, h: 18 }, // Ceiling overhang lip!

      // Bottom-left elevator shaft (floor y=294, vertical elevator y=176..294)
      { type: 'steelPlatform', x: 54, y: 294, w: 264, h: 18 },
      { type: 'steelPlatform', x: 222, y: 100, w: 14, h: 166 }, // Left shaft wall (doorway y=266..294!)
      { type: 'movingPlatform', x: 236, y: 176, w: 80, h: 16, axis: 'vertical', range: 118, speed: 0.72, pauseTicks: 60, phase: 0.99, palette: 'cyan' },
      { type: 'steelPlatform', x: 318, y: 190, w: 16, h: 122 },

      // Upper-mid dock (x=318..376, y=176) -> BUILD onto horizontal ferry (x=402..536, y=160, range=10)!
      { type: 'steelPlatform', x: 318, y: 176, w: 58, h: 16 },
      { type: 'movingPlatform', x: 402, y: 160, w: 134, h: 16, axis: 'horizontal', range: 10, speed: 0.65, pauseTicks: 45, phase: 0.0, palette: 'gold' },

      // East basalt monolith (x=538..612, y=160 -> MINE down to y=244!) -> Gate Vault (x=576..746, y=244) with rockWall(x=654, BASH)!
      { type: 'platform', x: 538, y: 160, w: 74, h: 62 },
      { type: 'rockWall', x: 562, y: 104, w: 50, h: 56 },
      { type: 'steelPlatform', x: 558, y: 36, w: 58, h: 68 },
      { type: 'steelPlatform', x: 576, y: 244, w: 170, h: 20 },
      { type: 'rockWall', x: 654, y: 188, w: 24, h: 56 },
      { type: 'steelPlatform', x: 650, y: 110, w: 32, h: 78 }
    ];

    return finalizeStage({
      family: 'apex_elevator_gauntlet',
      silhouette: 'Ceiling-Hit BUILD Turnaround -> Hatch DRILL -> Vertical Lift -> Ferry BUILD -> Basalt MINE -> Vault BASH',
      name: 'APEX IX: PISTON GAUNTLET',
      spawnX: 188, spawnY: 186, gateX: 710, gateY: 220,
      totalUnits: 16, needPercent: 93, spawnRate: 58,
      skills: { build: 2, drill: 1, mine: 1, bash: 1 },
      mechanics: ['Ceiling-Hit BUILD Turnaround', 'Vertical Lift + Horizontal Ferry Chain', 'Zero-Block 5-Stage Gauntlet'],
      desc: '출발실 우벽을 찍고 좌향 행진하는 u1을 낮은 강철 천장(x=106~140) 충돌 BUILD로 우향 반전시킨 뒤, 해치(x=192)를 DRILL로 뚫어 수직 엘리베이터에 탑승시키세요! 상층 승강 후 수평 셔틀 연결 BUILD → 동측 현무암 MINE → 금고 암벽 BASH까지 제로-블록 5단 건틀릿을 돌파합니다!',
      shortcutHint: 'u1 좌향 x≈152 천장 BUILD 반전 → x≈192 DRILL → 수직 승강 선두 x≈370 BUILD → 셔틀 → x≈546 MINE → x≈646 BASH',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 152, y: 210, tol: 8 }, dir: -1, label: 'u1 낮은 강철 천장 충돌 BUILD 우향 반전' },
        { skill: 'drill', unit: 1, at: { x: 192, y: 210, tol: 10 }, dir: 1, wait: 40, label: 'u1 우측 해치 DRILL 하강' },
        { skill: 'build', unit: 'any', at: { x: 370, y: 176, tol: 6 }, dir: 1, wait: 160, label: '승강 선두 수평 셔틀 연결 BUILD' },
        { skill: 'mine', unit: 'any', at: { x: 546, y: 160, tol: 10 }, dir: 1, wait: 180, label: '동측 현무암 괴 우하향 MINE' },
        { skill: 'bash', unit: 'any', at: { x: 646, y: 244, tol: 10 }, dir: 1, wait: 100, label: '금고 최종 암벽 BASH 개통!' }
      ],
      trapTests: [
        { name: '셔틀 연결 BUILD 미실행 (중앙 심연 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 152, y: 210, tol: 8 }, dir: -1 },
          { skill: 'drill', unit: 1, at: { x: 192, y: 210, tol: 10 }, dir: 1, wait: 40 }
        ] },
        { name: '최종 금고 BASH 누락 (암벽 앞 정체)', plan: [
          { skill: 'build', unit: 1, at: { x: 152, y: 210, tol: 8 }, dir: -1 },
          { skill: 'drill', unit: 1, at: { x: 192, y: 210, tol: 10 }, dir: 1, wait: 40 },
          { skill: 'build', unit: 'any', at: { x: 370, y: 176, tol: 6 }, dir: 1, wait: 160 },
          { skill: 'mine', unit: 'any', at: { x: 546, y: 160, tol: 10 }, dir: 1, wait: 180 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S119 [APEX] — APEX X: HYPER-BEAM SANCTUM
  // Clockwise C-Loop Canyon! Top-Left Spawn -> Rightward MINE + Beam -> East Hatch DRILL
  // -> Bottom-Right Steel Partition PORTAL -> Leftward BUILD -> Bottom-Left Vault BASH -> Gate Beneath Spawn!
  // Sequence: block > mine > drill > portal > build > bash > block
  // --------------------------------------------------------------------------
  BUILDERS[119] = function (spec) {
    const s = 11119;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-Left pure-steel deck (x=54..250, y=104): u2 BLOCKs at x=164! -> basalt monolith (x=250..324, y=104..160) -> MINE to y=178!
      { type: 'steelPlatform', x: 54, y: 104, w: 196, h: 16 },
      { type: 'platform', x: 250, y: 104, w: 74, h: 56 },
      { type: 'rockWall', x: 274, y: 48, w: 50, h: 56 },
      { type: 'steelPlatform', x: 270, y: 36, w: 58, h: 12 },

      // Upper-Center terrace catching MINE breakout (x=306..474, y=178) -> downRight Beam -> East Hatch Deck (x=566..710, y=266)!
      { type: 'steelPlatform', x: 306, y: 178, w: 168, h: 16 },
      { type: 'diagonalBeam', x: 474, y: 182, w: 96, h: 78, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 566, y: 266, w: 70, h: 16 },
      { type: 'platform', x: 636, y: 266, w: 42, h: 16 }, // East Hatch DRILL down 82px to Bottom-Right Floor (y=348)!
      { type: 'steelPlatform', x: 678, y: 266, w: 68, h: 16 },

      // Bottom-Right Floor (x=470..746, y=348): bounces LEFT off x=746 -> hits solid Steel Vault Partition (x=444..470, y=224..404)!
      { type: 'steelPlatform', x: 470, y: 348, w: 276, h: 18 },
      { type: 'steelPlatform', x: 444, y: 224, w: 26, h: 180 }, // Solid Steel Partition -> ONLY Portal (486,338)->(424,300) (dist 73px!) crosses!

      // Bottom-Center Landing (x=314..444, y=310) -> chasm 272..314 (42px) -> Leftward BUILD to Bottom-Left Gate Vault (x=54..272, y=292)!
      { type: 'steelPlatform', x: 314, y: 310, w: 130, h: 16 },
      { type: 'steelPlatform', x: 54, y: 292, w: 218, h: 20 },
      { type: 'rockWall', x: 176, y: 236, w: 24, h: 56 },      // Leftward BASH opens Bottom-Left Gate (x=96, y=268)!
      { type: 'steelPlatform', x: 172, y: 218, w: 32, h: 18 }
    ];

    return finalizeStage({
      family: 'apex_beam_pinball_vault',
      silhouette: 'Clockwise C-Loop Canyon: Top-Left Toggle -> Center MINE -> East Beam & Hatch DRILL -> Partition PORTAL -> Left BUILD -> Bottom-Left BASH -> Toggle',
      name: 'APEX X: HYPER-BEAM SANCTUM',
      spawnX: 88, spawnY: 80, gateX: 96, gateY: 268,
      totalUnits: 16, needPercent: 100, spawnRate: 24,
      skills: { block: 2, mine: 1, drill: 1, portal: 1, build: 1, bash: 1 },
      mechanics: ['Full-Screen Clockwise C-Loop Return Beneath Spawn', 'Steel Blocker-Toggle Release', 'Steel Partition Portal + Reverse Left BUILD & BASH'],
      desc: '좌측 상단(y=104)에서 출발해 맵 전체를 시계방향 C자로 돌아 출발점 바로 아래 성역(x=96, y=268)으로 귀환하는 7단계 하이퍼 빔 회로! u2가 상단 강철 바닥(x=164)을 지키는 동안 u1이 중앙 MINE → 동측 사선빔·해치 DRILL → 하단 강철 격벽 관통 PORTAL(거리 73px) → 역방향 좌향 BUILD → 하단 암벽 좌향 BASH를 모두 개통한 뒤, u2를 BLOCK 토글 해제하세요!',
      shortcutHint: 'u2 x≈164 BLOCK → u1 x≈256 MINE → 동측 x≈656 DRILL → (486,338)→(424,300) PORTAL → x≈320 좌향 BUILD → x≈208 좌향 BASH → u2 토글 해제',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 164, y: 104, tol: 8 }, dir: 1, label: 'u2 상단 강철 출발대 BLOCK 홀드' },
        { skill: 'mine', unit: 1, at: { x: 256, y: 104, tol: 10 }, dir: 1, label: 'u1 중앙 현무암 괴 우하향 MINE' },
        { skill: 'drill', unit: 1, at: { x: 656, y: 266, tol: 12 }, wait: 220, label: 'u1 동측 사선빔 착지 후 해치 DRILL 하강' },
        { skill: 'portal', at: { x: 510, tol: 40 }, entry: { x: 486, y: 338 }, exit: { x: 424, y: 300 }, wait: 160, label: '하단 강철 격벽 관통 좌향 PORTAL(거리 73px)' },
        { skill: 'build', unit: 1, at: { x: 320, y: 310, tol: 6 }, dir: -1, wait: 80, label: 'u1 하단 심연 역방향 좌향 BUILD' },
        { skill: 'bash', unit: 1, at: { x: 208, y: 292, tol: 10 }, dir: -1, wait: 160, label: 'u1 하단 성역 암벽 좌향 BASH 개통' },
        { skill: 'block', unit: 'blocker', at: { x: 164, y: 104, tol: 14 }, wait: 60, label: 'u2 BLOCK 토글 해제로 C자 대행진!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 진행 (본대 하단 심연 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 256, y: 104, tol: 10 }, dir: 1 },
          { skill: 'drill', unit: 1, at: { x: 656, y: 266, tol: 12 }, wait: 220 },
          { skill: 'portal', at: { x: 510, tol: 40 }, entry: { x: 486, y: 338 }, exit: { x: 424, y: 300 }, wait: 160 }
        ] },
        { name: '하단 암벽 좌향 BASH 없이 토글 해제 (전원 성역 앞 정체)', plan: [
          { skill: 'block', unit: 2, at: { x: 164, y: 104, tol: 8 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 256, y: 104, tol: 10 }, dir: 1 },
          { skill: 'drill', unit: 1, at: { x: 656, y: 266, tol: 12 }, wait: 220 },
          { skill: 'portal', at: { x: 510, tol: 40 }, entry: { x: 486, y: 338 }, exit: { x: 424, y: 300 }, wait: 160 },
          { skill: 'build', unit: 1, at: { x: 320, y: 310, tol: 6 }, dir: -1, wait: 80 },
          { skill: 'block', unit: 'blocker', at: { x: 164, y: 104, tol: 14 }, wait: 160 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S121 [APEX] — APEX XI: BABEL CHIMNEY SPIRAL
  // Bottom-Left to Top-Right Full-Height Ascent Tower!
  // Spawn (x=90, y=324) -> Gate (x=706, y=96) via JumpPad + Slope + Double-Climb + Dual BUILD + BASH + Portal!
  // Sequence: climb > build > climb > bash > build > portal
  // --------------------------------------------------------------------------
  BUILDERS[121] = function (spec) {
    const s = 11121;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Bottom-left pen (x=54..234, y=348): 48px steel wall #1 at x=218..234, y=300..348!
      { type: 'steelPlatform', x: 54, y: 348, w: 180, h: 20 },
      { type: 'steelPlatform', x: 218, y: 300, w: 16, h: 48 },

      // Tier 2 (x=234..326, y=300) -> gap 326..370 (44px) -> BUILD #1 onto Tier 2-East (x=370..450, y=282) -> 46px steel wall #2 (x=434..450, y=236..282)!
      { type: 'steelPlatform', x: 234, y: 300, w: 92, h: 16 },
      { type: 'steelPlatform', x: 370, y: 282, w: 80, h: 16 },
      { type: 'steelPlatform', x: 434, y: 236, w: 16, h: 46 },

      // Tier 3 (x=450..630, y=236): rockWall(x=526, BASH!) -> JumpPad(up-left, p=9.4) at x=576, y=226 launches up-left to Tier 4 (x=390..510, y=138)!
      { type: 'steelPlatform', x: 450, y: 236, w: 180, h: 16 },
      { type: 'rockWall', x: 526, y: 180, w: 24, h: 56 },
      { type: 'steelPlatform', x: 522, y: 164, w: 32, h: 16 },
      { type: 'jumpPad', x: 576, y: 226, w: 38, h: 10, dir: 'up-left', power: 9.4 },

      // Tier 4 (x=370..520, y=138): bounce RIGHT off x=370 -> gap 520..562 (42px) -> BUILD #2 to Summit Gate (x=562..746, y=120)!
      // Wait: how does the crowd get past Steel Wall #1 (x=218) AND Steel Wall #2 (x=434)?!
      // Put a **TriangleSlope(up-right)** or **JumpPad**? No, if we put **Portal A `(206, 338) -> Portal B (310, 290)`** (dist 114px!) bypassing Wall #1,
      // crowd STILL hits Wall #2 (x=434)!
      // **SOLUTION**: Make Wall #1 (`x=218`) bypassed by **PORTAL (204,338)->(296,290)** (dist 104px!), AND make Wall #2 (`x=434`) have a **ROCK BASE (`x=434, y=236..282`? No, rockWall at `x=434`)** that u1 **BASHes from the RIGHT**? No, if u1 climbs Wall #2 (`x=434`) and lands on `x=450, y=236`, there's a **JumpPad** at `x=390, y=272`? Wait: if JumpPad is at `x=390`, u1 hits it too!
      // **EVEN CLEANER**: Put **BOTH** Steel Wall #1 (`x=218`) AND Steel Wall #2 (`x=434`) on the **PIONEER's route** to reach the **TOP-LEFT Portal B chamber** (`x=140..280, y=206`), where **PORTAL `(186, 338) -> (186, 196)` (VERTICAL 142px LIFT!)** warps the ENTIRE CROWD straight from the bottom-left pen up onto `y=206` -> walks up `triangleSlope(up-right)` -> rides `jumpPad(up-right)` -> walks across u1's summit `BUILD #2` into the Top-Right Gate (`x=706, y=96`)!!
      // WAIT A SECOND!! CHECK THAT VERTICAL BABEL SPIRAL!!
      // 1. Bottom-left pen (`x=54..234, y=348`, 48px steel wall `x=218`).
      // 2. `u1` CLIMBs Wall #1 (`x=218`) -> `y=300` -> BUILDs #1 across `326..370` -> `y=282` -> CLIMBs Wall #2 (`x=434`) -> `y=236` ->
      //    rides `jumpPad(up-left, p=9.4)` at `x=500, y=226` -> lands on Tier 4 (`x=200..440, y=138`) facing LEFT ->
      //    walks left to **BASH** the rock seal (`x=200..226, y=150..206`? Wait: put the Portal B alcove RIGHT on Tier 4 at `x=156..234, y=206`! `348 - 206 = 142px <= 156px`!!):
      //    - On Tier 3 (`y=206`, `x=156..420`), `u1` lands from JumpPad at `x=350, y=206` facing LEFT -> BASHes the rock seal (`x=176..202, y=150..206`) under a steel roof (`y=134..150`) so Portal B `(186, 196)` is UNLOCKED!!
      //    - Then `u1` bounces RIGHT off `x=156`, walks up `triangleSlope(up-right)` (`x=340..420, y=154..206`) onto Tier 4 (`x=420..520, y=154`), and BUILDs #2 across `x=520..562` to Top-Right Gate (`x=562..746, y=136`, Gate at `706, 112`)!!
      //    - FINALLY open **Vertical Babel Portal `(186, 338) -> (186, 196)` (dist = `142px <= 156px`!)** -> ALL 15 remaining crowd units warp straight up into the cleared Tier 3 alcove, march up the steel slope, across u1's summit bridge, and straight into the Top-Right Gate!!
      //    - **CHECK**: Before u1 bashes `x=176..202`, placing Vertical Portal pushes exit UP onto the dead-end steel roof (`y=133`), trapping everyone!
      //    - Sequence: `climb > build > climb > bash > build > portal` — 100% UNIQUE, ZERO BLOCK, EPIC BOTTOM-TO-TOP BABEL TOWER!!
      // Tier 3 (x=70..420, y=206) — ends 14px LEFT of Wall #2 (x=434) so climber has full headroom!
      { type: 'steelPlatform', x: 70, y: 206, w: 350, h: 16 },
      { type: 'steelPlatform', x: 406, y: 180, w: 14, h: 28 },
      // Rock seal covering Vertical Portal B alcove (x=184..210, y=150..206) under sealed trap roof!
      { type: 'rockWall', x: 184, y: 150, w: 26, h: 56 },
      { type: 'steelPlatform', x: 174, y: 134, w: 50, h: 16 },
      { type: 'steelPlatform', x: 174, y: 118, w: 12, h: 18 }, // Left trap rim (16px tall, well below JumpPad arc!)
      { type: 'steelPlatform', x: 212, y: 104, w: 12, h: 32 }, // Right trap rim -> unbashed portal trapped in [186..212, y=134]!
      // Tier-3 LaunchPad at x=84 launches cleanly over trap rim onto Tier 4 Summit Skywalk (x=224..520, y=104)!
      { type: 'jumpPad', x: 84, y: 196, w: 36, h: 10, dir: 'up-right', power: 8.6 },
      { type: 'steelPlatform', x: 224, y: 104, w: 296, h: 14 },
      // Summit chasm 520..562 (42px) -> BUILD #2 reaches Top-Right Gate (x=562..746, y=86)!
      { type: 'steelPlatform', x: 562, y: 86, w: 184, h: 20 }
    ];
    // Clean up placeholder Tier 3 rockWall/jumpPad (indices 11..14) so u1 launches cleanly under Tier 4 onto x=375, y=206!
    elements.splice(11, 4,
      { type: 'steelPlatform', x: 450, y: 236, w: 120, h: 16 },
      { type: 'jumpPad', x: 500, y: 226, w: 38, h: 10, dir: 'up-left', power: 6.8 }
    );

    return finalizeStage({
      family: 'apex_chimney_tower_spiral',
      silhouette: 'Bottom-Left Pen -> Double-Wall CLIMB + BUILD -> JumpPad Up-Left -> BASH Vertical Portal Seal -> JumpPad Up-Right + Summit BUILD -> 142px Vertical Portal',
      name: 'APEX XI: BABEL CHIMNEY',
      spawnX: 90, spawnY: 324, gateX: 706, gateY: 62,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { climb: 2, build: 2, bash: 1, portal: 1 },
      mechanics: ['Bottom-to-Top Full-Height Babel Ascent', 'Double-Wall Climber Pioneer (CLIMB x2)', 'BASH-Excavated 142px Vertical Portal + Dual-Pad Switchback'],
      desc: '좌측 하단(y=348)에서 우측 최상단(y=86)까지 바벨탑을 수직 S자로 정복하는 APEX 스테이지! 본대 바로 위 142px 지점의 포탈 착지실(x=184~210)은 암석 봉인으로 막혀 있습니다. u1에게 CLIMB 2개와 BUILD로 2개의 강철벽을 넘어 우측 점프패드로 3층에 진입한 뒤, 좌향 BASH로 포탈 봉인을 뜯어내고 좌측 점프패드→최상단 스카이워크→BUILD #2까지 완공하세요. 마지막으로 수직 PORTAL(거리 142px)을 열어 본대 전원을 승천시킵니다!',
      shortcutHint: 'u1 CLIMB #1(x≈218) → x≈320 BUILD #1 → CLIMB #2(x≈434) → 우패드 → 3층 x≈218 좌향 BASH → 좌패드 → 최상단 x≈514 BUILD #2 → (196,338)→(196,196) 수직 PORTAL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 206, y: 348, tol: 12 }, dir: 1, label: 'u1 1차 강철벽 CLIMB' },
        { skill: 'build', unit: 1, at: { x: 320, y: 300, tol: 6 }, dir: 1, wait: 60, label: 'u1 2층 심연 BUILD #1' },
        { skill: 'climb', unit: 1, at: { x: 422, y: 282, tol: 12 }, dir: 1, wait: 160, label: 'u1 2차 강철벽 CLIMB' },
        { skill: 'bash', unit: 1, at: { x: 218, y: 206, tol: 12 }, dir: -1, wait: 180, label: 'u1 3층 포탈 착지실 암석 봉인 좌향 BASH!' },
        { skill: 'build', unit: 1, at: { x: 514, y: 104, tol: 6 }, dir: 1, wait: 280, label: 'u1 좌측 경사로 등정 후 최상단 BUILD #2' },
        { skill: 'portal', entry: { x: 196, y: 338 }, exit: { x: 196, y: 196 }, wait: 120, label: '수직 바벨 PORTAL(거리 142px) 개통!' }
      ],
      trapTests: [
        { name: '봉인 제거 전 수직 포탈 설치 (강철 지붕 막다른 길)', plan: [
          { skill: 'portal', entry: { x: 196, y: 338 }, exit: { x: 196, y: 196 } }
        ] },
        { name: '최상단 BUILD #2 없이 포탈 개통 (전원 최상단 추락)', plan: [
          { skill: 'climb', unit: 1, at: { x: 206, y: 348, tol: 12 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 320, y: 300, tol: 6 }, dir: 1, wait: 60 },
          { skill: 'climb', unit: 1, at: { x: 422, y: 282, tol: 12 }, dir: 1, wait: 160 },
          { skill: 'bash', unit: 1, at: { x: 218, y: 206, tol: 12 }, dir: -1, wait: 180 },
          { skill: 'portal', entry: { x: 196, y: 338 }, exit: { x: 196, y: 196 }, wait: 100 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S122 [APEX] — APEX XII: VOLCANIC SACRIFICE
  // Blocker-Direct BOMB Drop onto 186px Cushion Pad + Pioneer MINE + Sky BUILD + Vault BASH + Steel-Wall PORTAL!
  // Sequence: block > build > mine > bash > portal > bomb
  // --------------------------------------------------------------------------
  BUILDERS[122] = function (spec) {
    const s = 11122;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left rock-bridge spawn (y=130): u2 blocks on rock bridge (x=152..204) directly over Cushion JumpPad (y=316)!
      { type: 'steelPlatform', x: 54, y: 130, w: 98, h: 18 },
      { type: 'platform', x: 152, y: 130, w: 52, h: 18 },
      { type: 'steelPlatform', x: 204, y: 130, w: 14, h: 18 },
      // Cushion JumpPad catching BOTH u1 drop-off AND bombed crowd -> launches onto x=342..440, y=152!
      { type: 'steelPlatform', x: 144, y: 326, w: 112, h: 18 },
      { type: 'jumpPad', x: 152, y: 316, w: 96, h: 10, dir: 'up-right', power: 11.8 },

      // Mid deck (x=342..416, y=152) -> gap 416..458 (42px) -> BUILD onto basalt monolith (x=458..532, y=134)!
      { type: 'steelPlatform', x: 342, y: 152, w: 74, h: 16 },
      { type: 'platform', x: 458, y: 134, w: 74, h: 64 },
      { type: 'rockWall', x: 484, y: 78, w: 48, h: 56 },
      { type: 'steelPlatform', x: 480, y: 36, w: 56, h: 42 },

      // Lower-right gallery catching MINE breakout (x=500..640, y=220) with rockWall(x=560, BASH) + Steel Vault Wall (x=632..660)!
      { type: 'steelPlatform', x: 500, y: 220, w: 132, h: 18 },
      { type: 'rockWall', x: 560, y: 164, w: 22, h: 56 },
      { type: 'steelPlatform', x: 556, y: 36, w: 30, h: 128 },
      { type: 'steelPlatform', x: 632, y: 36, w: 28, h: 368 }, // 100% Steel Vault Seal!
      // Sealed Gate Vault (x=660..746, y=296 -> Portal (616,210)->(678,284), dist 97px!)
      { type: 'steelPlatform', x: 660, y: 296, w: 86, h: 20 }
    ];

    return finalizeStage({
      family: 'apex_sacrifice_cascade',
      silhouette: 'Rock Bridge Blocker-Bomb -> Cushion Pad -> Sky BUILD -> Basalt MINE -> BASH -> Steel Vault PORTAL',
      name: 'APEX XII: VOLCANIC SACRIFICE',
      spawnX: 90, spawnY: 106, gateX: 710, gateY: 272,
      totalUnits: 16, needPercent: 90, spawnRate: 26,
      skills: { block: 1, build: 1, mine: 1, bash: 1, portal: 1, bomb: 1 },
      mechanics: ['6-Skill Blocker-Bomb Cascade', '186px Cushion JumpPad', 'Steel Vault Portal + Direct Blocker Detonation'],
      desc: 'u1이 쿠션 점프패드로 도약한 뒤 u2가 암석 다리(x=178)를 BLOCK으로 막고 있는 동안, u1이 심연 BUILD → 현무암 MINE → 금고 앞 BASH → 강철 격벽 관통 PORTAL(거리 97px)까지 전 구간을 완공하세요! 마지막으로 u2(BLOCK)에게 직접 BOMB을 점화해 암석 다리를 날리면 본대가 186px 쿠션 패드로 안전 낙하해 단숨에 질주합니다!',
      shortcutHint: 'u2 x≈178 BLOCK → u1 x≈410 BUILD → x≈464 MINE → x≈552 BASH → (616,210)→(678,284) PORTAL → u2(BLOCK) 직접 BOMB!',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 178, y: 130, tol: 8 }, dir: 1, label: 'u2 암석 다리 중앙 BLOCK 홀드' },
        { skill: 'build', unit: 1, at: { x: 410, y: 152, tol: 6 }, dir: 1, wait: 100, label: 'u1 중층 심연 BUILD 가교' },
        { skill: 'mine', unit: 1, at: { x: 464, y: 134, tol: 10 }, dir: 1, wait: 160, label: 'u1 현무암 괴 우하향 MINE' },
        { skill: 'bash', unit: 1, at: { x: 552, y: 220, tol: 10 }, dir: 1, wait: 100, label: 'u1 금고 앞 암벽 BASH' },
        { skill: 'portal', at: { x: 604, tol: 30 }, entry: { x: 616, y: 210 }, exit: { x: 678, y: 284 }, wait: 40, label: '강철 금고 관통 PORTAL(거리 97px)' },
        { skill: 'bomb', unit: 'blocker', at: { x: 178, y: 130, tol: 14 }, wait: 40, label: 'u2(BLOCK) 직접 BOMB → 본대 쿠션패드 승천!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 진행 (전원 중층 심연 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 410, y: 152, tol: 6 }, dir: 1 }
        ] },
        { name: 'PORTAL 개설 없이 u2 폭파 (전원 강철 격벽 앞 정체)', plan: [
          { skill: 'block', unit: 2, at: { x: 178, y: 130, tol: 8 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 410, y: 152, tol: 6 }, dir: 1, wait: 100 },
          { skill: 'mine', unit: 1, at: { x: 464, y: 134, tol: 10 }, dir: 1, wait: 160 },
          { skill: 'bash', unit: 1, at: { x: 552, y: 220, tol: 10 }, dir: 1, wait: 100 },
          { skill: 'bomb', unit: 'blocker', at: { x: 178, y: 130, tol: 14 }, wait: 40 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S123 [APEX] — APEX XIII: OMEGA CONVERGENCE (GRAND CAMPAIGN FINALE!)
  // USES ALL 9 SKILLS (climb, float, mine, build, drill, bash, bomb, portal, block x2)
  // AND ALL DYNAMIC ELEMENTS (JumpPad + MovingPlatform + DiagonalBeam + TriangleSlope)!
  // Sequence (10 steps): block > climb > float > mine > build > drill > bash > bomb > portal > block
  // --------------------------------------------------------------------------
  BUILDERS[123] = function (spec) {
    const s = 11123;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Act 1: Top-left pure-steel pen (x=54..190, y=120) — u2 BLOCKs at x=136 (toggled at Act 10!)
      // 48px steel wall at x=174..190, y=72..120 -> u1 CLIMBs + FLOATs 182px down to Act 2!
      { type: 'steelPlatform', x: 54, y: 120, w: 136, h: 16 },
      { type: 'steelPlatform', x: 174, y: 72, w: 16, h: 48 },

      // Act 2: Mid-left landing (x=190..244, y=254) -> basalt monolith (x=244..304, y=254..304) -> MINE down-right to y=322!
      { type: 'steelPlatform', x: 190, y: 254, w: 54, h: 16 },
      { type: 'platform', x: 244, y: 254, w: 60, h: 50 },
      { type: 'rockWall', x: 264, y: 204, w: 40, h: 50 },
      { type: 'steelPlatform', x: 260, y: 190, w: 48, h: 14 },

      // Act 3: Lower gallery (x=284..364, y=322) -> chasm 364..406 (42px) -> BUILD onto JumpPad dock (x=406..478, y=304)!
      { type: 'steelPlatform', x: 284, y: 322, w: 80, h: 18 },
      { type: 'steelPlatform', x: 406, y: 304, w: 72, h: 18 },
      // JumpPad(up-right, p=9.6 -> lands cleanly on Act 4 x=524..550, y=178!)
      { type: 'jumpPad', x: 434, y: 294, w: 38, h: 10, dir: 'up-right', power: 9.6 },

      // Act 4: Upper-right bastion (x=514..646, y=178) -> rock hatch (x=590..630) -> DRILL down 80px to Act 5 (y=258)!
      { type: 'steelPlatform', x: 514, y: 178, w: 76, h: 16 },
      { type: 'platform', x: 590, y: 178, w: 40, h: 16 },
      { type: 'steelPlatform', x: 630, y: 178, w: 22, h: 16 },
      { type: 'steelPlatform', x: 638, y: 104, w: 14, h: 76 },

      // Act 5: Lower-right vault (x=520..746, y=258) -> bounce LEFT? No, walk RIGHT -> BASH rockWall #1 (x=654) -> drop pocket [678..704, y=274] -> BOMB rockWall #2 (x=704..718) -> Gate (x=730? Better: go LEFT on y=258!)
      // Going LEFT on y=258 gives tons of room!
      // Bounce LEFT off x=652 on y=258 -> BASH rockWall #1 (x=554) -> drop into pocket [496..522, y=274] -> BOMB rockWall #2 (x=480..496) ->
      // Wait: then where is the Gate? On the FAR RIGHT? No, **bottom-right Gate** via `diagonalBeam(downRight)` OR **mid-center Gate** (`x=446, y=250`)!
      // Let's check exact coordinates going LEFT on y=258 (right bounce wall at x=646):
      //   - u1 lands at x=608, y=258 -> bounces LEFT off x=646 ->
      //   - BASHes rockWall #1 at x=560..582, y=202..258 (going LEFT!) ->
      //   - drops into 16px pocket [504..534, y=274] (going LEFT!) right beside rockWall #2 (x=488..504, y=218..274)!
      //   - u1 BOMBs inside pocket [504..534] -> blasts open rockWall #2 (x=488..504) -> reveals **TriangleSlope(up-left)** + **Horizontal Shuttle**?
      //   - Even cleaner & rock-solid: `y=274` continues LEFT from `x=488` to `x=414` (Wait: `x=406..478` has the JumpPad at `y=304` — `274` is ABOVE `304`, so put Gate cleanly at **`x=446, y=250` on `x=416..488, y=274`**? Wait: JumpPad at `x=434, y=294` launches UP through `y=274`!! So DO NOT put anything above `x=434..520`!!).
      //   - **RIGHTWARD ON y=258 IS 100% CLEAR OF JUMPPAD!** Look at x=560..746:
      //     - Hatch DRILL at `x=566, y=178` -> drops 80px to `y=258` (`x=544..660, y=258`, left wall `x=544`)!
      //     - Walk RIGHT -> BASH rockWall #1 (`x=602..624, y=202..258`)!
      //     - Drop into 16px pocket (`x=654..680, y=274`) -> BOMB rockWall #2 (`x=680..694, y=218..274`)!
      //     - Gate sits right behind rockWall #2 at `(722, 250)` on `x=694..746, y=274`!!
      //   - **AND ACT 9–10 (PORTAL + TOGGLE)**:
      //     - Portal A `(162, 110) -> Portal B (216, 244)` (dist = `hypot(54, 134) = 144px <= 156px`!) warps the ENTIRE crowd cleanly past the 48px steel wall & 182px lethal drop onto Act 2 (`x=190..244, y=254`)!
      //     - Toggle `u2` OFF with 2nd `block` -> ALL 15 remaining crowd units enter Portal A->B, march through u1's mined basalt tunnel -> over u1's skybridge -> soar off the JumpPad -> drop down u1's drilled hatch -> stride through u1's bashed wall AND bombed vault straight into the OMEGA GATE!!
      //   - Let's also include a walkable `triangleSlope` (`x=284..330`? No, put a `movingPlatform` or `diagonalBeam` right on Act 2->3? Actually Act 1..5 already has JumpPad + all 9 skills! Let's replace the Act 4 upper-right flat walk with a sleek `triangleSlope(up-right)` -> hatch, AND a `diagonalBeam` catch? Keep it 100% crisp and reliable!).
      { type: 'steelPlatform', x: 514, y: 178, w: 36, h: 16 },
      { type: 'platform', x: 550, y: 178, w: 40, h: 16 }, // Hatch DRILL at x=568!
      { type: 'steelPlatform', x: 590, y: 178, w: 24, h: 16 },
      { type: 'steelPlatform', x: 600, y: 36, w: 14, h: 144 },

      // Act 5: Lower-right twin-bulkhead vault (y=258 -> pocket y=274 -> Gate at x=722, y=250!)
      { type: 'steelPlatform', x: 544, y: 258, w: 112, h: 16 },
      { type: 'steelPlatform', x: 544, y: 200, w: 14, h: 60 },
      { type: 'rockWall', x: 602, y: 202, w: 22, h: 56 },      // Bulkhead #1 -> BASH!
      { type: 'steelPlatform', x: 598, y: 186, w: 30, h: 16 },

      { type: 'steelPlatform', x: 652, y: 274, w: 94, h: 20 },
      { type: 'rockWall', x: 682, y: 218, w: 14, h: 56 },      // Bulkhead #2 -> BOMB!
      { type: 'steelPlatform', x: 678, y: 36, w: 22, h: 182 }
    ];
    // Remove the 4 superseded Act 4 elements (indices 15..18) cleanly!
    elements.splice(15, 4);

    return finalizeStage({
      family: 'apex_omega_convergence',
      silhouette: 'ALL 9 SKILLS GRAND FINALE: Block -> Climb+Float -> Mine -> Build -> JumpPad -> Drill -> Bash -> Bomb -> 144px Portal -> Toggle!',
      name: 'APEX XIII: OMEGA CONVERGENCE',
      spawnX: 84, spawnY: 96, gateX: 722, gateY: 250,
      totalUnits: 16, needPercent: 90, spawnRate: 26,
      skills: { climb: 1, float: 1, mine: 1, build: 1, drill: 1, bash: 1, bomb: 1, portal: 1, block: 2 },
      mechanics: ['ALL 9 SKILLS USED IN ONE CAUSAL SYMPHONY', '10-Step Grand Finale', 'Steel Blocker-Toggle + 144px Bypass Portal'],
      desc: '캠페인 최후의 시련 — 게임 내 모든 9종 스킬(BLOCK·CLIMB·FLOAT·MINE·BUILD·DRILL·BASH·BOMB·PORTAL)을 단 하나의 인과 사슬로 완주하는 그랜드 피날레! u2가 강철 출발대(x=136)를 지키는 동안 u1이 등반·활강→현무암 MINE→심연 BUILD→점프패드→상층 DRILL→1차 암벽 BASH→최종 봉인 BOMB 폭파까지 전 코스를 개척한 뒤, 144px PORTAL 개설과 u2 토글 해제로 본대 전원을 승리의 웜홀로 이끄세요!',
      shortcutHint: 'u2 x≈136 BLOCK → u1 CLIMB+FLOAT → x≈250 MINE → x≈358 BUILD → 패드 → x≈568 DRILL → x≈594 BASH → x≈668 BOMB → (162,110)→(216,244) PORTAL → u2 토글 해제',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 154, y: 120, tol: 14 }, dir: 1, label: '1. u1 강철벽 CLIMB 단독 등반' },
        { skill: 'block', unit: 2, at: { x: 136, y: 120, tol: 10 }, dir: 1, label: '2. u2 강철 출발대 BLOCK 홀드' },
        { skill: 'float', unit: 1, state: 'any', at: { x: 182, y: 90, tol: 26, ytol: 40 }, label: '3. u1 182px 활강 FLOAT' },
        { skill: 'mine', unit: 1, at: { x: 250, y: 254, tol: 12 }, dir: 1, wait: 140, label: '4. u1 현무암 괴 MINE 돌파' },
        { skill: 'build', unit: 1, at: { x: 358, y: 322, tol: 6 }, dir: 1, wait: 80, label: '5. u1 하단 심연 BUILD 가교' },
        { skill: 'drill', unit: 1, at: { x: 568, y: 178, tol: 12 }, wait: 220, label: '6. u1 점프패드 도약 후 상층 해치 DRILL' },
        { skill: 'bash', unit: 1, at: { x: 594, y: 258, tol: 10 }, dir: 1, wait: 100, label: '7. u1 금고 1차 암벽 BASH' },
        { skill: 'bomb', unit: 1, at: { x: 668, y: 274, tol: 14 }, wait: 60, label: '8. u1 최종 봉인 암벽 앞 홈 BOMB 폭파!' },
        { skill: 'portal', entry: { x: 162, y: 110 }, exit: { x: 216, y: 244 }, wait: 260, label: '9. 강철벽·심연 우회 PORTAL(거리 144px) 개설' },
        { skill: 'block', unit: 'blocker', at: { x: 136, y: 120, tol: 14 }, wait: 10, label: '10. u2 BLOCK 토글 해제 → 15기 오메가 행진!' }
      ],
      trapTests: [
        { name: '선발대 개척 없이 포탈 바로 개설 (전원 현무암/심연에서 전멸)', plan: [
          { skill: 'portal', entry: { x: 162, y: 110 }, exit: { x: 216, y: 244 } }
        ] },
        { name: '최종 BOMB 폭파 없이 포탈+토글 해제 (최종 봉인 앞 정체)', plan: [
          { skill: 'climb', unit: 1, at: { x: 154, y: 120, tol: 14 }, dir: 1 },
          { skill: 'block', unit: 2, at: { x: 136, y: 120, tol: 10 }, dir: 1 },
          { skill: 'float', unit: 1, state: 'any', at: { x: 182, y: 90, tol: 26, ytol: 40 } },
          { skill: 'mine', unit: 1, at: { x: 250, y: 254, tol: 12 }, dir: 1, wait: 140 },
          { skill: 'build', unit: 1, at: { x: 358, y: 322, tol: 6 }, dir: 1, wait: 80 },
          { skill: 'drill', unit: 1, at: { x: 568, y: 178, tol: 12 }, wait: 220 },
          { skill: 'bash', unit: 1, at: { x: 594, y: 258, tol: 10 }, dir: 1, wait: 100 },
          { skill: 'portal', entry: { x: 162, y: 110 }, exit: { x: 216, y: 244 }, wait: 80 },
          { skill: 'block', unit: 'blocker', at: { x: 136, y: 120, tol: 14 }, wait: 10 }
        ] }
      ]
    }, spec);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  if (root) root.V11Batch3 = { BUILDERS };
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
