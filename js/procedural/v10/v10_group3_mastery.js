/* ============================================================================
 * v10_group3_mastery.js — Group 3 Archetypes (Mastery Mechanics, 22 Stages)
 *   1. timed_fuse_courier          (twists a, b, c, d) — Timed 240f Couriers + Crowd Hold
 *   2. zero_block_dam_evolution    (twists a, b, c, d) — Zero-BLOCK Containment Evolutions
 *   3. blocker_freeing_mechanics   (twists a, b, c, d) — 4 Distinct Blocker Release Skills
 *   4. float_parachute_drop        (twists a, b, c, d) — Anti-Grav Drops + Asymmetric Paths
 *   5. pioneer_loop_gauntlet       (twists a, b, c)    — Multi-Tier Pioneer Gauntlets
 *   6. grand_causal_citadel        (twists a, b, c)    — APEX Finale Citadels (S108–S110)
 *
 * Strictly zero duplicate sequences across Group 1/2/3; portal = 0 on every stage.
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v10_helpers.js').V10Helpers : root.V10Helpers;

  // --------------------------------------------------------------------------
  // 1. timed_fuse_courier — 240-tick Bomb Courier (needPercent: 85 -> need 14/16)
  // --------------------------------------------------------------------------
  function buildTimedFuseCourier(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // seq: block > bomb > drill (plus movingPlatform + jumpPad + triangleSlope)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 110, w: 108, h: 16 },
        { type: 'platform', x: 156, y: 110, w: 30, h: 16 },
        { type: 'steelPlatform', x: 186, y: 110, w: 18, h: 16 },
        { type: 'movingPlatform', x: 204, y: 108, w: 96, h: 18, axis: 'horizontal', range: 54, speed: 0.75, pauseTicks: 10, phase: 0.75, palette: 'cyan' },
        { type: 'steelPlatform', x: 342, y: 174, w: 40, h: 16 },
        { type: 'steelPlatform', x: 320, y: 236, w: 80, h: 16 },
        { type: 'triangleSlope', x: 400, y: 190, w: 80, h: 46, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 480, y: 190, w: 260, h: 18 },
        { type: 'rockWall', x: 598, y: 134, w: 16, h: 56 },
        { type: 'steelPlatform', x: 598, y: 36, w: 16, h: 98 },
        { type: 'steelPlatform', x: 48, y: 198, w: 148, h: 16 },
        { type: 'steelPlatform', x: 176, y: 260, w: 72, h: 16 },
        { type: 'jumpPad', x: 206, y: 250, w: 36, h: 10, dir: 'up-right', power: 6.2 }
      ];
      return finalizeStage({
        family: 'timed_fuse_courier',
        silhouette: 'Hatch BLOCK + Timed Shuttle + UpRight Slope Bomb Delivery -> Pad DRILL Release',
        name: 'FUSE RAMP BREAKER',
        spawnX: 90, spawnY: 88, gateX: 696, gateY: 166,
        totalUnits: 16, needPercent: 90,
        skills: { block: 1, bomb: 1, drill: 1 },
        mechanics: ['Shuttle Isolation Hold (BLOCK)', '240-Tick Timed Slope Courier', 'Blocker Hatch DRILL + Pad Launch'],
        desc: 'u1만 출발 셔틀을 타고 건너간 사이 셔틀이 멀어집니다! u2가 상단 해치(x=170)를 BLOCK으로 막아 추락사를 예방하고, u1은 셔틀 위(x=326)에서 시한 폭약을 켜 경사로 너머 암벽(x=566)을 폭파하세요. 폭파 후 u2가 DRILL로 내려가 2단 계단과 점프패드(x=206)로 전원 승천합니다!',
        shortcutHint: 'u2 x≈170 BLOCK → u1 셔틀 위 x≈326 BOMB(암벽 폭파) → u2 직접 DRILL 하강',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 170, y: 110, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK으로 본대 격리' },
          { skill: 'bomb', unit: 1, state: 'any', at: { x: 326, y: 108, tol: 12 }, dir: 1, wait: 20, label: 'u1 셔틀 위 240틱 시한 BOMB 착화' },
          { skill: 'drill', unit: 'blocker', at: { x: 170, y: 110, tol: 14 }, wait: 280, label: '암벽 폭파 후 u2(BLOCK) DRILL → 패드 합류' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 본대 행진 시 셔틀 이격 심연 추락', plan: [
            { skill: 'bomb', unit: 1, state: 'any', at: { x: 326, y: 108, tol: 12 }, dir: 1, wait: 20 }
          ] },
          { name: 'BOMB 미사용 시 상단 암벽(x=566)에 막혀 정체', plan: [
            { skill: 'block', unit: 2, at: { x: 170, y: 110, tol: 6 }, dir: 1 },
            { skill: 'drill', unit: 'blocker', at: { x: 170, y: 110, tol: 14 }, wait: 40 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // seq: climb > build > bomb > bash (plus diagonalBeam)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 150, w: 120, h: 16 },
        { type: 'rockWall', x: 136, y: 94, w: 22, h: 56 },
        { type: 'steelPlatform', x: 136, y: 80, w: 22, h: 14 },
        { type: 'diagonalBeam', x: 172, y: 156, w: 108, h: 74, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 276, y: 244, w: 72, h: 16 },
        { type: 'steelPlatform', x: 390, y: 220, w: 142, h: 16 },
        { type: 'steelPlatform', x: 320, y: 310, w: 272, h: 20 },
        { type: 'steelPlatform', x: 582, y: 244, w: 14, h: 66 },
        { type: 'rockWall', x: 474, y: 254, w: 16, h: 56 },
        { type: 'steelPlatform', x: 310, y: 238, w: 180, h: 16 },
        { type: 'steelPlatform', x: 310, y: 238, w: 14, h: 72 }
      ];
      return finalizeStage({
        family: 'timed_fuse_courier',
        silhouette: 'Beam Drop -> Chasm BUILD -> U-Turn Bank BOMB -> Crowd BASH',
        name: 'U-TURN FUSE EXPRESS',
        spawnX: 88, spawnY: 128, gateX: 356, gateY: 286,
        totalUnits: 16, needPercent: 90,
        skills: { climb: 1, build: 1, bomb: 1, bash: 1 },
        mechanics: ['DiagonalBeam Courier Chute', 'Pre-Fuse Chasm BUILD', 'Switchback Bank Wall BOMB + BASH'],
        desc: 'u1이 CLIMB으로 빔 슈트를 타고 내려가 심연에 다리(BUILD)를 놓은 뒤, x=396에서 시한 폭약을 켜고 x=582 반사벽을 돌아 밀폐된 출구 방의 암석 마개(x=468) 바로 앞에서 정밀 폭파하세요. 이후 본대 벽을 BASH로 열어 함께 하층 출구로 합류하세요!',
        shortcutHint: 'u1 CLIMB(x≈136) → x≈342 BUILD → x≈396 BOMB(반사 U턴 폭파) → 본대 x≈136 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 124, y: 150, tol: 12 }, dir: 1, label: 'u1 상단 격벽 CLIMB 단독 출발' },
          { skill: 'build', unit: 1, at: { x: 342, y: 244, tol: 6 }, dir: 1, wait: 100, label: 'u1 빔 하단 심연 BUILD 가교' },
          { skill: 'bomb', unit: 1, at: { x: 396, y: 220, tol: 8 }, dir: 1, wait: 168, label: 'u1 U턴 반사 코스로 240틱 BOMB 발동' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 130, y: 150, tol: 8 }, dir: 1, wait: 280, label: '폭파 완료 후 본대 BASH 해방!' }
        ],
        trapTests: [
          { name: '다리·폭파 없이 본대 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 130, y: 150, tol: 8 }, dir: 1 }] },
          { name: 'BUILD만 놓은 채 BOMB 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 124, y: 150, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 342, y: 244, tol: 6 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 130, y: 150, tol: 8 }, dir: 1, wait: 180 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // seq: block > climb > build > bomb > drill (plus jumpPad)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 260, w: 96, h: 16 },
        { type: 'platform', x: 144, y: 260, w: 28, h: 16 },
        { type: 'steelPlatform', x: 172, y: 260, w: 106, h: 16 },
        { type: 'rockWall', x: 214, y: 204, w: 22, h: 56 },
        { type: 'steelPlatform', x: 214, y: 190, w: 22, h: 14 },
        { type: 'jumpPad', x: 242, y: 250, w: 32, h: 10, dir: 'up-right', power: 9.0 },
        { type: 'steelPlatform', x: 378, y: 188, w: 46, h: 16 },
        { type: 'steelPlatform', x: 460, y: 164, w: 112, h: 16 },
        { type: 'steelPlatform', x: 386, y: 248, w: 208, h: 18 },
        { type: 'steelPlatform', x: 584, y: 100, w: 14, h: 148 },
        { type: 'rockWall', x: 484, y: 204, w: 16, h: 44 },
        { type: 'steelPlatform', x: 110, y: 330, w: 220, h: 18 },
        { type: 'jumpPad', x: 278, y: 320, w: 38, h: 10, dir: 'up-right', power: 9.4 }
      ];
      return finalizeStage({
        family: 'timed_fuse_courier',
        silhouette: 'Hatch BLOCK -> CLIMB + JumpPad -> BUILD -> Bank BOMB -> Bypass Pad DRILL',
        name: 'PAD CATAPULT COURIER',
        spawnX: 90, spawnY: 238, gateX: 446, gateY: 224,
        totalUnits: 16, needPercent: 90,
        skills: { block: 1, climb: 1, build: 1, bomb: 1, drill: 1 },
        mechanics: ['Hatch Hold + Climb Pioneer', 'Dual JumpPad Upper Insertion', 'Bank Wall BOMB + Bypass Drill Pad'],
        desc: 'u2가 해치(x=158) 위를 BLOCK으로 지키는 동안 u1이 CLIMB으로 1차 점프패드(x=242)에 올라 하늘 다리(BUILD)를 잇고, x=464에서 U턴 폭약을 점화해 하층 암벽(x=484)을 날려버립니다. 이후 u2가 해치를 DRILL로 뚫고 내려가 하단 대형 패드(x=278)로 본대를 이끌고 합류하세요!',
        shortcutHint: 'u2 x≈158 BLOCK → u1 CLIMB(x≈214) → x≈418 BUILD → x≈464 BOMB → u2 DRILL 하강',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 158, y: 260, tol: 6 }, dir: 1, label: 'u2 해치 BLOCK' },
          { skill: 'climb', unit: 1, at: { x: 202, y: 260, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 단독 진입' },
          { skill: 'build', unit: 1, at: { x: 418, y: 188, tol: 6 }, dir: 1, wait: 100, label: 'u1 패드 도약 후 하늘 다리 BUILD' },
          { skill: 'bomb', unit: 1, at: { x: 464, y: 164, tol: 6 }, dir: 1, wait: 140, label: 'u1 240틱 U턴 BOMB 착화' },
          { skill: 'drill', unit: 'blocker', at: { x: 158, y: 260, tol: 14 }, wait: 280, label: '개통 후 u2(BLOCK) DRILL → 하단 대형 패드 합류' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 DRILL만 시도 (격벽에 막혀 탈출 불가)', plan: [] },
          { name: 'BOMB 없이 DRILL 해제 (하층 암벽 x=484에 막힘)', plan: [
            { skill: 'block', unit: 2, at: { x: 158, y: 260, tol: 6 }, dir: 1 },
            { skill: 'climb', unit: 1, at: { x: 202, y: 260, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 418, y: 188, tol: 6 }, dir: 1, wait: 100 },
            { skill: 'drill', unit: 'blocker', at: { x: 158, y: 260, tol: 14 }, wait: 180 }
          ] }
        ]
      }, spec);
    }

    // tw === 'd': climb > mine > bomb > bash (plus diagonalBeam)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 170, w: 170, h: 16 },
      { type: 'rockWall', x: 180, y: 114, w: 22, h: 56 },
      { type: 'steelPlatform', x: 180, y: 100, w: 22, h: 14 },
      { type: 'diagonalBeam', x: 218, y: 170, w: 96, h: 72, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 310, y: 250, w: 30, h: 16 },
      { type: 'platform', x: 340, y: 250, w: 28, h: 16 },
      { type: 'rockWall', x: 368, y: 218, w: 46, h: 44 },
      { type: 'steelPlatform', x: 336, y: 294, w: 242, h: 16 },
      { type: 'steelPlatform', x: 604, y: 260, w: 14, h: 108 },
      { type: 'steelPlatform', x: 340, y: 368, w: 274, h: 14 },
      { type: 'rockWall', x: 494, y: 312, w: 16, h: 56 },
      { type: 'steelPlatform', x: 494, y: 294, w: 16, h: 18 }
    ];
    return finalizeStage({
      family: 'timed_fuse_courier',
      silhouette: 'Beam Drop -> Monolith MINE -> Switchback Bank BOMB -> Crowd BASH',
      name: 'MINER FUSE RELAY',
      spawnX: 90, spawnY: 148, gateX: 376, gateY: 344,
      totalUnits: 16, needPercent: 85,
      skills: { climb: 1, mine: 1, bomb: 1, bash: 1 },
      mechanics: ['Beam-to-Monolith MINE', '240-Tick Bank Bounce BOMB', 'Delayed Crowd Release BASH'],
      desc: 'u1이 빔을 타고 내려가 암석 덩어리를 MINE으로 관통한 직후(x≈422), 시한 폭약(BOMB)을 점화하고 우측 끝단에서 U턴해 하층 암벽(x=494)을 정확히 폭파하세요! 이후 상단 본대를 BASH로 풀어 함께 탈출합니다.',
      shortcutHint: 'u1 CLIMB(x≈180) → x≈354 MINE → x≈422 BOMB → 본대 x≈180 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 168, y: 170, tol: 12 }, dir: 1, label: 'u1 격벽 CLIMB 선발' },
        { skill: 'mine', unit: 1, at: { x: 354, y: 250, tol: 10 }, dir: 1, wait: 100, label: 'u1 빔 하단 암벽 우하향 MINE' },
        { skill: 'bomb', unit: 1, at: { x: 422, y: 294, tol: 10 }, dir: 1, wait: 60, label: 'u1 하층 통로 240틱 BOMB 점화' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 174, y: 170, tol: 8 }, dir: 1, wait: 280, label: '폭파 후 본대 격벽 BASH 해방!' }
      ],
      trapTests: [
        { name: '공사 전 본대 즉시 BASH (암벽에 정체)', plan: [{ skill: 'bash', unit: 1, at: { x: 174, y: 170, tol: 8 }, dir: 1 }] },
        { name: 'MINE 후 BOMB 없이 본대 해방', plan: [
          { skill: 'climb', unit: 1, at: { x: 168, y: 170, tol: 12 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 354, y: 250, tol: 10 }, dir: 1, wait: 100 },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 174, y: 170, tol: 8 }, dir: 1, wait: 80 }
        ] }
      ]
    }, spec);
  }

  // --------------------------------------------------------------------------
  // 2. zero_block_dam_evolution — BLOCK = 0 strictly (natural rockWall holds)
  // --------------------------------------------------------------------------
  function buildZeroBlockDamEvolution(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // seq: climb > drill > build > bash (plus diagonalBeam)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 170, w: 150, h: 16 },
        { type: 'rockWall', x: 168, y: 114, w: 22, h: 56 },
        { type: 'steelPlatform', x: 168, y: 100, w: 22, h: 14 },
        { type: 'diagonalBeam', x: 198, y: 170, w: 96, h: 74, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 290, y: 258, w: 72, h: 16 },
        { type: 'platform', x: 362, y: 258, w: 32, h: 16 },
        { type: 'steelPlatform', x: 394, y: 258, w: 28, h: 16 },
        { type: 'steelPlatform', x: 410, y: 180, w: 14, h: 78 },
        { type: 'steelPlatform', x: 336, y: 326, w: 160, h: 18 },
        { type: 'steelPlatform', x: 538, y: 304, w: 202, h: 20 }
      ];
      return finalizeStage({
        family: 'zero_block_dam_evolution',
        silhouette: 'Zero-BLOCK Pen -> Beam Chute -> Plug DRILL + Gap BUILD -> BASH Release',
        name: 'NO-STOPPER BEAM DAM',
        spawnX: 90, spawnY: 148, gateX: 696, gateY: 280,
        skills: { climb: 1, drill: 1, build: 1, bash: 1 },
        mechanics: ['Zero-BLOCK Rock Pen Containment', 'Beam Chute + Trapdoor DRILL', 'Final Chasm BUILD + Crowd BASH'],
        desc: 'BLOCK이 없는 자연 댐 감금 스테이지! 본대가 암벽(x=168) 뒤에 안전히 대기하는 동안 u1이 CLIMB → 빔 슬라이딩 → 천장 해치 DRILL(x=378) → 출구 심연 BUILD까지 완공한 뒤 BASH로 본대를 열어주세요!',
        shortcutHint: 'u1 CLIMB(x≈168) → 빔 → x≈378 DRILL → x≈490 BUILD → 본대 x≈168 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 156, y: 170, tol: 12 }, dir: 1, label: 'u1 자연 댐 벽 CLIMB 단독 출격' },
          { skill: 'drill', unit: 1, at: { x: 378, y: 258, tol: 10 }, dir: 1, wait: 100, label: 'u1 빔 하단 해치 DRILL 관통' },
          { skill: 'build', unit: 1, at: { x: 490, y: 326, tol: 6 }, dir: 1, wait: 60, label: 'u1 출구 앞 심연 BUILD 다리' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 162, y: 170, tol: 8 }, dir: 1, wait: 160, label: '완공 후 본대 BASH 전원 돌파!' }
        ],
        trapTests: [
          { name: '선발 완공 전 본대 즉시 BASH (DRILL/BUILD 미완료 정체)', plan: [{ skill: 'bash', unit: 1, at: { x: 162, y: 170, tol: 8 }, dir: 1 }] },
          { name: 'DRILL만 뚫고 BUILD 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 156, y: 170, tol: 12 }, dir: 1 },
            { skill: 'drill', unit: 1, at: { x: 378, y: 258, tol: 10 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 162, y: 170, tol: 8 }, dir: 1, wait: 60 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // seq: climb > build > drill > bash (plus movingPlatform)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 286, w: 194, h: 16 },
        { type: 'rockWall', x: 156, y: 230, w: 22, h: 56 },
        { type: 'steelPlatform', x: 156, y: 216, w: 22, h: 14 },
        { type: 'movingPlatform', x: 206, y: 284, w: 158, h: 18, axis: 'horizontal', range: 30, speed: 0.85, pauseTicks: 16, phase: 0.0, palette: 'cyan' },
        { type: 'steelPlatform', x: 360, y: 286, w: 82, h: 16 },
        { type: 'steelPlatform', x: 470, y: 264, w: 68, h: 16 },
        { type: 'platform', x: 538, y: 262, w: 30, h: 16 },
        { type: 'steelPlatform', x: 568, y: 262, w: 24, h: 16 },
        { type: 'steelPlatform', x: 582, y: 180, w: 14, h: 82 },
        { type: 'steelPlatform', x: 500, y: 336, w: 240, h: 20 }
      ];
      return finalizeStage({
        family: 'zero_block_dam_evolution',
        silhouette: 'Shuttle Crossing -> Ascending BUILD -> Plug DRILL -> Crowd BASH',
        name: 'SHUTTLE DAM VAULT',
        spawnX: 90, spawnY: 264, gateX: 696, gateY: 312,
        skills: { climb: 1, build: 1, drill: 1, bash: 1 },
        mechanics: ['Zero-BLOCK Dam Release', 'Horizontal Shuttle Boarding', 'Upper Shelf BUILD + DRILL Drop'],
        desc: 'BLOCK 없이 수평 셔틀을 건너는 스테이지! u1이 혼자 CLIMB으로 셔틀을 타고 건너가 2층 다리(BUILD)와 수직 해치(DRILL)를 뚫어 출구 길을 연 뒤, 본대 벽을 BASH로 열어 셔틀 릴레이로 모두 탈출하세요!',
        shortcutHint: 'u1 CLIMB(x≈156) → 셔틀 탑승 → x≈436 BUILD → x≈552 DRILL → 본대 x≈156 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 144, y: 286, tol: 12 }, dir: 1, label: 'u1 댐 벽 CLIMB 단독 승선' },
          { skill: 'build', unit: 1, at: { x: 436, y: 286, tol: 4 }, dir: 1, wait: 140, label: 'u1 셔틀 하선 후 상단 다리 BUILD' },
          { skill: 'drill', unit: 1, at: { x: 552, y: 262, tol: 10 }, dir: 1, wait: 160, label: 'u1 상단 해치 수직 DRILL' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 150, y: 286, tol: 8 }, dir: 1, wait: 80, label: '완공 후 본대 BASH 셔틀 합류!' }
        ],
        trapTests: [
          { name: '공사 없이 본대 즉시 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 150, y: 286, tol: 8 }, dir: 1 }] },
          { name: 'BUILD 후 DRILL 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 144, y: 286, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 434, y: 286, tol: 6 }, dir: 1, wait: 140 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 150, y: 286, tol: 8 }, dir: 1, wait: 160 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // seq: climb > float > mine > bash (plus jumpPad)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 76, y: 148, w: 196, h: 16 },
        { type: 'rockWall', x: 60, y: 92, w: 22, h: 56 },
        { type: 'steelPlatform', x: 48, y: 36, w: 46, h: 56 },
        { type: 'rockWall', x: 250, y: 92, w: 22, h: 56 },
        { type: 'steelPlatform', x: 250, y: 78, w: 22, h: 14 },
        { type: 'steelPlatform', x: 244, y: 310, w: 124, h: 16 },
        { type: 'platform', x: 368, y: 310, w: 28, h: 16 },
        { type: 'rockWall', x: 396, y: 278, w: 46, h: 72 },
        { type: 'steelPlatform', x: 360, y: 360, w: 380, h: 18 },
        { type: 'steelPlatform', x: 48, y: 224, w: 68, h: 14 },
        { type: 'steelPlatform', x: 48, y: 306, w: 142, h: 16 },
        { type: 'jumpPad', x: 148, y: 296, w: 36, h: 10, dir: 'up-right', power: 5.4 }
      ];
      return finalizeStage({
        family: 'zero_block_dam_evolution',
        silhouette: 'Asymmetric Left BASH Steps + Right FLOAT Drop -> Deep Monolith MINE',
        name: 'TWIN-GATE ABYSS DAM',
        spawnX: 150, spawnY: 126, gateX: 696, gateY: 336,
        skills: { climb: 1, float: 1, mine: 1, bash: 1 },
        mechanics: ['Uncapped Right CLIMB + Capped Left BASH', '162px Mandatory Pioneer FLOAT Drop', 'Lower JumpPad Crowd Bypass'],
        desc: '상단 감옥의 좌측 벽(x=60)은 철판 뚜껑이 덮여 BASH로만 열 수 있고, 우측 벽(x=250)은 CLIMB으로 넘을 수 있습니다. u1이 우측으로 넘어 FLOAT으로 162px 심연을 안전 착지한 뒤 암석(x=396)을 MINE으로 뚫고, 좌측 벽을 BASH해 계단+점프패드 우회로로 본대를 내려보내세요!',
        shortcutHint: 'u1 CLIMB(x≈250) → 낙하 중 FLOAT → x≈382 MINE → 본대 좌벽 x≈84 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 238, y: 148, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 고공 투하' },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 266, x1: 300, y0: 150, y1: 230 }, wait: 10, label: '162px 급강하 FLOAT 전개!' },
          { skill: 'mine', unit: 1, at: { x: 382, y: 310, tol: 10 }, dir: 1, wait: 120, label: 'u1 착지 후 암벽 우하향 MINE' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 88, y: 148, tol: 8 }, dir: -1, wait: 120, label: '개통 후 본대 좌벽 BASH → 안전 계단 하강' }
        ],
        trapTests: [
          { name: 'FLOAT 없이 추락 시 u1 사망', plan: [
            { skill: 'climb', unit: 1, at: { x: 238, y: 148, tol: 12 }, dir: 1 }
          ] },
          { name: 'MINE 뚫기 전 좌벽 BASH (본대 암벽에 정체)', plan: [{ skill: 'bash', unit: 1, at: { x: 88, y: 148, tol: 8 }, dir: -1 }] }
        ]
      }, spec);
    }

    // tw === 'd': climb > bash > drill > build > bash (plus triangleSlope)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 176, w: 296, h: 16 },
      { type: 'rockWall', x: 152, y: 120, w: 22, h: 56 },
      { type: 'steelPlatform', x: 152, y: 106, w: 22, h: 14 },
      { type: 'rockWall', x: 298, y: 120, w: 22, h: 56 },
      { type: 'steelPlatform', x: 298, y: 36, w: 22, h: 84 },
      { type: 'platform', x: 344, y: 176, w: 30, h: 16 },
      { type: 'steelPlatform', x: 374, y: 100, w: 14, h: 92 },
      { type: 'steelPlatform', x: 320, y: 248, w: 136, h: 16 },
      { type: 'triangleSlope', x: 456, y: 198, w: 90, h: 50, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 546, y: 198, w: 46, h: 16 },
      { type: 'steelPlatform', x: 632, y: 176, w: 108, h: 20 }
    ];
    return finalizeStage({
      family: 'zero_block_dam_evolution',
      silhouette: 'Double Seal BASH + Floor DRILL -> Slope Ascent + Apex BUILD -> Crowd Release',
      name: 'DUAL-LOCK SLOPE DAM',
      spawnX: 90, spawnY: 154, gateX: 696, gateY: 152,
      skills: { climb: 1, bash: 2, drill: 1, build: 1 },
      mechanics: ['Twin Rock Seal Staging', 'Roof Hatch DRILL Drop', 'Slope-to-BUILD Ascent + Final BASH'],
      desc: '상단 감옥(x=152) 너머에도 또 하나의 이중 격벽(x=298)이 있습니다! u1이 먼저 CLIMB해 2번 벽 BASH → 바닥 해치 DRILL → 우향 경사로 등반 → 최종 다리 BUILD까지 전부 완성한 뒤 본대를 풀어주세요.',
      shortcutHint: 'u1 CLIMB(x≈152) → x≈292 BASH → x≈358 DRILL → 경사로 후 x≈586 BUILD → 본대 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 140, y: 176, tol: 12 }, dir: 1, label: 'u1 1차 댐 CLIMB 단독 출발' },
        { skill: 'bash', unit: 1, at: { x: 292, y: 176, tol: 8 }, dir: 1, wait: 80, label: 'u1 2차 천장 격벽 BASH 돌파' },
        { skill: 'drill', unit: 1, at: { x: 358, y: 176, tol: 10 }, dir: 1, wait: 60, label: 'u1 바닥 해치 수직 DRILL' },
        { skill: 'build', unit: 1, at: { x: 586, y: 198, tol: 6 }, dir: 1, wait: 160, label: 'u1 경사로 등정 후 출구 BUILD' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 176, tol: 8 }, dir: 1, wait: 160, label: '완공 후 본대 1차 댐 BASH!' }
      ],
      trapTests: [
        { name: '선발 완공 전 본대 즉시 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 146, y: 176, tol: 8 }, dir: 1 }] },
        { name: 'DRILL 후 BUILD 없이 본대 해방', plan: [
          { skill: 'climb', unit: 1, at: { x: 140, y: 176, tol: 12 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 292, y: 176, tol: 8 }, dir: 1, wait: 80 },
          { skill: 'drill', unit: 1, at: { x: 358, y: 176, tol: 10 }, dir: 1, wait: 60 },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 176, tol: 8 }, dir: 1, wait: 100 }
        ] }
      ]
    }, spec);
  }

  // --------------------------------------------------------------------------
  // 3. blocker_freeing_mechanics — Free blocker alive via BASH, MINE, BUILD, DRILL
  // --------------------------------------------------------------------------
  function buildBlockerFreeingMechanics(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // seq: block > build > bash (free blocker directly via BASH!)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 280, w: 220, h: 18 },
        { type: 'rockWall', x: 158, y: 274, w: 14, h: 6 },
        { type: 'steelPlatform', x: 298, y: 256, w: 442, h: 20 }
      ];
      return finalizeStage({
        family: 'blocker_freeing_mechanics',
        silhouette: 'Bridge Hold BLOCK -> Gap BUILD -> Direct Blocker BASH Rescue (16/16)',
        name: 'BASH-RELEASE SENTINEL',
        spawnX: 90, spawnY: 258, gateX: 696, gateY: 232,
        skills: { block: 1, build: 1, bash: 1 },
        mechanics: ['Gap-Side Crowd Hold', 'Pioneer Stair BUILD', 'Living Blocker BASH Conversion'],
        desc: '기초 BLOCK 해제 퍼즐! u2가 x=152에서 본대를 멈춰 세우는 동안 u1이 심연 앞에 계단(BUILD)을 완성하세요. 이후 서 있는 u2(BLOCK)에게 직접 BASH를 지정하면 앞의 낮은 돌턱을 부수고 u2가 살아 움직이며 전원(16/16)이 탈출합니다!',
        shortcutHint: 'u2 x≈152 BLOCK → u1 x≈258 BUILD → 완공 후 u2에게 직접 BASH 지정',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 152, y: 280, tol: 4 }, dir: 1, label: 'u2 심연 앞 본대 정지 BLOCK' },
          { skill: 'build', unit: 1, at: { x: 258, y: 280, tol: 6 }, dir: 1, wait: 10, label: 'u1 심연 가교 BUILD 완공' },
          { skill: 'bash', unit: 'blocker', at: { x: 152, y: 280, tol: 14 }, wait: 180, label: 'u2(BLOCK)에게 BASH 적용 → 16/16 전원 생환!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 심연 행진 (u1 공사 중 본대 추락)', plan: [{ skill: 'build', unit: 1, at: { x: 258, y: 280, tol: 6 }, dir: 1 }] },
          { name: 'BUILD 후 u2 미해제 (1/16 정체)', plan: [
            { skill: 'block', unit: 2, at: { x: 152, y: 280, tol: 4 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 258, y: 280, tol: 6 }, dir: 1, wait: 10 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // seq: block > drill > mine (free blocker via MINE through hatch floor -> shuttle!)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 160, w: 76, h: 16 },
        { type: 'platform', x: 124, y: 160, w: 46, h: 16 },
        { type: 'steelPlatform', x: 170, y: 160, w: 26, h: 16 },
        { type: 'movingPlatform', x: 198, y: 158, w: 104, h: 18, axis: 'horizontal', range: 52, speed: 0.75, pauseTicks: 10, phase: 0.75, palette: 'cyan' },
        { type: 'steelPlatform', x: 344, y: 160, w: 50, h: 16 },
        { type: 'platform', x: 394, y: 160, w: 28, h: 16 },
        { type: 'steelPlatform', x: 422, y: 160, w: 24, h: 16 },
        { type: 'steelPlatform', x: 432, y: 90, w: 14, h: 70 },
        { type: 'steelPlatform', x: 48, y: 240, w: 138, h: 16 },
        { type: 'steelPlatform', x: 370, y: 240, w: 80, h: 16 },
        { type: 'steelPlatform', x: 100, y: 326, w: 640, h: 20 }
      ];
      return finalizeStage({
        family: 'blocker_freeing_mechanics',
        silhouette: 'Timed Shuttle Intercept + Lower Track DRILL -> Blocker Hatch MINE Rescue',
        name: 'MINE-HATCH SHUTTLE',
        spawnX: 90, spawnY: 138, gateX: 696, gateY: 302,
        skills: { block: 1, drill: 1, mine: 1 },
        mechanics: ['Shuttle Departure Guard BLOCK', 'Far Shelf DRILL Drop', 'Blocker-Underfoot MINE Tunnel'],
        desc: 'u1만 출발 수평 셔틀을 타고 건너간 사이 셔틀이 멀어집니다! u2가 x=138에서 BLOCK해 166px 추락사를 막는 동안, u1이 우측 끝(x=408) 해치를 DRILL로 뚫어 중간 계단으로 내려오세요. 그다음 u2에게 직접 MINE을 지시해 바닥을 대각선으로 파고 합류하세요!',
        shortcutHint: 'u2 x≈138 BLOCK → u1 셔틀 건넌 뒤 x≈408 DRILL → u2에게 직접 MINE 지정',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 138, y: 160, tol: 6 }, dir: 1, label: 'u2 셔틀 승강장 앞 해치 BLOCK' },
          { skill: 'drill', unit: 1, at: { x: 408, y: 160, tol: 10 }, dir: 1, wait: 40, label: 'u1 건넌 뒤 끝단 해치 DRILL 하강' },
          { skill: 'mine', unit: 'blocker', at: { x: 138, y: 160, tol: 14 }, wait: 100, label: 'u2(BLOCK)에게 MINE 지정 → 하층 대각 돌파!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 행진 시 셔틀 이격 구간 추락', plan: [{ skill: 'drill', unit: 1, at: { x: 408, y: 160, tol: 10 }, dir: 1, wait: 40 }] },
          { name: 'DRILL 후 u2 미해제 (1/16)', plan: [
            { skill: 'block', unit: 2, at: { x: 138, y: 160, tol: 6 }, dir: 1 },
            { skill: 'drill', unit: 1, at: { x: 408, y: 160, tol: 10 }, dir: 1, wait: 40 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // seq: block > build > mine > build (free blocker directly via BUILD!)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 186, w: 144, h: 16 },
        { type: 'diagonalBeam', x: 196, y: 186, w: 96, h: 72, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 288, y: 272, w: 62, h: 16 },
        { type: 'steelPlatform', x: 392, y: 248, w: 38, h: 16 },
        { type: 'platform', x: 430, y: 248, w: 28, h: 16 },
        { type: 'rockWall', x: 458, y: 216, w: 46, h: 72 },
        { type: 'steelPlatform', x: 422, y: 314, w: 318, h: 20 }
      ];
      return finalizeStage({
        family: 'blocker_freeing_mechanics',
        silhouette: 'Beam Drop + Chasm BUILD -> Monolith MINE -> Direct Blocker BUILD Release',
        name: 'STAIR-BUILDER SENTINEL',
        spawnX: 90, spawnY: 164, gateX: 696, gateY: 290,
        skills: { block: 1, build: 2, mine: 1 },
        mechanics: ['Beam Chute Rush Control', 'Chasm BUILD + Monolith MINE', 'Blocker Direct BUILD Conversion'],
        desc: 'u2가 빔 슈트 위(x=140)에서 본대를 붙잡는 동안, u1이 빔을 타고 내려가 다리(BUILD)와 암석 굴착(MINE)을 완공하세요. 그다음 서 있는 u2에게 두 번째 BUILD를 직접 지정해 해방하고 본대를 빔 아래로 안내하세요!',
        shortcutHint: 'u2 x≈140 BLOCK → u1 x≈344 BUILD → x≈444 MINE → u2에게 BUILD 직접 지정',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 140, y: 186, tol: 6 }, dir: 1, label: 'u2 상단 빔 입구 BLOCK 대기' },
          { skill: 'build', unit: 1, at: { x: 344, y: 272, tol: 6 }, dir: 1, wait: 100, label: 'u1 빔 하단 심연 BUILD 가교' },
          { skill: 'mine', unit: 1, at: { x: 444, y: 248, tol: 10 }, dir: 1, wait: 160, label: 'u1 암벽 우하향 MINE 개통' },
          { skill: 'build', unit: 'blocker', at: { x: 140, y: 186, tol: 14 }, wait: 140, label: 'u2(BLOCK)에게 BUILD 지정 → 해제 후 빔 하강!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전진 (BUILD 미완공 심연 추락)', plan: [{ skill: 'build', unit: 1, at: { x: 344, y: 272, tol: 6 }, dir: 1 }] },
          { name: 'u2 BUILD 해제 생략 (1/16 정체)', plan: [
            { skill: 'block', unit: 2, at: { x: 140, y: 186, tol: 6 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 344, y: 272, tol: 6 }, dir: 1, wait: 100 },
            { skill: 'mine', unit: 1, at: { x: 444, y: 248, tol: 10 }, dir: 1, wait: 160 }
          ] }
        ]
      }, spec);
    }

    // tw === 'd': block > bash > mine > drill (vertical movingPlatform + blocker freed by DRILL)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 200, w: 80, h: 16 },
      { type: 'platform', x: 128, y: 200, w: 28, h: 16 },
      { type: 'steelPlatform', x: 156, y: 200, w: 60, h: 16 },
      { type: 'movingPlatform', x: 224, y: 202, w: 84, h: 18, axis: 'vertical', range: 98, speed: 0.35, pauseTicks: 140, phase: 0.0, palette: 'purple' },
      { type: 'steelPlatform', x: 100, y: 288, w: 120, h: 16 },
      { type: 'steelPlatform', x: 220, y: 308, w: 96, h: 14 },
      { type: 'steelPlatform', x: 310, y: 306, w: 146, h: 16 },
      { type: 'rockWall', x: 380, y: 250, w: 22, h: 56 },
      { type: 'steelPlatform', x: 380, y: 36, w: 22, h: 214 },
      { type: 'platform', x: 456, y: 306, w: 28, h: 16 },
      { type: 'rockWall', x: 484, y: 274, w: 46, h: 72 },
      { type: 'steelPlatform', x: 450, y: 366, w: 290, h: 18 }
    ];
    return finalizeStage({
      family: 'blocker_freeing_mechanics',
      silhouette: 'Vertical Elevator Phase + Lower BASH & MINE -> Blocker Hatch DRILL Release',
      name: 'ELEVATOR HATCH DRILLER',
      spawnX: 80, spawnY: 178, gateX: 696, gateY: 342,
      skills: { block: 1, bash: 1, mine: 1, drill: 1 },
      mechanics: ['Top-Synced Elevator Boarding', 'Dual Seal BASH + Monolith MINE', 'Blocker Hatch DRILL Conversion'],
      desc: '상단 엘리베이터(x=224)가 최상단에 있을 때 u1만 탑승하고 u2는 해치 위(x=142)에서 본대를 막으세요! 리프트가 하강해 u1이 격벽(BASH)과 암석(MINE)을 뚫고 출구 길에 닿은 뒤, u2에게 DRILL을 지시해 하층 승강장으로 본대를 내려보내세요!',
      shortcutHint: 'u2 x≈142 BLOCK → u1 리프트 하강 후 x≈374 BASH → x≈470 MINE → u2 DRILL 하강',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 142, y: 200, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK으로 리프트 추락 방지' },
        { skill: 'bash', unit: 1, at: { x: 374, y: 306, tol: 8 }, dir: 1, wait: 100, label: 'u1 리프트 하선 후 하층 격벽 BASH' },
        { skill: 'mine', unit: 1, at: { x: 470, y: 306, tol: 10 }, dir: 1, wait: 60, label: 'u1 하층 암벽 우하향 MINE' },
        { skill: 'drill', unit: 'blocker', at: { x: 142, y: 200, tol: 14 }, wait: 140, label: '개통 후 u2(BLOCK) DRILL → 하층 승강장 합류' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 리프트 하강 시 본대 추락 사망', plan: [
          { skill: 'bash', unit: 1, at: { x: 374, y: 306, tol: 8 }, dir: 1, wait: 180 }
        ] },
        { name: 'u2 DRILL 해제 없이 완료 시 1/16', plan: [
          { skill: 'block', unit: 2, at: { x: 142, y: 200, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 374, y: 306, tol: 8 }, dir: 1, wait: 180 },
          { skill: 'mine', unit: 1, at: { x: 470, y: 306, tol: 10 }, dir: 1, wait: 60 }
        ] }
      ]
    }, spec);
  }

  // --------------------------------------------------------------------------
  // 4. float_parachute_drop — Anti-Grav Drops (>110px lethal without FLOAT)
  // --------------------------------------------------------------------------
  function buildFloatParachuteDrop(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // seq: block > float > build > drill (plus jumpPad)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 150, w: 76, h: 16 },
        { type: 'platform', x: 124, y: 150, w: 28, h: 16 },
        { type: 'steelPlatform', x: 152, y: 150, w: 44, h: 16 },
        { type: 'steelPlatform', x: 100, y: 226, w: 80, h: 14 },
        { type: 'jumpPad', x: 148, y: 216, w: 30, h: 10, dir: 'up-right', power: 5.4 },
        { type: 'steelPlatform', x: 190, y: 296, w: 100, h: 16 },
        { type: 'jumpPad', x: 250, y: 286, w: 36, h: 10, dir: 'up-right', power: 8.6 },
        { type: 'steelPlatform', x: 360, y: 232, w: 80, h: 16 },
        { type: 'steelPlatform', x: 482, y: 208, w: 258, h: 20 }
      ];
      return finalizeStage({
        family: 'float_parachute_drop',
        silhouette: '146px Pioneer FLOAT Drop + Pad Catapult + Gap BUILD -> Blocker Bypass DRILL',
        name: 'PARACHUTE PAD RELAY',
        spawnX: 88, spawnY: 128, gateX: 696, gateY: 184,
        skills: { block: 1, float: 1, build: 1, drill: 1 },
        mechanics: ['146px Lethal Pioneer Drop', 'Half-Step Crowd Safety Pad', 'Pre-Built Bridge DRILL Release'],
        desc: '우측 낭떠러지는 낙차가 146px로 낙하산(FLOAT) 없이는 즉시 사망합니다! u2가 x=138에서 본대를 막고, u1만 뛰어내리며 공중에서 FLOAT을 펼쳐 패드(x=250) → 다리(BUILD)를 완성하세요. 이후 u2에게 DRILL을 써서 반층 안전 패드 우회로로 전원 합류하세요!',
        shortcutHint: 'u2 x≈138 BLOCK → u1 낙하 중 FLOAT → x≈434 BUILD → u2 DRILL로 반층 우회 합류',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 138, y: 150, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK으로 추락 차단' },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 192, x1: 230, y0: 152, y1: 230 }, wait: 10, label: '146px 수직 하강 중 FLOAT 전개' },
          { skill: 'build', unit: 1, at: { x: 434, y: 232, tol: 6 }, dir: 1, wait: 140, label: '패드 도약 후 심연 BUILD 가교' },
          { skill: 'drill', unit: 'blocker', at: { x: 138, y: 150, tol: 14 }, wait: 140, label: '완공 후 u2 DRILL → 안전 패드 우회!' }
        ],
        trapTests: [
          { name: 'FLOAT 미전개 시 u1 146px 추락 사망', plan: [{ skill: 'block', unit: 2, at: { x: 138, y: 150, tol: 6 }, dir: 1 }] },
          { name: 'BUILD 없이 DRILL 즉시 하강 (심연 추락)', plan: [
            { skill: 'block', unit: 2, at: { x: 138, y: 150, tol: 6 }, dir: 1 },
            { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 192, x1: 230, y0: 152, y1: 230 }, wait: 10 },
            { skill: 'drill', unit: 'blocker', at: { x: 138, y: 150, tol: 14 }, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // seq: climb > float > bash > bash (plus diagonalBeam)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 76, y: 130, w: 138, h: 16 },
        { type: 'rockWall', x: 60, y: 74, w: 22, h: 56 },
        { type: 'steelPlatform', x: 48, y: 36, w: 46, h: 38 },
        { type: 'rockWall', x: 192, y: 74, w: 22, h: 56 },
        { type: 'steelPlatform', x: 192, y: 60, w: 22, h: 14 },
        { type: 'steelPlatform', x: 48, y: 204, w: 72, h: 14 },
        { type: 'steelPlatform', x: 100, y: 230, w: 12, h: 40 },
        { type: 'steelPlatform', x: 110, y: 270, w: 160, h: 16 },
        { type: 'rockWall', x: 244, y: 214, w: 22, h: 56 },
        { type: 'steelPlatform', x: 244, y: 36, w: 22, h: 178 },
        { type: 'diagonalBeam', x: 266, y: 270, w: 96, h: 72, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 360, y: 356, w: 380, h: 18 }
      ];
      return finalizeStage({
        family: 'float_parachute_drop',
        silhouette: 'Right CLIMB + 140px FLOAT -> Bunker BASH + Beam -> Left Step BASH',
        name: 'PARACHUTE BEAM LOCK',
        spawnX: 138, spawnY: 108, gateX: 696, gateY: 332,
        skills: { climb: 1, float: 1, bash: 2 },
        mechanics: ['140px Mandatory Pioneer Drop', 'Lower Seal BASH + Beam Slide', 'Stepped Left Bypass BASH'],
        desc: '블록·드릴이 전혀 없는 순수 낙하산+해체 스테이지! u1이 우벽(x=192)을 CLIMB하고 140px 아래로 뛰어내리며 FLOAT으로 착지한 뒤 하단 격벽(x=244)을 BASH해 빔 통로를 엽니다. 이후 좌측 본대 벽을 BASH로 열어 계단 경로로 내려오세요!',
        shortcutHint: 'u1 CLIMB(x≈192) → FLOAT 착지 → x≈238 BASH → 본대 좌벽 x≈88 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 180, y: 130, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 투하 준비' },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 210, x1: 242, y0: 132, y1: 215 }, wait: 10, label: '140px 하강 중 FLOAT 착지' },
          { skill: 'bash', unit: 1, at: { x: 238, y: 270, tol: 8 }, dir: 1, wait: 100, label: 'u1 하층 격벽 BASH → 빔 출구 개방' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 88, y: 130, tol: 8 }, dir: -1, wait: 60, label: '본대 좌측 벽 BASH로 안전 계단 합류!' }
        ],
        trapTests: [
          { name: 'FLOAT 없이 낙하 시 u1 사망', plan: [{ skill: 'climb', unit: 1, at: { x: 180, y: 130, tol: 12 }, dir: 1 }] },
          { name: '하층 격벽 BASH 전 본대 해방 시 정체', plan: [{ skill: 'bash', unit: 1, at: { x: 88, y: 130, tol: 8 }, dir: -1 }] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // seq: climb > float > drill > bash (plus movingPlatform)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 76, y: 130, w: 144, h: 16 },
        { type: 'rockWall', x: 76, y: 74, w: 22, h: 56 },
        { type: 'steelPlatform', x: 64, y: 36, w: 44, h: 38 },
        { type: 'rockWall', x: 200, y: 74, w: 22, h: 56 },
        { type: 'steelPlatform', x: 200, y: 60, w: 22, h: 14 },
        { type: 'steelPlatform', x: 48, y: 206, w: 90, h: 14 },
        { type: 'steelPlatform', x: 130, y: 270, w: 150, h: 16 },
        { type: 'platform', x: 280, y: 270, w: 30, h: 16 },
        { type: 'steelPlatform', x: 310, y: 270, w: 24, h: 16 },
        { type: 'steelPlatform', x: 320, y: 190, w: 14, h: 80 },
        { type: 'steelPlatform', x: 248, y: 290, w: 12, h: 48 },
        { type: 'steelPlatform', x: 260, y: 338, w: 68, h: 16 },
        { type: 'movingPlatform', x: 280, y: 336, w: 144, h: 18, axis: 'horizontal', range: 30, speed: 0.85, pauseTicks: 16, phase: 0.55, palette: 'cyan' },
        { type: 'steelPlatform', x: 420, y: 338, w: 320, h: 20 }
      ];
      return finalizeStage({
        family: 'float_parachute_drop',
        silhouette: '140px Right FLOAT -> Shuttle Trapdoor DRILL -> Left Step BASH',
        name: 'SHUTTLE PARACHUTE HATCH',
        spawnX: 140, spawnY: 108, gateX: 696, gateY: 314,
        skills: { climb: 1, float: 1, drill: 1, bash: 1 },
        mechanics: ['140px Mandatory Pioneer FLOAT', 'Shuttle Roof DRILL Hatch', 'Stepped Left Crowd Bypass'],
        desc: 'u1이 우측(x=200)을 넘어 140px 고공 낙하에서 FLOAT으로 살아남은 뒤, 중앙 승강장 위(x=294) 해치를 DRILL로 뚫어 아래 수평 셔틀을 열어야 합니다. 이후 좌측 본대를 BASH해 셔틀에 태워 탈출하세요!',
        shortcutHint: 'u1 CLIMB(x≈200) → FLOAT 착지 → x≈294 DRILL → 본대 좌벽 x≈104 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 188, y: 130, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 출발' },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 218, x1: 252, y0: 132, y1: 215 }, wait: 10, label: '140px 하강 FLOAT 전개' },
          { skill: 'drill', unit: 1, at: { x: 294, y: 270, tol: 10 }, dir: 1, wait: 100, label: 'u1 셔틀 천장 해치 DRILL' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 104, y: 130, tol: 8 }, dir: -1, wait: 60, label: '본대 좌벽 BASH → 안전 계단+셔틀 합류!' }
        ],
        trapTests: [
          { name: 'FLOAT 없이 추락 시 u1 사망', plan: [{ skill: 'climb', unit: 1, at: { x: 188, y: 130, tol: 12 }, dir: 1 }] },
          { name: 'DRILL 전 본대 해방 시 해치 막힘', plan: [{ skill: 'bash', unit: 1, at: { x: 104, y: 130, tol: 8 }, dir: -1 }] }
        ]
      }, spec);
    }

    // tw === 'd': block > float > mine > build > drill (plus triangleSlope)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 140, w: 76, h: 16 },
      { type: 'platform', x: 124, y: 140, w: 28, h: 16 },
      { type: 'steelPlatform', x: 152, y: 140, w: 20, h: 16 },
      { type: 'steelPlatform', x: 80, y: 216, w: 76, h: 14 },
      { type: 'steelPlatform', x: 150, y: 280, w: 104, h: 16 },
      { type: 'platform', x: 254, y: 280, w: 28, h: 16 },
      { type: 'rockWall', x: 282, y: 248, w: 46, h: 72 },
      { type: 'steelPlatform', x: 250, y: 344, w: 150, h: 16 },
      { type: 'triangleSlope', x: 444, y: 290, w: 100, h: 54, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 544, y: 290, w: 196, h: 20 }
    ];
    return finalizeStage({
      family: 'float_parachute_drop',
      silhouette: '140px Drop FLOAT + Monolith MINE + Slope BUILD -> Blocker Hatch DRILL',
      name: 'WEDGE DROP FOUNDRY',
      spawnX: 88, spawnY: 118, gateX: 696, gateY: 266,
      skills: { block: 1, float: 1, mine: 1, build: 1, drill: 1 },
      mechanics: ['140px FLOAT Entry', 'Monolith MINE + Slope-Approach BUILD', 'Double-Drop Safe DRILL Release'],
      desc: 'u2가 해치(x=138)를 지키는 동안 u1이 140px 절벽 아래로 FLOAT 낙하한 뒤 암벽(x=282) MINE → 경사로 앞 심연 BUILD까지 완공하세요. 마지막으로 u2에게 DRILL을 지시하면 중간 계단을 거쳐 전원 안전하게 따라 내려옵니다!',
      shortcutHint: 'u2 x≈138 BLOCK → u1 FLOAT → x≈268 MINE → x≈394 BUILD → u2 DRILL 해제',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 138, y: 140, tol: 6 }, dir: 1, label: 'u2 해치 BLOCK 본대 정지' },
        { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 168, x1: 204, y0: 142, y1: 225 }, wait: 10, label: 'u1 140px 절벽 FLOAT 강하' },
        { skill: 'mine', unit: 1, at: { x: 268, y: 280, tol: 10 }, dir: 1, wait: 100, label: 'u1 암벽 우하향 MINE' },
        { skill: 'build', unit: 1, at: { x: 394, y: 344, tol: 6 }, dir: 1, wait: 60, label: 'u1 우향 경사로 앞 BUILD 다리' },
        { skill: 'drill', unit: 'blocker', at: { x: 138, y: 140, tol: 14 }, wait: 140, label: '완공 후 u2 DRILL → 안전 2단 하강 합류!' }
      ],
      trapTests: [
        { name: 'FLOAT 없이 하강 시 u1 사망', plan: [{ skill: 'block', unit: 2, at: { x: 138, y: 140, tol: 6 }, dir: 1 }] },
        { name: 'BUILD 없이 DRILL 해제 (경사로 앞 추락)', plan: [
          { skill: 'block', unit: 2, at: { x: 138, y: 140, tol: 6 }, dir: 1 },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 168, x1: 204, y0: 142, y1: 225 }, wait: 10 },
          { skill: 'mine', unit: 1, at: { x: 268, y: 280, tol: 10 }, dir: 1, wait: 100 },
          { skill: 'drill', unit: 'blocker', at: { x: 138, y: 140, tol: 14 }, wait: 100 }
        ] }
      ]
    }, spec);
  }

  // --------------------------------------------------------------------------
  // 5. pioneer_loop_gauntlet — Multi-Stage Pioneer Construction (twists a, b, c)
  // --------------------------------------------------------------------------
  function buildPioneerLoopGauntlet(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // seq: climb > build > bash > mine > bash (plus diagonalBeam)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 150, w: 130, h: 16 },
        { type: 'rockWall', x: 148, y: 94, w: 22, h: 56 },
        { type: 'steelPlatform', x: 148, y: 80, w: 22, h: 14 },
        { type: 'diagonalBeam', x: 176, y: 150, w: 90, h: 70, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 264, y: 236, w: 76, h: 16 },
        { type: 'steelPlatform', x: 382, y: 212, w: 100, h: 16 },
        { type: 'rockWall', x: 430, y: 156, w: 22, h: 56 },
        { type: 'steelPlatform', x: 430, y: 36, w: 22, h: 120 },
        { type: 'platform', x: 482, y: 212, w: 28, h: 16 },
        { type: 'rockWall', x: 510, y: 180, w: 46, h: 72 },
        { type: 'steelPlatform', x: 480, y: 280, w: 260, h: 20 }
      ];
      return finalizeStage({
        family: 'pioneer_loop_gauntlet',
        silhouette: 'Beam Gauntlet -> BUILD -> Seal BASH -> Monolith MINE -> Crowd BASH',
        name: 'FIVE-ACT PIONEER TRIAL',
        spawnX: 90, spawnY: 128, gateX: 696, gateY: 256,
        skills: { climb: 1, build: 1, bash: 2, mine: 1 },
        mechanics: ['5-Step Single Pioneer Chain', 'Sequential Chasm-Seal-Monolith', 'Full-Route Crowd Release'],
        desc: '5단 선발대 개척 코스! u1이 CLIMB으로 빔을 타고 내려가 심연 가교(BUILD) → 중간 격벽(BASH) → 암석(MINE)까지 한 번에 모두 완공한 뒤, 마지막 BASH로 본대를 풀어 5연속 공사를 한 번에 통과하세요!',
        shortcutHint: 'u1 CLIMB(x≈148) → x≈334 BUILD → x≈424 BASH → x≈496 MINE → 본대 x≈148 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 136, y: 150, tol: 12 }, dir: 1, label: 'u1 1차 격벽 CLIMB 단독 진입' },
          { skill: 'build', unit: 1, at: { x: 334, y: 236, tol: 6 }, dir: 1, wait: 100, label: 'u1 빔 하단 심연 BUILD' },
          { skill: 'bash', unit: 1, at: { x: 424, y: 212, tol: 8 }, dir: 1, wait: 140, label: 'u1 중간 격벽 BASH' },
          { skill: 'mine', unit: 1, at: { x: 496, y: 212, tol: 10 }, dir: 1, wait: 40, label: 'u1 우측 암벽 우하향 MINE' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 150, tol: 8 }, dir: 1, wait: 100, label: '전 구간 개통 후 본대 BASH!' }
        ],
        trapTests: [
          { name: '공사 전 본대 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 142, y: 150, tol: 8 }, dir: 1 }] },
          { name: 'BASH 후 MINE 없이 본대 해방 (암석에 정체)', plan: [
            { skill: 'climb', unit: 1, at: { x: 136, y: 150, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 334, y: 236, tol: 6 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 1, at: { x: 424, y: 212, tol: 8 }, dir: 1, wait: 140 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 150, tol: 8 }, dir: 1, wait: 60 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // seq: block > climb > mine > build > bash > drill (plus movingPlatform)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 180, w: 80, h: 16 },
        { type: 'platform', x: 128, y: 180, w: 28, h: 16 },
        { type: 'steelPlatform', x: 156, y: 180, w: 40, h: 16 },
        { type: 'rockWall', x: 196, y: 124, w: 22, h: 56 },
        { type: 'steelPlatform', x: 196, y: 110, w: 22, h: 14 },
        { type: 'steelPlatform', x: 218, y: 180, w: 30, h: 16 },
        { type: 'platform', x: 248, y: 180, w: 28, h: 16 },
        { type: 'rockWall', x: 276, y: 148, w: 46, h: 72 },
        { type: 'steelPlatform', x: 120, y: 248, w: 250, h: 16 },
        { type: 'steelPlatform', x: 408, y: 224, w: 42, h: 16 },
        { type: 'movingPlatform', x: 416, y: 222, w: 112, h: 18, axis: 'horizontal', range: 32, speed: 0.85, pauseTicks: 16, phase: 0.0, palette: 'cyan' },
        { type: 'steelPlatform', x: 544, y: 226, w: 196, h: 20 },
        { type: 'rockWall', x: 600, y: 170, w: 22, h: 56 },
        { type: 'steelPlatform', x: 600, y: 36, w: 22, h: 134 }
      ];
      return finalizeStage({
        family: 'pioneer_loop_gauntlet',
        silhouette: 'Hatch BLOCK + CLIMB -> MINE + BUILD -> Shuttle -> Seal BASH -> DRILL',
        name: 'SIX-GEAR SHUTTLE WORKS',
        spawnX: 88, spawnY: 158, gateX: 696, gateY: 202,
        skills: { block: 1, climb: 1, mine: 1, build: 1, bash: 1, drill: 1 },
        mechanics: ['6-Skill Sequence Precision', 'Elevated Monolith Bypass', 'Shuttle + Final Vault BASH + DRILL Release'],
        desc: '6종 스킬 연계 챌린지! u2가 상단 해치(x=142)에서 본대를 붙드는 사이, u1이 CLIMB → 암석 MINE → 셔틀 앞 가교 BUILD → 셔틀 횡단 → 최종 금고 벽 BASH까지 완수하고 마지막에 u2를 DRILL로 내려보내 합류하세요!',
        shortcutHint: 'u2 x≈142 BLOCK → u1 CLIMB → MINE → BUILD → 셔틀 → BASH → u2 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 142, y: 180, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK 정지' },
          { skill: 'climb', unit: 1, at: { x: 184, y: 180, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 출발' },
          { skill: 'mine', unit: 1, at: { x: 262, y: 180, tol: 10 }, dir: 1, wait: 40, label: 'u1 상층 암석 우하향 MINE' },
          { skill: 'build', unit: 1, at: { x: 364, y: 248, tol: 6 }, dir: 1, wait: 80, label: 'u1 셔틀 진입로 BUILD' },
          { skill: 'bash', unit: 1, at: { x: 594, y: 226, tol: 8 }, dir: 1, wait: 160, label: 'u1 셔틀 횡단 후 출구 벽 BASH' },
          { skill: 'drill', unit: 'blocker', at: { x: 142, y: 180, tol: 14 }, wait: 100, label: '개통 후 u2(BLOCK) DRILL → 셔틀 합류!' }
        ],
        trapTests: [
          { name: '선발 완공 전 u2 즉시 DRILL (심연 추락)', plan: [
            { skill: 'block', unit: 2, at: { x: 142, y: 180, tol: 6 }, dir: 1 },
            { skill: 'drill', unit: 'blocker', at: { x: 142, y: 180, tol: 14 }, wait: 20 }
          ] },
          { name: 'BASH 없이 DRILL 해제 (x=600 금고 벽 정체)', plan: [
            { skill: 'block', unit: 2, at: { x: 142, y: 180, tol: 6 }, dir: 1 },
            { skill: 'climb', unit: 1, at: { x: 184, y: 180, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 262, y: 180, tol: 10 }, dir: 1, wait: 40 },
            { skill: 'build', unit: 1, at: { x: 364, y: 248, tol: 6 }, dir: 1, wait: 80 },
            { skill: 'drill', unit: 'blocker', at: { x: 142, y: 180, tol: 14 }, wait: 120 }
          ] }
        ]
      }, spec);
    }

    // tw === 'c': climb > float > build > mine > bash (plus triangleSlope + jumpPad)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 76, y: 130, w: 144, h: 16 },
      { type: 'rockWall', x: 76, y: 74, w: 22, h: 56 },
      { type: 'steelPlatform', x: 64, y: 36, w: 44, h: 38 },
      { type: 'rockWall', x: 200, y: 74, w: 22, h: 56 },
      { type: 'steelPlatform', x: 200, y: 60, w: 22, h: 14 },
      { type: 'steelPlatform', x: 48, y: 202, w: 80, h: 14 },
      { type: 'steelPlatform', x: 110, y: 270, w: 96, h: 16 },
      { type: 'jumpPad', x: 150, y: 260, w: 34, h: 10, dir: 'up-right', power: 5.5 },
      { type: 'steelPlatform', x: 210, y: 270, w: 110, h: 16 },
      { type: 'steelPlatform', x: 362, y: 246, w: 50, h: 16 },
      { type: 'platform', x: 412, y: 246, w: 28, h: 16 },
      { type: 'rockWall', x: 440, y: 214, w: 46, h: 72 },
      { type: 'steelPlatform', x: 410, y: 310, w: 140, h: 16 },
      { type: 'triangleSlope', x: 550, y: 260, w: 92, h: 50, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 642, y: 260, w: 98, h: 20 }
    ];
    return finalizeStage({
      family: 'pioneer_loop_gauntlet',
      silhouette: '140px FLOAT -> BUILD + Monolith MINE -> Wedge Ascent -> Left BASH Release',
      name: 'SKYDROP WEDGE GAUNTLET',
      spawnX: 140, spawnY: 108, gateX: 696, gateY: 236,
      skills: { climb: 1, float: 1, build: 1, mine: 1, bash: 1 },
      mechanics: ['140px Pioneer FLOAT Drop', 'Mid-Air Gap BUILD + MINE', 'Crowd Step-Pad Bypass + BASH'],
      desc: '선발대의 140px FLOAT 강하와 계단(BUILD)·굴착(MINE), 그리고 본대의 점프패드 계단 우회가 맞물리는 스테이지! u1이 오른쪽으로 내려가 경사로까지 가는 모든 공사를 끝내면, 좌측 본대를 BASH로 풀어 함께 쐐기 언덕을 오르세요!',
      shortcutHint: 'u1 CLIMB(x≈200) → FLOAT → x≈314 BUILD → x≈426 MINE → 본대 좌벽 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 188, y: 130, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 출격' },
        { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 218, x1: 252, y0: 132, y1: 215 }, wait: 10, label: '140px 낙하 중 FLOAT 전개' },
        { skill: 'build', unit: 1, at: { x: 314, y: 270, tol: 6 }, dir: 1, wait: 100, label: 'u1 심연 BUILD 가교' },
        { skill: 'mine', unit: 1, at: { x: 426, y: 246, tol: 10 }, dir: 1, wait: 140, label: 'u1 암벽 우하향 MINE 돌파' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 104, y: 130, tol: 8 }, dir: -1, wait: 100, label: '본대 좌벽 BASH → 안전 패드 우회 합류!' }
      ],
      trapTests: [
        { name: 'FLOAT 없이 추락 시 u1 사망', plan: [{ skill: 'climb', unit: 1, at: { x: 188, y: 130, tol: 12 }, dir: 1 }] },
        { name: 'MINE 전 좌벽 BASH (암석에 막힘)', plan: [{ skill: 'bash', unit: 1, at: { x: 104, y: 130, tol: 8 }, dir: -1 }] }
      ]
    }, spec);
  }

  // --------------------------------------------------------------------------
  // 6. grand_causal_citadel — APEX Finale Triplet (S108, S109, S110)
  // --------------------------------------------------------------------------
  function buildGrandCausalCitadel(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // S108 APEX: block > climb > float > mine > build > drill (diagonalBeam + jumpPad)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 160, w: 80, h: 16 },
        { type: 'platform', x: 128, y: 160, w: 28, h: 16 },
        { type: 'steelPlatform', x: 156, y: 160, w: 40, h: 16 },
        { type: 'rockWall', x: 196, y: 104, w: 22, h: 56 },
        { type: 'steelPlatform', x: 196, y: 90, w: 22, h: 14 },
        { type: 'steelPlatform', x: 100, y: 234, w: 90, h: 14 },
        { type: 'jumpPad', x: 156, y: 224, w: 30, h: 10, dir: 'up-right', power: 5.5 },
        { type: 'steelPlatform', x: 214, y: 300, w: 86, h: 16 },
        { type: 'jumpPad', x: 262, y: 290, w: 34, h: 10, dir: 'up-right', power: 8.6 },
        { type: 'steelPlatform', x: 374, y: 232, w: 66, h: 16 },
        { type: 'diagonalBeam', x: 440, y: 232, w: 80, h: 60, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 516, y: 304, w: 34, h: 16 },
        { type: 'platform', x: 550, y: 304, w: 28, h: 16 },
        { type: 'rockWall', x: 578, y: 272, w: 44, h: 66 },
        { type: 'steelPlatform', x: 544, y: 364, w: 86, h: 14 },
        { type: 'steelPlatform', x: 670, y: 340, w: 70, h: 20 }
      ];
      return finalizeStage({
        family: 'grand_causal_citadel',
        silhouette: 'APEX I: Hatch BLOCK + CLIMB + FLOAT + Double Pad + Beam + MINE + BUILD -> DRILL',
        name: 'GRAND CITADEL I: SKYDROP BEAM',
        spawnX: 88, spawnY: 138, gateX: 706, gateY: 316,
        skills: { block: 1, climb: 1, float: 1, mine: 1, build: 1, drill: 1 },
        mechanics: ['APEX 6-Skill Relay', '140px Drop + Dual JumpPad + DiagonalBeam', 'Pre-Built End Bridge DRILL Release'],
        desc: '대단원 APEX 1부! u2가 해치 위를 지키는 사이, u1은 CLIMB → 140px 고공 FLOAT → 대형 점프패드 → 빔 슬라이딩 → 암벽 MINE → 최후의 다리 BUILD까지 5단 공정을 완수합니다. 마지막으로 u2를 DRILL로 내려보내 반층 패드 우회로로 전원 합류하세요!',
        shortcutHint: 'u2 x≈142 BLOCK → u1 CLIMB → FLOAT → 패드·빔 → x≈564 MINE → x≈624 BUILD → u2 DRILL',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 142, y: 160, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK 대기' },
          { skill: 'climb', unit: 1, at: { x: 184, y: 160, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 출발' },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 214, x1: 248, y0: 162, y1: 245 }, wait: 10, label: '140px 수직 낙하 FLOAT 전개' },
          { skill: 'mine', unit: 1, at: { x: 564, y: 304, tol: 10 }, dir: 1, wait: 160, label: '패드·빔 통과 후 암벽 MINE' },
          { skill: 'build', unit: 1, at: { x: 624, y: 364, tol: 6 }, dir: 1, wait: 60, label: 'u1 최후 심연 BUILD 완공' },
          { skill: 'drill', unit: 'blocker', at: { x: 142, y: 160, tol: 14 }, wait: 140, label: '완공 후 u2 DRILL → 안전 우회 합류!' }
        ],
        trapTests: [
          { name: 'FLOAT 없이 낙하 시 u1 추락사', plan: [
            { skill: 'block', unit: 2, at: { x: 142, y: 160, tol: 6 }, dir: 1 },
            { skill: 'climb', unit: 1, at: { x: 184, y: 160, tol: 12 }, dir: 1 }
          ] },
          { name: 'BUILD 전 조기 DRILL 해제 시 심연 추락', plan: [
            { skill: 'block', unit: 2, at: { x: 142, y: 160, tol: 6 }, dir: 1 },
            { skill: 'climb', unit: 1, at: { x: 184, y: 160, tol: 12 }, dir: 1 },
            { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 214, x1: 248, y0: 162, y1: 245 }, wait: 10 },
            { skill: 'mine', unit: 1, at: { x: 564, y: 304, tol: 10 }, dir: 1, wait: 160 },
            { skill: 'drill', unit: 'blocker', at: { x: 142, y: 160, tol: 14 }, wait: 60 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // S109 APEX: climb > build > mine > bash > build > bash (movingPlatform + triangleSlope)
      const elements = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 48, y: 150, w: 156, h: 16 },
        { type: 'rockWall', x: 146, y: 94, w: 22, h: 56 },
        { type: 'steelPlatform', x: 146, y: 80, w: 22, h: 14 },
        { type: 'steelPlatform', x: 246, y: 126, w: 50, h: 16 },
        { type: 'platform', x: 296, y: 126, w: 28, h: 16 },
        { type: 'rockWall', x: 324, y: 94, w: 44, h: 66 },
        { type: 'steelPlatform', x: 286, y: 192, w: 158, h: 16 },
        { type: 'steelPlatform', x: 274, y: 148, w: 12, h: 44 },
        { type: 'rockWall', x: 392, y: 136, w: 22, h: 56 },
        { type: 'steelPlatform', x: 392, y: 36, w: 22, h: 100 },
        { type: 'movingPlatform', x: 414, y: 190, w: 112, h: 18, axis: 'horizontal', range: 30, speed: 0.85, pauseTicks: 16, phase: 0.0, palette: 'purple' },
        { type: 'steelPlatform', x: 540, y: 192, w: 38, h: 16 },
        { type: 'triangleSlope', x: 618, y: 146, w: 68, h: 46, direction: 'upRight', isSteel: true },
        { type: 'steelPlatform', x: 686, y: 146, w: 54, h: 20 }
      ];
      return finalizeStage({
        family: 'grand_causal_citadel',
        silhouette: 'APEX II: Zero-BLOCK Twin-BUILD + MINE + Shuttle + Dual BASH + Slope Finale',
        name: 'GRAND CITADEL II: IRON SKYLINE',
        spawnX: 88, spawnY: 128, gateX: 712, gateY: 122,
        skills: { climb: 1, build: 2, mine: 1, bash: 2 },
        mechanics: ['APEX Zero-BLOCK Relay', 'Dual Chasm BUILD + Monolith MINE', 'Shuttle + Final TriangleSlope Ascent'],
        desc: '대단원 APEX 2부! BLOCK 없이 6연속 공정을 밟는 스카이라인! u1이 CLIMB → 1차 가교 BUILD → 암석 MINE → 내부 격벽 BASH → 셔틀 횡단 → 경사로 앞 2차 가교 BUILD까지 모두 완성한 뒤, 본대를 BASH로 풀어 하늘 성채를 함께 등정하세요!',
        shortcutHint: 'u1 CLIMB → x≈198 BUILD → x≈310 MINE → x≈386 BASH → 셔틀 후 x≈572 BUILD → 본대 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 134, y: 150, tol: 12 }, dir: 1, label: 'u1 자연 댐 CLIMB 단독 출발' },
          { skill: 'build', unit: 1, at: { x: 198, y: 150, tol: 6 }, dir: 1, wait: 40, label: 'u1 상층 1차 심연 BUILD' },
          { skill: 'mine', unit: 1, at: { x: 310, y: 126, tol: 10 }, dir: 1, wait: 100, label: 'u1 공중 벙커 우하향 MINE' },
          { skill: 'bash', unit: 1, at: { x: 386, y: 192, tol: 8 }, dir: 1, wait: 60, label: 'u1 셔틀 승강장 격벽 BASH' },
          { skill: 'build', unit: 1, at: { x: 572, y: 192, tol: 6 }, dir: 1, wait: 160, label: 'u1 셔틀 횡단 후 경사로 앞 2차 BUILD' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 140, y: 150, tol: 8 }, dir: 1, wait: 120, label: '하늘 회랑 완공! 본대 BASH 전원 돌파' }
        ],
        trapTests: [
          { name: '선발 완공 전 본대 즉시 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 140, y: 150, tol: 8 }, dir: 1 }] },
          { name: '2차 BUILD 생략 후 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 134, y: 150, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 198, y: 150, tol: 6 }, dir: 1, wait: 40 },
            { skill: 'mine', unit: 1, at: { x: 310, y: 126, tol: 10 }, dir: 1, wait: 100 },
            { skill: 'bash', unit: 1, at: { x: 386, y: 192, tol: 8 }, dir: 1, wait: 60 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 140, y: 150, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    // tw === 'c' (S110 FINAL APEX): block > climb > float > bash > mine > build > drill (ALL 4 dynamic elements!)
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'steelPlatform', x: 48, y: 156, w: 60, h: 16 },
      { type: 'platform', x: 108, y: 156, w: 28, h: 16 },
      { type: 'steelPlatform', x: 136, y: 156, w: 88, h: 16 },
      { type: 'rockWall', x: 224, y: 100, w: 22, h: 56 },
      { type: 'steelPlatform', x: 224, y: 86, w: 22, h: 14 },
      { type: 'steelPlatform', x: 96, y: 226, w: 50, h: 14 },
      { type: 'movingPlatform', x: 150, y: 224, w: 56, h: 16, axis: 'horizontal', range: 22, speed: 0.9, pauseTicks: 140, phase: 0.0, palette: 'red' },
      { type: 'steelPlatform', x: 204, y: 296, w: 110, h: 16 },
      { type: 'jumpPad', x: 276, y: 286, w: 34, h: 10, dir: 'up-right', power: 7.8 },
      { type: 'steelPlatform', x: 356, y: 224, w: 126, h: 16 },
      { type: 'rockWall', x: 446, y: 168, w: 22, h: 56 },
      { type: 'steelPlatform', x: 446, y: 36, w: 22, h: 132 },
      { type: 'diagonalBeam', x: 482, y: 228, w: 50, h: 54, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 528, y: 294, w: 14, h: 16 },
      { type: 'platform', x: 542, y: 294, w: 24, h: 16 },
      { type: 'rockWall', x: 566, y: 262, w: 34, h: 66 },
      { type: 'steelPlatform', x: 530, y: 354, w: 78, h: 16 },
      { type: 'triangleSlope', x: 644, y: 296, w: 48, h: 36, direction: 'upRight', isSteel: true },
      { type: 'steelPlatform', x: 692, y: 296, w: 48, h: 20 }
    ];
    return finalizeStage({
      family: 'grand_causal_citadel',
      silhouette: 'FINAL APEX S110: 7-Step Grand Mastery (Shuttle + Pad + Beam + Slope + All Pioneer Skills)',
      name: 'GRAND CITADEL III: CROWN FINALE',
      spawnX: 78, spawnY: 134, gateX: 716, gateY: 272,
      skills: { block: 1, climb: 1, float: 1, bash: 1, mine: 1, build: 1, drill: 1 },
      mechanics: ['Grand Finale 7-Step Chain', 'MovingPlatform + JumpPad + DiagonalBeam + TriangleSlope', 'Full Living Blocker Release'],
      desc: '캠페인 V10 최종 스테이지 110! u2가 해치를 방어하는 사이 u1이 CLIMB → 140px FLOAT → 점프패드 도약 → 격벽 BASH → 빔 하강 → 암벽 MINE → 경사로 가교 BUILD까지 6개 장벽을 돌파합니다. 마지막으로 u2를 DRILL로 내려보내 셔틀과 패드를 거쳐 전원 대관식을 완수하세요!',
      shortcutHint: 'u2 BLOCK → u1 CLIMB → FLOAT → 패드 후 x≈440 BASH → 빔 → x≈554 MINE → x≈602 BUILD → u2 DRILL',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 122, y: 156, tol: 6 }, dir: 1, label: 'u2 상단 해치 BLOCK 수비' },
        { skill: 'climb', unit: 1, at: { x: 212, y: 156, tol: 12 }, dir: 1, label: 'u1 우벽 CLIMB 대장정 시작' },
        { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 242, x1: 278, y0: 158, y1: 240 }, wait: 10, label: '140px 고공 FLOAT 착지' },
        { skill: 'bash', unit: 1, at: { x: 440, y: 224, tol: 8 }, dir: 1, wait: 100, label: '패드 착지 후 중앙 격벽 BASH' },
        { skill: 'mine', unit: 1, at: { x: 554, y: 294, tol: 10 }, dir: 1, wait: 100, label: '빔 하단 암벽 우하향 MINE' },
        { skill: 'build', unit: 1, at: { x: 602, y: 354, tol: 6 }, dir: 1, wait: 60, label: '경사로 앞 마지막 심연 BUILD' },
        { skill: 'drill', unit: 'blocker', at: { x: 122, y: 156, tol: 14 }, wait: 140, label: '전 구간 개통! u2 DRILL → 셔틀+패드 전원 승천!' }
      ],
      trapTests: [
        { name: 'FLOAT 미전개 시 u1 추락 사망', plan: [
          { skill: 'block', unit: 2, at: { x: 122, y: 156, tol: 6 }, dir: 1 },
          { skill: 'climb', unit: 1, at: { x: 212, y: 156, tol: 12 }, dir: 1 }
        ] },
        { name: 'BUILD 없이 조기 DRILL 시 최종 심연 추락', plan: [
          { skill: 'block', unit: 2, at: { x: 122, y: 156, tol: 6 }, dir: 1 },
          { skill: 'climb', unit: 1, at: { x: 212, y: 156, tol: 12 }, dir: 1 },
          { skill: 'float', unit: 1, state: 'FALLING', rg: { x0: 242, x1: 278, y0: 158, y1: 240 }, wait: 10 },
          { skill: 'bash', unit: 1, at: { x: 440, y: 224, tol: 8 }, dir: 1, wait: 100 },
          { skill: 'mine', unit: 1, at: { x: 554, y: 294, tol: 10 }, dir: 1, wait: 100 },
          { skill: 'drill', unit: 'blocker', at: { x: 122, y: 156, tol: 14 }, wait: 80 }
        ] }
      ]
    }, spec);
  }

  const BUILDERS = {
    timed_fuse_courier: buildTimedFuseCourier,
    zero_block_dam_evolution: buildZeroBlockDamEvolution,
    blocker_freeing_mechanics: buildBlockerFreeingMechanics,
    float_parachute_drop: buildFloatParachuteDrop,
    pioneer_loop_gauntlet: buildPioneerLoopGauntlet,
    grand_causal_citadel: buildGrandCausalCitadel
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  if (root) {
    root.V10Group3 = BUILDERS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
