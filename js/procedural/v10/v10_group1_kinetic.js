/* ============================================================================
 * v10_group1_kinetic.js — Archetypes 1–6 (24 distinct stages)
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v10_helpers.js').V10Helpers : root.V10Helpers;

  /* ==========================================================================
   * 1. VERTICAL PISTON LOCK (a, b, c, d)
   * ========================================================================*/
  function buildVerticalPistonLock(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 38, 372),
        { type: 'steelPlatform', x: 48, y: 350, w: 704, h: 22 },
        { type: 'steelPlatform', x: 44, y: 38, w: 16, h: 314 },
        { type: 'steelPlatform', x: 740, y: 38, w: 16, h: 314 },
        { type: 'rockWall', x: 206, y: 294, w: 28, h: 56 },
        { type: 'steelPlatform', x: 206, y: 226, w: 108, h: 16 },
        { type: 'steelPlatform', x: 206, y: 242, w: 28, h: 52 },
        { type: 'steelPlatform', x: 298, y: 242, w: 16, h: 80 },
        { type: 'steelPlatform', x: 368, y: 226, w: 16, h: 124 },
        { type: 'jumpPad', x: 322, y: 340, w: 36, h: 10, dir: 'up', power: 11.4 },
        { type: 'rockWall', x: 314, y: 226, w: 54, h: 26 },
        // MovingPlatform catches apex at y=148 (x=296..416, range=64 -> reaches x=480) overlapping dock x=446..740!
        { type: 'movingPlatform', x: 296, y: 148, w: 120, h: 16, axis: 'horizontal', range: 64, speed: 0.7, pauseTicks: 30, phase: 0.0, palette: 'cyan' },
        { type: 'steelPlatform', x: 446, y: 148, w: 294, h: 18 }
      ];

      return finalizeStage({
        family: 'vertical_piston_lock',
        silhouette: 'Vertical Shaft + Overhead Moving Catcher',
        name: 'PISTON SKY-VALVE',
        spawnX: 100, spawnY: 332, gateX: 690, gateY: 124,
        skills: { climb: 1, drill: 1, bash: 1 },
        mechanics: ['Vertical JumpPad (dir:up)', 'One-Way MovingPlatform Apex Catcher', 'Ceiling Plug DRILL'],
        desc: '수직 피스톤 패드가 위쪽 암석 마개에 막혀 제자리 헛점프만 반복합니다. 선발대 1명이 격리벽을 등반(CLIMB)해 마개 위에서 수직 굴착(DRILL)으로 천장을 뚫으면, 유닛들이 패드를 타고 상공의 이동 발판을 아래에서 뚫고 올라가 착지합니다!',
        shortcutHint: 'u1 CLIMB(x≈206) → 마개(x≈340, y=226) DRILL → 본대 격리벽 BASH 해방',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 192, y: 350, tol: 12 }, dir: 1, label: 'u1 격리벽 CLIMB 등반' },
          { skill: 'drill', unit: 1, at: { x: 340, y: 226, tol: 8 }, dir: 1, label: 'u1 수직 피스톤 암석 마개 DRILL 개통' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 200, y: 350, tol: 8 }, dir: 1, wait: 120, label: '개통 후 본대 격리벽 BASH 해방' }
        ],
        trapTests: [
          { name: '마개 개통 없이 본대 격리벽 즉시 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 200, y: 350, tol: 8 }, dir: 1 }] },
          { name: 'u1 등반만 하고 마개 DRILL 미실행', plan: [{ skill: 'climb', unit: 1, at: { x: 192, y: 350, tol: 12 }, dir: 1 }] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      const elements = [
        ...frameBorders(s, 36, 372),
        { type: 'steelPlatform', x: 48, y: 350, w: 704, h: 22 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 316 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 316 },
        { type: 'rockWall', x: 192, y: 294, w: 28, h: 56 },
        { type: 'steelPlatform', x: 192, y: 170, w: 104, h: 14 },
        { type: 'steelPlatform', x: 192, y: 184, w: 28, h: 110 },
        { type: 'jumpPad', x: 254, y: 340, w: 34, h: 10, dir: 'up-right', power: 13.0 },
        { type: 'rockWall', x: 296, y: 170, w: 34, h: 24 },
        { type: 'steelPlatform', x: 322, y: 214, w: 198, h: 16 },
        { type: 'steelPlatform', x: 382, y: 230, w: 18, h: 120 },
        { type: 'steelPlatform', x: 564, y: 192, w: 176, h: 16 },
        { type: 'steelPlatform', x: 510, y: 116, w: 14, h: 64 }
      ];

      return finalizeStage({
        family: 'vertical_piston_lock',
        silhouette: 'Skylight Shaft + Upper Chasm Balcony',
        name: 'SKYLIGHT PISTON',
        spawnX: 96, spawnY: 332, gateX: 688, gateY: 168,
        skills: { climb: 1, mine: 1, build: 1, bash: 1 },
        mechanics: ['Vertical Skylight MINE', 'JumpPad Trajectory Clearance', 'Upper Chasm BUILD'],
        desc: '대각 점프패드의 상승 궤도를 두꺼운 암석 채광창(Skylight)이 가로막고 있습니다. 선발대가 상단 통로로 등반해 대각선 굴착(MINE)으로 채광창을 비스듬히 뚫으면 점프 궤도가 열리고, 상층 발코니 틈새에 계단(BUILD)을 놓아 본대를 구출할 수 있습니다!',
        shortcutHint: 'u1 CLIMB(x≈192) → 채광창 상단(x≈292, y=170) MINE → 발코니 끝(x≈516) BUILD → 본대 격리벽 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 178, y: 350, tol: 12 }, dir: 1, label: 'u1 상단 통로 CLIMB' },
          { skill: 'mine', unit: 1, at: { x: 292, y: 170, tol: 8 }, dir: 1, label: 'u1 암석 채광창 대각 MINE 개통' },
          { skill: 'build', unit: 1, at: { x: 516, y: 214, tol: 4 }, dir: 1, wait: 100, label: 'u1 상단 발코니 심연 BUILD 가교' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 350, tol: 8 }, dir: 1, wait: 160, label: '본대 격리벽 BASH 해방' }
        ],
        trapTests: [
          { name: '채광창 미개통 상태에서 격리벽 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 186, y: 350, tol: 8 }, dir: 1 }] },
          { name: '상단 심연 BUILD 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 178, y: 350, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 292, y: 170, tol: 8 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 350, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      const elements = [
        ...frameBorders(s, 36, 372),
        { type: 'steelPlatform', x: 48, y: 350, w: 704, h: 22 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 316 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 316 },
        { type: 'rockWall', x: 264, y: 294, w: 28, h: 56 },
        { type: 'steelPlatform', x: 264, y: 196, w: 32, h: 16 },
        { type: 'steelPlatform', x: 264, y: 212, w: 28, h: 82 },
        { type: 'steelPlatform', x: 344, y: 212, w: 16, h: 138 },
        { type: 'jumpPad', x: 304, y: 340, w: 32, h: 10, dir: 'up', power: 11.4 },
        { type: 'rockWall', x: 296, y: 196, w: 48, h: 16 },
        { type: 'steelPlatform', x: 344, y: 196, w: 290, h: 16 },
        { type: 'steelPlatform', x: 634, y: 168, w: 16, h: 46 },
        { type: 'movingPlatform', x: 264, y: 148, w: 184, h: 16, axis: 'horizontal', range: 44, speed: 0.72, pauseTicks: 40, phase: 0.0, palette: 'red' },
        { type: 'steelPlatform', x: 416, y: 148, w: 324, h: 18 }
      ];

      return finalizeStage({
        family: 'vertical_piston_lock',
        silhouette: 'Sky-Bridge Fuse Courier + Vertical Piston + Moving Catcher',
        name: 'FUSE PISTON VAULT',
        spawnX: 90, spawnY: 332, gateX: 690, gateY: 124,
        needPercent: 88,
        skills: { climb: 1, bomb: 1, bash: 1 },
        mechanics: ['240-Tick BOMB Fuse Courier', 'Vertical Piston + MovingPlatform', 'Pioneer Sacrifice'],
        desc: '드릴이 0개인 수직 피스톤 금고! 선발대 1명이 격리벽(x=264)을 등반(CLIMB)해 상단 강철 다리를 건너 우측 벽(x=634)에 부딪혀 되돌아올 때, x=620 지점에서 240틱 시한폭탄(BOMB)을 정밀 점화해 마개 위에서 폭파시키세요. 개통 후 본대 격리벽을 BASH하면 전원이 솟아오릅니다!',
        shortcutHint: 'u1 CLIMB(x≈264) → x=634 반사 후 좌향 복귀 중 x≈620 BOMB 점화(x≈320 마개 폭파) → 본대 x≈264 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 250, y: 350, tol: 12 }, dir: 1, label: 'u1 격리벽 CLIMB 등반' },
          { skill: 'bomb', unit: 1, at: { x: 620, y: 196, tol: 6, ytol: 16 }, dir: -1, label: 'u1 좌향 복귀 중 240틱 BOMB 정밀 점화' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 258, y: 350, tol: 8 }, dir: 1, wait: 260, label: '폭파 개통 후 본대 격리벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '마개 폭파 없이 본대 격리벽 즉시 BASH', plan: [{ skill: 'bash', unit: 1, at: { x: 258, y: 350, tol: 8 }, dir: 1 }] },
          { name: 'u1 등반만 하고 폭파하지 않음', plan: [{ skill: 'climb', unit: 1, at: { x: 250, y: 350, tol: 12 }, dir: 1 }] }
        ]
      }, spec);
    }

    // 'd': Lower JumpPad power=9.4 (apex ~170, clears y=144 steel ceiling) and connect diagonalBeam at x=438, y=220!
    const elements = [
      ...frameBorders(s, 36, 390),
      { type: 'steelPlatform', x: 48, y: 350, w: 296, h: 22 },
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 316 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 336 },
      { type: 'rockWall', x: 192, y: 294, w: 24, h: 56 },
      { type: 'jumpPad', x: 262, y: 340, w: 32, h: 10, dir: 'up-right', power: 10.2 },
      { type: 'steelPlatform', x: 356, y: 220, w: 82, h: 14 },
      { type: 'steelPlatform', x: 356, y: 200, w: 12, h: 20 },
      { type: 'rockWall', x: 398, y: 144, w: 26, h: 76 },
      { type: 'steelPlatform', x: 394, y: 36, w: 34, h: 108 },
      { type: 'diagonalBeam', x: 438, y: 220, w: 120, h: 68, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 550, y: 296, w: 190, h: 20 },
      { type: 'rockWall', x: 632, y: 238, w: 26, h: 58 },
      { type: 'steelPlatform', x: 628, y: 36, w: 34, h: 202 }
    ];

    return finalizeStage({
      family: 'vertical_piston_lock',
      silhouette: 'Baffle Rebound Trap -> Diagonal Beam Slide',
      name: 'BAFFLE PISTON SLIDE',
      spawnX: 90, spawnY: 332, gateX: 700, gateY: 272,
      skills: { climb: 1, bash: 3 },
      mechanics: ['JumpPad Rebound-Trap Pioneer', 'Mid-Air Baffle Unlock', 'Aerial DiagonalBeam Catch'],
      desc: '선발대 1명이 벽을 넘어 점프패드로 도약하면 공중 방해벽(Baffle)에 부딪혀 작업 발판(y=220)에 떨어집니다. 여기서 방해벽을 BASH로 뚫고 사선 빔을 타고 내려가 최종 출구까지 연 뒤, 본대 격리벽을 BASH해 전원을 사선 빔 위로 보내세요!',
      shortcutHint: 'u1 CLIMB(x≈192) → 방해벽 튕김 후 x≈390(y=220) BASH → 빔 하강 후 x≈624 BASH → 본대 격리벽 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 178, y: 350, tol: 12 }, dir: 1, label: 'u1 격리벽 CLIMB 단독 출격' },
        { skill: 'bash', unit: 1, at: { x: 390, y: 220, tol: 8 }, dir: 1, wait: 160, label: 'u1 방해벽 튕김 착지 후 BASH 개통' },
        { skill: 'bash', unit: 1, at: { x: 624, y: 296, tol: 8 }, dir: 1, label: 'u1 사선 빔 하강 후 최종 암벽 BASH' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 350, tol: 8 }, dir: 1, wait: 100, label: '본대 격리벽 BASH 해방 → 공중 빔 직통 탈출!' }
      ],
      trapTests: [
        { name: '방해벽 제거 없이 본대 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 186, y: 350, tol: 8 }, dir: 1 }] },
        { name: '최종 암벽 미개통 상태에서 본대 해방', plan: [
          { skill: 'climb', unit: 1, at: { x: 178, y: 350, tol: 12 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 390, y: 220, tol: 8 }, dir: 1, wait: 160 },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 350, tol: 8 }, dir: 1, wait: 80 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 2. ABYSSAL BOUNCE CUSHION (a, b, c, d)
   * ========================================================================*/
  function buildAbyssalBounceCushion(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // Raise landing island to y=214 (drop from apex y=129 is 85px <= 96px SAFE!) & Gate deck y=194!
      const elements = [
        ...frameBorders(s, 36, 396),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 56, y: 120, w: 140, h: 16 },
        { type: 'rockWall', x: 152, y: 64, w: 22, h: 56 },
        { type: 'steelPlatform', x: 178, y: 340, w: 58, h: 20 },
        { type: 'jumpPad', x: 186, y: 330, w: 40, h: 10, dir: 'up-right', power: 10.6 },
        { type: 'steelPlatform', x: 300, y: 214, w: 120, h: 18 },
        { type: 'steelPlatform', x: 464, y: 194, w: 276, h: 20 },
        { type: 'rockWall', x: 584, y: 136, w: 26, h: 58 },
        { type: 'steelPlatform', x: 580, y: 36, w: 34, h: 100 }
      ];

      return finalizeStage({
        family: 'abyssal_bounce_cushion',
        silhouette: 'High-Cliff 210px Drop -> Cushion Pad -> Chasm Bridge',
        name: 'ABYSSAL CUSHION LEAP',
        spawnX: 90, spawnY: 102, gateX: 690, gateY: 170,
        skills: { climb: 1, build: 1, bash: 2 },
        mechanics: ['210px Lethal-Drop JumpPad Cushion', 'Pioneer Separation Hold', 'Chasm BUILD + Exit BASH'],
        desc: '상층 절벽(y=120)에서 떨어지면 210px 치사 낙차지만, 바닥의 점프패드가 모든 낙하 충격을 흡수해 튕겨 올려 줍니다! 단, 본대가 한꺼번에 뛰어내리면 우측 심연 가교가 완성되기 전 전멸합니다. 선발대 1명이 격리벽을 넘어 먼저 가교와 출구를 연 뒤 본대를 해방하세요!',
        shortcutHint: 'u1 CLIMB(x≈152) → 쿠션 패드 도약 → 심연 끝(x≈416) BUILD → 출구 암벽 BASH → 본대 격리벽 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 140, y: 120, tol: 12 }, dir: 1, label: 'u1 상층 격리벽 CLIMB 단독 낙하' },
          { skill: 'build', unit: 1, at: { x: 416, y: 214, tol: 4 }, dir: 1, wait: 160, label: 'u1 쿠션 도약 착지 후 심연 BUILD 가교' },
          { skill: 'bash', unit: 1, at: { x: 578, y: 194, tol: 8 }, dir: 1, label: 'u1 출구 암벽 BASH 개통' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 120, tol: 8 }, dir: 1, wait: 140, label: '전 구간 완공 후 본대 격리벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '선발대 분리 없이 본대 즉시 격리벽 BASH (심연 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 146, y: 120, tol: 8 }, dir: 1 }] },
          { name: '출구 암벽 미개통 상태에서 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 140, y: 120, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 416, y: 214, tol: 4 }, dir: 1, wait: 160 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 120, tol: 8 }, dir: 1, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      const elements = [
        ...frameBorders(s, 36, 396),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 56, y: 110, w: 120, h: 16 },
        { type: 'platform', x: 176, y: 110, w: 50, h: 16 },
        { type: 'steelPlatform', x: 226, y: 110, w: 18, h: 16 },
        { type: 'steelPlatform', x: 188, y: 340, w: 92, h: 18 },
        { type: 'jumpPad', x: 194, y: 330, w: 80, h: 10, dir: 'up-right', power: 9.8 },
        { type: 'steelPlatform', x: 378, y: 296, w: 72, h: 18 },
        { type: 'jumpPad', x: 384, y: 286, w: 60, h: 10, dir: 'right', power: 7.4 },
        { type: 'steelPlatform', x: 472, y: 250, w: 80, h: 16 },
        { type: 'steelPlatform', x: 472, y: 236, w: 10, h: 14 },
        { type: 'rockWall', x: 516, y: 192, w: 26, h: 58 },
        { type: 'steelPlatform', x: 512, y: 36, w: 34, h: 156 },
        { type: 'steelPlatform', x: 596, y: 236, w: 144, h: 20 }
      ];

      return finalizeStage({
        family: 'abyssal_bounce_cushion',
        silhouette: '220px Drop -> Twin Pad Chain -> Low Cannon Baffle + Chasm BUILD',
        name: 'TWIN TRAMPOLINE CHAIN',
        spawnX: 84, spawnY: 92, gateX: 696, gateY: 212,
        spawnRate: 18,
        skills: { block: 1, bash: 1, build: 1, drill: 1 },
        mechanics: ['2-Pad Trampoline Chain', 'DRILL-Freed Blocker Drop', 'Low-Arc Cannon Baffle + Chasm BUILD'],
        desc: '2단 트램폴린 점프패드 연쇄 코스! u1이 먼저 낙하 쿠션과 수평 캐논 패드를 타고 날아가면 중간 암벽에 튕겨 발판(y=250)에 착지합니다. 그동안 u2는 스폰 바닥 암석(x=202) 위에서 BLOCK으로 본대를 막고, u1이 방해벽 BASH와 최종 심연 가교(BUILD)까지 완공한 뒤 u2(BLOCK)에게 직접 DRILL을 걸어 전원을 투하하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈202 BLOCK → u1 x≈508 BASH → x≈548 BUILD → u2(BLOCK) 직접 DRILL 해제',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 202, y: 110, tol: 6 }, dir: 1, label: 'u2 스폰 파괴바닥 위 BLOCK 홀드' },
          { skill: 'bash', unit: 1, at: { x: 508, y: 250, tol: 8 }, dir: 1, wait: 200, label: 'u1 2단 패드 후 방해벽 BASH 개통' },
          { skill: 'build', unit: 1, at: { x: 544, y: 250, tol: 8 }, dir: 1, wait: 10, label: 'u1 발판 끝 심연 BUILD 가교 완공' },
          { skill: 'drill', unit: 'blocker', at: { x: 202, y: 110, tol: 14 }, wait: 160, label: '가교 완공 후 u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 즉시 방류 (방해벽/심연 추락)', plan: [] },
          { name: '가교 BUILD 없이 u2(BLOCK) 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 202, y: 110, tol: 6 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 508, y: 250, tol: 8 }, dir: 1, wait: 200 },
            { skill: 'drill', unit: 'blocker', at: { x: 202, y: 110, tol: 14 }, wait: 60 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      const elements = [
        ...frameBorders(s, 36, 396),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 360 },
        { type: 'steelPlatform', x: 56, y: 110, w: 62, h: 16 },
        { type: 'platform', x: 118, y: 110, w: 40, h: 16 },
        { type: 'steelPlatform', x: 158, y: 110, w: 156, h: 16 },
        { type: 'steelPlatform', x: 188, y: 66, w: 16, h: 44 },
        { type: 'steelPlatform', x: 304, y: 192, w: 66, h: 16 },
        { type: 'steelPlatform', x: 112, y: 340, w: 64, h: 18 },
        { type: 'jumpPad', x: 116, y: 330, w: 56, h: 10, dir: 'up-right', power: 8.0 },
        { type: 'steelPlatform', x: 220, y: 282, w: 520, h: 20 },
        { type: 'rockWall', x: 420, y: 224, w: 30, h: 58 },
        { type: 'steelPlatform', x: 416, y: 36, w: 38, h: 188 }
      ];

      return finalizeStage({
        family: 'abyssal_bounce_cushion',
        silhouette: 'Sealed Hatch + Step-Down Pioneer + Cannon Cushion',
        name: 'CANNON HATCH DROP',
        spawnX: 84, spawnY: 92, gateX: 684, gateY: 258,
        skills: { climb: 1, bash: 1, drill: 1 },
        mechanics: ['Sealed Steel-Divided Hatch', 'Step-Down Pioneer Route', 'Low-Arc Cushion Landing'],
        desc: '스폰 해치(x=138)를 바로 DRILL로 뚫으면 220px 아래 점프패드가 살려 주지만, 앞쪽 암석 기둥에 부딪혀 낭떠러지로 반사 추락합니다! 선발대 1명이 44px 강철 격벽을 등반(CLIMB)해 계단식으로 안전 하강한 뒤 암석 기둥을 먼저 BASH하고, 본대 발밑 해치를 DRILL하세요!',
        shortcutHint: 'u1 CLIMB(x≈188) → 안전 계단 하강(y=192→282) → 암석 기둥(x≈420) BASH → 본대 해치(x≈138, y=110) DRILL',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 174, y: 110, tol: 12 }, dir: 1, label: 'u1 강철 격벽 CLIMB 단독 하강' },
          { skill: 'bash', unit: 1, at: { x: 412, y: 282, tol: 8 }, dir: 1, wait: 180, label: 'u1 착지선 암석 기둥 BASH' },
          { skill: 'drill', unit: 'crowd_lead', at: { x: 138, y: 110, tol: 6 }, wait: 40, label: '개통 후 본대 스폰 해치 DRILL 투하!' }
        ],
        trapTests: [
          { name: '선발대 없이 즉시 스폰 해치 DRILL (반사 추락)', plan: [{ skill: 'drill', unit: 1, at: { x: 138, y: 110, tol: 8 } }] },
          { name: '기둥 BASH 전에 해치 DRILL', plan: [
            { skill: 'climb', unit: 1, at: { x: 174, y: 110, tol: 12 }, dir: 1 },
            { skill: 'drill', unit: 'crowd_lead', at: { x: 138, y: 110, tol: 8 }, wait: 40 }
          ] }
        ]
      }, spec);
    }

    // 'd': Lower up-left Pad power to 8.8 (<96px drop onto beam) + distinct climb>build>mine>bash sequence!
    const elements = [
      ...frameBorders(s, 36, 396),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 360 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 360 },
      { type: 'steelPlatform', x: 648, y: 110, w: 92, h: 16 },
      { type: 'steelPlatform', x: 724, y: 60, w: 16, h: 52 },
      { type: 'rockWall', x: 660, y: 62, w: 20, h: 48 },
      { type: 'steelPlatform', x: 620, y: 340, w: 74, h: 18 },
      { type: 'jumpPad', x: 626, y: 330, w: 62, h: 10, dir: 'up-left', power: 10.6 },
      { type: 'steelPlatform', x: 352, y: 36, w: 18, h: 130 },
      { type: 'diagonalBeam', x: 376, y: 156, w: 74, h: 48, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 444, y: 232, w: 38, h: 18 },
      { type: 'steelPlatform', x: 480, y: 248, w: 32, h: 16 },
      { type: 'jumpPad', x: 482, y: 238, w: 28, h: 10, dir: 'up-left', power: 11.8 },
      { type: 'rockWall', x: 524, y: 214, w: 70, h: 72 },
      { type: 'steelPlatform', x: 586, y: 196, w: 8, h: 18 },
      { type: 'steelPlatform', x: 524, y: 286, w: 70, h: 14 },
      { type: 'steelPlatform', x: 364, y: 292, w: 160, h: 20 }
    ];

    return finalizeStage({
      family: 'abyssal_bounce_cushion',
      silhouette: 'Right-to-Left Wall Rebound -> DiagonalBeam -> Cursed Overpass -> Rock MINE',
      name: 'RICOCHET OVERPASS',
      spawnX: 702, spawnY: 92, gateX: 388, gateY: 268,
      skills: { climb: 1, build: 1, mine: 1, bash: 1 },
      mechanics: ['Up-Left Wall Rebound Cushion', 'Cursed Pad BUILD Overpass', 'Bunker Diagonal MINE'],
      desc: '우측 고지대(y=110)에서 낙하하면 좌향 쿠션 패드가 상공 반사벽(x=352)에 튕겨 사선 빔 위로 떨어뜨립니다! 선발대 1명이 먼저 내려가 함정 패드 위를 BUILD로 덮어 봉인한 뒤 암석 벙커를 좌하향 MINE으로 뚫고 좌측 출구까지 내려가 본대를 해방하세요!',
      shortcutHint: 'u1 CLIMB(x≈660) → 반사+빔 하강 → x≈476 BUILD 과교 → 반사 후 x≈580 좌하향 MINE → 본대 격리벽 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 690, y: 110, tol: 10 }, dir: -1, label: 'u1 우측 격리벽 CLIMB 단독 출격' },
        { skill: 'build', unit: 1, at: { x: 476, y: 232, tol: 6 }, dir: 1, wait: 180, label: 'u1 사선빔 착지 후 함정패드 BUILD 과교' },
        { skill: 'mine', unit: 1, at: { x: 580, y: 214, tol: 6 }, dir: -1, wait: 120, label: 'u1 벙커 우벽 반사 후 좌하향 MINE 개척' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 684, y: 110, tol: 8 }, dir: -1, wait: 160, label: '본대 격리벽 좌향 BASH 해방!' }
      ],
      trapTests: [
        { name: '선발대 없이 본대 즉시 해방 (함정패드 무한 루프)', plan: [{ skill: 'bash', unit: 1, at: { x: 684, y: 110, tol: 8 }, dir: -1 }] },
        { name: '함정패드 과교 없이 진행', plan: [
          { skill: 'climb', unit: 1, at: { x: 690, y: 110, tol: 10 }, dir: -1 },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 684, y: 110, tol: 8 }, dir: -1, wait: 180 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 3. DIAGONAL ESCALATOR BASTION (a, b, c, d)
   * ========================================================================*/
  function buildDiagonalEscalatorBastion(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      const elements = [
        ...frameBorders(s, 36, 362),
        { type: 'steelPlatform', x: 48, y: 340, w: 696, h: 22 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 306 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 306 },
        { type: 'rockWall', x: 296, y: 220, w: 144, h: 120 },
        { type: 'steelPlatform', x: 440, y: 220, w: 300, h: 120 },
        { type: 'rockWall', x: 520, y: 162, w: 28, h: 58 },
        { type: 'steelPlatform', x: 516, y: 36, w: 36, h: 126 }
      ];

      return finalizeStage({
        family: 'diagonal_escalator_bastion',
        silhouette: '120px Cliff Bastion + Steel Core + Build-Free Tunnel',
        name: 'NO-BUILD ESCALATOR',
        spawnX: 92, spawnY: 322, gateX: 684, gateY: 196,
        skills: { climb: 1, mine: 1, bash: 1 },
        mechanics: ['Zero-BUILD Bastion Ascent', 'Down-Left MINE Uphill Escalator', 'Steel-Core Anti-Bash Trap'],
        desc: '계단(BUILD)이 단 1개도 없는 120px 수직 암석 성채! 아래에서 수평 BASH로 뚫고 들어가면 강철 내벽(x=440)에 막힙니다. 선발대 1명이 성채를 등반(CLIMB)해 상단 출구벽에 부딪혀 좌향으로 돌아온 뒤, 성채 꼭대기에서 좌하향 대각 굴착(MINE)을 파내려 전 군단이 걸어 올라올 에스컬레이터를 만드세요!',
        shortcutHint: 'u1 CLIMB(x≈296) → x=520 반사 좌향 복귀 → x≈430(y=220) 좌하향 MINE → 하단 벽 반사 후 에스컬레이터 등반 → x≈520 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 280, y: 340, tol: 12 }, dir: 1, label: 'u1 120px 성채 벽면 CLIMB' },
          { skill: 'mine', unit: 1, at: { x: 430, y: 220, tol: 8 }, dir: -1, label: 'u1 좌향 복귀 후 성채 상단 좌하향 MINE (에스컬레이터 개척)' },
          { skill: 'bash', unit: 'any', at: { x: 514, y: 220, tol: 8 }, dir: 1, wait: 160, label: '에스컬레이터 등반 후 출구 암벽 BASH 돌파' }
        ],
        trapTests: [
          { name: '성채 하단을 즉시 BASH (강철 내벽에 막힘)', plan: [{ skill: 'bash', unit: 1, at: { x: 290, y: 340, tol: 8 }, dir: 1 }] },
          { name: 'u1만 등반해 출구 BASH (본대 15명 잔류)', plan: [
            { skill: 'climb', unit: 1, at: { x: 280, y: 340, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 514, y: 220, tol: 8 }, dir: 1 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      const elements = [
        ...frameBorders(s, 36, 362),
        { type: 'steelPlatform', x: 48, y: 340, w: 696, h: 22 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 306 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 306 },
        { type: 'rockWall', x: 250, y: 250, w: 116, h: 90 },
        { type: 'steelPlatform', x: 366, y: 250, w: 374, h: 90 },
        { type: 'rockWall', x: 470, y: 160, w: 116, h: 90 },
        { type: 'steelPlatform', x: 586, y: 160, w: 154, h: 90 },
        { type: 'rockWall', x: 636, y: 102, w: 26, h: 58 },
        { type: 'steelPlatform', x: 632, y: 36, w: 34, h: 66 }
      ];

      return finalizeStage({
        family: 'diagonal_escalator_bastion',
        silhouette: '2-Tier Ascending Staircase Bastion (Zero Build)',
        name: 'TWIN TIER ESCALATOR',
        spawnX: 92, spawnY: 322, gateX: 700, gateY: 136,
        skills: { climb: 2, mine: 2, bash: 1 },
        mechanics: ['2-Tier Same-Side Climbing Bastions', 'Zero-BUILD Double MINE Escalator', 'Steel-Core Traps'],
        desc: 'BUILD 0개, 2단 연속 계단 성채! 1층 성채(x=250)를 등반해 2층 성채 벽에 부딪혀 되돌아올 때 좌하향 MINE으로 1차 에스컬레이터를 개척하세요. 본대가 2층(y=250)에 올라온 뒤, 2층 성채(x=470)를 다시 등반해 2차 에스컬레이터를 뚫고 최상단 출구까지 돌파합니다!',
        shortcutHint: 'u1 CLIMB(x≈250) → x≈362 좌하향 MINE → 2층 올라 CLIMB(x≈470) → x≈582 좌하향 MINE → x≈636 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 234, y: 340, tol: 12 }, dir: 1, label: 'u1 1층 성채 CLIMB' },
          { skill: 'mine', unit: 1, at: { x: 362, y: 250, tol: 8 }, dir: -1, wait: 100, label: 'u1 2층 벽 반사 후 1층 성채 좌하향 MINE' },
          { skill: 'climb', unit: 'any', at: { x: 454, y: 250, tol: 12 }, dir: 1, wait: 160, label: '2층 도달 후 2층 성채 CLIMB' },
          { skill: 'mine', unit: 'any', at: { x: 582, y: 160, tol: 8 }, dir: -1, wait: 80, label: '출구 벽 반사 후 2층 성채 좌하향 MINE' },
          { skill: 'bash', unit: 'any', at: { x: 630, y: 160, tol: 8 }, dir: 1, wait: 160, label: '최상단 출구 암벽 BASH 돌파' }
        ],
        trapTests: [
          { name: '1층 성채 하단 직접 BASH (강철에 막힘)', plan: [{ skill: 'bash', unit: 1, at: { x: 244, y: 340, tol: 8 }, dir: 1 }] },
          { name: '1층 MINE만 파고 2층 MINE 미개척', plan: [
            { skill: 'climb', unit: 1, at: { x: 234, y: 340, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 362, y: 250, tol: 8 }, dir: -1, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Make upper chasm BUILD two-way walkable (far deck y=204 = 24px above y=228? Wait steelPlatform was y=222 vs build at 246 -> 246-24=222!),
      // add steel base under rockWall(320,246) at y=346, and end pedestal platform at x=170 (`u2` at 162 drills 152..172) so no pit wall traps units!
      const elements = [
        ...frameBorders(s, 36, 368),
        { type: 'steelPlatform', x: 48, y: 336, w: 92, h: 32 },
        { type: 'platform', x: 140, y: 338, w: 26, h: 8 },
        { type: 'steelPlatform', x: 140, y: 346, w: 400, h: 22 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 302 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 332 },
        { type: 'rockWall', x: 338, y: 246, w: 118, h: 100 },
        { type: 'steelPlatform', x: 456, y: 246, w: 84, h: 100 },
        { type: 'steelPlatform', x: 584, y: 222, w: 156, h: 146 },
        { type: 'rockWall', x: 636, y: 164, w: 26, h: 58 },
        { type: 'steelPlatform', x: 632, y: 36, w: 34, h: 128 }
      ];

      return finalizeStage({
        family: 'diagonal_escalator_bastion',
        silhouette: 'Step Pedestal Blocker + Two-Way Chasm Bridge + Reverse MINE',
        name: 'PEDESTAL ESCALATOR',
        spawnX: 88, spawnY: 318, gateX: 700, gateY: 198,
        skills: { climb: 1, block: 1, build: 1, mine: 1, drill: 1, bash: 1 },
        mechanics: ['Rock-Pedestal DRILL-Freed Blocker', 'Two-Way Chasm BUILD', 'Reverse MINE Escalator'],
        desc: 'u2가 암석 단차(x=162, y=332) 끝에서 BLOCK으로 본대를 막는 동안, 선발대 u1은 성채를 등반(CLIMB)해 상단 심연에 2층 높이 계단(BUILD)을 놓고 출구벽에 부딪혀 되돌아옵니다. 복귀길에 성채 상단(x=450)에서 좌하향 MINE으로 에스컬레이터를 개척한 뒤, u2(BLOCK)에게 직접 DRILL을 걸어 전원을 해방하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈162 BLOCK → u1 CLIMB(x≈320) → 심연(x≈536) BUILD → 출구벽 반사 후 x≈450 좌하향 MINE → u2 DRILL → 출구 BASH',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 158, y: 338, tol: 4 }, dir: 1, label: 'u2 암석 단차 끝 BLOCK 홀드' },
          { skill: 'climb', unit: 1, at: { x: 304, y: 346, tol: 12 }, dir: 1, label: 'u1 성채 CLIMB 단독 등반' },
          { skill: 'build', unit: 1, at: { x: 536, y: 246, tol: 4 }, dir: 1, wait: 120, label: 'u1 상단 심연 2층 BUILD 가교' },
          { skill: 'mine', unit: 1, at: { x: 450, y: 246, tol: 8 }, dir: -1, wait: 220, label: 'u1 출구벽 반사 복귀 중 좌하향 MINE 에스컬레이터' },
          { skill: 'drill', unit: 'blocker', at: { x: 158, y: 338, tol: 14 }, wait: 280, label: '에스컬레이터 완성 후 u2(BLOCK) 직접 DRILL 해제' },
          { skill: 'bash', unit: 'any', at: { x: 630, y: 222, tol: 8 }, dir: 1, wait: 180, label: '최종 출구 암벽 BASH' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 진행 (상단 심연 추락)', plan: [{ skill: 'climb', unit: 1, at: { x: 304, y: 346, tol: 12 }, dir: 1 }] },
          { name: 'MINE 에스컬레이터 없이 블로커 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 158, y: 338, tol: 4 }, dir: 1 },
            { skill: 'climb', unit: 1, at: { x: 304, y: 346, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 536, y: 246, tol: 4 }, dir: 1, wait: 120 },
            { skill: 'drill', unit: 'blocker', at: { x: 158, y: 338, tol: 14 }, wait: 180 }
          ] }
        ]
      }, spec);
    }

    // 'd': Note why only 2/16 rescued in 'd':
    // After u3 was drilled at x=175, y=292 -> dropped onto steel y=304 (12px drop), walked RIGHT up MINE tunnel to y=190,
    // hit rockWall(x=430) — wait: u2 had already BASHed x=430, so everyone slid down diagonalBeam and walked across u2's BUILD bridge to Gate!
    // Wait why did only 2/16 rescue in 19800t? Because at t=896 u3(blocker) was facing RIGHT, walked to x=270, hit the vertical face of rockWall(280) BELOW the mine tunnel?
    // Look! u1 started MINE at `x=409, y=190` (`w=130`: bastion is `280..410`, `h=114`)!
    // `dy = 114` at `1.05/1.25 = 0.84` takes `dx = 136px`! `409 - 136 = 273` -> exits at `y=304` cleanly!
    // Why did only 2/16 rescue? Look at the trace in step 173:
    // `824: 445,188(B1) -> 908: 561,255(W1)` — `u1` was STILL ON `y=188` when `u2` BASHed? No, `u1` finished mining `409..273`, walked left, bounced off `u3(BLOCK)` at `175`, walked back up tunnel to `445,188`, slid down beam (`824..908`) to `x=561, y=255` -> wait `u2` built at `x=574, y=273` (`574..622, y=273..249`), and at `908` `u1` reached `x=561`, walked onto `u2`'s bridge (`574..622`) -> rescued (`2` = `u1` + `u2`)!
    // Why didn't `u3..u16` rescue? Because `u3` had `drill` applied at `x=175, y=292` -> `u3` drilled DOWN through `platform(160..204, y=292)` (`h=12`) AND what was at `x=160..204, y=304`? `steelPlatform(160, 304)` -> `u3` landed on `y=304`, walked right, wait: did `u3` + `u4..u16` walk into `x=275` (`mine` exit) or hit a `14px` step at `x=280`?!
    // Look: `platform(160..204, y=292)` -> `u3` drilled a `20px` hole (`165..185`), leaving `185..204` (`h=12`, `y=292..304`) as a `12px` vertical wall at `x=185` (`> 8px` climbable limit)!! So `u3` got trapped inside the `20px` hole (`165..185`) bouncing back and forth forever, while `u4..u16` walked OVER `160..165` and fell into the hole too!!
    // **HUGE INSIGHT FOR PEDESTAL DRILL-FREED BLOCKERS!!**
    // When `platform` pedestal is `h=12` (`> 8px`!), drilling a `20px` hole leaves a `12px` wall on the right side (`185..204`) that TRAPS everyone inside the drilled pit!!
    // **FIX**: Make the pedestal's right side **FLUSH with `u2`'s drill hole** (i.e., `platform` ends at `x=186`, and `u2` blocks right at the edge `x=178` -> `drill` carves `168..188`, removing the ENTIRE right end of `platform`, leaving ZERO step on the right!), OR make `platform` ONLY `h=6` (`6px` step is `<= 8px`, walkable right up out of the pit)!
    const elements = [
      ...frameBorders(s, 36, 376),
      { type: 'steelPlatform', x: 48, y: 298, w: 112, h: 14 },
      { type: 'platform', x: 160, y: 296, w: 22, h: 8 },
      { type: 'steelPlatform', x: 160, y: 304, w: 250, h: 72 },
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 262 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
      { type: 'rockWall', x: 280, y: 190, w: 130, h: 114 },
      { type: 'steelPlatform', x: 410, y: 190, w: 40, h: 114 },
      { type: 'rockWall', x: 430, y: 132, w: 20, h: 58 },
      { type: 'steelPlatform', x: 426, y: 36, w: 24, h: 96 },
      { type: 'diagonalBeam', x: 450, y: 196, w: 112, h: 70, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 548, y: 274, w: 34, h: 18 },
      { type: 'steelPlatform', x: 624, y: 256, w: 116, h: 20 }
    ];

    return finalizeStage({
      family: 'diagonal_escalator_bastion',
      silhouette: '2-Pioneer Bastion MINE + DiagonalBeam + Abyss Catch',
      name: 'BASTION SLIDEWAY',
      spawnX: 88, spawnY: 278, gateX: 700, gateY: 232,
      skills: { climb: 2, block: 1, mine: 1, bash: 1, build: 1, drill: 1 },
      mechanics: ['2-Pioneer Split Roles', 'Bastion Turnaround-Before-Bash', 'DiagonalBeam -> Chasm BUILD'],
      desc: '선발대 2명이 역할 분담을 해야 합니다! u3가 암석 단차(x=176) 끝에서 BLOCK으로 본대를 막는 사이, 먼저 오른 u1은 상단 암벽(x=430)에 튕겨 돌아오며 좌하향 MINE 에스컬레이터를 뚫습니다. 뒤따라 오른 u2는 그 암벽을 BASH로 깨고 사선 빔을 타고 내려가 건너편 심연 다리(BUILD)를 완성한 뒤, u3(BLOCK)를 DRILL로 해방하세요!',
      shortcutHint: 'u1 CLIMB → u2 CLIMB → u3 x≈176 BLOCK → u1(x=430 반사) 좌하향 MINE → u2 x≈422 BASH → 빔 하강 후 x≈576 BUILD → u3 DRILL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 266, y: 304, tol: 12 }, dir: 1, label: 'u1 성채 CLIMB' },
        { skill: 'block', unit: 3, at: { x: 176, y: 294, tol: 6 }, dir: 1, label: 'u3 암석 단차 끝 BLOCK 홀드' },
        { skill: 'climb', unit: 2, at: { x: 266, y: 304, tol: 12 }, dir: 1, label: 'u2 성채 CLIMB' },
        { skill: 'mine', unit: 1, at: { x: 404, y: 190, tol: 8 }, dir: -1, label: 'u1 상단 암벽 반사 후 좌하향 MINE' },
        { skill: 'bash', unit: 2, at: { x: 422, y: 190, tol: 8 }, dir: 1, wait: 60, label: 'u2 상단 암벽 BASH 돌파 → 사선 빔 진입' },
        { skill: 'build', unit: 2, at: { x: 576, y: 274, tol: 4 }, dir: 1, wait: 100, label: 'u2 사선 빔 착지 후 심연 BUILD 가교' },
        { skill: 'drill', unit: 'blocker', at: { x: 176, y: 294, tol: 14 }, wait: 140, label: 'u3(BLOCK) 직접 DRILL 해제 → 전원 탈출!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (사선빔 끝 심연 추락)', plan: [] },
        { name: 'u2가 암벽을 먼저 BASH해버려 u1이 반사되지 못함', plan: [
          { skill: 'climb', unit: 1, at: { x: 266, y: 304, tol: 12 }, dir: 1 },
          { skill: 'block', unit: 3, at: { x: 176, y: 294, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 422, y: 190, tol: 8 }, dir: 1 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 4. BEAM SLIDE CATAPULT (a, b, c, d)
   * ========================================================================*/
  function buildBeamSlideCatapult(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // Twin zigzag beams ending at y=282 -> 134px LETHAL drop down to bottom floor y=416 (x=48..740)!
      // Without FLOAT, everyone dies on impact at y=416!
      // Pioneer uses FLOAT=1 to survive 134px drop onto y=416, walks right, BUILDs 2-step landing cushion (or 1-step? 416-24=392 -> 392-282=110 > 96! Needs 2 steps -> 368 -> 368-282=86 <= 96 SAFE!), and BASHes exit rockWall!
      // Wait: to keep it 1 BUILD instead of 2 BUILD, put bottom floor at y=396 (`396 - 282 = 114px > 96px` LETHAL!), so 1 BUILD (`396 - 24 = 372 -> 372 - 282 = 90px <= 96px` SAFE!!)!
      // Check horizontal landing x of normal faller from Beam 2 (`x=236, y=274`): falls `122px` in `29` ticks -> `dx = -1.38 * 24 = -33` -> lands at `x = 203, y = 396`!
      // So u1 floats down onto `x~180, y=396`, bounces off left wall `x=60`, walks RIGHT (`dir=1`) to `x=176, y=396`, BUILDs stair (`176..224`, `y=396..372`) right under `x=203`!
      // Then u1 walks right (`x=460`) and BASHes exit rockWall, then crowd BASHes upper hold wall `x=128`!
      const elements = [
        ...frameBorders(s, 36, 418),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 362 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 362 },
        { type: 'steelPlatform', x: 56, y: 120, w: 114, h: 16 },
        { type: 'rockWall', x: 128, y: 64, w: 22, h: 56 },
        { type: 'diagonalBeam', x: 170, y: 128, w: 160, h: 78, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'diagonalBeam', x: 236, y: 214, w: 140, h: 68, dir: 'downLeft', slope: -1, thickness: 16 },
        // Bottom canyon floor at y=396 (122px below Beam 2 bottom y=274 -> lethal without FLOAT or 1 BUILD cushion!)
        { type: 'steelPlatform', x: 48, y: 396, w: 692, h: 22 },
        { type: 'rockWall', x: 460, y: 338, w: 28, h: 58 },
        { type: 'steelPlatform', x: 456, y: 36, w: 36, h: 302 }
      ];

      return finalizeStage({
        family: 'beam_slide_catapult',
        silhouette: 'Zigzag DiagonalBeam Canyon + 122px Lethal Drop + FLOAT Cushion BUILD',
        name: 'ZIGZAG BEAM GLIDE',
        spawnX: 88, spawnY: 102, gateX: 676, gateY: 372,
        skills: { climb: 1, float: 1, build: 1, bash: 2 },
        mechanics: ['Zigzag DiagonalBeams', 'FLOAT 122px Drop Survival', 'Cushion BUILD (122px -> 90px) + Exit BASH'],
        desc: '지그재그 사선 빔을 타고 내려오면 끝단(x=236) 아래가 122px 치사 낙차입니다! 역추진(FLOAT)을 켠 선발대 1명만 122px 낙하를 생존한 뒤, 좌벽에서 반사해 돌아오며 낙하지점(x=176)에 계단(BUILD) 완충 발판을 깔아 낙차를 90px로 줄이고 출구를 여세요!',
        shortcutHint: 'u1 CLIMB(x≈128)+FLOAT → 지그재그 빔 하강 착지 → 좌벽 반사 후 x≈176 BUILD → x≈454 BASH → 본대 격리벽 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 114, y: 120, tol: 12 }, dir: 1, label: 'u1 상단 격리벽 CLIMB' },
          { skill: 'float', unit: 1, at: { x: 260, y: 240, tol: 80, ytol: 80 }, state: 'any', label: 'u1 FLOAT 활성화 (122px 낙하 생존)' },
          { skill: 'build', unit: 1, at: { x: 176, y: 396, tol: 4 }, dir: 1, wait: 220, label: 'u1 좌벽 반사 후 낙하지점 BUILD 완충 발판' },
          { skill: 'bash', unit: 1, at: { x: 452, y: 396, tol: 8 }, dir: 1, label: 'u1 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 122, y: 120, tol: 8 }, dir: 1, wait: 120, label: '전 구간 개통 후 본대 격리벽 BASH!' }
        ],
        trapTests: [
          { name: 'FLOAT 없이 바로 격리벽 BASH (전원 122px 낙사)', plan: [{ skill: 'bash', unit: 1, at: { x: 122, y: 120, tol: 8 }, dir: 1 }] },
          { name: 'u1 FLOAT 착지 후 완충 BUILD 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 114, y: 120, tol: 12 }, dir: 1 },
            { skill: 'float', unit: 1, at: { x: 260, y: 240, tol: 80, ytol: 80 }, state: 'any' },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 122, y: 120, tol: 8 }, dir: 1, wait: 160 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: steelPlatform starts AFTER rockWall (x=332, y=206) so MINE exits cleanly onto diagonalBeam!
      const elements = [
        ...frameBorders(s, 36, 386),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 350 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 350 },
        { type: 'steelPlatform', x: 48, y: 340, w: 216, h: 20 },
        { type: 'rockWall', x: 152, y: 284, w: 28, h: 56 },
        { type: 'steelPlatform', x: 152, y: 170, w: 126, h: 16 },
        { type: 'steelPlatform', x: 152, y: 186, w: 28, h: 98 },
        { type: 'jumpPad', x: 226, y: 330, w: 38, h: 10, dir: 'up-right', power: 12.0 },
        { type: 'rockWall', x: 278, y: 170, w: 50, h: 24 },
        { type: 'steelPlatform', x: 326, y: 36, w: 16, h: 144 },
        { type: 'steelPlatform', x: 302, y: 206, w: 62, h: 14 },
        { type: 'diagonalBeam', x: 364, y: 206, w: 136, h: 82, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 500, y: 296, w: 240, h: 20 },
        { type: 'rockWall', x: 590, y: 238, w: 26, h: 58 },
        { type: 'steelPlatform', x: 586, y: 36, w: 34, h: 202 }
      ];

      return finalizeStage({
        family: 'beam_slide_catapult',
        silhouette: 'JumpPad -> Spoiler MINE -> Aerial DiagonalBeam Catch',
        name: 'AERIAL BEAM CATCH',
        spawnX: 90, spawnY: 322, gateX: 688, gateY: 272,
        skills: { climb: 1, mine: 1, bash: 2 },
        mechanics: ['JumpPad-to-DiagonalBeam Aerial Catch', 'Spoiler MINE Bridge-Exit', 'No-Build Flight Path'],
        desc: '점프패드가 본대를 사선 빔 위로 날려 보내야 하지만, 상공의 암석 돌출부(x=278)가 상승 궤도를 가로막고 있습니다! 선발대 1명이 상단 발판으로 등반해 돌출부 시작점에서 우하향 MINE으로 궤도를 뚫고 사선 빔을 타고 내려가 출구까지 열어두세요!',
        shortcutHint: 'u1 CLIMB(x≈152) → 돌출부(x≈276, y=170) 우하향 MINE → 사선 빔 하강 후 출구(x≈584) BASH → 본대 격리벽 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 140, y: 340, tol: 12 }, dir: 1, label: 'u1 상층 격리벽 CLIMB' },
          { skill: 'mine', unit: 1, at: { x: 276, y: 170, tol: 8 }, dir: 1, label: 'u1 상공 궤도 스포일러 우하향 MINE 개통' },
          { skill: 'bash', unit: 1, at: { x: 584, y: 296, tol: 8 }, dir: 1, wait: 140, label: 'u1 사선 빔 하강 후 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 340, tol: 8 }, dir: 1, wait: 100, label: '전 구간 개통 후 본대 격리벽 BASH!' }
        ],
        trapTests: [
          { name: '스포일러 제거 없이 본대 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 146, y: 340, tol: 8 }, dir: 1 }] },
          { name: '출구 BASH 없이 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 140, y: 340, tol: 12 }, dir: 1 },
            { skill: 'mine', unit: 1, at: { x: 276, y: 170, tol: 8 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 146, y: 340, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Notice 15/16 rescued in 'c'! Why did unit #15 die at x=173, y=427 at t=1199?
      // Because u1(blocker) was freed via BUILD at t=1095 BEFORE unit #15 & #16 had even reached x=229 (`crowd` was still sliding down the beam at t=1095, and u1's blocker disappeared, so u15 walked off left x=196 into abyss at t=1199!!).
      // Fix: Increase wait on final `build(blocker)` from `wait: 420` to `wait: 700` (so ALL 15 units have already bounced off u1 and passed x=230 before u1 builds!).
      const elements = [
        ...frameBorders(s, 36, 449),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 56, y: 120, w: 234, h: 16 },
        { type: 'rockWall', x: 142, y: 64, w: 24, h: 56 },
        { type: 'diagonalBeam', x: 276, y: 136, w: 140, h: 72, dir: 'downLeft', slope: -1, thickness: 16 },
        { type: 'steelPlatform', x: 196, y: 260, w: 544, h: 20 },
        { type: 'steelPlatform', x: 174, y: 212, w: 16, h: 36 },
        { type: 'rockWall', x: 320, y: 202, w: 28, h: 58 },
        { type: 'steelPlatform', x: 316, y: 36, w: 36, h: 166 },
        { type: 'rockWall', x: 540, y: 202, w: 28, h: 58 },
        { type: 'steelPlatform', x: 536, y: 36, w: 36, h: 166 }
      ];

      return finalizeStage({
        family: 'beam_slide_catapult',
        silhouette: 'One-Way Beam Diode + Abyssal Bumper-BUILD Blocker Free',
        name: 'DIODE BUMPER FREE',
        spawnX: 88, spawnY: 102, gateX: 688, gateY: 236,
        skills: { climb: 2, block: 1, bash: 3, build: 1 },
        mechanics: ['One-Way Beam Diode Trap', 'Blocker Reversal via Aerial Bumper BUILD', '100% No-Sacrifice'],
        desc: '일방통행 사선 빔(Diode)을 타고 내리면 전원이 좌측 심연(x<196)을 향해 떨어집니다! 선발대 2명 중 u1이 심연 직전(x=224)에서 BLOCK으로 본대를 튕겨낸 사이, u2가 우측 암벽 2곳을 모두 BASH해 탈출로를 여세요. 본대 전원 통과 후 u1(BLOCK)에게 BUILD를 걸면 허공의 반사 범퍼(x=174)에 부딪혀 방향을 돌려 100% 생환합니다!',
        shortcutHint: 'u1/u2 CLIMB(x≈142) → 빔 하강 → u1 x≈224 BLOCK → u2 우측 벽 2곳 BASH → 본대 x≈142 BASH → 전원 통과 후 u1(BLOCK) BUILD',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 128, y: 120, tol: 12 }, dir: 1, label: 'u1 상단 격리벽 CLIMB' },
          { skill: 'climb', unit: 2, at: { x: 128, y: 120, tol: 12 }, dir: 1, label: 'u2 상단 격리벽 CLIMB' },
          { skill: 'block', unit: 1, at: { x: 224, y: 260, tol: 6 }, dir: -1, wait: 100, label: 'u1 심연 직전 BLOCK 방어선' },
          { skill: 'bash', unit: 2, at: { x: 314, y: 260, tol: 8 }, dir: 1, label: 'u2 1차 암벽 BASH' },
          { skill: 'bash', unit: 2, at: { x: 534, y: 260, tol: 8 }, dir: 1, label: 'u2 2차 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 136, y: 120, tol: 8 }, dir: 1, wait: 80, label: '본대 격리벽 BASH 해방' },
          { skill: 'build', unit: 'blocker', at: { x: 224, y: 260, tol: 14 }, wait: 1050, label: '본대 전원 통과 후 u1(BLOCK) BUILD → 공중 범퍼 반사 생환!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 본대 즉시 해방 (사선 빔 끝 심연 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 136, y: 120, tol: 8 }, dir: 1 }] },
          { name: 'u1(BLOCK) 해제 없이 본대만 통과 (15/16 실패)', plan: [
            { skill: 'climb', unit: 1, at: { x: 128, y: 120, tol: 12 }, dir: 1 },
            { skill: 'climb', unit: 2, at: { x: 128, y: 120, tol: 12 }, dir: 1 },
            { skill: 'block', unit: 1, at: { x: 224, y: 260, tol: 6 }, dir: -1, wait: 100 },
            { skill: 'bash', unit: 2, at: { x: 314, y: 260, tol: 8 }, dir: 1 },
            { skill: 'bash', unit: 2, at: { x: 534, y: 260, tol: 8 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 136, y: 120, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    // 'd': Build right off pier edge (x=184, y=130) directly onto diagonalBeam(204..344) without upper bumper!
    const elements = [
      ...frameBorders(s, 36, 396),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 360 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 360 },
      { type: 'steelPlatform', x: 56, y: 130, w: 148, h: 16 },
      { type: 'diagonalBeam', x: 204, y: 138, w: 140, h: 80, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 336, y: 250, w: 62, h: 18 },
      { type: 'jumpPad', x: 344, y: 240, w: 48, h: 10, dir: 'right', power: 6.8 },
      { type: 'steelPlatform', x: 416, y: 204, w: 24, h: 192 },
      { type: 'steelPlatform', x: 446, y: 220, w: 294, h: 20 },
      { type: 'steelPlatform', x: 446, y: 198, w: 12, h: 22 },
      { type: 'rockWall', x: 500, y: 162, w: 26, h: 58 },
      { type: 'steelPlatform', x: 496, y: 36, w: 34, h: 126 }
    ];

    return finalizeStage({
      family: 'beam_slide_catapult',
      silhouette: 'DiagonalBeam -> Low-Cannon Tower Vault -> Tunneled Wall',
      name: 'BEAM CANNON VAULT',
      spawnX: 110, spawnY: 112, gateX: 690, gateY: 196,
      skills: { block: 1, bash: 1, build: 1 },
      mechanics: ['DiagonalBeam-to-JumpPad Chain', 'Low-Clearance Steel Tower Vault', 'Ramp-BUILD Blocker Release'],
      desc: '사선 빔 끝에서 낙하하면 수평 캐논 점프패드가 중앙 강철탑(x=416) 너머로 쏘아 올립니다! 하지만 착지선 암벽(x=500)에 막혀 튕겨 나옵니다. u2가 스폰 부두 끝(x=184)에서 BLOCK으로 본대를 막는 사이, u1이 빔+캐논으로 날아가 암벽을 BASH로 뚫은 뒤 u2(BLOCK)에게 BUILD를 걸어 전원을 사선 빔으로 출발시키세요!',
      shortcutHint: 'u1 통과 후 u2 x≈184 BLOCK → u1 빔+캐논 도약 후 x≈492 BASH → u2(BLOCK) 직접 BUILD 해방',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 184, y: 130, tol: 6 }, dir: 1, label: 'u2 부두 끝 직전 BLOCK 홀드' },
        { skill: 'bash', unit: 1, at: { x: 492, y: 220, tol: 8 }, dir: 1, wait: 220, label: 'u1 빔+캐논 도약 후 착지 암벽 BASH 터널 개통' },
        { skill: 'build', unit: 'blocker', at: { x: 184, y: 130, tol: 14 }, wait: 160, label: '개통 후 u2(BLOCK) 직접 BUILD → 전원 사선 빔 진입 탈출!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 즉시 빔+캐논 진입 (착지 암벽에 튕겨 갇힘)', plan: [] },
        { name: '암벽 BASH 전에 블로커 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 184, y: 130, tol: 6 }, dir: 1 },
          { skill: 'build', unit: 'blocker', at: { x: 184, y: 130, tol: 14 }, wait: 40 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 5. CRUSHER ELEVATOR TIMING (a, b, c, d)
   * ========================================================================*/
  function buildCrusherElevatorTiming(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // Put a 24px static steel lip (x=286..312, y=164) before elevator (x=312..394), rockWall cap at x=286..394,
      // OR keep rockWall cap at x=286..384 and make elevator start at y=200 (phase=0.0, range=140, speed=0.7) ->
      // No: even simpler! Put elevator at y=164..340 (`range=176`, `phase=0.5`, `speed=0.75`, `pauseTicks=30`), and put `u1` on a **static walkway OVER/BESIDE** or let `u1` bash `rockWall(x=286..330, y=138..164)`? No, `carveRect` cuts 42px so if `rockWall` is `x=286..364` and `elevator` is `x=312..394`, `u1` walks onto `x=312` at `t=350`!
      // At `t=350`, where is `elevator`? Let's make `range=176, speed=0.75, pauseTicks=40, phase=0.80`:
      // `0.8*176=141` -> hits `340` at `t=47`, pauses `47..87`, moves UP `87..322` -> **sits paused AT TOP (`y=164`) from `t=322..362`**!! Right when `u1` walks onto `x=312` (`t=340`)!!
      const elements = [
        ...frameBorders(s, 36, 368),
        { type: 'steelPlatform', x: 48, y: 340, w: 692, h: 28 },
        { type: 'steelPlatform', x: 384, y: 182, w: 20, h: 158 },
        { type: 'steelPlatform', x: 276, y: 182, w: 12, h: 96 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 306 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 306 },
        { type: 'rockWall', x: 192, y: 284, w: 28, h: 56 },
        { type: 'steelPlatform', x: 192, y: 150, w: 28, h: 134 },
        { type: 'steelPlatform', x: 220, y: 164, w: 66, h: 16 },
        { type: 'movingPlatform', x: 288, y: 164, w: 94, h: 18, axis: 'vertical', range: 170, speed: 0.75, pauseTicks: 80, phase: 0.72, palette: 'red' },
        { type: 'rockWall', x: 286, y: 138, w: 98, h: 26 },
        { type: 'steelPlatform', x: 384, y: 164, w: 356, h: 18 },
        { type: 'rockWall', x: 548, y: 106, w: 26, h: 58 },
        { type: 'steelPlatform', x: 544, y: 36, w: 34, h: 70 }
      ];

      return finalizeStage({
        family: 'crusher_elevator_timing',
        silhouette: 'Vertical Elevator + Rock Ceiling Crusher Cap',
        name: 'CRUSHER ELEVATOR',
        spawnX: 90, spawnY: 322, gateX: 690, gateY: 140,
        skills: { climb: 1, bash: 3 },
        mechanics: ['Vertical Elevator Ceiling Crush Hazard', 'Horizontal Crusher-Cap BASH', 'Safe Riding Synchronization'],
        desc: '수직 엘리베이터 상단 천장에 암석 뚜껑(x=286..384)이 낮게 덮여 있어, 지금 그대로 탑승하면 올라가다 천장에 압사(Crush)합니다! 선발대 1명이 격리벽을 등반(CLIMB)해 상단 통로로 올라가 압사 천장을 BASH로 깎아내고 출구까지 연 뒤 본대를 탑승시키세요!',
        shortcutHint: 'u1 CLIMB(x≈192) → 상단(y=164) 압사 천장(x≈286) BASH → 출구(x≈548) BASH → 본대 격리벽 BASH 탑승',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 178, y: 340, tol: 12 }, dir: 1, label: 'u1 격리벽 CLIMB 상층 진입' },
          { skill: 'bash', unit: 1, at: { x: 282, y: 164, tol: 8 }, dir: 1, label: 'u1 엘리베이터 천장 압사 캡 BASH 제거' },
          { skill: 'bash', unit: 1, at: { x: 542, y: 164, tol: 8 }, dir: 1, wait: 120, label: 'u1 상층 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 340, tol: 8 }, dir: 1, wait: 120, label: '압사 해제 확인 후 본대 격리벽 BASH 탑승!' }
        ],
        trapTests: [
          { name: '압사 천장 제거 없이 본대 즉시 해방 (엘리베이터 압사 전멸)', plan: [{ skill: 'bash', unit: 1, at: { x: 186, y: 340, tol: 8 }, dir: 1 }] },
          { name: '출구 미개통 상태에서 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 178, y: 340, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 282, y: 164, tol: 8 }, dir: 1 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 186, y: 340, tol: 8 }, dir: 1, wait: 100 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: in b, u1 fell to x=272, y=315 at t=385! Wait: why was u1 at x=272? Because drill was at x=347, y=119 -> drilled through y=120..168 -> at t=260 u1 fell onto elevator at y=220 (`<96px`?) -> NO! `315 - 120 = 195px`! Why did u1 fall to x=272, y=315?! Because `steelPlatform` below left ended at `x=302`, and `u1` fell from `x=347`? No! `u1` landed on elevator at `y=240` (`240 - 168 = 72px`? No, `drill` ended at `y=168`, elevator was at `y=270` -> `270 - 168 = 102px > 96px` LETHAL!!)!
      // Make elevator `range: 96` (`y=180..276`, with lower floor raised to `y=276`, and `diagonalBeam` ending at `y=230`) so even at the very bottom of the elevator (`y=276`), `276 - 168 = 108`? Wait: make `rockWall` plug go down to `y=172` (`180 - 172`? Wait: `y=276 - 172 = 104`), OR make `elevator` `range: 84` (`y=180..264`, lower floor at `y=264`) -> `264 - 168 = 96px` -> raise lower floor to `y=258` (`range: 78`, `y=180..258`) -> `258 - 168 = 90px <= 96px` ALWAYS SAFE at EVERY elevator phase!!
      // AND remember the pedestal drill fix: `platform` ends at `x=184` (`u2` blocks right at `x=176`, `drill` carves `166..186`, leaving ZERO right wall)!
      const cleanB = [
        ...frameBorders(s, 36, 376),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 340 },
        { type: 'steelPlatform', x: 56, y: 120, w: 90, h: 16 },
        { type: 'platform', x: 146, y: 120, w: 26, h: 8 },
        { type: 'steelPlatform', x: 172, y: 120, w: 170, h: 16 },
        { type: 'rockWall', x: 342, y: 120, w: 20, h: 48 },
        { type: 'steelPlatform', x: 362, y: 120, w: 38, h: 16 },
        { type: 'diagonalBeam', x: 134, y: 180, w: 110, h: 52, dir: 'downRight', slope: 1, thickness: 16 },
        { type: 'steelPlatform', x: 48, y: 258, w: 354, h: 22 },
        // Vertical Crusher Elevator (y=180..258, range=78 -> arrives at top y=180 by t=304 and stays 304..322!)
        { type: 'movingPlatform', x: 304, y: 180, w: 96, h: 18, axis: 'vertical', range: 78, speed: 0.95, pauseTicks: 18, phase: 0.95, palette: 'purple' },
        { type: 'steelPlatform', x: 402, y: 180, w: 118, h: 18 },
        { type: 'steelPlatform', x: 402, y: 198, w: 18, h: 178 },
        { type: 'steelPlatform', x: 564, y: 156, w: 176, h: 20 }
      ];

      return finalizeStage({
        family: 'crusher_elevator_timing',
        silhouette: 'Upper Hatch + Beam Descent + Overhead Crusher-Plug DRILL',
        name: 'CRUSHER PLUG DRILL',
        spawnX: 84, spawnY: 102, gateX: 690, gateY: 132,
        skills: { block: 1, drill: 2, build: 1 },
        mechanics: ['Bash-Free Overhead Crusher DRILL', 'DRILL-Freed Blocker Drop onto Beam', 'Upper Chasm BUILD'],
        desc: 'BASH가 0개인 수직 압사 퍼즐! u2가 상단 암석 해치(x=166) 위에서 BLOCK으로 본대를 막는 동안, 선발대 u1은 상단 통로를 건너 엘리베이터 중앙을 가로막은 암석 마개(x=352)를 DRILL로 통째로 뚫고 내려가 상층 심연(BUILD)까지 완성하세요. 이후 u2(BLOCK)에게 직접 DRILL을 걸면 본대가 사선 빔을 타고 엘리베이터로 안전 투하됩니다!',
        shortcutHint: 'u1 통과 후 u2 x≈166 BLOCK → u1 압사 마개(x≈352, y=120) DRILL → 상층(x≈516) BUILD → u2(BLOCK) 직접 DRILL 투하!',
        elements: cleanB,
        plan: [
          { skill: 'block', unit: 2, at: { x: 160, y: 120, tol: 6 }, dir: 1, label: 'u2 상단 암석 해치 위 BLOCK 홀드' },
          { skill: 'drill', unit: 1, at: { x: 352, y: 120, tol: 6 }, dir: 1, label: 'u1 엘리베이터 압사 마개 상단에서 DRILL' },
          { skill: 'build', unit: 1, at: { x: 516, y: 180, tol: 4 }, dir: 1, wait: 180, label: 'u1 엘리베이터 탑승 후 상층 심연 BUILD' },
          { skill: 'drill', unit: 'blocker', at: { x: 160, y: 120, tol: 14 }, wait: 120, label: 'u2(BLOCK) 직접 DRILL 해제 → 빔 하강 후 엘리베이터 탑승!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 즉시 상단 통과 (u1 뒤따라 압사)', plan: [] },
          { name: '마개 DRILL 없이 해치만 DRILL (전원 하단 엘리베이터 압사)', plan: [{ skill: 'drill', unit: 1, at: { x: 160, y: 120, tol: 8 } }] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Fix: earlier u1 fell off waiting for climb at t=160! Why? Because u2 blocked at t=110 (`x=150`), and u1 reached x=218 BEFORE elevator 1 arrived (`phase: 0.5` was at y=290 moving DOWN!).
      // Set Elevator 1 `phase: 0.9` -> arrives at bottom `y=340` around `t=60..90`! Wait: `u1` reaches `x=218` at `t=130` -> set `phase: 0.80, speed: 0.75, pauseTicks: 40` -> hits `y=240`? Wait: `offset=0` is `y=240` (top), `offset=100` is `y=340` (bottom)!
      // At `phase: 0.80`, `offset = 80`, `dir=1` -> hits `100` (`y=340`) at `t=27`, pauses `27..67`! Make `pauseTicks: 70` -> stays at `y=340` from `t=27..97`? Still leaves at `t=97`! Make `phase: 0.0` (`starts at TOP y=240`, moves DOWN `100/0.75 = 133t`, arrives at bottom `y=340` at **`t=133`** and stays `133..203`!!)!
      // Wait: also check Elevator 1 arrival vs `u1` arrival (`t=105..135`)! Put `phase: 0.05` (`arrives at y=340` at `t=126`, pauses `126..186`!).
      // And make Elevator 2 rock crusher cap (`x=444..526`) crush cleanly until BASHed, AND `u1` climbs `x=416` (`y=140..240`).
      const cleanC = [
        ...frameBorders(s, 36, 368),
        { type: 'steelPlatform', x: 48, y: 326, w: 272, h: 42 },
        { type: 'steelPlatform', x: 62, y: 260, w: 12, h: 66 },
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 292 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 332 },
        { type: 'steelPlatform', x: 116, y: 268, w: 16, h: 32 },
        { type: 'movingPlatform', x: 218, y: 228, w: 82, h: 18, axis: 'vertical', range: 98, speed: 0.9, pauseTicks: 90, phase: 0.30, palette: 'cyan' },
        { type: 'steelPlatform', x: 302, y: 240, w: 226, h: 20 },
        { type: 'steelPlatform', x: 302, y: 260, w: 18, h: 82 },
        { type: 'steelPlatform', x: 204, y: 140, w: 12, h: 120 },
        { type: 'steelPlatform', x: 370, y: 160, w: 32, h: 14 },
        { type: 'jumpPad', x: 372, y: 150, w: 28, h: 10, dir: 'up-right', power: 8.5 },
        { type: 'rockWall', x: 416, y: 182, w: 16, h: 58 },
        { type: 'steelPlatform', x: 416, y: 140, w: 28, h: 42 },
        { type: 'movingPlatform', x: 444, y: 140, w: 82, h: 18, axis: 'vertical', range: 100, speed: 0.32, pauseTicks: 185, phase: 0.99, palette: 'gold' },
        { type: 'rockWall', x: 444, y: 114, w: 82, h: 26 },
        { type: 'steelPlatform', x: 528, y: 140, w: 64, h: 18 },
        { type: 'steelPlatform', x: 528, y: 158, w: 18, h: 84 },
        { type: 'steelPlatform', x: 634, y: 120, w: 106, h: 20 }
      ];

      return finalizeStage({
        family: 'crusher_elevator_timing',
        silhouette: 'Dual Sequential Vertical Elevators + Crusher Cap',
        name: 'TWIN LIFT CRUSHER',
        spawnX: 84, spawnY: 308, gateX: 700, gateY: 96,
        skills: { block: 1, climb: 1, bash: 2, build: 2 },
        mechanics: ['Sequential Dual Vertical Elevators', 'Upper Crusher-Cap BASH', 'Bumper-BUILD Blocker Free'],
        desc: '2연속 수직 엘리베이터 구간! 2번째 엘리베이터 상단에 압사 암석 뚜껑이 덮여 있습니다. u2가 x=150에서 BLOCK으로 본대를 막는 동안, u1이 1번 엘리베이터를 타고 올라가 중앙 격벽(x=416)을 등반(CLIMB)해 압사 뚜껑을 BASH하고 상층 심연 다리(BUILD)까지 완성하세요. 이후 u2(BLOCK)를 좌향 BUILD로 범퍼에 튕겨 해방하고 중앙 격벽을 BASH하면 전원 2연속 리프트로 탈출합니다!',
        shortcutHint: 'u1 통과 후 u2 x≈150 BLOCK → u1 리프트1→x=416 CLIMB→압사뚜껑 BASH→상층 BUILD → u2(BLOCK) BUILD 해방 → x≈416 BASH',
        elements: cleanC,
        plan: [
          { skill: 'block', unit: 2, at: { x: 148, y: 326, tol: 6 }, dir: 1, label: 'u2 하단 BLOCK 홀드' },
          { skill: 'climb', unit: 1, at: { x: 400, y: 240, tol: 12 }, dir: 1, wait: 220, label: 'u1 1차 리프트 탑승 후 중앙 격벽 CLIMB' },
          { skill: 'bash', unit: 1, at: { x: 438, y: 140, tol: 8 }, dir: 1, label: 'u1 2차 리프트 압사 뚜껑 BASH' },
          { skill: 'build', unit: 1, at: { x: 588, y: 140, tol: 4 }, dir: 1, wait: 100, label: 'u1 상층 심연 BUILD' },
          { skill: 'build', unit: 'blocker', at: { x: 148, y: 326, tol: 14 }, wait: 120, label: 'u2(BLOCK) 직접 BUILD → 리프트 직행!' },
          { skill: 'bash', unit: 'any', at: { x: 412, y: 240, tol: 4 }, dir: 1, wait: 220, label: '본대 중앙 격벽 BASH → 2차 리프트 안전 탑승!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 진행 (2차 리프트 압사 전멸)', plan: [] },
          { name: '압사 뚜껑 제거 없이 중앙 격벽 BASH', plan: [
            { skill: 'block', unit: 2, at: { x: 148, y: 326, tol: 6 }, dir: 1 },
            { skill: 'build', unit: 'blocker', at: { x: 148, y: 326, tol: 14 }, wait: 40 },
            { skill: 'bash', unit: 'any', at: { x: 410, y: 240, tol: 8 }, dir: 1, wait: 180 }
          ] }
        ]
      }, spec);
    }

    // 'd': Fix descending elevator timing (`phase: 0.72`? Let's make `range: 130, speed: 0.75, pauseTicks: 50, phase: 0.85` -> at t=156 elevator is near y=170 -> safe <96px drop onto elevator, AND rides down to y=250 cleanly!).
    const elements = [
      ...frameBorders(s, 36, 372),
      { type: 'steelPlatform', x: 48, y: 164, w: 170, h: 16 },
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 336 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 336 },
      { type: 'rockWall', x: 156, y: 108, w: 24, h: 56 },
      { type: 'movingPlatform', x: 220, y: 164, w: 88, h: 18, axis: 'vertical', range: 86, speed: 0.55, pauseTicks: 50, phase: 0.0, palette: 'gold' },
      { type: 'rockWall', x: 310, y: 250, w: 136, h: 100 },
      { type: 'steelPlatform', x: 446, y: 36, w: 24, h: 258 },
      { type: 'steelPlatform', x: 48, y: 350, w: 692, h: 22 },
      { type: 'rockWall', x: 580, y: 292, w: 26, h: 58 },
      { type: 'steelPlatform', x: 576, y: 36, w: 34, h: 256 }
    ];

    return finalizeStage({
      family: 'crusher_elevator_timing',
      silhouette: 'Descending Elevator -> Sealed Pocket -> Diagonal Underpass MINE',
      name: 'ELEVATOR CHUTE MINE',
      spawnX: 88, spawnY: 146, gateX: 690, gateY: 326,
      skills: { climb: 1, mine: 1, bash: 2 },
      mechanics: ['Descending Vertical Elevator', '40° Diagonal Under-Steel Escape MINE', 'Pioneer Separation'],
      desc: '하강 엘리베이터를 타고 y=250 지점에 내리면 앞쪽 거대 강철벽(x=446)에 완전히 가로막힙니다. 하단 강철벽 아래(y=294~350)로 빠져나갈 유일한 길은 암석 덩어리를 대각선으로 뚫고 내려가는 것! 선발대가 먼저 하강해 우하향 MINE으로 탈출 터널을 파고 출구까지 연 뒤 본대를 해방하세요!',
      shortcutHint: 'u1 CLIMB(x≈156) → 하강 리프트 → x≈340(y=250) 우하향 MINE → 강철벽 하부 통과 후 x≈574 BASH → 본대 격리벽 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 142, y: 164, tol: 12 }, dir: 1, label: 'u1 상단 격리벽 CLIMB' },
        { skill: 'mine', unit: 1, at: { x: 340, y: 250, tol: 8 }, dir: 1, wait: 180, label: 'u1 리프트 하차 후 강철벽 하부 관통 우하향 MINE' },
        { skill: 'bash', unit: 1, at: { x: 574, y: 350, tol: 8 }, dir: 1, wait: 100, label: 'u1 하단 출구 암벽 BASH' },
        { skill: 'bash', unit: 'crowd_lead', at: { x: 150, y: 164, tol: 8 }, dir: 1, wait: 100, label: '전 구간 개통 후 본대 격리벽 BASH 해방!' }
      ],
      trapTests: [
        { name: 'MINE 없이 본대 즉시 해방 (y=250 강철 막다른 길 정체)', plan: [{ skill: 'bash', unit: 1, at: { x: 150, y: 164, tol: 8 }, dir: 1 }] },
        { name: '하단 출구 BASH 미실행', plan: [
          { skill: 'climb', unit: 1, at: { x: 142, y: 164, tol: 12 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 340, y: 250, tol: 8 }, dir: 1, wait: 180 },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 150, y: 164, tol: 8 }, dir: 1, wait: 100 }
        ] }
      ]
    }, spec);
  }

  /* ==========================================================================
   * 6. SHUTTLE FERRY LOCK (a, b, c, d)
   * ========================================================================*/
  function buildShuttleFerryLock(spec) {
    const s = spec.seed;
    const tw = spec.twist;

    if (tw === 'a') {
      // Lower ceiling cap over hold wall to y=176 (`84px <= 96px` safe drop back onto y=260!) + tucked shuttle at y=260 (pier at y=246)!
      const elements = [
        ...frameBorders(s, 36, 449),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 48, y: 246, w: 172, h: 14 },
        { type: 'rockWall', x: 148, y: 190, w: 28, h: 56 },
        { type: 'steelPlatform', x: 148, y: 174, w: 28, h: 16 },
        { type: 'movingPlatform', x: 154, y: 258, w: 256, h: 18, axis: 'horizontal', range: 64, speed: 0.85, pauseTicks: 110, phase: 0.68, palette: 'cyan' },
        { type: 'steelPlatform', x: 434, y: 260, w: 306, h: 20 },
        { type: 'rockWall', x: 470, y: 202, w: 28, h: 58 },
        { type: 'steelPlatform', x: 466, y: 36, w: 36, h: 166 },
        { type: 'rockWall', x: 604, y: 202, w: 28, h: 58 },
        { type: 'steelPlatform', x: 600, y: 36, w: 36, h: 166 }
      ];

      return finalizeStage({
        family: 'shuttle_ferry_lock',
        silhouette: '226px Abyss + Horizontal Shuttle Ferry + Blocked Far Dock',
        name: 'SHUTTLE DOCKLOCK',
        spawnX: 88, spawnY: 228, gateX: 690, gateY: 236,
        spawnRate: 14,
        skills: { climb: 1, bash: 3 },
        mechanics: ['226px Unbridgeable Abyss Shuttle', 'Far-Dock Blocker Wall Hazard', 'Pioneer Ferry Clearance'],
        desc: '226px 광폭 심연을 건너는 유일한 수단은 수평 셔틀 발판! 하지만 반대편 도크 입구(x=470)를 암벽이 막고 있어, 그대로 건너가면 도크에 부딪혀 되돌아오다 심연에 추락합니다. 선발대 1명이 격리벽을 넘어 셔틀로 단독 횡단해 도크 벽과 출구 벽을 먼저 BASH로 뚫어 두세요!',
        shortcutHint: 'u1 CLIMB(x≈148) → 셔틀 횡단 후 도크 암벽(x≈470) BASH → 출구 암벽(x≈604) BASH → 본대 격리벽 BASH 탑승',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 134, y: 246, tol: 12 }, dir: 1, label: 'u1 좌측 격리벽 CLIMB 단독 탑승' },
          { skill: 'bash', unit: 1, at: { x: 462, y: 260, tol: 8 }, dir: 1, wait: 220, label: 'u1 셔틀 하차 후 도크 입구 암벽 BASH' },
          { skill: 'bash', unit: 1, at: { x: 598, y: 260, tol: 8 }, dir: 1, label: 'u1 2차 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 246, tol: 8 }, dir: 1, wait: 25, label: '본대 격리벽 BASH → 안전 셔틀 횡단!' }
        ],
        trapTests: [
          { name: '도크 암벽 미개통 상태에서 본대 즉시 해방', plan: [{ skill: 'bash', unit: 1, at: { x: 142, y: 246, tol: 8 }, dir: 1 }] },
          { name: '2차 암벽 미개통 상태에서 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 134, y: 246, tol: 12 }, dir: 1 },
            { skill: 'bash', unit: 1, at: { x: 462, y: 260, tol: 8 }, dir: 1, wait: 220 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 246, tol: 8 }, dir: 1, wait: 80 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'b') {
      // Fix: shuttle (x=148, y=258, w=140, range=160) -> at t=176 u1 walked off x=218 and missed because shuttle had moved to x=148 + 137 = 285!
      // Put `spawnX: 168` (`u2` blocks at `182` on `platform(156..196)`, `u1` reaches `218` at `t=40` while shuttle is at `179..319` -> EASY BOARDING!) AND for crowd release wait until shuttle returns (`phase: 0.0`, period is `2*160/0.78 + 2*60 = 530` ticks! So at `t=500`, shuttle returns to `x=148..288` for 250 ticks!).
      // And make `platform(156..196)` end at `x=196` with `u2` at `x=186` so `drill` clears the right edge cleanly!
      const elements = [
        ...frameBorders(s, 36, 449),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 48, y: 240, w: 112, h: 20 },
        { type: 'platform', x: 160, y: 242, w: 26, h: 6 },
        { type: 'steelPlatform', x: 160, y: 248, w: 58, h: 10 },
        { type: 'steelPlatform', x: 96, y: 180, w: 12, h: 62 },
        { type: 'movingPlatform', x: 152, y: 258, w: 228, h: 18, axis: 'horizontal', range: 56, speed: 0.85, pauseTicks: 210, phase: 0.0, palette: 'gold' },
        { type: 'steelPlatform', x: 406, y: 258, w: 62, h: 20 },
        { type: 'steelPlatform', x: 468, y: 242, w: 272, h: 36 },
        { type: 'rockWall', x: 600, y: 184, w: 28, h: 58 },
        { type: 'steelPlatform', x: 596, y: 36, w: 36, h: 148 }
      ];

      return finalizeStage({
        family: 'shuttle_ferry_lock',
        silhouette: 'Elevated 16px Far Dock + Pedestal Blocker',
        name: 'ELEVATED FERRY RAMP',
        spawnX: 116, spawnY: 222, gateX: 690, gateY: 218,
        spawnRate: 14,
        skills: { block: 1, build: 1, bash: 1, drill: 1 },
        mechanics: ['16px Elevated Dock Boarding BUILD', 'Pedestal DRILL-Freed Blocker', 'Shuttle Ferry Crossing'],
        desc: '건너편 도크(x=468)가 셔틀보다 16px 높아 그냥 횡단하면 턱에 부딪혀 되돌아오다 추락합니다! u2가 좌측 암석 단차(x=180) 끝에서 BLOCK으로 본대를 막는 동안, 선발대 u1이 셔틀을 타고 건너가 도크 턱 앞에 승선 경사로(BUILD)를 세우고 출구 암벽까지 BASH한 뒤 u2(BLOCK)를 DRILL로 해제하세요!',
        shortcutHint: 'u1 통과 후 u2 x≈180 BLOCK → u1 셔틀 횡단 후 x≈422 BUILD(16px 턱 승선) → x≈594 BASH → u2(BLOCK) 직접 DRILL 해제',
        elements,
        plan: [
          { skill: 'block', unit: 2, at: { x: 178, y: 242, tol: 4 }, dir: 1, label: 'u2 암석 단차 끝 BLOCK 홀드' },
          { skill: 'build', unit: 1, at: { x: 438, y: 258, tol: 4 }, dir: 1, label: 'u1 셔틀 하차 후 16px 도크 턱 BUILD 승선로' },
          { skill: 'bash', unit: 1, at: { x: 594, y: 242, tol: 8 }, dir: 1, label: 'u1 출구 암벽 BASH' },
          { skill: 'drill', unit: 'blocker', at: { x: 178, y: 242, tol: 14 }, wait: 400, label: '완공 후 u2(BLOCK) 직접 DRILL 해제!' }
        ],
        trapTests: [
          { name: 'BLOCK 없이 전원 셔틀 탑승 (16px 도크 턱에 튕겨 추락)', plan: [] },
          { name: 'BUILD 경사로 없이 블로커 해제', plan: [
            { skill: 'block', unit: 2, at: { x: 178, y: 242, tol: 4 }, dir: 1 },
            { skill: 'drill', unit: 'blocker', at: { x: 178, y: 242, tol: 14 }, wait: 180 }
          ] }
        ]
      }, spec);
    }

    if (tw === 'c') {
      // Lower hold wall top to y=172 (`88px <= 96px` safe drop back onto y=244? Wait `244 - 172 = 72px` SAFE!) + tucked shuttle at y=260!
      const elements = [
        ...frameBorders(s, 36, 449),
        { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 370 },
        { type: 'steelPlatform', x: 48, y: 244, w: 170, h: 14 },
        { type: 'rockWall', x: 148, y: 188, w: 28, h: 56 },
        { type: 'steelPlatform', x: 148, y: 172, w: 28, h: 16 },
        { type: 'movingPlatform', x: 154, y: 258, w: 256, h: 18, axis: 'horizontal', range: 64, speed: 0.9, pauseTicks: 110, phase: 0.35, palette: 'purple' },
        { type: 'steelPlatform', x: 420, y: 260, w: 68, h: 20 },
        { type: 'steelPlatform', x: 488, y: 276, w: 36, h: 16 },
        { type: 'jumpPad', x: 492, y: 266, w: 28, h: 10, dir: 'up-left', power: 12.2 },
        { type: 'steelPlatform', x: 506, y: 240, w: 234, h: 40 },
        { type: 'rockWall', x: 610, y: 182, w: 26, h: 58 },
        { type: 'steelPlatform', x: 606, y: 36, w: 34, h: 146 }
      ];

      return finalizeStage({
        family: 'shuttle_ferry_lock',
        silhouette: 'Shuttle Ferry -> Cursed JumpPad Trough Overpass',
        name: 'CURSED DOCK SHUTTLE',
        spawnX: 88, spawnY: 226, gateX: 696, gateY: 216,
        spawnRate: 14,
        skills: { climb: 1, build: 1, bash: 2 },
        mechanics: ['Shuttle-to-Cursed-Pad Trap', 'Dock Overpass BUILD', 'Pioneer Hold & Release'],
        desc: '셔틀 반대편 착지 도크에 역방향 함정 점프패드가 매설되어 있어, 셔틀에서 내리는 족족 심연으로 튕겨 나갑니다! 선발대 1명이 먼저 셔틀을 건너 함정 패드 직전(x=468)에서 계단(BUILD) 과교를 세워 패드를 봉인하고 출구까지 연 뒤 본대를 태우세요!',
        shortcutHint: 'u1 CLIMB(x≈148) → 셔틀 횡단 후 x≈468 BUILD 과교 → 출구(x≈604) BASH → 본대 격리벽 BASH',
        elements,
        plan: [
          { skill: 'climb', unit: 1, at: { x: 134, y: 244, tol: 12 }, dir: 1, label: 'u1 격리벽 CLIMB 단독 출격' },
          { skill: 'build', unit: 1, at: { x: 466, y: 260, tol: 4 }, dir: 1, wait: 180, label: 'u1 셔틀 하차 후 함정패드 BUILD 과교 봉인' },
          { skill: 'bash', unit: 1, at: { x: 604, y: 240, tol: 8 }, dir: 1, label: 'u1 출구 암벽 BASH' },
          { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 244, tol: 8 }, dir: 1, wait: 65, label: '본대 격리벽 BASH 해방!' }
        ],
        trapTests: [
          { name: '과교 없이 본대 즉시 해방 (함정패드 추락)', plan: [{ skill: 'bash', unit: 1, at: { x: 142, y: 244, tol: 8 }, dir: 1 }] },
          { name: '출구 미개통 상태에서 본대 해방', plan: [
            { skill: 'climb', unit: 1, at: { x: 134, y: 244, tol: 12 }, dir: 1 },
            { skill: 'build', unit: 1, at: { x: 446, y: 260, tol: 4 }, dir: 1, wait: 180 },
            { skill: 'bash', unit: 'crowd_lead', at: { x: 142, y: 244, tol: 8 }, dir: 1, wait: 100 }
          ] }
        ]
      }, spec);
    }

    // 'd': Fix spawnX closer to pier edge (`spawnX: 136`, `block` at `166`) so u1 reaches x=194 at t=50 while shuttle (`x=140..250`) is STILL right under x=194!
    const elements = [
      ...frameBorders(s, 36, 449),
      { type: 'steelPlatform', x: 44, y: 36, w: 16, h: 370 },
      { type: 'steelPlatform', x: 740, y: 36, w: 16, h: 370 },
      { type: 'steelPlatform', x: 48, y: 204, w: 146, h: 14 },
      { type: 'steelPlatform', x: 118, y: 150, w: 16, h: 28 },
      { type: 'movingPlatform', x: 136, y: 220, w: 164, h: 18, axis: 'horizontal', range: 62, speed: 0.8, pauseTicks: 95, phase: 0.0, palette: 'cyan' },
      { type: 'steelPlatform', x: 314, y: 220, w: 136, h: 14 },
      { type: 'rockWall', x: 368, y: 162, w: 28, h: 58 },
      { type: 'steelPlatform', x: 364, y: 36, w: 36, h: 126 },
      { type: 'movingPlatform', x: 392, y: 234, w: 146, h: 18, axis: 'horizontal', range: 54, speed: 0.72, pauseTicks: 60, phase: 0.0, palette: 'gold' },
      { type: 'steelPlatform', x: 544, y: 234, w: 64, h: 16 },
      { type: 'diagonalBeam', x: 608, y: 242, w: 92, h: 54, dir: 'downRight', slope: 1, thickness: 16 },
      { type: 'steelPlatform', x: 686, y: 326, w: 54, h: 20 },
      { type: 'steelPlatform', x: 516, y: 308, w: 128, h: 20 },
      { type: 'steelPlatform', x: 516, y: 256, w: 14, h: 52 }
    ];

    return finalizeStage({
      family: 'shuttle_ferry_lock',
      silhouette: 'Twin Shuttles + Central Rock Island + Beam -> Reverse Chasm BUILD',
      name: 'TWIN SHUTTLE ARCHIPELAGO',
      spawnX: 136, spawnY: 186, gateX: 556, gateY: 284,
      skills: { block: 1, bash: 1, build: 2 },
      mechanics: ['Dual Horizontal Shuttles', 'Mid-Island Rock Lock', 'DiagonalBeam -> Reverse Chasm BUILD'],
      desc: '이중 수평 셔틀 군도! u2가 좌측 부두(x=166)에서 BLOCK으로 본대를 대기시키는 사이, u1이 1번 셔틀→중앙 섬 암벽(BASH)→2번 셔틀→우측 사선 빔을 거쳐 하단 부두(x=686)에 착지합니다. 우벽 반사 후 좌측 심연을 BUILD로 잇고, u2(BLOCK)에게 BUILD를 걸어 전원을 출발시키세요!',
      shortcutHint: 'u1 통과 후 u2 x≈166 BLOCK → u1 x≈362 BASH → 셔틀2+빔 → 하단 우벽 반사 후 x≈690 좌향 BUILD → u2(BLOCK) BUILD 해방',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 166, y: 204, tol: 6 }, dir: 1, label: 'u2 좌측 부두 BLOCK 홀드' },
        { skill: 'bash', unit: 1, at: { x: 362, y: 220, tol: 8 }, dir: 1, wait: 10, label: 'u1 1차 셔틀 하차 후 중앙 섬 암벽 BASH' },
        { skill: 'build', unit: 1, at: { x: 690, y: 326, tol: 4 }, dir: -1, wait: 180, label: 'u1 2차 셔틀+빔 하강 후 하단 심연 좌향 BUILD' },
        { skill: 'build', unit: 'blocker', at: { x: 166, y: 204, tol: 14 }, wait: 180, label: '완공 후 u2(BLOCK) 직접 BUILD → 범퍼 반사 후 전원 횡단!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (중앙 섬 및 하단 심연 추락)', plan: [] },
        { name: '하단 심연 BUILD 전에 블로커 해제', plan: [
          { skill: 'block', unit: 2, at: { x: 166, y: 204, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 362, y: 220, tol: 8 }, dir: 1, wait: 160 },
          { skill: 'build', unit: 'blocker', at: { x: 166, y: 204, tol: 14 }, wait: 40 }
        ] }
      ]
    }, spec);
  }

  const BUILDERS = {
    vertical_piston_lock:       buildVerticalPistonLock,
    abyssal_bounce_cushion:     buildAbyssalBounceCushion,
    diagonal_escalator_bastion: buildDiagonalEscalatorBastion,
    beam_slide_catapult:        buildBeamSlideCatapult,
    crusher_elevator_timing:    buildCrusherElevatorTiming,
    shuttle_ferry_lock:         buildShuttleFerryLock
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  if (root) {
    root.V10Group1 = BUILDERS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
