/* ============================================================================
 * v10_group2_topology.js — Archetypes 7–12 (24 distinct stages)
 * Families:
 *   7. central_fountain_split (a..d)
 *   8. vertical_tower_ascent  (a..d)
 *   9. low_cannon_corridor    (a..d)
 *  10. swiss_cheese_monolith  (a..d)
 *  11. triangle_wedge_citadel (a..d)
 *  12. midair_stair_catcher   (a..d)
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v10_helpers.js').V10Helpers : root.V10Helpers;

  /* ==========================================================================
   * 7. CENTRAL FOUNTAIN SPLIT (a, b, c, d)
   * ========================================================================*/
  function buildCentralFountainSplit(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 372),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 336 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 336 },
        { type: 'steelPlatform', x: 316, y: 170, w: 148, h: 18 },
        { type: 'steelPlatform', x: 316, y: 36, w: 16, h: 136 },
        { type: 'rockWall', x: 444, y: 112, w: 22, h: 58 },
        { type: 'steelPlatform', x: 444, y: 98, w: 22, h: 14 },
        { type: 'steelPlatform', x: 466, y: 170, w: 74, h: 18 },
        { type: 'steelPlatform', x: 590, y: 204, w: 150, h: 20 }
      ];
      return finalizeStage({
        family: 'central_fountain_split',
        silhouette: 'Central High Fountain + Right Chasm BUILD Lock',
        name: 'FOUNTAIN OVERFLOW',
        spawnX: 386, spawnY: 148, gateX: 696, gateY: 180,
        skills: { climb: 1, build: 1, bash: 1 },
        mechanics: ['Central Basin Isolation', 'Pioneer Skybridge BUILD', 'Crowd BASH Release'],
        desc: '중앙 상단 분수대에 갇힌 나노 유닛들! 우측 격벽(x=444) 너머로는 심연이 입을 벌리고 있습니다. 선발대 u1을 CLIMB으로 먼저 내보내 심연 직전(x=532)에 다리(BUILD)를 놓은 뒤 본대의 벽을 BASH로 열어 탈출시키세요!',
        shortcutHint: 'u1 CLIMB(x≈444) → x≈532 BUILD(다리 가설) → 본대 x≈444 BASH 해제',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 432, y: 170, tol: 12 }, dir: 1, label: 'u1 우측 암벽 CLIMB 출격' },
          { skill: 'build', unit: 1, at: { x: 532, y: 170, tol: 6 }, dir: 1, wait: 80, label: 'u1 심연 앞 BUILD 다리 가설' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 438, y: 170, tol: 8 }, dir: 1, wait: 100, label: '다리 완공 후 본대 BASH 해방!' }
        ],
        trapTests: [
          { name: '다리 없이 본대 BASH 즉시 해방 (전원 심연 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 438, y: 170, tol: 8 }, dir: 1 }] },
          { name: 'CLIMB 후 BUILD 미완공 상태에서 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 432, y: 170, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 438, y: 170, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      const cleanB = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 356, y: 126, w: 14, h: 16 },
        { type: 'platform', x: 370, y: 126, w: 26, h: 8 },
        { type: 'steelPlatform', x: 370, y: 134, w: 136, h: 14 },
        { type: 'steelPlatform', x: 492, y: 36, w: 16, h: 100 },
        { type: 'platform', x: 240, y: 204, w: 34, h: 16 },
        { type: 'steelPlatform', x: 274, y: 204, w: 100, h: 16 },
        { type: 'steelPlatform', x: 362, y: 148, w: 14, h: 58 },
        { type: 'rockWall', x: 174, y: 180, w: 66, h: 64 },
        { type: 'steelPlatform', x: 174, y: 244, w: 66, h: 12 },
        { type: 'steelPlatform', x: 120, y: 230, w: 14, h: 64 },
        { type: 'steelPlatform', x: 120, y: 292, w: 400, h: 20 },
        { type: 'steelPlatform', x: 572, y: 274, w: 168, h: 22 }
      ];
      return finalizeStage({
        family: 'central_fountain_split',
        silhouette: 'Central Hatch Hold + Left Rock Bunker MINE + Lower Gallery BUILD',
        name: 'FOUNTAIN WING CARVE',
        spawnX: 432, spawnY: 104, gateX: 696, gateY: 250,
        skills: { block: 1, mine: 1, build: 1, drill: 1 },
        mechanics: ['Central Drop Wing Diversion', 'Diagonal Monolith MINE', 'Pedestal DRILL Release'],
        desc: '중앙 분수대에서 좌측 날개로 내려가 좌측 암석 덩어리를 좌하향 MINE으로 관통한 뒤 하층 통로를 따라 우측으로 나아가야 합니다! u2가 x=382 해치 위에서 본대를 붙드는 동안, u1이 암석 굴착과 출구 다리(BUILD)를 마친 후 u2를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈382 BLOCK → u1 x≈254 좌하향 MINE → 하층 x≈512 BUILD → u2 DRILL',
        elements: cleanB,
        plan: [
          { skill: 'block', unit: 2, at: { x: 382, y: 126, tol: 6 }, dir: -1, label: 'u2 중앙 해치 위 BLOCK 홀드' },
          { skill: 'mine', unit: 1, at: { x: 254, y: 204, tol: 10 }, dir: -1, wait: 10, label: 'u1 암석 덩어리 좌하향 MINE' },
          { skill: 'build', unit: 1, at: { x: 512, y: 292, tol: 4 }, dir: 1, wait: 140, label: 'u1 하층 출구 심연 BUILD 가교' },
          { skill: 'drill', unit: 'blocker', at: { x: 382, y: 126, tol: 14 }, wait: 140, label: '완공 후 u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 직진 (암석 벽에 갇혀 정체)', plan: [] },
          { name: 'BUILD 없이 DRILL 즉시 해제 (하단 심연 추락)', plan: [
            { skill: 'block', unit: 2, at: { x: 382, y: 126, tol: 6 }, dir: -1 },
            { skill: 'mine', unit: 1, at: { x: 254, y: 204, tol: 10 }, dir: -1, wait: 10 },
            { skill: 'drill', unit: 'blocker', at: { x: 382, y: 126, tol: 14 }, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: floor under beam exit starts at x=208 (clean beam-end clearance, zero step clip at 208,274!), wider 86px chasm -> dual BUILD (`climb > mine > build > build > bash`)!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 266, y: 160, w: 198, h: 16 },
        { type: 'steelPlatform', x: 450, y: 36, w: 16, h: 126 },
        { type: 'rockWall', x: 320, y: 104, w: 28, h: 56 },
        { type: 'steelPlatform', x: 320, y: 90, w: 28, h: 14 },
        { type: 'steelPlatform', x: 196, y: 248, w: 72, h: 14 },
        { type: 'jumpPad', x: 214, y: 238, w: 46, h: 10, dir: 'up-left', power: 6.8 },
        { type: 'diagonalBeam', x: 80, y: 174, w: 100, h: 74, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 184, y: 294, w: 132, h: 18 },
        { type: 'platform', x: 316, y: 294, w: 24, h: 18 },
        { type: 'rockWall', x: 340, y: 268, w: 46, h: 72 },
        { type: 'steelPlatform', x: 376, y: 354, w: 136, h: 20 },
        { type: 'steelPlatform', x: 598, y: 326, w: 142, h: 20 }
      ];
      return finalizeStage({
        family: 'central_fountain_split',
        silhouette: 'Left Pad Rebound + Beam Chute -> Bunker MINE + Dual Sky BUILD',
        name: 'FOUNTAIN REBOUND CHUTE',
        spawnX: 400, spawnY: 138, gateX: 696, gateY: 302,
        skills: { climb: 1, mine: 1, build: 2, bash: 1 },
        mechanics: ['Left Wing Pad-to-Beam Recoil', 'Monolith MINE Shortcut', 'Dual-Span Chasm BUILD'],
        desc: '중앙 분수대 좌측에는 빔 슈트가, 하단에는 암석 기둥과 86px 광폭 심연이 자리하고 있습니다. u1이 좌벽(x=320)을 CLIMB으로 넘어 빔을 타고 내려간 뒤, 암벽을 MINE으로 뚫고 2연속 계단(BUILD×2)으로 심연을 건너 본대를 BASH로 풀어주세요!',
        shortcutHint: 'u1 CLIMB(x≈320) → 패드·빔 착지 → x≈328 MINE → x≈504 BUILD×2 → 본대 x≈320 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 362, y: 160, tol: 12 }, dir: -1, label: 'u1 좌측 격리벽 CLIMB 단독 출격' },
          { skill: 'mine', unit: 1, at: { x: 328, y: 294, tol: 10 }, dir: 1, wait: 100, label: 'u1 하단 암석 기둥 우하향 MINE' },
          { skill: 'build', unit: 1, at: { x: 504, y: 354, tol: 6 }, dir: 1, wait: 80, label: 'u1 출구 심연 1차 BUILD' },
          { skill: 'build', unit: 1, at: { x: 550, y: 332, tol: 8 }, dir: 1, wait: 100, label: 'u1 출구 심연 2차 연결 BUILD' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 356, y: 160, tol: 8 }, dir: -1, wait: 140, label: '본대 좌측 격벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '사전 공사 없이 본대 좌측 격벽 BASH (암석에 막힘)', plan: [{ skill: 'bash', unit: 1, at: { x: 356, y: 160, tol: 8 }, dir: -1 }] },
          { name: 'BUILD 1회만 설치 후 본대 해방 (심연 추락)', plan: [
            { skill: 'climb', unit: 1, at: { x: 362, y: 160, tol: 12 }, dir: -1 },
            { skill: 'mine', unit: 1, at: { x: 328, y: 294, tol: 10 }, dir: 1, wait: 100 },
            { skill: 'build', unit: 1, at: { x: 504, y: 354, tol: 6 }, dir: 1, wait: 80 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 356, y: 160, tol: 8 }, dir: -1, wait: 120 }
          ] }
        ]
      }, spec);
    }

    // 'd' (PASSED!)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 330, y: 136, w: 130, h: 16 },
      { type: 'platform', x: 460, y: 136, w: 26, h: 8 },
      { type: 'steelPlatform', x: 454, y: 144, w: 46, h: 14 },
      { type: 'steelPlatform', x: 330, y: 36, w: 16, h: 102 },
      { type: 'steelPlatform', x: 472, y: 218, w: 142, h: 18 },
      { type: 'triangleSlope', x: 474, y: 174, w: 74, h: 44, direction: 'upRight', isSteel: true },
      { type: 'rockWall', x: 566, y: 160, w: 24, h: 58 },
      { type: 'steelPlatform', x: 566, y: 36, w: 24, h: 124 },
      { type: 'movingPlatform', x: 220, y: 288, w: 206, h: 18, axis: 'horizontal', range: 40, speed: 0.85, pauseTicks: 180, phase: 0.0, palette: 'cyan' },
      { type: 'steelPlatform', x: 446, y: 290, w: 94, h: 20 },
      { type: 'steelPlatform', x: 540, y: 274, w: 130, h: 20 },
      { type: 'steelPlatform', x: 660, y: 200, w: 14, h: 76 },
      { type: 'steelPlatform', x: 60, y: 290, w: 204, h: 22 }
    ];
    return finalizeStage({
      family: 'central_fountain_split',
      silhouette: 'Central Fountain Drop -> UpRight Ramp + Rock Lock -> Horizontal Shuttle Left',
      name: 'FOUNTAIN PENDULUM FERRY',
      spawnX: 390, spawnY: 114, gateX: 98, gateY: 266,
      spawnRate: 14,
      skills: { block: 1, bash: 1, build: 1, drill: 1 },
      mechanics: ['TriangleSlope Ascent Lock', 'Pioneer BUILD Descent Catch', 'Horizontal Shuttle Westward'],
      desc: '중앙 분수대 우측에 본대를 세워 두고, u1이 먼저 내려가 경사로 위 암벽(x=566)을 BASH한 뒤 좌측 셔틀 착지대 앞 다리(BUILD)까지 놓아야 합니다. 본대를 뚫어놓은 경사로로 내려보내 수평 셔틀을 타고 좌측 출구로 귀환하세요!',
      shortcutHint: 'u1 통과 후 u2 x≈472 BLOCK → u1 x≈560 BASH + 하단 x≈452 좌향 BUILD → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 472, y: 136, tol: 6 }, dir: 1, label: 'u2 중앙 우측 해치 BLOCK' },
        { skill: 'bash', unit: 1, at: { x: 560, y: 218, tol: 8 }, dir: 1, wait: 60, label: 'u1 우측 경사로 뒤 암벽 BASH' },
        { skill: 'build', unit: 1, at: { x: 452, y: 290, tol: 6 }, dir: -1, wait: 140, label: 'u1 하단 셔틀 앞 좌향 BUILD' },
        { skill: 'drill', unit: 'blocker', at: { x: 472, y: 136, tol: 14 }, wait: 100, label: 'u2(BLOCK) 직접 DRILL → 셔틀 탑승!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (암벽 반사 및 추락)', plan: [] },
        { name: 'BASH만 열고 바로 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 472, y: 136, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 560, y: 218, tol: 8 }, dir: 1, wait: 60 },
          { skill: 'drill', unit: 'blocker', at: { x: 472, y: 136, tol: 14 }, wait: 60 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 8. VERTICAL TOWER ASCENT (a, b, c, d)
   * ========================================================================*/
  function buildVerticalTowerAscent(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // Fix: jumpPad moved left (`430, 286, power: 9.2`), landing `550..740, y=240`, upLeft slope `520..632, y=186..240` (`steel` under `350..520, y=186` + upper rockWall(430, 130)!) -> unique seq `climb > bash > build > bash`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 350, w: 692, h: 24 },
        { type: 'rockWall', x: 184, y: 294, w: 24, h: 56 },
        { type: 'steelPlatform', x: 184, y: 280, w: 24, h: 14 },
        { type: 'triangleSlope', x: 280, y: 296, w: 116, h: 54, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 396, y: 296, w: 290, h: 16 },
        { type: 'jumpPad', x: 636, y: 286, w: 40, h: 10, dir: 'up-left', power: 8.4 },
        { type: 'steelPlatform', x: 420, y: 236, w: 120, h: 16 },
        { type: 'triangleSlope', x: 320, y: 182, w: 100, h: 54, direction: 'upLeft', isSteel: true },
        { type: 'steelPlatform', x: 180, y: 182, w: 140, h: 16 },
        { type: 'rockWall', x: 250, y: 126, w: 22, h: 56 },
        { type: 'steelPlatform', x: 250, y: 36, w: 22, h: 90 },
        { type: 'steelPlatform', x: 48, y: 164, w: 96, h: 18 }
      ];
      return finalizeStage({
        family: 'vertical_tower_ascent',
        silhouette: 'UpRight Slope -> Pad Launch -> UpLeft Switchback + Summit BASH -> Left BUILD',
        name: 'SAWTOOTH ZIGZAG TOWER',
        spawnX: 90, spawnY: 328, gateX: 88, gateY: 140,
        skills: { climb: 1, bash: 2, build: 1 },
        mechanics: ['Bidirectional TriangleSlope Switchback', 'Summit Citadel Lock BASH', 'Leftward Apex BUILD'],
        desc: '우향 경사로와 좌상향 점프패드(x=636)로 2층에 오른 뒤 반대편 좌향 경사로(x=320)로 되돌아 오르는 지그재그 타워! 최상단 암벽(x=250)을 BASH로 뚫고 출구 앞 심연에 좌향 다리(BUILD)를 놓은 뒤 본대 벽을 BASH로 열어 함께 등정하세요!',
        shortcutHint: 'u1 CLIMB(x≈184) → 경사로+패드 → 최상단 x≈278 좌향 BASH → x≈186 BUILD → 본대 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 170, y: 350, tol: 12 }, dir: 1, label: 'u1 하단 격벽 CLIMB 선발 출발' },
          { skill: 'bash', unit: 1, at: { x: 278, y: 182, tol: 10 }, dir: -1, wait: 180, label: 'u1 좌향 경사로 등정 후 최상단 BASH' },
          { skill: 'build', unit: 1, at: { x: 186, y: 182, tol: 8 }, dir: -1, wait: 60, label: 'u1 최상단 좌향 BUILD 가교' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 178, y: 350, tol: 8 }, dir: 1, wait: 100, label: '완공 후 본대 BASH 전원 등반!' }
        ],
        trapTests: [
          { name: '다리 없이 본대 BASH 해방 (최상단 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 178, y: 350, tol: 8 }, dir: 1 }] },
          { name: '상단 BASH만 열고 BUILD 없이 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 170, y: 350, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 278, y: 182, tol: 10 }, dir: -1, wait: 180 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 178, y: 350, tol: 8 }, dir: 1, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: replace blocked `upLeft` with smooth `upRight` slope(400, 186) -> rock MINE(530, 156, NO steel below!) -> bash lock(600, 190) -> build(636, 246) -> gate(712, 202)! Unique seq: `block > mine > bash > build > drill`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 344, w: 92, h: 28 },
        { type: 'platform', x: 140, y: 344, w: 26, h: 8 },
        { type: 'steelPlatform', x: 140, y: 352, w: 172, h: 20 },
        { type: 'steelPlatform', x: 296, y: 266, w: 16, h: 82 },
        { type: 'steelPlatform', x: 196, y: 226, w: 12, h: 98 },
        { type: 'steelPlatform', x: 64, y: 274, w: 12, h: 70 },
        { type: 'movingPlatform', x: 210, y: 236, w: 84, h: 18, axis: 'vertical', range: 112, speed: 0.75, pauseTicks: 120, phase: 0.55, palette: 'cyan' },
        { type: 'steelPlatform', x: 296, y: 248, w: 104, h: 18 },
        { type: 'triangleSlope', x: 400, y: 192, w: 102, h: 56, direction: 'upRight', isSteel: true },
        { type: 'platform', x: 502, y: 192, w: 28, h: 16 },
        { type: 'rockWall', x: 530, y: 152, w: 46, h: 72 },
        { type: 'steelPlatform', x: 526, y: 260, w: 116, h: 18 },
        { type: 'rockWall', x: 600, y: 204, w: 22, h: 56 },
        { type: 'steelPlatform', x: 600, y: 36, w: 22, h: 168 },
        { type: 'steelPlatform', x: 686, y: 240, w: 54, h: 20 }
      ];
      return finalizeStage({
        family: 'vertical_tower_ascent',
        silhouette: 'Elevator Lift -> UpRight Slope -> Rock MINE -> Lock BASH + Cliff BUILD',
        name: 'ELEVATOR PAD CITADEL',
        spawnX: 98, spawnY: 322, gateX: 712, gateY: 216,
        skills: { block: 1, mine: 1, bash: 1, build: 1, drill: 1 },
        mechanics: ['Vertical Elevator + Slope Combo', 'Cliffside Bunker MINE', 'Lower Lock BASH + BUILD + DRILL'],
        desc: '하단 엘리베이터와 사선 경사로를 오르면 우측 암석 벙커가 나옵니다! u2가 x=152에서 BLOCK으로 대기하는 사이, u1이 리프트를 타고 올라가 암석을 우하향 MINE으로 뚫고 아래층 격벽(BASH)과 출구 다리(BUILD)까지 완성한 뒤 u2(BLOCK)를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈152 BLOCK → u1 리프트→경사로→x≈516 MINE → x≈594 BASH → x≈636 BUILD → u2 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 152, y: 344, tol: 6 }, dir: 1, label: 'u2 하단 해치 위 BLOCK' },
          { skill: 'mine', unit: 1, at: { x: 516, y: 192, tol: 10 }, dir: 1, wait: 180, label: 'u1 경사로 끝 암석 우하향 MINE' },
          { skill: 'bash', unit: 1, at: { x: 594, y: 260, tol: 8 }, dir: 1, wait: 40, label: 'u1 하단 출구 격벽 BASH' },
          { skill: 'build', unit: 1, at: { x: 636, y: 260, tol: 6 }, dir: 1, wait: 10, label: 'u1 출구 심연 BUILD 다리' },
          { skill: 'drill', unit: 'blocker', at: { x: 152, y: 344, tol: 14 }, wait: 120, label: 'u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 직행 (상단 심연 추락)', plan: [] },
          { name: 'BUILD 없이 DRILL 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 152, y: 344, tol: 6 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 516, y: 192, tol: 10 }, dir: 1, wait: 180 },
            { skill: 'bash', unit: 1, at: { x: 594, y: 260, tol: 8 }, dir: 1, wait: 40 },
            { skill: 'drill', unit: 'blocker', at: { x: 152, y: 344, tol: 14 }, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: extend `steelPlatform(214, 156, w: 238)` (`214..452`) continuously UNDER `rockWall(400..422)`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 348, w: 300, h: 24 },
        { type: 'rockWall', x: 138, y: 292, w: 22, h: 56 },
        { type: 'steelPlatform', x: 138, y: 278, w: 22, h: 14 },
        { type: 'jumpPad', x: 290, y: 338, w: 40, h: 10, dir: 'up-left', power: 9.2 },
        { type: 'steelPlatform', x: 96, y: 224, w: 128, h: 16 },
        { type: 'jumpPad', x: 106, y: 214, w: 38, h: 10, dir: 'up-right', power: 7.6 },
        { type: 'steelPlatform', x: 214, y: 156, w: 238, h: 16 },
        { type: 'rockWall', x: 400, y: 100, w: 22, h: 56 },
        { type: 'steelPlatform', x: 400, y: 36, w: 22, h: 64 },
        { type: 'platform', x: 452, y: 156, w: 26, h: 16 },
        { type: 'rockWall', x: 478, y: 114, w: 46, h: 68 },
        { type: 'steelPlatform', x: 474, y: 220, w: 118, h: 16 },
        { type: 'steelPlatform', x: 642, y: 200, w: 98, h: 20 }
      ];
      return finalizeStage({
        family: 'vertical_tower_ascent',
        silhouette: 'Switchback Dual JumpPad Ascent + Upper BASH + MINE & BUILD',
        name: 'SPRINGBOARD SPIRAL',
        spawnX: 88, spawnY: 326, gateX: 700, gateY: 176,
        skills: { climb: 1, bash: 2, mine: 1, build: 1 },
        mechanics: ['Alternating Left/Right JumpPad Ascent', 'Upper Divider BASH', 'Sky Bunker MINE + Gap BUILD'],
        desc: '좌우 교차 점프패드로 탑 꼭대기까지 올라가는 릴레이! u1이 먼저 CLIMB으로 출격해 2연속 패드 도약 후 상단 격벽(BASH) → 하늘 벙커(MINE) → 출구 다리(BUILD)까지 모두 개척한 뒤, 하단 본대 격벽을 BASH로 열어 전원 승천하세요!',
        shortcutHint: 'u1 CLIMB(x≈138) → 2연속 패드 → 상단 BASH(x≈394) → x≈464 MINE → x≈586 BUILD → 본대 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 126, y: 348, tol: 12 }, dir: 1, label: 'u1 하단 벽 CLIMB 단독 등반' },
          { skill: 'bash', unit: 1, at: { x: 394, y: 156, tol: 8 }, dir: 1, wait: 160, label: 'u1 최상단 도달 후 암벽 BASH' },
          { skill: 'mine', unit: 1, at: { x: 464, y: 156, tol: 10 }, dir: 1, wait: 20, label: 'u1 우측 하늘 벙커 우하향 MINE' },
          { skill: 'build', unit: 1, at: { x: 586, y: 220, tol: 4 }, dir: 1, wait: 60, label: 'u1 출구 심연 BUILD' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 132, y: 348, tol: 8 }, dir: 1, wait: 100, label: '본대 하단 격벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '상단 공사 전 본대 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 132, y: 348, tol: 8 }, dir: 1 }] },
          { name: 'MINE만 뚫고 BUILD 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 126, y: 348, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 394, y: 156, tol: 8 }, dir: 1, wait: 160 },
            { skill: 'mine', unit: 1, at: { x: 464, y: 156, tol: 10 }, dir: 1, wait: 20 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 132, y: 348, tol: 8 }, dir: 1, wait: 60 }
          ] }
        ]
      }, spec);
    }

    // 'd': Continuous floor `steelPlatform(416, 196, w: 176)` under `rockWall(500..524)` + dual chasm BUILD (`592..676` -> `676..740, y=166`) -> unique seq `block > bash > build > build > drill`!
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 340, w: 108, h: 32 },
      { type: 'platform', x: 156, y: 340, w: 26, h: 8 },
      { type: 'steelPlatform', x: 156, y: 348, w: 156, h: 24 },
      { type: 'steelPlatform', x: 296, y: 266, w: 16, h: 82 },
      { type: 'steelPlatform', x: 196, y: 226, w: 12, h: 98 },
      { type: 'steelPlatform', x: 64, y: 274, w: 12, h: 66 },
      { type: 'movingPlatform', x: 210, y: 236, w: 84, h: 18, axis: 'vertical', range: 112, speed: 0.75, pauseTicks: 120, phase: 0.55, palette: 'gold' },
      { type: 'steelPlatform', x: 296, y: 248, w: 214, h: 18 },
      { type: 'triangleSlope', x: 320, y: 196, w: 96, h: 52, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 416, y: 196, w: 176, h: 16 },
      { type: 'rockWall', x: 500, y: 140, w: 24, h: 56 },
      { type: 'steelPlatform', x: 500, y: 36, w: 24, h: 104 },
      { type: 'steelPlatform', x: 676, y: 166, w: 64, h: 20 }
    ];
    return finalizeStage({
      family: 'vertical_tower_ascent',
      silhouette: 'Vertical Elevator + Slope -> Upper BASH + 84px Dual Gap BUILD',
      name: 'SKY RAMP LIFT',
      spawnX: 110, spawnY: 318, gateX: 706, gateY: 142,
      skills: { block: 1, bash: 1, build: 2, drill: 1 },
      mechanics: ['Elevator-to-Slope Ascent', 'Upper Gate BASH Lock', '84px Dual-Span BUILD + DRILL Release'],
      desc: '수직 엘리베이터를 내리자마자 경사로와 84px 광폭 하늘 심연이 이어지는 탑! u2가 x=168에서 BLOCK으로 본대를 제어하는 동안, u1이 올라가 암벽(BASH)을 뚫고 2연속 계단(BUILD×2)으로 심연을 건넌 뒤 u2(BLOCK)를 DRILL로 해제하세요!',
      shortcutHint: 'u1 통과 후 u2 x≈168 BLOCK → u1 리프트→경사로→x≈494 BASH → x≈584 BUILD×2 → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 168, y: 340, tol: 6 }, dir: 1, label: 'u2 하단 해치 위 BLOCK' },
        { skill: 'bash', unit: 1, at: { x: 494, y: 196, tol: 8 }, dir: 1, wait: 180, label: 'u1 경사로 등반 후 상단 암벽 BASH' },
        { skill: 'build', unit: 1, at: { x: 584, y: 196, tol: 8 }, dir: 1, wait: 10, label: 'u1 최상단 심연 1차 BUILD' },
        { skill: 'build', unit: 1, at: { x: 630, y: 174, tol: 8 }, dir: 1, wait: 100, label: 'u1 최상단 심연 2차 BUILD 연결' },
        { skill: 'drill', unit: 'blocker', at: { x: 168, y: 340, tol: 14 }, wait: 140, label: 'u2(BLOCK) 직접 DRILL 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (최상단 심연 추락)', plan: [] },
        { name: 'BUILD 1회만으로 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 168, y: 340, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 494, y: 196, tol: 8 }, dir: 1, wait: 180 },
          { skill: 'build', unit: 1, at: { x: 584, y: 196, tol: 8 }, dir: 1, wait: 10 },
          { skill: 'drill', unit: 'blocker', at: { x: 168, y: 340, tol: 14 }, wait: 80 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 9. LOW CANNON CORRIDOR (a, b, c, d)
   * ========================================================================*/
  function buildLowCannonCorridor(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 320, w: 232, h: 24 },
        { type: 'rockWall', x: 160, y: 264, w: 22, h: 56 },
        { type: 'steelPlatform', x: 160, y: 250, w: 22, h: 14 },
        { type: 'steelPlatform', x: 196, y: 140, w: 310, h: 18 },
        { type: 'jumpPad', x: 226, y: 310, w: 42, h: 10, dir: 'up-right', power: 8.4 },
        { type: 'diagonalBeam', x: 320, y: 210, w: 196, h: 86, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 504, y: 300, w: 88, h: 20 },
        { type: 'steelPlatform', x: 642, y: 280, w: 98, h: 22 }
      ];
      return finalizeStage({
        family: 'low_cannon_corridor',
        silhouette: 'Low-Ceiling Pad Shot -> Mid-Air DiagonalBeam Catch -> Chasm BUILD',
        name: 'LOW CANNON BEAM',
        spawnX: 90, spawnY: 298, gateX: 696, gateY: 256,
        skills: { climb: 1, build: 1, bash: 1 },
        mechanics: ['Low-Ceiling Ballistic Cannon Arc', 'Beam-Caught Cannon Trajectory', 'Landing Edge BUILD'],
        desc: '천장이 낮은 회랑(y=140) 아래로 점프패드 포탄처럼 날아가는 스테이지! 사선 빔 아래로 떨어지면 출구 앞 심연(x=592)에 가로막힙니다. 선발대 u1을 CLIMB으로 먼저 쏘아 보내 다리(BUILD)를 놓은 뒤 본대의 벽을 BASH로 열어 전원 사출하세요!',
        shortcutHint: 'u1 CLIMB(x≈160) → 저공 포격·빔 착지 → x≈586 BUILD → 본대 x≈160 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 148, y: 320, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 사출' },
          { skill: 'build', unit: 1, at: { x: 586, y: 300, tol: 4 }, dir: 1, wait: 160, label: 'u1 빔 착지 후 출구 심연 BUILD' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 154, y: 320, tol: 8 }, dir: 1, wait: 100, label: '본대 격벽 BASH 전원 포격!' }
        ],
        trapTests: [
          { name: 'BUILD 없이 본대 사출 (심연 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 154, y: 320, tol: 8 }, dir: 1 }] },
          { name: 'CLIMB 후 BUILD 전 본대 조기 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 148, y: 320, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 154, y: 320, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: extend catch floor left to `x: 496, w: 244, y: 268` so BOTH u1 and crowd drop cleanly onto `496..740` out of the `rockWall(500..546)` tunnel!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 292, w: 112, h: 24 },
        { type: 'platform', x: 160, y: 292, w: 26, h: 8 },
        { type: 'steelPlatform', x: 160, y: 300, w: 106, h: 16 },
        { type: 'steelPlatform', x: 48, y: 126, w: 460, h: 18 },
        { type: 'jumpPad', x: 220, y: 290, w: 40, h: 10, dir: 'up-right', power: 8.8 },
        { type: 'steelPlatform', x: 340, y: 210, w: 132, h: 18 },
        { type: 'platform', x: 472, y: 210, w: 28, h: 18 },
        { type: 'rockWall', x: 500, y: 166, w: 46, h: 80 },
        { type: 'steelPlatform', x: 538, y: 36, w: 16, h: 148 },
        { type: 'steelPlatform', x: 496, y: 268, w: 244, h: 22 }
      ];
      return finalizeStage({
        family: 'low_cannon_corridor',
        silhouette: 'Cannon Shot onto Sealed Rock Bunker -> Diagonal MINE Escape + DRILL Release',
        name: 'BUNKER CANNON DRILL',
        spawnX: 92, spawnY: 270, gateX: 696, gateY: 244,
        skills: { block: 1, mine: 1, drill: 1 },
        mechanics: ['Cannon-to-Bunker Infiltration', 'Bunker Underpass MINE', 'Pedestal DRILL Release'],
        desc: '대포 점프패드로 날아가 착지한 고지대는 거대한 암석 벙커로 가로막혀 있습니다! u2가 x=172 해치 위에서 BLOCK으로 버티는 동안, u1이 혼자 날아가 암석 벙커를 우하향 MINE으로 관통해 출구 층으로 내린 뒤 u2(BLOCK)를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈172 BLOCK → u1 포격 착지 후 x≈486 우하향 MINE → u2(BLOCK) 직접 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 172, y: 292, tol: 6 }, dir: 1, label: 'u2 발사대 해치 위 BLOCK' },
          { skill: 'mine', unit: 1, at: { x: 486, y: 210, tol: 10 }, dir: 1, wait: 40, label: 'u1 고지대 암석 벙커 우하향 MINE' },
          { skill: 'drill', unit: 'blocker', at: { x: 172, y: 292, tol: 14 }, wait: 140, label: '개통 후 u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 발사 (벙커 앞 갇힘)', plan: [] },
          { name: 'MINE 완료 전 성급한 DRILL 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 172, y: 292, tol: 6 }, dir: 1 },
            { skill: 'drill', unit: 'blocker', at: { x: 172, y: 292, tol: 14 }, wait: 40 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 320, w: 204, h: 24 },
        { type: 'rockWall', x: 144, y: 264, w: 22, h: 56 },
        { type: 'steelPlatform', x: 144, y: 250, w: 22, h: 14 },
        { type: 'steelPlatform', x: 180, y: 110, w: 450, h: 18 },
        { type: 'jumpPad', x: 208, y: 310, w: 38, h: 10, dir: 'up-right', power: 8.2 },
        { type: 'steelPlatform', x: 340, y: 256, w: 100, h: 18 },
        { type: 'jumpPad', x: 392, y: 246, w: 38, h: 10, dir: 'up-right', power: 8.0 },
        { type: 'steelPlatform', x: 500, y: 200, w: 72, h: 18 },
        { type: 'platform', x: 572, y: 200, w: 28, h: 18 },
        { type: 'rockWall', x: 600, y: 164, w: 46, h: 72 },
        { type: 'steelPlatform', x: 640, y: 36, w: 14, h: 146 },
        { type: 'steelPlatform', x: 620, y: 274, w: 120, h: 20 }
      ];
      return finalizeStage({
        family: 'low_cannon_corridor',
        silhouette: 'Twin Serial Cannon Jumps -> Elevated Rock MINE Exit',
        name: 'TWIN RICOCHET VAULT',
        spawnX: 88, spawnY: 298, gateX: 700, gateY: 250,
        skills: { climb: 1, mine: 1, bash: 1 },
        mechanics: ['Serial Dual JumpPad Vault', 'High Vault MINE Breach', 'Zero-Build Cannon Relay'],
        desc: 'BUILD 없이 2연속 점프패드로 회랑 천장 아래를 횡단하는 퍼즐! 2번째 점프 후 밟은 단상 앞을 암석 금고가 막고 있습니다. u1이 CLIMB으로 혼자 발사돼 금고 벽(x=586)을 우하향 MINE으로 뚫은 뒤 본대를 BASH로 사출하세요!',
        shortcutHint: 'u1 CLIMB(x≈144) → 2단 패드 비행 → x≈586 우하향 MINE → 본대 x≈144 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 134, y: 320, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 발사' },
          { skill: 'mine', unit: 1, at: { x: 586, y: 200, tol: 12 }, dir: 1, wait: 120, label: 'u1 2단 도약 후 암석 금고 MINE' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 138, y: 320, tol: 8 }, dir: 1, wait: 120, label: '개통 후 본대 BASH 연속 발사!' }
        ],
        trapTests: [
          { name: '금고 개통 전 본대 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 138, y: 320, tol: 8 }, dir: 1 }] },
          { name: 'CLIMB 후 MINE 미개통 상태에서 BASH', plan: [
            { skill: 'climb', unit: 1, at: { x: 134, y: 320, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 138, y: 320, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    // 'd': Continuous floor `steelPlatform(440, 224, w:100)` under `rockWall(500..524)` + far lock `rockWall(616, 148)` on `steelPlatform(572, 204, w:168)` -> unique seq `block > bash > build > bash > drill`!
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 288, w: 100, h: 24 },
      { type: 'platform', x: 148, y: 288, w: 26, h: 8 },
      { type: 'steelPlatform', x: 148, y: 296, w: 98, h: 16 },
      { type: 'steelPlatform', x: 48, y: 96, w: 420, h: 18 },
      { type: 'jumpPad', x: 204, y: 286, w: 38, h: 10, dir: 'up-right', power: 8.2 },
      { type: 'steelPlatform', x: 312, y: 284, w: 128, h: 16 },
      { type: 'triangleSlope', x: 332, y: 224, w: 108, h: 60, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 440, y: 224, w: 100, h: 18 },
      { type: 'rockWall', x: 500, y: 168, w: 24, h: 56 },
      { type: 'steelPlatform', x: 500, y: 36, w: 24, h: 132 },
      { type: 'steelPlatform', x: 572, y: 204, w: 168, h: 20 },
      { type: 'rockWall', x: 616, y: 148, w: 22, h: 56 },
      { type: 'steelPlatform', x: 616, y: 36, w: 22, h: 112 }
    ];
    return finalizeStage({
      family: 'low_cannon_corridor',
      silhouette: 'Cannon Launch onto TriangleSlope + Dual Rock Locks + Chasm BUILD',
      name: 'WEDGE CANNON SHOT',
      spawnX: 90, spawnY: 266, gateX: 696, gateY: 180,
      skills: { block: 1, bash: 2, build: 1, drill: 1 },
      mechanics: ['Cannon-to-TriangleSlope Landing', 'Twin Lock BASH Clearance', 'Cliff Edge BUILD + DRILL'],
      desc: '점프패드 포격의 착지점이 상향 삼각 경사로(x=332)로 이어집니다! u2가 x=160에서 BLOCK으로 대기하는 동안, u1이 경사로 뒤 암벽(BASH1), 출구 낭떠러지 다리(BUILD), 그리고 건너편 2차 격벽(BASH2)까지 모두 연 뒤 u2를 DRILL로 풀어주세요!',
      shortcutHint: 'u1 통과 후 u2 x≈160 BLOCK → u1 포격+경사로 → x≈494 BASH → x≈532 BUILD → x≈610 BASH → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 160, y: 288, tol: 6 }, dir: 1, label: 'u2 발사대 앞 해치 BLOCK' },
        { skill: 'bash', unit: 1, at: { x: 494, y: 224, tol: 8 }, dir: 1, wait: 100, label: 'u1 경사로 끝 1차 암벽 BASH' },
        { skill: 'build', unit: 1, at: { x: 532, y: 224, tol: 6 }, dir: 1, wait: 10, label: 'u1 낭떠러지 BUILD 다리 가설' },
        { skill: 'bash', unit: 1, at: { x: 610, y: 204, tol: 8 }, dir: 1, wait: 80, label: 'u1 건너편 2차 암벽 BASH' },
        { skill: 'drill', unit: 'blocker', at: { x: 160, y: 288, tol: 14 }, wait: 100, label: '완공 후 u2(BLOCK) DRILL 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (출구 심연 추락)', plan: [] },
        { name: 'BUILD 없이 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 160, y: 288, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 494, y: 224, tol: 8 }, dir: 1, wait: 100 },
          { skill: 'drill', unit: 'blocker', at: { x: 160, y: 288, tol: 14 }, wait: 40 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 10. SWISS CHEESE MONOLITH (a, b, c, d)
   * ========================================================================*/
  function buildSwissCheeseMonolith(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 124, w: 80, h: 16 },
        { type: 'platform', x: 128, y: 124, w: 26, h: 8 },
        { type: 'steelPlatform', x: 128, y: 132, w: 72, h: 14 },
        { type: 'steelPlatform', x: 150, y: 186, w: 58, h: 14 },
        { type: 'platform', x: 208, y: 186, w: 28, h: 14 },
        { type: 'rockWall', x: 236, y: 156, w: 46, h: 72 },
        { type: 'steelPlatform', x: 274, y: 256, w: 78, h: 14 },
        { type: 'platform', x: 352, y: 256, w: 28, h: 14 },
        { type: 'rockWall', x: 380, y: 226, w: 46, h: 72 },
        { type: 'steelPlatform', x: 416, y: 326, w: 104, h: 18 },
        { type: 'steelPlatform', x: 572, y: 306, w: 168, h: 20 }
      ];
      return finalizeStage({
        family: 'swiss_cheese_monolith',
        silhouette: '2-Stage Terraced Rock Monolith Carved by Twin MINEs',
        name: 'TWIN HONEYCOMB CARVER',
        spawnX: 88, spawnY: 102, gateX: 696, gateY: 282,
        skills: { block: 1, mine: 2, build: 1, drill: 1 },
        mechanics: ['Serial Dual Monolith MINE', 'Terrace Chasm BUILD', 'Hatch Blocker DRILL'],
        desc: '2개의 거대 암석 덩어리가 계단식으로 뻗어 있는 모노리스! u2가 상단 해치(x=140) 위에서 BLOCK으로 본대를 제어하는 동안, 선발대 u1이 1·2차 암석 덩어리를 연속 대각선 MINE으로 뚫고 출구 다리(BUILD)까지 놓은 뒤 u2를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈140 BLOCK → u1 x≈222 MINE1 → x≈366 MINE2 → x≈512 BUILD → u2 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 140, y: 124, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK 홀드' },
          { skill: 'mine', unit: 1, at: { x: 222, y: 186, tol: 10 }, dir: 1, wait: 10, label: 'u1 1차 치즈 암석 우하향 MINE' },
          { skill: 'mine', unit: 1, at: { x: 366, y: 256, tol: 10 }, dir: 1, wait: 80, label: 'u1 2차 치즈 암석 우하향 MINE' },
          { skill: 'build', unit: 1, at: { x: 512, y: 326, tol: 4 }, dir: 1, wait: 80, label: 'u1 출구 심연 BUILD 다리' },
          { skill: 'drill', unit: 'blocker', at: { x: 140, y: 124, tol: 14 }, wait: 120, label: 'u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 진행 (1차 암벽 앞 정체)', plan: [] },
          { name: 'MINE 1·2만 뚫고 BUILD 없이 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 140, y: 124, tol: 6 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 222, y: 186, tol: 10 }, dir: 1, wait: 10 },
            { skill: 'mine', unit: 1, at: { x: 366, y: 256, tol: 10 }, dir: 1, wait: 80 },
            { skill: 'drill', unit: 'blocker', at: { x: 140, y: 124, tol: 14 }, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: shift vault roof & lower cavity right (`330..420`) so pad 1(`power: 7.4`) lands dead-center on `330..362, y=194` instead of jumping onto `390`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 336, w: 262, h: 36 },
        { type: 'rockWall', x: 196, y: 280, w: 24, h: 56 },
        { type: 'steelPlatform', x: 196, y: 264, w: 24, h: 16 },
        { type: 'steelPlatform', x: 220, y: 266, w: 34, h: 14 },
        { type: 'jumpPad', x: 222, y: 256, w: 30, h: 10, dir: 'up-right', power: 7.8 },
        { type: 'steelPlatform', x: 330, y: 180, w: 32, h: 16 },
        { type: 'rockWall', x: 362, y: 180, w: 32, h: 32 },
        { type: 'steelPlatform', x: 394, y: 180, w: 26, h: 16 },
        { type: 'steelPlatform', x: 344, y: 256, w: 48, h: 16 },
        { type: 'platform', x: 392, y: 256, w: 28, h: 16 },
        { type: 'rockWall', x: 420, y: 224, w: 46, h: 72 },
        { type: 'steelPlatform', x: 458, y: 36, w: 16, h: 196 },
        { type: 'jumpPad', x: 256, y: 326, w: 36, h: 10, dir: 'up-right', power: 7.6 },
        { type: 'steelPlatform', x: 388, y: 314, w: 352, h: 24 }
      ];
      return finalizeStage({
        family: 'swiss_cheese_monolith',
        silhouette: 'Upper Vault DRILL Entry -> Cavity MINE Breakout -> Pad-Assisted Crowd BASH',
        name: 'DRILL-TO-MINE FOUNDRY',
        spawnX: 90, spawnY: 314, gateX: 696, gateY: 290,
        skills: { climb: 1, drill: 1, mine: 1, bash: 1 },
        mechanics: ['Vertical Roof DRILL Insertion', 'Internal Monolith MINE Breakout', 'Zero-Build JumpPad + BASH Rescue'],
        desc: 'BUILD와 BLOCK이 하나도 없는 순수 굴착(DRILL+MINE) 스테이지! u1이 격벽을 CLIMB해 중간 발판 점프패드로 금고 지붕 위(x=378)에 올라 DRILL로 수직 천공한 뒤, 내부 암벽을 우하향 MINE으로 뚫고 나오세요. 이후 본대 벽을 BASH하면 본대가 하단 점프패드로 내부 공동에 진입해 곧장 탈출합니다!',
        shortcutHint: 'u1 CLIMB(x≈196) → 패드 도약 → 지붕 x≈378 DRILL → 내부 x≈406 MINE → 본대 x≈196 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 184, y: 336, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 상층 진입' },
          { skill: 'drill', unit: 1, at: { x: 378, y: 180, tol: 12 }, dir: 1, wait: 100, label: 'u1 금고 천장 수직 DRILL 관통' },
          { skill: 'mine', unit: 1, at: { x: 406, y: 256, tol: 10 }, dir: 1, wait: 40, label: 'u1 내부 암석 우하향 MINE 돌파' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 190, y: 336, tol: 8 }, dir: 1, wait: 120, label: '개통 후 본대 BASH → 패드로 금고 통과!' }
        ],
        trapTests: [
          { name: '금고 개통 없이 본대 BASH 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 190, y: 336, tol: 8 }, dir: 1 }] },
          { name: 'DRILL 후 MINE 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 184, y: 336, tol: 12 }, dir: 1 },
            { skill: 'drill', unit: 1, at: { x: 378, y: 180, tol: 12 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 190, y: 336, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: continuous `steelPlatform(268, 306, w: 252)` (`268..520`) UNDER `rockWall(436..460)`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 236, w: 170, h: 16 },
        { type: 'rockWall', x: 180, y: 180, w: 24, h: 56 },
        { type: 'steelPlatform', x: 180, y: 166, w: 24, h: 14 },
        { type: 'platform', x: 218, y: 236, w: 22, h: 14 },
        { type: 'rockWall', x: 240, y: 206, w: 44, h: 72 },
        { type: 'steelPlatform', x: 204, y: 306, w: 316, h: 18 },
        { type: 'rockWall', x: 436, y: 248, w: 24, h: 58 },
        { type: 'steelPlatform', x: 436, y: 36, w: 24, h: 212 },
        { type: 'steelPlatform', x: 572, y: 286, w: 168, h: 20 }
      ];
      return finalizeStage({
        family: 'swiss_cheese_monolith',
        silhouette: 'Monolith Cheese Carve + Mid-Basin BASH + Final Gap BUILD',
        name: 'CHEESE VAULT BREACH',
        spawnX: 90, spawnY: 214, gateX: 696, gateY: 262,
        skills: { climb: 1, mine: 1, bash: 2, build: 1 },
        mechanics: ['Rock Cheese Block MINE', 'Interior Chamber BASH', 'Cliff Edge BUILD + Hold Release'],
        desc: '격벽(x=180) 너머에 곧바로 거대한 암석 덩어리가 버티고 있습니다! u1이 CLIMB으로 혼자 넘어가 암석 치즈를 우하향 MINE으로 뚫고 하층 격벽(BASH)과 출구 다리(BUILD)까지 완성한 뒤 본대 격벽(x=180)을 BASH로 열어주세요!',
        shortcutHint: 'u1 CLIMB(x≈180) → x≈228 MINE → 하층 x≈430 BASH → x≈514 BUILD → 본대 x≈180 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 168, y: 236, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 출격' },
          { skill: 'mine', unit: 1, at: { x: 228, y: 236, tol: 6 }, dir: 1, wait: 40, label: 'u1 암석 치즈 블록 우하향 MINE' },
          { skill: 'bash', unit: 1, at: { x: 430, y: 306, tol: 8 }, dir: 1, wait: 80, label: 'u1 하층 격벽 BASH' },
          { skill: 'build', unit: 1, at: { x: 514, y: 306, tol: 6 }, dir: 1, wait: 40, label: 'u1 출구 심연 BUILD' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 174, y: 236, tol: 8 }, dir: 1, wait: 100, label: '본대 격벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '공사 전 본대 즉시 해방 (암석에 막힘)', plan: [{ skill: 'bash', unit: 1, at: { x: 174, y: 236, tol: 8 }, dir: 1 }] },
          { name: 'MINE과 BASH만 열고 BUILD 없이 해제', plan: [
            { skill: 'climb', unit: 1, at: { x: 168, y: 236, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 228, y: 236, tol: 6 }, dir: 1, wait: 40 },
            { skill: 'bash', unit: 1, at: { x: 430, y: 306, tol: 8 }, dir: 1, wait: 80 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 174, y: 236, tol: 8 }, dir: 1, wait: 60 }
          ] }
        ]
      }, spec);
    }

    // 'd' (PASSED!)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 126, w: 96, h: 16 },
      { type: 'platform', x: 144, y: 126, w: 26, h: 8 },
      { type: 'steelPlatform', x: 144, y: 134, w: 60, h: 14 },
      { type: 'steelPlatform', x: 186, y: 178, w: 54, h: 14 },
      { type: 'triangleSlope', x: 240, y: 126, w: 104, h: 52, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 344, y: 126, w: 16, h: 16 },
      { type: 'platform', x: 360, y: 126, w: 30, h: 16 },
      { type: 'rockWall', x: 390, y: 104, w: 46, h: 72 },
      { type: 'steelPlatform', x: 428, y: 36, w: 14, h: 82 },
      { type: 'diagonalBeam', x: 434, y: 198, w: 120, h: 64, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 544, y: 282, w: 76, h: 18 },
      { type: 'rockWall', x: 600, y: 226, w: 20, h: 56 },
      { type: 'steelPlatform', x: 600, y: 36, w: 20, h: 190 },
      { type: 'steelPlatform', x: 620, y: 282, w: 120, h: 20 }
    ];
    return finalizeStage({
      family: 'swiss_cheese_monolith',
      silhouette: 'Slope Ascent -> Roof Monolith MINE -> DiagonalBeam -> Gate BASH',
      name: 'WEDGE MONOLITH SLIDE',
      spawnX: 90, spawnY: 104, gateX: 696, gateY: 258,
      skills: { block: 1, mine: 1, bash: 1, drill: 1 },
      mechanics: ['TriangleSlope-to-Monolith Roof', 'Diagonal MINE to Beam Slide', 'Final Gate BASH + DRILL'],
      desc: '경사로(x=240)를 올라 도달한 모노리스 옥상에서 암석 덩어리를 우하향 MINE으로 뚫으면 사선 빔 위로 떨어집니다! u2가 x=156 해치 위에서 BLOCK으로 본대를 제어하는 동안, u1이 혼자 옥상을 파고 사선 빔 끝 암벽(x=600)을 BASH한 뒤 u2를 DRILL로 해제하세요!',
      shortcutHint: 'u1 통과 후 u2 x≈156 BLOCK → u1 경사로→x≈376 MINE → 빔 끝 x≈594 BASH → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 156, y: 126, tol: 6 }, dir: 1, label: 'u2 상단 해치 위 BLOCK' },
        { skill: 'mine', unit: 1, at: { x: 376, y: 126, tol: 10 }, dir: 1, wait: 40, label: 'u1 경사로 등정 후 모노리스 우하향 MINE' },
        { skill: 'bash', unit: 1, at: { x: 594, y: 282, tol: 8 }, dir: 1, wait: 100, label: 'u1 빔 착지 후 출구 격벽 BASH' },
        { skill: 'drill', unit: 'blocker', at: { x: 156, y: 126, tol: 14 }, wait: 100, label: '개통 후 u2(BLOCK) 직접 DRILL 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (암석 앞 정체)', plan: [] },
        { name: 'MINE만 뚫고 BASH 전 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 156, y: 126, tol: 6 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 376, y: 126, tol: 10 }, dir: 1, wait: 40 },
          { skill: 'drill', unit: 'blocker', at: { x: 156, y: 126, tol: 14 }, wait: 80 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 11. TRIANGLE WEDGE CITADEL (a, b, c, d) — ALL 4 showcase triangleSlope!
   * ========================================================================*/
  function buildTriangleWedgeCitadel(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 318, w: 192, h: 24 },
        { type: 'rockWall', x: 168, y: 262, w: 22, h: 56 },
        { type: 'steelPlatform', x: 168, y: 248, w: 22, h: 14 },
        { type: 'triangleSlope', x: 240, y: 256, w: 112, h: 62, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 352, y: 256, w: 92, h: 18 },
        { type: 'triangleSlope', x: 444, y: 194, w: 112, h: 62, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 556, y: 194, w: 46, h: 16 },
        { type: 'steelPlatform', x: 648, y: 174, w: 92, h: 20 }
      ];
      return finalizeStage({
        family: 'triangle_wedge_citadel',
        silhouette: 'Dual Stepped UpRight Wedge Ascent + Summit Gap BUILD',
        name: 'SAWTOOTH WEDGE CITADEL',
        spawnX: 90, spawnY: 296, gateX: 700, gateY: 150,
        skills: { climb: 1, build: 1, bash: 1 },
        mechanics: ['Stepped TriangleSlope Ascent', 'Summit Abyss BUILD', 'Hold Wall BASH'],
        desc: '2개의 거대한 강철 쐐기 경사로(x=240, x=444)가 계단처럼 이어진 성채! 꼭대기 쐐기 끝이 출구 앞에서 끊어져 있습니다. 선발대 u1을 CLIMB으로 먼저 보내 꼭대기 다리(BUILD)를 세운 뒤 본대 벽을 BASH로 열어 함께 오르세요!',
        shortcutHint: 'u1 CLIMB(x≈168) → 2단 쐐기 등반 → x≈596 BUILD → 본대 x≈168 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 156, y: 318, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 출격' },
          { skill: 'build', unit: 1, at: { x: 596, y: 194, tol: 4 }, dir: 1, wait: 220, label: 'u1 꼭대기 쐐기 끝 BUILD 다리' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 162, y: 318, tol: 8 }, dir: 1, wait: 100, label: '다리 완공 후 본대 BASH 등반!' }
        ],
        trapTests: [
          { name: '다리 없이 본대 즉시 해방 (꼭대기 심연 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 162, y: 318, tol: 8 }, dir: 1 }] },
          { name: 'CLIMB 후 BUILD 미완공 상태에서 BASH', plan: [
            { skill: 'climb', unit: 1, at: { x: 156, y: 318, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 162, y: 318, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: mine RIGHT (`dir:1`) from `platform(320, 206, w:26)` through `rockWall(346, 206, w:46, h:64)` onto `380..740, y=316`, bash(520), free u2(156,268) via direct `build` on `blocker` (`block > mine > bash > build`)!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 268, w: 180, h: 16 },
        { type: 'triangleSlope', x: 224, y: 206, w: 96, h: 62, direction: 'upRight', isSteel: true },
        { type: 'platform', x: 320, y: 206, w: 26, h: 16 },
        { type: 'rockWall', x: 346, y: 206, w: 46, h: 64 },
        { type: 'steelPlatform', x: 380, y: 316, w: 360, h: 22 },
        { type: 'rockWall', x: 520, y: 260, w: 24, h: 56 },
        { type: 'steelPlatform', x: 520, y: 36, w: 24, h: 224 }
      ];
      return finalizeStage({
        family: 'triangle_wedge_citadel',
        silhouette: 'UpRight Wedge Summit -> Bunker Core MINE -> Vault BASH + Blocker BUILD',
        name: 'CARVE THE WEDGE',
        spawnX: 90, spawnY: 246, gateX: 696, gateY: 292,
        skills: { block: 1, mine: 1, bash: 1, build: 1 },
        mechanics: ['Wedge-Top Bunker MINE', 'Hidden Lower Vault Access', 'Vault BASH + Direct BUILD Free'],
        desc: '상향 쐐기 경사로(x=224) 꼭대기 암석 지붕 아래에 비밀 지하 금고가 숨어 있습니다! u2가 x=156에서 BLOCK으로 본대를 제어하는 동안, u1이 경사로를 올라 지붕을 우하향 MINE으로 뚫고 지하 금고 문(x=520)까지 BASH한 뒤 u2(BLOCK)에게 직접 BUILD를 걸어 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈156 BLOCK → u1 경사로→x≈334 MINE → 지하 x≈514 BASH → u2(BLOCK) BUILD',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 156, y: 268, tol: 6 }, dir: 1, label: 'u2 해치 위 BLOCK 홀드' },
          { skill: 'mine', unit: 1, at: { x: 334, y: 206, tol: 10 }, dir: 1, wait: 60, label: 'u1 경사로 꼭대기 암석 우하향 MINE' },
          { skill: 'bash', unit: 1, at: { x: 514, y: 316, tol: 8 }, dir: 1, wait: 100, label: 'u1 금고 하단 격벽 BASH' },
          { skill: 'build', unit: 'blocker', at: { x: 156, y: 268, tol: 14 }, wait: 100, label: '개통 후 u2(BLOCK) 직접 BUILD 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 진행 (꼭대기 앞 정체)', plan: [] },
          { name: 'MINE 후 BASH 없이 BUILD 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 156, y: 268, tol: 6 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 334, y: 206, tol: 10 }, dir: 1, wait: 60 },
            { skill: 'build', unit: 'blocker', at: { x: 156, y: 268, tol: 14 }, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: landing sky deck at `y=194` (`414..486` steel + `486..516` platform + `rockWall(516, 162, w:46, h:72)`) -> drops onto rock plug `rockWall(580, 254, w:32, h:36)` to `drill` down to `steelPlatform(550, 314, w:190)` -> unique seq `climb > mine > drill > bash`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 332, w: 192, h: 26 },
        { type: 'rockWall', x: 164, y: 276, w: 22, h: 56 },
        { type: 'steelPlatform', x: 164, y: 262, w: 22, h: 14 },
        { type: 'triangleSlope', x: 240, y: 270, w: 104, h: 62, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 344, y: 270, w: 68, h: 16 },
        { type: 'jumpPad', x: 366, y: 260, w: 38, h: 10, dir: 'up-right', power: 7.4 },
        { type: 'steelPlatform', x: 424, y: 210, w: 100, h: 16 },
        { type: 'platform', x: 524, y: 210, w: 30, h: 16 },
        { type: 'rockWall', x: 554, y: 178, w: 46, h: 72 },
        { type: 'steelPlatform', x: 554, y: 36, w: 46, h: 142 },
        { type: 'steelPlatform', x: 520, y: 268, w: 92, h: 16 },
        { type: 'rockWall', x: 612, y: 268, w: 32, h: 28 },
        { type: 'steelPlatform', x: 644, y: 268, w: 24, h: 16 },
        { type: 'steelPlatform', x: 652, y: 178, w: 16, h: 106 },
        { type: 'steelPlatform', x: 550, y: 326, w: 190, h: 20 }
      ];
      return finalizeStage({
        family: 'triangle_wedge_citadel',
        silhouette: 'Slope-to-JumpPad Launch -> Sky MINE -> Plug DRILL -> Crowd BASH',
        name: 'WEDGE CATAPULT VAULT',
        spawnX: 90, spawnY: 310, gateX: 696, gateY: 302,
        skills: { climb: 1, mine: 1, drill: 1, bash: 1 },
        mechanics: ['Slope-Boosted JumpPad Takeoff', 'Sky Monolith MINE', 'Hatch Plug DRILL + BASH'],
        desc: '경사로(x=240) 정상의 점프패드로 하늘 섬에 도약한 뒤, 벙커를 대각선 MINE으로 뚫고 아래층 암석 해치(x=628)를 DRILL로 수직 천공해 출구로 내려가세요. 이후 하단 본대 벽을 BASH로 열어 전원 승천하세요!',
        shortcutHint: 'u1 CLIMB(x≈164) → 경사로+패드 → x≈538 우하향 MINE → x≈628 DRILL → 본대 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 152, y: 332, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 도약' },
          { skill: 'mine', unit: 1, at: { x: 538, y: 210, tol: 10 }, dir: 1, wait: 100, label: 'u1 하늘 섬 암벽 우하향 MINE' },
          { skill: 'drill', unit: 1, at: { x: 628, y: 268, tol: 10 }, dir: 1, wait: 60, label: 'u1 아래층 암석 해치 수직 DRILL' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 158, y: 332, tol: 8 }, dir: 1, wait: 100, label: '본대 격벽 BASH 전원 도약!' }
        ],
        trapTests: [
          { name: '선발 공사 전 본대 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 158, y: 332, tol: 8 }, dir: 1 }] },
          { name: 'MINE만 뚫고 DRILL 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 152, y: 332, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 538, y: 210, tol: 10 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 158, y: 332, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    // 'd': Left pen bumper `x: 64` + wider shuttle `w: 166, range: 54, pauseTicks: 200` + wider 82px final chasm `608..690` -> dual BUILD (`block > mine > build > build > drill`)!
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 258, w: 80, h: 16 },
      { type: 'steelPlatform', x: 64, y: 200, w: 12, h: 58 },
      { type: 'platform', x: 128, y: 258, w: 26, h: 8 },
      { type: 'steelPlatform', x: 128, y: 266, w: 72, h: 12 },
      { type: 'movingPlatform', x: 144, y: 274, w: 166, h: 18, axis: 'horizontal', range: 54, speed: 0.85, pauseTicks: 200, phase: 0.0, palette: 'purple' },
      { type: 'steelPlatform', x: 340, y: 276, w: 40, h: 18 },
      { type: 'triangleSlope', x: 380, y: 222, w: 96, h: 54, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 476, y: 222, w: 16, h: 16 },
      { type: 'platform', x: 492, y: 222, w: 28, h: 16 },
      { type: 'rockWall', x: 520, y: 192, w: 46, h: 72 },
      { type: 'steelPlatform', x: 558, y: 36, w: 14, h: 168 },
      { type: 'steelPlatform', x: 556, y: 292, w: 52, h: 16 },
      { type: 'steelPlatform', x: 690, y: 260, w: 50, h: 20 }
    ];
    return finalizeStage({
      family: 'triangle_wedge_citadel',
      silhouette: 'Shuttle Ferry -> UpRight Slope -> Citadel MINE -> 82px Dual Gap BUILD',
      name: 'SHUTTLE WEDGE CITADEL',
      spawnX: 92, spawnY: 236, gateX: 714, gateY: 236,
      spawnRate: 14,
      skills: { block: 1, mine: 1, build: 2, drill: 1 },
      mechanics: ['Shuttle-to-Slope Transfer', 'Citadel Rock MINE', '82px Dual BUILD Bridge + DRILL'],
      desc: '수평 셔틀을 건너 상향 삼각 경사로(x=380)를 오르면 성채 암벽과 82px 광폭 심연이 기다리고 있습니다! u2가 좌측 해치(x=140) 위에서 BLOCK으로 본대를 제어하는 동안, u1이 혼자 건너가 성채 암벽(MINE)과 2연속 출구 계단(BUILD×2)을 완성한 뒤 u2(BLOCK)를 DRILL로 해제하세요!',
      shortcutHint: 'u1 통과 후 u2 x≈140 BLOCK → u1 셔틀·경사로 → x≈506 MINE → x≈600 BUILD×2 → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 140, y: 258, tol: 6 }, dir: 1, label: 'u2 좌측 해치 BLOCK' },
        { skill: 'mine', unit: 1, at: { x: 506, y: 222, tol: 10 }, dir: 1, wait: 40, label: 'u1 경사로 끝 암벽 우하향 MINE' },
        { skill: 'build', unit: 1, at: { x: 600, y: 292, tol: 6 }, dir: 1, wait: 80, label: 'u1 심연 1차 BUILD' },
        { skill: 'build', unit: 1, at: { x: 646, y: 270, tol: 8 }, dir: 1, wait: 100, label: 'u1 심연 2차 BUILD 연결' },
        { skill: 'drill', unit: 'blocker', at: { x: 140, y: 258, tol: 14 }, wait: 320, label: 'u2(BLOCK) 직접 DRILL 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (출구 심연 추락)', plan: [] },
        { name: 'MINE 후 BUILD 1회만으로 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 140, y: 258, tol: 6 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 506, y: 222, tol: 10 }, dir: 1, wait: 40 },
          { skill: 'build', unit: 1, at: { x: 600, y: 292, tol: 6 }, dir: 1, wait: 80 },
          { skill: 'drill', unit: 'blocker', at: { x: 140, y: 258, tol: 14 }, wait: 60 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 12. MIDAIR STAIR CATCHER (a, b, c, d)
   * ========================================================================*/
  function buildMidairStairCatcher(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 130, w: 140, h: 16 },
        { type: 'rockWall', x: 166, y: 74, w: 22, h: 56 },
        { type: 'steelPlatform', x: 166, y: 60, w: 22, h: 14 },
        { type: 'diagonalBeam', x: 188, y: 130, w: 72, h: 50, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 244, y: 204, w: 50, h: 16 },
        { type: 'steelPlatform', x: 294, y: 274, w: 40, h: 14 },
        { type: 'jumpPad', x: 298, y: 264, w: 32, h: 10, dir: 'up-left', power: 11.4 },
        { type: 'steelPlatform', x: 294, y: 344, w: 120, h: 24 },
        { type: 'steelPlatform', x: 340, y: 246, w: 400, h: 20 },
        { type: 'rockWall', x: 470, y: 190, w: 24, h: 56 },
        { type: 'steelPlatform', x: 470, y: 36, w: 24, h: 154 }
      ];
      return finalizeStage({
        family: 'midair_stair_catcher',
        silhouette: 'Beam Drop -> Over-Pad Midair BUILD Catcher + Interior Lock BASH',
        name: 'MIDAIR CATCHER DECK',
        spawnX: 90, spawnY: 108, gateX: 696, gateY: 222,
        skills: { climb: 1, build: 1, bash: 2 },
        mechanics: ['140px Lethal Abyss + Cursed Pad Trap', 'Mid-Air BUILD Catch Bridge', 'Interior Lock + Crowd BASH'],
        desc: '사선 빔을 타고 내려오면 역방향 함정 패드와 140px 추락 심연(y=344)이 열려 있습니다! 선발대 u1을 CLIMB으로 먼저 내보내 추락 직전 난간(x=288)에서 공중 계단(BUILD)으로 건너편 갑판과 출구 암벽(x=470 BASH)을 연 뒤 본대 벽을 BASH로 열어 주세요!',
        shortcutHint: 'u1 CLIMB(x≈166) → 빔 하강 → x≈288 BUILD → x≈464 BASH → 본대 x≈166 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 154, y: 130, tol: 12 }, dir: 1, label: 'u1 상단 격벽 CLIMB 단독 출격' },
          { skill: 'build', unit: 1, at: { x: 288, y: 204, tol: 4 }, dir: 1, wait: 100, label: 'u1 공중 난간 BUILD 캐처 가설' },
          { skill: 'bash', unit: 1, at: { x: 464, y: 246, tol: 8 }, dir: 1, wait: 100, label: 'u1 건너편 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 160, y: 130, tol: 8 }, dir: 1, wait: 100, label: '완공 후 본대 BASH 전원 횡단!' }
        ],
        trapTests: [
          { name: 'BUILD 없이 본대 즉시 해방 (함정 패드 + 140px 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 160, y: 130, tol: 8 }, dir: 1 }] },
          { name: 'CLIMB 후 BUILD 전 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 154, y: 130, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 160, y: 130, tol: 8 }, dir: 1, wait: 60 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 112, w: 96, h: 16 },
        { type: 'platform', x: 144, y: 112, w: 26, h: 8 },
        { type: 'steelPlatform', x: 144, y: 120, w: 54, h: 12 },
        { type: 'diagonalBeam', x: 196, y: 120, w: 72, h: 48, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 260, y: 184, w: 48, h: 16 },
        { type: 'steelPlatform', x: 310, y: 242, w: 42, h: 16 },
        { type: 'jumpPad', x: 314, y: 232, w: 34, h: 10, dir: 'up-left', power: 11.5 },
        { type: 'steelPlatform', x: 356, y: 200, w: 38, h: 16 },
        { type: 'platform', x: 394, y: 200, w: 30, h: 16 },
        { type: 'rockWall', x: 424, y: 172, w: 46, h: 72 },
        { type: 'steelPlatform', x: 462, y: 36, w: 14, h: 150 },
        { type: 'steelPlatform', x: 460, y: 274, w: 280, h: 22 }
      ];
      return finalizeStage({
        family: 'midair_stair_catcher',
        silhouette: 'Beam Drop Over Cursed Pad -> Midair Overpass BUILD + Rock MINE + DRILL',
        name: 'CURSED PAD OVERPASS',
        spawnX: 90, spawnY: 90, gateX: 696, gateY: 250,
        skills: { block: 1, build: 1, mine: 1, drill: 1 },
        mechanics: ['Mid-Air Pad-Trap Overpass BUILD', 'Citadel Rock MINE', 'Pedestal Blocker DRILL'],
        desc: '사선 빔 끝 아래에 역방향 점프패드 함정이 도사리고 있습니다! u2가 x=156 해치 위에서 본대를 붙드는 동안, u1이 먼저 내려가 함정 패드 위를 공중 계단(BUILD)으로 덮고 암벽(x=410)까지 MINE으로 뚫은 뒤 u2를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈156 BLOCK → u1 x≈300 BUILD(패드 과교) → x≈410 우하향 MINE → u2 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 156, y: 112, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK 홀드' },
          { skill: 'build', unit: 1, at: { x: 300, y: 184, tol: 6 }, dir: 1, wait: 10, label: 'u1 함정 패드 상공 BUILD 과교' },
          { skill: 'mine', unit: 1, at: { x: 410, y: 200, tol: 10 }, dir: 1, wait: 100, label: 'u1 건너편 암벽 우하향 MINE' },
          { skill: 'drill', unit: 'blocker', at: { x: 156, y: 112, tol: 14 }, wait: 120, label: 'u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 진행 (함정 패드 루프)', plan: [] },
          { name: 'BUILD 없이 바로 DRILL 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 156, y: 112, tol: 6 }, dir: 1 },
            { skill: 'drill', unit: 'blocker', at: { x: 156, y: 112, tol: 14 }, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: shuttle `x: 150, y: 186, w: 210, range: 46, pauseTicks: 200, phase: 0.0` (covers `360..406` bridging to `384`, `24px` left gap!), plus final `rockWall(650, 182)` -> unique seq `climb > mine > build > bash > bash`!
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 160, w: 140, h: 16 },
        { type: 'rockWall', x: 164, y: 104, w: 22, h: 56 },
        { type: 'steelPlatform', x: 164, y: 90, w: 22, h: 14 },
        { type: 'movingPlatform', x: 150, y: 186, w: 220, h: 18, axis: 'horizontal', range: 36, speed: 0.85, pauseTicks: 220, phase: 0.50, palette: 'cyan' },
        { type: 'steelPlatform', x: 384, y: 188, w: 38, h: 18 },
        { type: 'platform', x: 422, y: 188, w: 30, h: 18 },
        { type: 'rockWall', x: 452, y: 158, w: 46, h: 72 },
        { type: 'steelPlatform', x: 492, y: 36, w: 14, h: 136 },
        { type: 'steelPlatform', x: 488, y: 258, w: 92, h: 18 },
        { type: 'steelPlatform', x: 630, y: 238, w: 110, h: 20 },
        { type: 'rockWall', x: 654, y: 182, w: 22, h: 56 },
        { type: 'steelPlatform', x: 654, y: 36, w: 22, h: 146 }
      ];
      return finalizeStage({
        family: 'midair_stair_catcher',
        silhouette: 'High Drop Caught Mid-Air by Horizontal Shuttle -> MINE + BUILD + Gate BASH',
        name: 'SHUTTLE CATCH TOWER',
        spawnX: 90, spawnY: 138, gateX: 710, gateY: 214,
        spawnRate: 14,
        skills: { climb: 1, mine: 1, build: 1, bash: 2 },
        mechanics: ['Drop-to-Shuttle Midair Catch', 'Ferry Dock Bunker MINE', 'Exit BUILD + Gate Lock BASH'],
        desc: '고지대에서 떨어지는 유닛들을 움직이는 수평 셔틀이 공중에서 받아냅니다! 선발대 u1을 CLIMB으로 먼저 셔틀에 태워 건너편 암벽(MINE), 출구 다리(BUILD), 그리고 최종 게이트 앞 잠금벽(BASH)까지 모두 연 뒤 본대 벽을 BASH로 열어주세요!',
        shortcutHint: 'u1 CLIMB(x≈164) → 셔틀 착지 → x≈438 MINE → x≈574 BUILD → x≈648 BASH → 본대 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 152, y: 160, tol: 12 }, dir: 1, label: 'u1 상단 격벽 CLIMB 단독 투하' },
          { skill: 'mine', unit: 1, at: { x: 438, y: 188, tol: 10 }, dir: 1, wait: 100, label: 'u1 셔틀 하차 후 암석 벙커 MINE' },
          { skill: 'build', unit: 1, at: { x: 574, y: 258, tol: 4 }, dir: 1, wait: 80, label: 'u1 출구 심연 BUILD 다리' },
          { skill: 'bash', unit: 1, at: { x: 648, y: 238, tol: 8 }, dir: 1, wait: 80, label: 'u1 최종 출구 잠금벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 158, y: 160, tol: 8 }, dir: 1, wait: 120, label: '본대 격벽 BASH → 셔틀 전원 탑승!' }
        ],
        trapTests: [
          { name: '선발 공사 없이 본대 해방 (도크 반사 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 158, y: 160, tol: 8 }, dir: 1 }] },
          { name: 'MINE만 뚫고 BUILD 없이 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 152, y: 160, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 438, y: 188, tol: 10 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 158, y: 160, tol: 8 }, dir: 1, wait: 120 }
          ] }
        ]
      }, spec);
    }

    // 'd' (PASSED!)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 152, w: 92, h: 16 },
      { type: 'platform', x: 140, y: 152, w: 26, h: 8 },
      { type: 'steelPlatform', x: 140, y: 160, w: 60, h: 12 },
      { type: 'triangleSlope', x: 200, y: 100, w: 96, h: 52, direction: 'upRight', isSteel: true },
      { type: 'diagonalBeam', x: 296, y: 100, w: 80, h: 50, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 366, y: 170, w: 54, h: 16 },
      { type: 'steelPlatform', x: 468, y: 192, w: 272, h: 20 },
      { type: 'rockWall', x: 580, y: 136, w: 24, h: 56 },
      { type: 'steelPlatform', x: 580, y: 36, w: 24, h: 100 }
    ];
    return finalizeStage({
      family: 'midair_stair_catcher',
      silhouette: 'UpRight Slope -> Beam Launch -> Midair BUILD Bridge + Gate BASH',
      name: 'SLOPE BEAM CATCHER',
      spawnX: 88, spawnY: 130, gateX: 696, gateY: 168,
      skills: { block: 1, build: 1, bash: 1, drill: 1 },
      mechanics: ['Slope-to-Beam Sky Transition', 'Midair Deck Gap BUILD', 'Summit Wall BASH + DRILL'],
      desc: '경사로와 사선 빔을 타고 하늘 높이 미끄러진 뒤, 출구 갑판 직전의 끊어진 허공을 공중 계단(BUILD)으로 이어야 합니다! u2가 x=152 해치 위에서 본대를 막는 동안, u1이 공중 다리와 출구 암벽(x=580) BASH를 마치고 u2를 DRILL로 풀어주세요!',
      shortcutHint: 'u1 통과 후 u2 x≈152 BLOCK → u1 경사로+빔 → x≈414 BUILD → x≈574 BASH → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 152, y: 152, tol: 6 }, dir: 1, label: 'u2 상단 해치 위 BLOCK' },
        { skill: 'build', unit: 1, at: { x: 414, y: 170, tol: 4 }, dir: 1, wait: 140, label: 'u1 사선 빔 착지 후 공중 계단 BUILD' },
        { skill: 'bash', unit: 1, at: { x: 574, y: 192, tol: 8 }, dir: 1, wait: 100, label: 'u1 출구 격벽 BASH' },
        { skill: 'drill', unit: 'blocker', at: { x: 152, y: 152, tol: 14 }, wait: 100, label: '개통 후 u2(BLOCK) 직접 DRILL 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (허공 추락)', plan: [] },
        { name: 'BUILD 없이 DRILL 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 152, y: 152, tol: 6 }, dir: 1 },
          { skill: 'drill', unit: 'blocker', at: { x: 152, y: 152, tol: 14 }, wait: 80 }
        ] }
      ]
    }, spec);
  }

  const BUILDERS = {
    central_fountain_split: buildCentralFountainSplit,
    vertical_tower_ascent:  buildVerticalTowerAscent,
    low_cannon_corridor:    buildLowCannonCorridor,
    swiss_cheese_monolith:  buildSwissCheeseMonolith,
    triangle_wedge_citadel: buildTriangleWedgeCitadel,
    midair_stair_catcher:   buildMidairStairCatcher
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  root.V10Group2 = BUILDERS;
})(typeof window !== 'undefined' ? window : globalThis);
