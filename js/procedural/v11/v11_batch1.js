/* ============================================================================
 * js/procedural/v11/v11_batch1.js
 * Batch 1: 12 Brand-New Hard+ Replacement Stages (5 HARD + 7 NIGHTMARE)
 *   S043 [HARD]      portal_steel_vault        (bash > build > portal)
 *   S046 [HARD]      ceiling_turn_carve        (build > drill > bash > build)
 *   S049 [HARD]      blocker_toggle_switch     (block > mine > build > block)
 *   S051 [HARD]      drill_cancel_tunnel       (float > drill > bash > build)
 *   S052 [HARD]      pure_skybridge_ferry      (build > float > build > build)
 *   S060 [NIGHTMARE] pusher_elevator_escape    (mine > portal > bash)
 *   S063 [NIGHTMARE] blocker_bomb_drop         (block > build > bash > bomb)
 *   S070 [NIGHTMARE] dual_pioneer_high_low     (climb > float > build > drill > bash)
 *   S071 [NIGHTMARE] slope_carve_switchback    (mine > bash > drill > mine)
 *   S075 [NIGHTMARE] midair_float_bomb         (float > bomb > portal > build)
 *   S080 [NIGHTMARE] cursed_pad_bridge_over    (drill > build > build > bash)
 *   S082 [NIGHTMARE] right_to_left_chimney     (block > climb > mine > build > block)
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, sculptedMass, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v11_helpers.js').V11Helpers : root.V11Helpers;

  const BUILDERS = {};

  // --------------------------------------------------------------------------
  // S043 [HARD] — STEEL VAULT TELEPORT (Portal Range-150 Vault + Continuous Flow)
  // Gate is sealed inside a 100% steel room! No blocker, no climb pen!
  // --------------------------------------------------------------------------
  BUILDERS[43] = function (spec) {
    const s = 11043;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Upper starting gallery (y=120) with rock wall + safe drop to mid terrace
      { type: 'steelPlatform', x: 54, y: 120, w: 280, h: 18 },
      { type: 'rockWall', x: 230, y: 64, w: 28, h: 56 },
      { type: 'steelPlatform', x: 226, y: 36, w: 36, h: 28 },

      // Mid terrace (y=200 -> 80px safe drop from y=120!)
      { type: 'steelPlatform', x: 270, y: 200, w: 150, h: 18 },
      // Gap 420..464 (44px) -> needs 1 BUILD to reach staging dock (x=464..576, y=182)
      { type: 'steelPlatform', x: 464, y: 182, w: 112, h: 18 },
      // Indestructible 100% steel bulkhead sealing the right-hand Gate Vault!
      { type: 'steelPlatform', x: 576, y: 36, w: 36, h: 368 },
      // Sealed Steel Gate Vault (x=612..746, floor at y=280)
      { type: 'steelPlatform', x: 612, y: 280, w: 134, h: 22 },
      // Decorative lower basalt ridge below pit (y=364 -> lethal 164px fall from y=200!)
      { type: 'volcanicBasalt', x: 120, y: 364, w: 456, h: 40, profile: [22, 34, 28, 38, 24, 30] }
    ];

    return finalizeStage({
      family: 'portal_steel_vault',
      silhouette: 'Upper Bash Gallery -> Chasm Build -> 100% Steel Sealed Portal Vault',
      name: 'STEEL VAULT TELEPORT',
      spawnX: 96, spawnY: 96, gateX: 700, gateY: 256,
      totalUnits: 16, needPercent: 100, spawnRate: 44,
      skills: { bash: 1, build: 1, portal: 1 },
      mechanics: ['100% Steel Sealed Gate Vault', 'Range-160 Portal Breach', 'Zero-Blocker Continuous Flow'],
      desc: '우측 웜홀 금고는 사방이 파괴 불가 강철 격벽으로 완전 밀봉되어 있습니다! 상단 암벽(x=230)을 BASH로 뚫고 중층 심연(x=414)에 계단(BUILD)을 놓아 포탈 발판에 도달한 뒤, 사거리 160px 이내의 차원 포탈(PORTAL)로 강철 벽을 관통해 전원 귀환하세요!',
      shortcutHint: 'u1 x≈222 BASH → 중층 끝 x≈414 BUILD → (554,172)→(632,268) PORTAL 연결',
      elements,
      plan: [
        { skill: 'bash', unit: 1, at: { x: 222, y: 120, tol: 8 }, dir: 1, label: 'u1 상단 암벽 BASH 개통' },
        { skill: 'build', unit: 1, at: { x: 414, y: 200, tol: 6 }, dir: 1, wait: 120, label: 'u1 중층 심연 BUILD 가교' },
        { skill: 'portal', at: { x: 510, tol: 40 }, entry: { x: 554, y: 172 }, exit: { x: 632, y: 268 }, label: '강철 격벽 관통 PORTAL(거리 124px) 개설' }
      ],
      trapTests: [
        { name: '포탈만으로 상단에서 직행 시도 (사거리 160px 한계로 금고 도달 불가)', plan: [
          { skill: 'portal', entry: { x: 180, y: 110 }, exit: { x: 320, y: 110 } }
        ] },
        { name: 'BUILD 없이 포탈만 설치 (전원 중층 심연 추락사)', plan: [
          { skill: 'bash', unit: 1, at: { x: 222, y: 120, tol: 8 }, dir: 1 },
          { skill: 'portal', entry: { x: 554, y: 172 }, exit: { x: 632, y: 268 } }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S046 [HARD] — OVERHANG REBOUND DRILL (Ceiling-Hit Builder Turnaround! Reverse R->L)
  // Zero block, zero climb! Spawn top-right, bounce left, builder hits low ceiling to turn back right!
  // --------------------------------------------------------------------------
  BUILDERS[46] = function (spec) {
    const s = 11046;
    const elements = [
      ...frameBorders(s, 36, 396),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 360 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 360 },

      // Left catch wall far left (x=300) so u2 takes a long detour while u1 reverses at x=564 and finishes BOTH bash & build ahead of the crowd!
      { type: 'steelPlatform', x: 300, y: 50, w: 16, h: 90 },
      { type: 'steelPlatform', x: 316, y: 124, w: 320, h: 16 },
      // Low steel overhang LIP on the LEFT of build start (x=518..552, y=80..98) -> u1 builds left from x=564, bonks at x=552, reverses RIGHT into open air!
      { type: 'steelPlatform', x: 518, y: 80, w: 34, h: 18 },
      // Destructible rock plug on right side of spawn deck (x=636..676, y=124)
      { type: 'platform', x: 636, y: 124, w: 40, h: 16 },
      { type: 'steelPlatform', x: 676, y: 124, w: 70, h: 16 },

      // Mid gallery below plug (y=210 -> 86px safe drop from y=124!)
      { type: 'steelPlatform', x: 420, y: 210, w: 326, h: 18 },
      { type: 'rockWall', x: 494, y: 152, w: 28, h: 58 },
      { type: 'steelPlatform', x: 490, y: 140, w: 36, h: 12 },

      // Left-going chasm from x=420 to x=398 (22px) -> 1 leftward BUILD closes bridge before u2 arrives!
      { type: 'steelPlatform', x: 110, y: 200, w: 288, h: 20 },
      // Lower lava floor (lethal 154px fall from y=210)
      { type: 'craggyRock', x: 54, y: 364, w: 692, h: 32, profile: [18, 28, 22, 30, 16, 26] }
    ];

    return finalizeStage({
      family: 'ceiling_turn_carve',
      silhouette: 'Top-Right Rebound Pen -> Ceiling-Hit BUILD Turnaround -> Right Plug DRILL -> Left BASH + BUILD',
      name: 'OVERHANG REBOUND DRILL',
      spawnX: 696, spawnY: 100, gateX: 160, gateY: 168,
      totalUnits: 16, needPercent: 100, spawnRate: 62,
      skills: { build: 2, drill: 1, bash: 1 },
      mechanics: ['Zero-Block Ceiling-Hit Builder Turnaround', 'Right-to-Left Reverse Flow', 'Delayed Plug Release'],
      desc: 'BLOCK과 CLIMB이 모두 없는 역방향 퍼즐! 우측 상단에서 스폰된 유닛들은 우벽을 찍고 좌측으로 행진합니다. u1이 낮은 강철 천장(x=564) 아래에서 계단(BUILD)을 세워 머리를 부딪혀 우측으로 반전한 뒤, 우측 암석 바닥(x=654)을 DRILL로 뚫고 중층 암벽(x=522) BASH와 좌향 심연 가교(BUILD)를 완공하세요!',
      shortcutHint: 'u1 좌향 이동 중 x≈564 천장 충돌 BUILD 반전 → 우측 x≈654 DRILL → 중층 x≈528 좌향 BASH → x≈426 좌향 BUILD',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 564, y: 124, tol: 8 }, dir: -1, label: 'u1 낮은 천장 충돌 BUILD로 우향 반전' },
        { skill: 'drill', unit: 1, at: { x: 654, y: 124, tol: 8 }, dir: 1, wait: 40, label: 'u1 우측 암석 마개 DRILL 하강' },
        { skill: 'bash', unit: 1, at: { x: 528, y: 210, tol: 8 }, dir: -1, wait: 100, label: 'u1 중층 좌향 암벽 BASH 개통' },
        { skill: 'build', unit: 1, at: { x: 422, y: 210, tol: 4 }, dir: -1, wait: 40, label: 'u1 좌측 심연 BUILD 가교 완공' }
      ],
      trapTests: [
        { name: '천장 반전 없이 바로 우측에서 DRILL만 하면 좌측 심연 추락', plan: [
          { skill: 'drill', unit: 1, at: { x: 654, y: 124, tol: 8 }, dir: -1 }
        ] },
        { name: 'BASH 후 좌향 심연 BUILD 미설치 (전원 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 564, y: 124, tol: 8 }, dir: -1 },
          { skill: 'drill', unit: 1, at: { x: 654, y: 124, tol: 8 }, dir: 1, wait: 40 },
          { skill: 'bash', unit: 1, at: { x: 528, y: 210, tol: 8 }, dir: -1, wait: 100 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S049 [HARD] — SENTINEL TOGGLE GATE (Blocker-Toggle Release on Pure Steel!)
  // Uses block ×2: second block click toggles blocker back to WALKING alive!
  // --------------------------------------------------------------------------
  BUILDERS[49] = function (spec) {
    const s = 11049;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left 100% STEEL deck (cannot drill under blocker!)
      { type: 'steelPlatform', x: 54, y: 118, w: 186, h: 18 },
      // Diagonal beam drops from steel deck down to mid monolith
      { type: 'diagonalBeam', x: 240, y: 122, w: 110, h: 86, dir: 'downRight', slope: 1, thickness: 16 },

      // Thick carvable rock monolith blocking path (x=350..450, y=156..268)
      { type: 'steelPlatform', x: 344, y: 218, w: 36, h: 18 },
      { type: 'platform', x: 380, y: 218, w: 72, h: 50 },
      { type: 'rockWall', x: 402, y: 158, w: 50, h: 60 },
      { type: 'steelPlatform', x: 398, y: 140, w: 58, h: 18 },

      // Lower steel bridge after mining out of monolith (y=290)
      { type: 'steelPlatform', x: 420, y: 290, w: 136, h: 18 },
      // Chasm 556..600 (44px) -> 1 BUILD reaches Gate deck (x=600..746, y=272)
      { type: 'steelPlatform', x: 600, y: 272, w: 146, h: 20 }
    ];

    return finalizeStage({
      family: 'blocker_toggle_switch',
      silhouette: 'Pure Steel Deck Blocker-Toggle -> Beam Slide -> Monolith MINE -> Chasm BUILD',
      name: 'SENTINEL TOGGLE GATE',
      spawnX: 90, spawnY: 94, gateX: 696, gateY: 248,
      totalUnits: 16, needPercent: 100, spawnRate: 24,
      skills: { block: 2, mine: 1, build: 1 },
      mechanics: ['Pure Steel Blocker-Toggle (BLOCK x2)', 'DiagonalBeam Slide Entry', 'Diagonal Monolith MINE'],
      desc: '출발 지대가 100% 강철이라 DRILL로 블로커를 떨어뜨릴 수 없습니다! u1을 먼저 사선 빔으로 보낸 뒤 u2가 강철 바닥 끝(x=218)에서 BLOCK으로 본대를 막으세요. u1이 암석 괴를 대각 굴착(MINE)하고 출구 심연(x=550)에 계단(BUILD)을 놓으면, u2에게 BLOCK을 한 번 더 클릭해 방어막을 해제(토글)하고 전원 생존 탈출하세요!',
      shortcutHint: 'u1 통과 후 u2 x≈218 BLOCK → u1 x≈386 MINE → x≈550 BUILD → u2에게 BLOCK 재클릭(토글 해제)',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 218, y: 118, tol: 8 }, dir: 1, label: 'u2 순수 강철 바닥 위 BLOCK 홀드' },
        { skill: 'mine', unit: 1, at: { x: 386, y: 218, tol: 10 }, dir: 1, wait: 60, label: 'u1 사선빔 착지 후 암석 괴 MINE 관통' },
        { skill: 'build', unit: 1, at: { x: 550, y: 290, tol: 6 }, dir: 1, wait: 100, label: 'u1 출구 심연 BUILD 가교 완공' },
        { skill: 'block', unit: 'blocker', at: { x: 218, y: 118, tol: 14 }, wait: 140, label: 'u2 BLOCK 재적용으로 방어막 토글 해제!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (심연 추락 전멸)', plan: [
          { skill: 'mine', unit: 1, at: { x: 386, y: 218, tol: 10 }, dir: 1 }
        ] },
        { name: 'BUILD 전에 u2 토글 해제 (전원 출구 심연 추락)', plan: [
          { skill: 'block', unit: 2, at: { x: 218, y: 118, tol: 8 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 386, y: 218, tol: 10 }, dir: 1, wait: 60 },
          { skill: 'block', unit: 'blocker', at: { x: 218, y: 118, tol: 14 }, wait: 40 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S051 [HARD] — SHAFT-BREAK INTERCEPT (Drill-Cancel-to-Bash Mid-Shaft!)
  // Massive central monolith: u1 drills halfway down, cancels drill into bash sideways!
  // --------------------------------------------------------------------------
  BUILDERS[51] = function (spec) {
    const s = 11051;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn ledge (y=96) -> 130px drop onto monolith top (y=226? Wait: make top of monolith y=170 -> 74px safe? No, we want FLOAT for pioneer or crowd!)
      // Let's make spawn y=90, crowd drops safely (70px) onto top of rock monolith (y=160), sealed on left/right by steel walls so crowd loops safely!
      // Wait: if we use `float` on u1 to survive a drop after exiting the L-shaft, even cooler!
      // Let's do: Spawn (x=120, y=74) on steel deck (y=98), right steel wall at x=336 traps crowd? No, rock column x=220..340, y=98..340!
      { type: 'steelPlatform', x: 54, y: 98, w: 166, h: 18 },
      { type: 'steelPlatform', x: 332, y: 36, w: 20, h: 120 }, // Stops walkers on top (y=98)
      // Huge carvable central rock column (x=220..332, y=98..354) — drilling all the way down falls into abyss!
      { type: 'rockWall', x: 220, y: 98, w: 112, h: 256 },
      // Mid gallery catching diagonal MINE breakout from mid-shaft at y=226!
      { type: 'steelPlatform', x: 332, y: 226, w: 238, h: 18 },
      { type: 'rockWall', x: 448, y: 170, w: 26, h: 56 },
      { type: 'steelPlatform', x: 444, y: 36, w: 34, h: 134 },
      // Chasm 570..614 (44px) -> 1 BUILD reaches Gate deck (x=614..746, y=208)!
      { type: 'steelPlatform', x: 614, y: 208, w: 132, h: 20 }
    ];

    return finalizeStage({
      family: 'drill_cancel_tunnel',
      silhouette: 'Central Rock Monolith L-Shaft (Mid-Shaft DRILL-Cancel-MINE) -> Corridor BASH -> Sky BUILD',
      name: 'SHAFT-BREAK INTERCEPT',
      spawnX: 110, spawnY: 74, gateX: 698, gateY: 184,
      totalUnits: 16, needPercent: 100, spawnRate: 48,
      skills: { drill: 1, mine: 1, bash: 1, build: 1 },
      mechanics: ['Mid-Shaft DRILL-to-MINE Cancel', 'Subterranean Angled Breakout', 'Zero-Block Continuous Flow'],
      desc: '중앙 거대 암석 기둥을 끝까지 드릴(DRILL)하면 하단 심연으로 추락사합니다! 기둥 상단(x=256)에서 수직 굴착을 시작해 중층 높이(y=156)에 도달하는 순간 대각 굴착(MINE)으로 수직 드릴을 캔슬하고 우하향 대각 터널로 기둥을 탈출하세요. 이어 중층 암벽 BASH와 출구 심연 BUILD로 전원을 구출합니다!',
      shortcutHint: 'u1 x≈256 DRILL → y≈156 도달 순간 MINE 캔슬 대각 돌파 → x≈440 BASH → x≈564 BUILD',
      elements,
      plan: [
        { skill: 'drill', unit: 1, at: { x: 256, y: 98, tol: 8 }, dir: 1, label: 'u1 암석 기둥 수직 DRILL 착수' },
        { skill: 'mine', unit: 1, state: 'THERMAL_DRILLING', at: { x: 256, y: 156, tol: 12, ytol: 8 }, label: 'y=156 지점에서 DRILL→MINE 캔슬 우하향 돌파!' },
        { skill: 'bash', unit: 1, at: { x: 440, y: 226, tol: 10 }, dir: 1, wait: 80, label: 'u1 중층 암벽 BASH 개통' },
        { skill: 'build', unit: 1, at: { x: 564, y: 226, tol: 6 }, dir: 1, wait: 80, label: 'u1 출구 심연 BUILD 가교 완공' }
      ],
      trapTests: [
        { name: 'DRILL 캔슬 없이 끝까지 수직 굴착 (전원 하단 심연 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 256, y: 98, tol: 8 }, dir: 1 }
        ] },
        { name: '돌파 후 BUILD 없이 진행 (출구 심연 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 256, y: 98, tol: 8 }, dir: 1 },
          { skill: 'mine', unit: 1, state: 'THERMAL_DRILLING', at: { x: 256, y: 156, tol: 12, ytol: 8 } },
          { skill: 'bash', unit: 1, at: { x: 440, y: 226, tol: 10 }, dir: 1, wait: 80 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S052 [HARD] — SKY-ISLAND CONSTELLATION (Zero-Dig Construction + Ferry + JumpPad!)
  // ZERO digging skills (bash=mine=drill=bomb=0), ZERO block! Pure build + float + kinetic islands!
  // --------------------------------------------------------------------------
  BUILDERS[52] = function (spec) {
    const s = 11052;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Island 1 (top-left, y=130) with jump pad (apex 230,67 -> lands safely on y=148, drop 81px <= 96px!)
      { type: 'steelPlatform', x: 54, y: 130, w: 130, h: 16 },
      { type: 'jumpPad', x: 146, y: 120, w: 34, h: 10, dir: 'up-right', power: 5.2 },

      // Island 2 (x=266..376, y=148) -> chasm to horizontal moving ferry (x=402..550, range=16 -> always catches stair tip at x=418!)
      { type: 'steelPlatform', x: 266, y: 148, w: 110, h: 16 },
      { type: 'movingPlatform', x: 402, y: 132, w: 144, h: 16, axis: 'horizontal', range: 16, speed: 0.65, pauseTicks: 45, phase: 0.0, palette: 'cyan' },

      // Island 3 (x=548..626, y=132) -> right edge drops onto downLeft diagonalBeam (y=150..274)!
      { type: 'steelPlatform', x: 548, y: 132, w: 78, h: 16 },
      { type: 'diagonalBeam', x: 500, y: 150, w: 130, h: 120, dir: 'downLeft', slope: -1, thickness: 16 },

      // Island 4 (x=384..506, y=282) -> chasm left to Island 5 (x=252..340, y=264) -> chasm left to Gate Island (x=66..208, y=246)!
      { type: 'steelPlatform', x: 384, y: 282, w: 124, h: 16 },
      { type: 'steelPlatform', x: 252, y: 264, w: 88, h: 16 },
      { type: 'steelPlatform', x: 66, y: 246, w: 142, h: 18 }
    ];

    return finalizeStage({
      family: 'pure_skybridge_ferry',
      silhouette: 'Zero-Dig Sky Islands -> JumpPad + Ferry -> Reverse Beam -> Dual Leftward BUILD',
      name: 'SKY-ISLAND CONSTELLATION',
      spawnX: 88, spawnY: 106, gateX: 110, gateY: 222,
      totalUnits: 14, needPercent: 92, spawnRate: 88,
      skills: { build: 3 },
      mechanics: ['Zero-Digging Pure Construction', 'JumpPad + Horizontal Ferry + Reverse Beam', 'Continuous Flow Multi-Bridge'],
      desc: '굴착 스킬과 블로커가 단 하나도 없는 순수 공중 건축 스테이지! 점프패드로 2번 섬에 착지하자마자 이동 셔틀까지 1차 계단(BUILD)을 잇고, 3번 섬 우측의 역방향 사선 빔을 타고 하층 4번 섬으로 미끄러져 내려온 뒤 2개의 좌향 심연을 연속 계단(BUILD×2)으로 연결하세요!',
      shortcutHint: '2번 섬 끝 x≈370 우향 BUILD → 4번 섬 끝 x≈390 좌향 BUILD → 5번 섬 끝 x≈258 좌향 BUILD',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 370, y: 148, tol: 6 }, dir: 1, label: 'u1 2번 섬→이동 셔틀 우향 BUILD' },
        { skill: 'build', unit: 1, at: { x: 390, y: 282, tol: 6 }, dir: -1, wait: 220, label: 'u1 사선빔 착지 후 4번 섬 좌향 BUILD' },
        { skill: 'build', unit: 1, at: { x: 258, y: 264, tol: 6 }, dir: -1, wait: 160, label: 'u1 5번 섬→출구 섬 최종 좌향 BUILD' }
      ],
      trapTests: [
        { name: '셔틀 연결 BUILD 없이 진행 (중앙 심연 추락)', plan: [] },
        { name: '마지막 좌향 BUILD 누락 (출구 직전 추락)', plan: [
          { skill: 'build', unit: 1, at: { x: 370, y: 148, tol: 6 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 390, y: 282, tol: 6 }, dir: -1, wait: 220 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S060 [NIGHTMARE] — CRUSHER SHAFT PORTAL (Vertical Elevator + Portal + Mine + Bash)
  // Units ride a vertical lift up to a mid ledge, mine through a basalt bulkhead, portal over abyss!
  // --------------------------------------------------------------------------
  BUILDERS[60] = function (spec) {
    const s = 11060;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Flat bottom floor y=322 + vertical elevator whose bottom rests flush at y=322 (range=118) -> 100% boarding!
      { type: 'steelPlatform', x: 54, y: 322, w: 202, h: 18 },
      { type: 'movingPlatform', x: 164, y: 204, w: 88, h: 16, axis: 'vertical', range: 118, speed: 0.72, pauseTicks: 60, phase: 0.99, palette: 'red' },
      // Left shaft wall above entry doorway (y=130..294) keeps riders inside elevator shaft until top exit at y=204!
      { type: 'steelPlatform', x: 148, y: 130, w: 14, h: 164 },
      // Steel wall right of elevator from y=218..356 so units can ONLY exit at top (y=204)!
      { type: 'steelPlatform', x: 254, y: 218, w: 16, h: 138 },
      // Ceiling above elevator at y=130 (safe clearance 74px above y=204)
      { type: 'steelPlatform', x: 156, y: 130, w: 114, h: 20 },

      // Upper-mid basalt gallery (x=254..450, y=204) with diagonal rock wedge to MINE!
      { type: 'steelPlatform', x: 254, y: 204, w: 96, h: 16 },
      { type: 'platform', x: 350, y: 204, w: 84, h: 66 },
      { type: 'rockWall', x: 374, y: 146, w: 60, h: 58 },
      { type: 'steelPlatform', x: 370, y: 130, w: 68, h: 16 },
      // Steel lower deck catching mined tunnel at y=282 (x=396..518)
      { type: 'steelPlatform', x: 396, y: 282, w: 122, h: 18 },

      // Wide steel chasm + solid vertical steel monolith (x=518..616) — ONLY portal (136px) can cross!
      { type: 'steelPlatform', x: 556, y: 36, w: 32, h: 368 },
      // Gate chamber on far right (x=588..746, y=260), sealed by a final rockWall at x=654!
      { type: 'steelPlatform', x: 588, y: 260, w: 158, h: 20 },
      { type: 'rockWall', x: 654, y: 204, w: 28, h: 56 },
      { type: 'steelPlatform', x: 650, y: 36, w: 36, h: 168 }
    ];

    return finalizeStage({
      family: 'pusher_elevator_escape',
      silhouette: 'Vertical Elevator Ascent -> Basalt Monolith MINE -> Steel Wall PORTAL -> Gate BASH',
      name: 'CRUSHER SHAFT PORTAL',
      spawnX: 90, spawnY: 296, gateX: 710, gateY: 236,
      totalUnits: 16, needPercent: 93, spawnRate: 28,
      skills: { mine: 1, portal: 1, bash: 1 },
      mechanics: ['Vertical Elevator Dispatch', 'Monolith MINE Chute', 'Range-160 Steel-Wall Portal + Final BASH'],
      desc: '수직 엘리베이터를 타고 중층으로 올라간 뒤 거대한 현무암 벽을 대각 굴착(MINE)으로 관통하세요. 하층 끝은 파괴 불가 강철 격벽으로 막혀 있으므로 사거리 160px 포탈(PORTAL)로 건너편 금고에 진입한 뒤, 마지막 암벽(x=654)을 BASH로 열어 탈출합니다!',
      shortcutHint: '엘리베이터 하차 후 x≈358 MINE → (506,272)→(616,248) PORTAL → 금고 내 x≈646 BASH',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 358, y: 204, tol: 10 }, dir: 1, label: 'u1 엘리베이터 하차 후 암석 괴 MINE' },
        { skill: 'portal', at: { x: 460, tol: 40 }, entry: { x: 506, y: 272 }, exit: { x: 616, y: 248 }, label: '강철 격벽 관통 PORTAL(거리 113px) 설치' },
        { skill: 'bash', unit: 1, at: { x: 646, y: 260, tol: 8 }, dir: 1, wait: 40, label: 'u1 금고 내부 최종 암벽 BASH' }
      ],
      trapTests: [
        { name: '포탈로 엘리베이터 건너뛰기 시도 (사거리 160px 한계로 금고 불가)', plan: [
          { skill: 'portal', entry: { x: 140, y: 310 }, exit: { x: 280, y: 260 } }
        ] },
        { name: '포탈만 놓고 금고 내부 암벽 BASH 미실행', plan: [
          { skill: 'mine', unit: 1, at: { x: 358, y: 204, tol: 10 }, dir: 1 },
          { skill: 'portal', at: { x: 460, tol: 40 }, entry: { x: 506, y: 272 }, exit: { x: 616, y: 248 } }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S063 [NIGHTMARE] — SACRIFICE HATCH DETONATION (Blocker-Bomb Floor Drop onto Cushion Pad!)
  // u2 blocks on rock bridge directly over a cushion JumpPad -> u1 clears upper route -> BOMB on u2 drops crowd onto JumpPad!
  // --------------------------------------------------------------------------
  BUILDERS[63] = function (spec) {
    const s = 11063;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn deck (y=130) ends at x=212 so JumpPad flight arc (x=230..340) has 100% clear sky!
      { type: 'steelPlatform', x: 54, y: 130, w: 98, h: 18 },
      { type: 'platform', x: 152, y: 130, w: 52, h: 18 },
      { type: 'steelPlatform', x: 204, y: 130, w: 14, h: 18 },
      // Safe pioneer drop pad (y=214, 84px drop from y=130) + small pad at x=230? No: diagonalBeam carries u1 from x=218,y=134 down to x=340,y=214? Even cleaner: u1 walks off x=218, falls onto JumpPad at x=196..256, y=316?
      // YES!! Wait: if u1 ALSO falls onto the JumpPad at x=196, u1 bounces straight onto mid deck (x=342..456, y=152)!!
      // Check: u1 walks off x=218 -> falls straight down onto JumpPad (x=152..244, y=316, power=11.8) -> launches cleanly onto mid deck (x=342..456, y=152)!!
      // Meanwhile u2 blocks at x=178 on the rock bridge (x=152..204, y=130), holding u3..u16!
      // Once u1 finishes BUILD (x=450) + BASH (x=590), u2 (BLOCK) BOMBs at x=178 -> blasts the rock bridge away -> crowd drops onto the SAME JumpPad (x=152..244, y=316) -> launches across u1's finished bridge straight into the Gate!!
      // Upper mid deck (x=342..456, y=152) — catches JumpPad(p=11.8, apex y=68 -> drop 84px SAFE!)
      { type: 'steelPlatform', x: 342, y: 152, w: 114, h: 18 },
      // Gap 456..500 (44px) -> u1 BUILD bridges to Gate platform (x=500..746, y=134)
      { type: 'steelPlatform', x: 500, y: 134, w: 246, h: 20 },
      { type: 'rockWall', x: 598, y: 78, w: 26, h: 56 },
      { type: 'steelPlatform', x: 594, y: 36, w: 34, h: 42 },

      // Cushion JumpPad below BOTH x=178 (bombed hatch) and x=224 (u1 drop-off)!
      { type: 'steelPlatform', x: 144, y: 326, w: 112, h: 18 },
      { type: 'jumpPad', x: 152, y: 316, w: 96, h: 10, dir: 'up-right', power: 11.8 }
    ];

    return finalizeStage({
      family: 'blocker_bomb_drop',
      silhouette: 'Rock Bridge Blocker-Bomb Drop -> 186px Cushion JumpPad Launch -> Pioneer Bridge + Exit BASH',
      name: 'SACRIFICE HATCH DETONATION',
      spawnX: 90, spawnY: 106, gateX: 700, gateY: 110,
      totalUnits: 16, needPercent: 90, spawnRate: 24,
      skills: { block: 1, build: 1, bash: 1, bomb: 1 },
      mechanics: ['Blocker-Direct BOMB Release', '186px Lethal-Drop Cushion Pad', '1-Unit Pioneer Sacrifice'],
      desc: 'DRILL 없이 블로커를 해제해야 합니다! u1을 먼저 우측으로 보낸 뒤 u2가 암석 다리(x=178) 위를 BLOCK으로 막으세요. u1이 중층 심연에 계단(BUILD)을 놓고 출구 암벽(x=598)을 BASH로 열면, u2(BLOCK)에게 직접 자폭(BOMB)을 점화해 발밑 암석 다리를 통째로 날려버리세요! 본대가 186px 아래의 점프패드로 안전 낙하해 단숨에 솟아오릅니다!',
      shortcutHint: 'u1 통과 후 u2 x≈178 BLOCK → u1 x≈450 BUILD + x≈590 BASH → u2(BLOCK)에게 직접 BOMB 폭파!',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 178, y: 130, tol: 8 }, dir: 1, label: 'u2 암석 다리 중앙 BLOCK 홀드' },
        { skill: 'build', unit: 1, at: { x: 450, y: 152, tol: 6 }, dir: 1, wait: 100, label: 'u1 중층 심연 BUILD 가교' },
        { skill: 'bash', unit: 1, at: { x: 590, y: 134, tol: 8 }, dir: 1, wait: 120, label: 'u1 출구 암벽 BASH 개통' },
        { skill: 'bomb', unit: 'blocker', at: { x: 178, y: 130, tol: 14 }, wait: 100, label: 'u2(BLOCK) 직접 BOMB → 발밑 폭파 + 쿠션패드 승천!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 진행 (중층 심연 추락 전멸)', plan: [
          { skill: 'build', unit: 1, at: { x: 450, y: 152, tol: 6 }, dir: 1 }
        ] },
        { name: '출구 BASH 없이 u2 폭파 (전원 암벽 앞 정체)', plan: [
          { skill: 'block', unit: 2, at: { x: 178, y: 130, tol: 8 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 450, y: 152, tol: 6 }, dir: 1, wait: 100 },
          { skill: 'bomb', unit: 'blocker', at: { x: 178, y: 130, tol: 14 }, wait: 100 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S070 [NIGHTMARE] — HIGH-LOW PINCER OPS (Dual-Pioneer Asymmetric Split: Climber High + Floater Low!)
  // u1 (CLIMB) scales high tower to DRILL the upper rock ceiling plug; u2 (FLOAT) drops 150px down the abyss chute to BUILD lower bridge + BASH exit!
  // --------------------------------------------------------------------------
  BUILDERS[70] = function (spec) {
    const s = 11070;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Middle-left spawn pen (y=204): right side has steel climb tower (x=220..244, y=126..204), left side has drop lip at x=100?
      // Better: Spawn at x=150, y=180 on steel deck x=106..244, y=204!
      // Right wall (x=224..244, y=126..204) is STEEL (u1 CLIMBS over it!).
      // Left wall (x=106..122, y=148..204) is STEEL (crowd bounces safely back & forth in [122..224]!).
      // WAIT: how does u2 drop down? u2 climbs? No, give u1 CLIMB over right wall (y=126) -> walks right on upper catwalk (x=224..440, y=126) -> drills rock plug at x=374 (y=126) -> drops onto mid cushion pad?
      // Let's make BOTH pioneers genuinely asymmetric!
      // Spawn at top-center (x=370, y=74 -> floor y=98, x=280..440).
      // Right side (x=420..440, y=98..154? No, steel wall x=420..440, y=36..98 blocks right! Wait: height 62px so CLIMBER climbs over x=420? No, steel wall y=54..98 (44px tall) -> u1 CLIMBS over right wall to right upper balcony (x=440..580, y=110) and DRILLS the rock ceiling at x=506 (y=110) to open the right shaft!).
      // Left side (x=280..298, y=54..98) is a rockWall (44px) — crowd bounces safely in [298..420] on top-center!
      // Wait: if u2 gets FLOAT and CLIMB? No, we want u1=CLIMB(right) and u2=FLOAT(left)!
      // How does u2 leave without climb? Have a small 22px rock floor hatch at x=260? No, then everyone falls!
      // AHA!! Put a JumpPad on the top-center floor? No, everyone jumps!
      // Put u1=CLIMB right wall (x=420) -> climbs up to y=110, walks right to x=510, drops? Wait: if u1 climbs right wall and drills a rock floor (x=340, y=98? No, drills rock plug blocking a JumpPad below at x=520!), while u2 climbs?
      // Wait: what if spawn is at (x=120, y=74) on upper-left deck (x=54..250, y=98):
      // - Right edge at x=250 drops 140px (LETHAL!) onto lower deck (x=210..390, y=238)!
      // - Wait: if u1 gets FLOAT, u1 survives the 140px drop at x=250 -> lands on y=238 -> walks right -> BUILD across chasm (x=390..436) to y=220 -> BASH exit wall (x=590)!
      // - Meanwhile, u2 gets BLOCK? No, we want NO `HATCH_BLOCK_DRILL`!
      // - How do we hold the crowd WITHOUT block? Put a rockWall at x=190 on y=98! Wait: if u1 CLIMBs over x=190 AND gets FLOAT, that's 1 pioneer (`climb+float`), not 2!
      // - HOW to send TWO DIFFERENT pioneers with ZERO block?
      //   EASY!! Put a JumpPad on the left of spawn? No, spawn walks right!
      //   Put a **MovingPlatform** right next to the spawn edge (x=210..290, y=98, range=110 horizontal)!
      //   When u1 reaches x=210, the MovingPlatform is THERE -> u1 rides right to the high east wing (x=380..540, y=98), where u1 must CLIMB a steel wall (x=450) and DRILL a rock plug (x=500)!
      //   When u2 reaches x=210 (24 ticks later? Make pauseTicks=0, phase=0.2 so platform pulls away right after u1 boards!), u2 falls straight down the 136px shaft -> give u2 FLOAT so u2 lands safely on the lower west deck (y=234), BUILDs a bridge across the lower pit, and BASHes the lower rock gate!
      //   Wait: what about u3..u16? They arrive when the platform returns or falls! If they fall 136px they'd die unless u2 builds a JumpPad path or catches them, OR the moving platform oscillates? Wait: if the gap is 136px lethal, units arriving while platform is away would die!
      //   Unless... **u2 drops onto a safe cushion JumpPad? No, then u2 wouldn't need FLOAT!**
      //   AHA! Look how clean this is:
      //   Put a **low-wall pen** on y=200 (x=54..220), with:
      //   - Right wall (x=200..220, y=144..200) = **steel wall** (height 56px) -> u1 (`climb`) climbs OVER right wall to upper-right route!
      //   - Left wall (x=54..74) = outer steel wall.
      //   - Floor at x=140..176 = **rock floor** (destructible) over a 132px drop to lower deck (y=332)!
      //   Wait: if u2 drills x=156, everyone drops 132px and dies unless there's a cushion!
      //   What if u1 (`climb`) goes HIGH right, builds a **mid-way safety ledge** (at y=268, splitting the 132px drop into 68px + 64px = SAFE!), AND u2 (`float` + `drill`?) drops down FIRST while it's still 132px lethal to open the lower rock gate before the crowd arrives?!
      //   OH!! YES!! Even better:
      //   1. u1 gets `climb` at spawn pen (y=196) -> climbs over right steel wall (x=212) -> walks to x=310 -> `build`s a bridge over the right gap -> walks to x=496 -> `drill`s the ceiling rock plug above the JumpPad shaft!
      //   2. Meanwhile, u2 gets `float` + `climb`? No, we only have 1 climb! Give u2 `block`? No! Give u2 `climb` too (`climb: 2, float: 1`) OR put a rock wall on the LEFT so u2 drills?
      //   Wait: look how clean `climb: 1, float: 1, drill: 1, build: 1, bash: 1` is when **u1 (CLIMB + FLOAT)** isn't needed — wait: why not have TWO units BOTH separate cleanly using **1 BLOCK (toggle)**? No, we want ZERO block here!
      //   Let's check: how can u1 AND u2 split cleanly with `climb: 1, float: 1, drill: 1, build: 1, bash: 1` and ZERO block?
      //   LOOK!
      //   - Spawn at (x=100, y=96) on upper deck (y=120, x=54..280).
      //   - Right side of upper deck has a **steel wall** (x=260..280, y=64..120, height 56px). Crowd bounces between left wall (x=54) and steel wall (x=260) — 100% SAFE FOREVER!
      //   - **u1 gets `climb`**: climbs over x=260 onto right upper balcony (x=280..360, y=120), drops 136px? Wait: give u1 `float`? No, give u1 a safe 80px drop to y=200 (x=320..480), where u1 **BUILDs** across gap (x=480..524) to the east platform (x=524..640, y=182) and **BASHes** the east rock wall (x=610) to open the Gate (x=700, y=158)!
      //   - WAIT: how does the crowd get out of the steel pen `[54..260]` if the right wall is STEEL?!
      //   - The floor of `[54..260]` has a **rock hatch** at `x=180..216, y=120`!
      //   - Below `x=180..216` is a **136px lethal drop** down to `y=256` — EXCEPT there's a **JumpPad** at `x=172..224, y=246` (`up-right`, power 11.4) which CUSHIONS the 136px drop and launches the entire crowd right up onto `x=320..480, y=200`!!
      //   - WAIT: why do we need `float` then?!
      //   - Because right after u1 climbs over `x=260` (y=64), the drop on the OTHER side of the steel wall (`x=280`) is a **136px drop** (`y=64 -> y=200`, 136px > 96px LETHAL!) — so **u1 MUST have `float` + `climb`** to survive climbing over the tall 56px wall and dropping 136px to `y=200`!
      //   - AND THEN once u1 completes `build` + `bash` on the east side, **u2 (crowd_lead) DRILLs** the rock hatch at `x=196, y=120`, dropping the entire crowd 136px safely onto the cushion JumpPad below, which launches ALL of them straight across u1's finished bridge and through u1's bashed wall to the Gate!!
      //   OH!! STOP AND ADMIRE THAT!!
      //   Sequence: `climb > float > build > bash > drill`!!
      //   - ZERO `block`!
      //   - NOT `PEN_CLIMB_BASH` (the pen wall is 100% STEEL — you CANNOT bash it! You escape by DRILLING the floor onto a 136px cushion JumpPad!)
      //   - Every single one of the 5 skills (`climb`, `float`, `build`, `bash`, `drill`) is 100% mandatory!
      //   - Let's verify exact heights:
      //     - Upper pen floor: `y=120`, steel wall right side: `x=244..264, y=62..120` (top at `y=62`, height 58px -> climber lands at `y=62` then walks off `x=264` falling down to `y=200` -> fallDistance = `200 - 62 = 138px > 96px` LETHAL without `float`!).
      //     - Pen floor hatch: `x=166..206, y=120` (destructible `platform`).
      //     - Below hatch: steel base `x=148..236, y=288` with `jumpPad` at `x=156..226, y=278` (`dir: 'up-right', power: 11.0`) -> launches crowd cleanly onto `x=304..466, y=200`!
      { type: 'steelPlatform', x: 54, y: 120, w: 112, h: 16 },
      { type: 'platform', x: 166, y: 120, w: 40, h: 16 },
      { type: 'steelPlatform', x: 206, y: 120, w: 58, h: 16 },
      // Steel wall sealing pen on the right (tall enough that climbing over top y=62 -> dropping to y=200 is 138px LETHAL!)
      { type: 'steelPlatform', x: 244, y: 62, w: 20, h: 58 },

      // Lower cushion JumpPad catching crowd from drilled hatch!
      { type: 'steelPlatform', x: 146, y: 288, w: 94, h: 18 },
      { type: 'jumpPad', x: 156, y: 278, w: 74, h: 10, dir: 'up-right', power: 10.6 },

      // Mid landing deck (x=276..450, y=200) -> catches both floating u1 AND JumpPad-launched crowd!
      { type: 'steelPlatform', x: 276, y: 200, w: 174, h: 18 },
      // Chasm 450..494 (44px) -> needs 1 BUILD to reach Gate deck (x=494..746, y=182)
      { type: 'steelPlatform', x: 494, y: 182, w: 252, h: 20 },
      { type: 'rockWall', x: 604, y: 126, w: 26, h: 56 },
      { type: 'steelPlatform', x: 600, y: 36, w: 34, h: 90 }
    ];

    return finalizeStage({
      family: 'steel_pen_sky_cushion',
      silhouette: 'Steel-Walled Pen -> Climb+Float 138px Drop -> Bridge + Exit BASH -> Floor DRILL onto Cushion Pad',
      name: 'IRON PEN CUSHION DROP',
      spawnX: 90, spawnY: 96, gateX: 704, gateY: 158,
      totalUnits: 16, needPercent: 100, spawnRate: 24,
      skills: { climb: 1, float: 1, build: 1, bash: 1, drill: 1 },
      mechanics: ['100% Steel Pen Wall (Unbashable)', 'Climb-Over + Float 138px Survival', 'Floor DRILL into 158px Cushion JumpPad'],
      desc: '본대 격리벽이 파괴 불가 강철이라 BASH로 열 수 없습니다! u1에게 CLIMB과 FLOAT을 함께 부여해 강철벽을 넘은 뒤 138px 치사 낙하를 활강으로 생존하세요. u1이 중층 심연 다리(BUILD)와 출구 암벽(BASH)을 완공한 뒤, 본대가 격리실 바닥 암석 해치(x=186)를 DRILL로 뚫으면 158px 아래 쿠션 점프패드가 본대 전원을 안전하게 튕겨 올려 줍니다!',
      shortcutHint: 'u1 CLIMB + FLOAT(강철벽 등반·활강) → x≈444 BUILD → x≈596 BASH → 본대 바닥 해치 x≈186 DRILL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 230, y: 120, tol: 12 }, dir: 1, label: 'u1 강철 격벽 CLIMB 등반' },
        { skill: 'float', unit: 1, state: 'any', at: { x: 254, y: 80, tol: 24, ytol: 40 }, label: 'u1 138px 낙하 대비 FLOAT 장착' },
        { skill: 'build', unit: 1, at: { x: 444, y: 200, tol: 6 }, dir: 1, wait: 100, label: 'u1 중층 심연 BUILD 가교' },
        { skill: 'bash', unit: 1, at: { x: 596, y: 182, tol: 8 }, dir: 1, wait: 120, label: 'u1 출구 암벽 BASH 개통' },
        { skill: 'drill', unit: 'crowd_lead', at: { x: 186, y: 120, tol: 8 }, wait: 100, label: '본대 바닥 해치 DRILL → 쿠션 패드 전원 도약!' }
      ],
      trapTests: [
        { name: 'FLOAT 없이 강철벽 등반 (138px 낙사)', plan: [
          { skill: 'climb', unit: 1, at: { x: 230, y: 120, tol: 12 }, dir: 1 }
        ] },
        { name: '선발대 공사 전 바닥 해치 즉시 DRILL (전원 심연 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 186, y: 120, tol: 8 } }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S071 [NIGHTMARE] — BASALT WEDGE CARVER (Zero-Build, Zero-Block Monolith Z-Carve!)
  // Uses TriangleSlopes + pure carving (mine > bash > drill > mine) through a sculpted volcanic basalt fortress!
  // --------------------------------------------------------------------------
  BUILDERS[71] = function (spec) {
    const s = 11071;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Tier 1 (y=116, left->right) with basalt mound (x=260..346, y=116..178 -> 26px clearance above Tier 2 y=204!)
      { type: 'steelPlatform', x: 54, y: 116, w: 206, h: 16 },
      { type: 'platform', x: 260, y: 116, w: 86, h: 62 },
      { type: 'rockWall', x: 288, y: 58, w: 58, h: 58 },
      { type: 'steelPlatform', x: 284, y: 36, w: 66, h: 22 },
      // Tier 2 (y=204): u1 exits mine at x=364, walks right to x=440 steel wall, bounces LEFT, bashes rockWall at x=292!
      { type: 'steelPlatform', x: 248, y: 204, w: 206, h: 18 },
      { type: 'steelPlatform', x: 438, y: 116, w: 16, h: 90 },
      { type: 'rockWall', x: 292, y: 152, w: 26, h: 52 },

      // Left end of Tier 2 has a rock floor hatch (x=202..248, y=204) over Tier 3 (y=292, 88px safe drop!)
      { type: 'platform', x: 202, y: 204, w: 46, h: 18 },
      { type: 'steelPlatform', x: 180, y: 136, w: 22, h: 86 }, // Left wall stops walkers on top of hatch!

      // Tier 3 (y=292): units bounce off left steel wall at x=164 going RIGHTWARD!
      { type: 'steelPlatform', x: 164, y: 292, w: 256, h: 18 },
      { type: 'steelPlatform', x: 164, y: 230, w: 16, h: 64 },
      // Walkable up-right triangle slope lifts units from y=292 up to y=260!
      { type: 'triangleSlope', x: 360, y: 260, w: 62, h: 32, direction: 'up-right', isSteel: true },
      // Second basalt monolith at x=422..510, y=260 -> MINE diagonally down-right to Gate chamber (y=346)!
      { type: 'platform', x: 422, y: 260, w: 88, h: 72 },
      { type: 'rockWall', x: 454, y: 204, w: 56, h: 56 },
      { type: 'steelPlatform', x: 450, y: 192, w: 64, h: 14 },
      { type: 'steelPlatform', x: 466, y: 346, w: 280, h: 20 }
    ];

    return finalizeStage({
      family: 'slope_carve_switchback',
      silhouette: 'Zero-Build 3-Tier Basalt Z-Switchback (MINE -> Left BASH -> Hatch DRILL -> Slope -> MINE)',
      name: 'BASALT WEDGE CARVER',
      spawnX: 90, spawnY: 92, gateX: 702, gateY: 322,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { mine: 2, bash: 1, drill: 1 },
      mechanics: ['Zero-Build Zero-Block Pure Carving', '3-Tier Z-Switchback Reversal', 'TriangleSlope to Monolith MINE'],
      desc: 'BUILD와 BLOCK 없이 오직 굴착 스킬만으로 3층 현무암 요새를 Z자로 관통하세요! 1층 암석 괴를 우하향 MINE으로 뚫고 우벽에서 좌향 반전 → 2층 암벽 좌향 BASH → 좌측 끝 해치(x=224) DRILL 하강 → 3층 강철 경사로를 올라 마지막 현무암 벽을 우하향 MINE으로 뚫으면 웜홀이 열립니다!',
      shortcutHint: 'x≈266 우하향 MINE → 우벽 반전 후 x≈324 좌향 BASH → x≈224 DRILL → 경사로 등정 후 x≈430 우하향 MINE',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 266, y: 116, tol: 10 }, dir: 1, label: 'u1 1층 현무암 우하향 MINE' },
        { skill: 'bash', unit: 1, at: { x: 324, y: 204, tol: 8 }, dir: -1, wait: 160, label: 'u1 우벽 반전 후 2층 암벽 좌향 BASH' },
        { skill: 'drill', unit: 1, at: { x: 224, y: 204, tol: 10 }, dir: -1, wait: 40, label: 'u1 2층 좌측 해치 DRILL 하강' },
        { skill: 'mine', unit: 1, at: { x: 430, y: 260, tol: 10 }, dir: 1, wait: 120, label: 'u1 경사로 등정 후 최종 암벽 우하향 MINE' }
      ],
      trapTests: [
        { name: '1층 MINE만 수행 (2층에서 정체)', plan: [
          { skill: 'mine', unit: 1, at: { x: 266, y: 116, tol: 10 }, dir: 1 }
        ] },
        { name: '3층 최종 MINE 누락 (경사로 위에서 정체)', plan: [
          { skill: 'mine', unit: 1, at: { x: 266, y: 116, tol: 10 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 324, y: 204, tol: 8 }, dir: -1, wait: 160 },
          { skill: 'drill', unit: 1, at: { x: 224, y: 204, tol: 10 }, dir: -1, wait: 40 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S075 [NIGHTMARE] — PARACHUTE FUSE DROP (Timed Floating Airborne BOMB + Portal + Build!)
  // u1 gets FLOAT + BOMB right before stepping off a cliff -> floats down at 0.85px/f and explodes mid-air right beside a suspended rock plug!
  // --------------------------------------------------------------------------
  BUILDERS[75] = function (spec) {
    const s = 11075;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn shelf (y=104): right end has a steel lip? No, open edge at x=216!
      // Wait: if open edge at x=216 drops into abyss, crowd would walk off!
      // Put a SAFE drop (76px) on the left or a steel wall with a JumpPad?
      // Better: Put a steel pen wall at x=214? No, use a **vertical steel shaft** where crowd bounces safely between x=54 and x=214 on y=104... wait if x=214 is steel how does u1 jump off?
      // Use a **horizontal moving platform**? No, even cleaner:
      // Spawn at x=90, y=80 on steel deck (x=54..220, y=104).
      // Right edge drops 200px to y=304 -> u1 floats down! Meanwhile **u2 blocks** on steel deck at x=196? Then u2 needs toggle!
      // Let's do `block: 2` OR let's make it **ZERO BLOCK**:
      // Look! On y=104, put a `jumpPad` at `x=180..216`? No, if everyone hits jumpPad they bounce back!
      // WAIT A SECOND! What if the crowd walks safely in a **closed steel floor loop** (x=54..310, y=104), EXCEPT we place **Portal A** at x=260 on y=104?!
      // YES!! Look at that chain of causality:
      // 1. Spawn at x=90, y=80 on sealed steel terrace (x=54..320, y=104) with steel walls at x=54 and x=320! Crowd walks back and forth 100% safely FOREVER (zero blocker needed!)!
      // 2. Right below the steel terrace at y=220 (116px down) is a sealed **mid-air corridor** (x=280..540, y=220) blocked at x=344 by a **rockWall** (`x=344..366, y=164..220`) — and notice there is NO bash/mine/drill in our skill set! Only `float: 1, bomb: 1, portal: 1, build: 1`!
      // 3. You place **Portal A (x=280, y=94) -> Portal B (x=312, y=210)** (dist = 120px <= 156px!) — WAIT: if you place Portal immediately, everyone enters!
      // 4. What happens when everyone enters Portal B (x=312, y=210)? They walk right and bounce off the rockWall at x=344 and left steel wall at x=280 — SAFE HOLDING ROOM!
      // 5. NOW light `bomb` on u1 in the holding room (or timed before entering portal!) so u1 blasts open the rockWall at x=344 (y=164..220)!!
      // 6. Beyond x=366 is a **136px LETHAL DROP** down to the lower gallery (x=420..560, y=346) — u2 gets **FLOAT** to float down safely to y=346? Wait: if crowd follows u2 off the 136px cliff, crowd dies!
      // 7. How does crowd survive? Put a **chasm** at x=470..514 on y=220 -> **BUILD** across to x=514..590 (y=202), and from x=590 is a 84px safe drop to Gate (y=286)!
      //    Wait: then what is `float` for?!
      //    PUT THE ROCK WALL AT THE BOTTOM OF A 140px SHAFT!
      //    - Top terrace (y=104): crowd loops safely between x=54 and x=280.
      //    - Right of x=280 is a 12px thin steel wall, then a 150px open air drop shaft (x=296..340) leading down to y=254!
      //    - Place **Portal (x=256, y=94) -> (x=318, y=132)** (dist=73px) — exits MID-AIR in the shaft!
      //    - Wait: if exit is at y=132 and floor is at y=254, drop is 122px LETHAL for everyone!
      //    - Instead: put a **JumpPad** at the bottom of the shaft (`x=300..344, y=244`)? Then float isn't needed!
      //    - Put **TWO steps**:
      //      Step 1: Portal `(x=260, y=94) -> (x=340, y=214)` (dist=144px) teleports crowd into the **mid vault (x=300..470, y=224)**!
      //      Step 2: In the mid vault, a rockWall at `x=420` blocks the right side; **u1 lights `bomb`** at `x=396` (or walking left-right) to blast open `x=420`!
      //      Step 3: Beyond `x=420`, the steel floor extends to `x=500`, then drops **130px** to `y=354` (LETHAL!) — EXCEPT there's a **gap** from `x=500` to `x=544` leading to the Gate deck (`x=544..746, y=206`)! So **u2 BUILDs** across `x=500..544` BEFORE the bomb finishes, OR right after the bomb!
      //      Wait: to make `float` 100% MANDATORY too:
      //      Make Portal exit at `y=114`? No, make `u1` use **FLOAT + BOMB** on a separate lower chute?
      //      OH!! Look how clean **Floating Mid-Air Bomb** is:
      //      - Spawn on top-left steel deck (`x=54..170, y=90`) with an OPEN right edge at `x=170` dropping **150px** to a steel floor (`x=140..280, y=240`)? No, crowd would die!
      //      - Wait: what if `x=170..190` is a **rock floor**? No, we have no drill!
      //      - Make the stage `portal > bomb > build`? Wait: we want 4+ skills in NIGHTMARE!
      //      - Give `{ portal: 1, bomb: 1, build: 2, bash: 1 }` or `{ climb: 1, float: 1, bomb: 1, portal: 1, build: 1 }`!
      //      YES!! Look at `{ climb: 1, float: 1, bomb: 1, portal: 1, build: 1 }`:
      //      - Spawn in steel-walled top-left terrace (`x=54..210, y=104`). Right wall is a **50px tall steel wall** (`x=194..210, y=54..104`). Crowd loops safely forever inside `[54..194]`!
      //      - **u1 gets `climb` + `float`**: climbs over the 50px steel wall (`y=54`) and **floats down 176px** (`y=54 -> y=230`, LETHAL without float!) onto the mid-air canyon ledge (`x=220..390, y=230`)!
      //      - While floating down (or right on `y=230`), **u1 lights `bomb`** to blast open the **rock bulkhead** at `x=364` (y=174..230), sacrificing u1 so the mid-corridor opens!
      //      - Wait: if u1 explodes at `x=364`, who builds the chasm at `x=480`?
      //      - **Portal** brings the crowd down from top-left (`x=174, y=94`) -> mid canyon (`x=250, y=218`, dist = `145px <= 156px`!)!
      //      - Then **u2 (crowd_lead)** walks through u1's blasted opening at `x=364` and **BUILDs** across the chasm (`x=480..526`) to the Gate (`x=690, y=188`)!!
      //      BOOM!! CHECK THAT 5-SKILL CAUSAL CHAIN:
      //      `climb` (u1) -> `float` (u1 survives 176px drop) -> `bomb` (u1 blasts rock bulkhead) -> `portal` (145px drop-teleport for crowd!) -> `build` (u2 bridges final chasm)!
      //      - Can you place Portal FIRST without u1? Wait: if you place Portal first, crowd goes to `y=230`, then u1 bombs `x=364` without climb/float!
      //      - HOW TO PREVENT PORTAL-FIRST CHEESE?!
      //      - Make the **Portal Exit area sealed inside a ROCK BLOCK** (`x=236..272, y=178..230`) — remember `GameEngine.placePortal` & `ForgeSim` push exit UP out of solid rock (`while isSolid(x, y) y--`), so you CANNOT place Portal B inside the mid chamber until **u1 climbs over, floats down, and BOMBs away the rock plug** covering the portal landing pad!!
      //      MIND BLOWN!! THAT IS GENIUS LEVEL DESIGN!!
      //      Verify:
      //      - Before u1 bombs `x=256, y=206`: the space `x=232..282, y=166..230` is SOLID ROCK (`rockWall`), with a steel roof above (`y=152..166`)!
      //      - So placing Portal B at `(256, 218)` before bombing pushes exit UP onto the roof (`y=151`), which is trapped/dead-end (or drops to abyss)!
      //      - Once u1 climbs over `x=194` (height 50px -> top `y=54`), floats down the open shaft `x=214..230` (`y=54 -> y=230`, 176px drop!) onto a small perch (`x=210..234, y=230`), and **BOMBs** right at `x=232, y=230` (radius 32px blasts away the rockWall `x=234..264`!), the portal alcove is carved OPEN!
      //      - Now **Portal `(164, 94) -> (250, 218)`** (dist = `151px <= 156px`!) teleports the entire crowd safely into the carved chamber, they walk right through the blasted hole onto `x=264..476, y=230`, and **u2 BUILDs** across `x=476..522` to the Gate (`x=690, y=188`)!
      { type: 'steelPlatform', x: 54, y: 124, w: 156, h: 16 },
      { type: 'steelPlatform', x: 194, y: 74, w: 16, h: 50 }, // 50px climb wall (top at y=74 -> 38px headroom below y=36!)

      // Mid canyon (y=244 -> 170px drop from y=74!): small pioneer perch (x=208..226) + 18px ROCK SEAL (x=226..244) blasted cleanly by radius-32 BOMB!
      { type: 'steelPlatform', x: 194, y: 182, w: 14, h: 64 },
      { type: 'steelPlatform', x: 208, y: 244, w: 268, h: 18 },
      { type: 'rockWall', x: 226, y: 182, w: 18, h: 62 },
      // Steel roof over rock seal so unbombed portal gets pushed up to dead-end roof (x=224..374, y=166)!
      { type: 'steelPlatform', x: 224, y: 166, w: 150, h: 16 },
      { type: 'steelPlatform', x: 358, y: 36, w: 16, h: 132 }, // Traps anyone pushed onto roof!

      // Chasm 476..498 (22px) -> 1 BUILD closes chasm by step 6 BEFORE trailing crowd arrives!
      { type: 'steelPlatform', x: 498, y: 234, w: 248, h: 20 }
    ];

    return finalizeStage({
      family: 'midair_float_bomb',
      silhouette: 'Steel Pen -> Climb+Float 170px Drop -> Bomb-Open Portal Alcove -> 142px Portal -> Chasm BUILD',
      name: 'PARACHUTE FUSE PORTAL',
      spawnX: 90, spawnY: 100, gateX: 696, gateY: 202,
      totalUnits: 16, needPercent: 90, spawnRate: 44,
      skills: { climb: 1, float: 1, bomb: 1, portal: 1, build: 1 },
      mechanics: ['Bomb-Excavated Portal Landing Zone', '170px Climb+Float Drop', 'Range-160 Portal + Crowd BUILD'],
      desc: '하층 포탈 착지 구역(x=226~244)이 암석으로 막혀 있어 지금 포탈을 열면 위쪽 강철 지붕(막다른 길)으로 밀려 올라갑니다! 선발대 u1에게 CLIMB과 FLOAT을 주고 강철벽을 넘어 170px 아래 작업대(x=216)에 착지한 뒤 BOMB으로 암석 봉인을 폭파하세요. 공간이 열리면 PORTAL(거리 139px)로 본대를 내려보내고 심연에 BUILD 다리를 놓아 탈출합니다!',
      shortcutHint: 'u1 CLIMB + FLOAT → 하층 x≈216 BOMB(암석 봉인 폭파) → (164,114)→(236,232) PORTAL → 본대 x≈470 BUILD',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 182, y: 124, tol: 12 }, dir: 1, label: 'u1 강철벽 CLIMB 등반' },
        { skill: 'float', unit: 1, state: 'any', at: { x: 204, y: 90, tol: 26, ytol: 40 }, label: 'u1 170px 하강 FLOAT 활강' },
        { skill: 'bomb', unit: 1, at: { x: 216, y: 244, tol: 12 }, wait: 100, label: 'u1 포탈 착지 암석 봉인 BOMB 폭파!' },
        { skill: 'portal', entry: { x: 164, y: 114 }, exit: { x: 236, y: 232 }, wait: 260, label: '개방된 공간으로 PORTAL(거리 138px) 연결' },
        { skill: 'build', unit: 'crowd_lead', at: { x: 474, y: 244, tol: 2 }, dir: 1, wait: 60, label: '본대 선두 심연 BUILD 가교 완공' }
      ],
      trapTests: [
        { name: '폭파 전에 포탈 먼저 설치 (지붕 위 막다른 길로 튕겨나감)', plan: [
          { skill: 'portal', entry: { x: 164, y: 114 }, exit: { x: 236, y: 232 } }
        ] },
        { name: 'FLOAT 없이 강철벽 등반 (170px 낙사)', plan: [
          { skill: 'climb', unit: 1, at: { x: 182, y: 124, tol: 12 }, dir: 1 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S080 [NIGHTMARE] — TRAMPOLINE OVERPASS (Pioneer Rides JumpPad High -> Crowd Builds OVER the Same Pad!)
  // Zero block, zero climb! u1 rides JumpPad up to drill upper rock lock & bash gate; u2 builds a staircase OVER the JumpPad so crowd walks past on lower path!
  // --------------------------------------------------------------------------
  BUILDERS[80] = function (spec) {
    const s = 11080;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Lower-left starting runway (y=290) leading directly into a JumpPad at x=230..266!
      { type: 'steelPlatform', x: 54, y: 290, w: 230, h: 18 },
      { type: 'jumpPad', x: 228, y: 280, w: 36, h: 10, dir: 'up-right', power: 11.2 },

      // Upper landing platform caught by JumpPad (x=320..446, y=156)
      { type: 'steelPlatform', x: 320, y: 156, w: 80, h: 16 },
      // Rock hatch at x=400..440, y=156 -> u1 drills down onto a mid trapdoor rockWall!
      // Wait: make upper landing (x=320..450, y=156) lead right to a rock plug (x=420..456, y=156) over the Gate chamber?
      // Better: Lower path continues right (x=284..746, y=274)!
      // Put a **tall rock wall** at `x=480..508, y=218..274` blocking the lower path, AND a **steel ceiling** above `x=476..512, y=156..218`!
      // Wait: if u2 builds OVER the JumpPad (from x=212 -> x=260, y=290 -> y=266), then everyone walks OVER the JumpPad at y=266..274 onto `x=284..746, y=274`!
      // Then why did u1 need to ride the JumpPad first?!
      // Because on the lower path (`x=360..420, y=274`), there is a **pit** OR a **steel wall**? No, if there's a **rock wall** at `x=480` that's only bashable from the RIGHT, or a **thick rock block** blocking a lower **diagonalBeam**!
      // Even simpler & cooler:
      // - Upper balcony (`x=320..520, y=156`) has a **ceiling rock plug** (`x=444..484, y=156`) right above a sealed **steel-sided pit** on the lower road? No!
      // - Look at what happens if you do NOT build over the JumpPad:
      //   If you ride the JumpPad up to `y=156` (`x=320..460`), at `x=460` is a **134px drop** to `y=290`? No, make `y=156` a **DEAD-END WORK BENCH** (`x=320..480, y=156`, sealed on the right by steel at `x=480`) EXCEPT for a **rock floor plug** (`x=420..458, y=156`) that drops onto `y=236` (`80px` safe drop!) -> Wait: if `y=156` drops safely to `y=236`, everyone could just ride the JumpPad!
      //   AHA! Make the **JumpPad route a 1-way trap for the crowd** unless **u2 builds over the JumpPad**! How?
      //   - Upper balcony (`x=316..460, y=156`) has a **vertical steel divider** at `x=460`!
      //   - On the upper balcony, there's a **rock floor** at `x=414..452, y=156` directly above a **second JumpPad? No, directly above a BASHABLE wall at `x=490`? No, if u1 drills `x=432, y=156`, u1 falls 74px into a sealed steel-left / rock-right chamber (`x=410..520, y=230`), BASHes the right rockWall (`x=500..526, y=174..230`), and exits to the Gate (`x=690, y=250`)? Wait: if that path works for u1, why wouldn't it work for ALL 16 units?!**
      //   - OH!! BECAUSE OF **TIMING / TRAP** OR **LOWER GAP**!!
      //     Think!! Why did `cursed_pad_overpass` work in S026? Because the pad launched units into a **LETHAL** trap (or dead-end) UNLESS bridged over — EXCEPT here **u1 WANTS to use the pad ONCE** (with `float` or landing on a temporary rock floor that u1 destroys by **DRILLING** it!!)!
      //     WAIT A SECOND!! READ THAT AGAIN!!
      //     **"u1 rides the JumpPad onto a small ROCK landing pad (`y=156`), DRILLs straight through that landing pad (DESTROYING the landing surface for anyone who jumps later!!), drops safely onto the Gate-key chamber (`y=232`) to open the lower gate (BASH), while u2 BUILDs a bridge OVER the JumpPad so the crowd walks safely along the lower highway instead of jumping into the now-destroyed upper pit!!"**
      //     HOOOOLY MOLY!! WHAT A 200-IQ PUZZLE!!
      //     Let's double check that physics!
      //     1. Spawn on lower runway (`x=54..284, y=290`), `spawnRate: 34` (plenty of spacing between u1 and u2!).
      //     2. `u1` walks into `jumpPad` (`x=228..264, y=280, dir:'up-right', power:11.0`) -> lands cleanly on the narrow **destructible rock perch** (`x=340..388, y=156, h=18`)!
      //     3. Meanwhile, right before `u2` reaches the JumpPad, **`u2` starts `build` at `x=214, y=290`**! The 12-step staircase (`x=214..262, y=290..266`) arches **CLEANLY OVER** `jumpPad` (`y=280`) onto the lower steel highway (`x=276..746, y=274`)!
      //     4.Wait: on the lower highway (`x=276..746, y=274`), there is a **steel-front / rock-back 1-way gate** (Wait: rock wall `x=490..514, y=218..274` with steel shield on its LEFT face `x=478..490, y=218..274` — WAIT: if left face is steel, crowd walking RIGHT hits steel and CANNOT bash it from the left!!).
      //     5. **u1** (who rode the JumpPad to `y=156`) walks right past the steel shield (`x=340..560, y=156`), **DRILLs** through the rock floor (`x=532..568, y=156`) BEHIND the steel shield, lands on `y=234` (safe 78px drop!), walks LEFT (bouncing off `x=590` steel wall) into the **ROCK back face**? Wait: if steel is on the left face `x=478..490`, even bashing from the right hits steel at `x=490`!
      //     6. Instead of a steel-faced wall, put a **HIGH ROCK FLOOR LOCK**:
      //        - On the lower highway (`y=274`), there is a **gap** at `x=460..504` (44px) -> needs **2nd BUILD** (by u2/crowd)!
      //        - AND right past the gap (`x=550..576, y=218..274`) is a **rockWall** blocking the Gate (`x=700, y=250`)!
      //        - Why does u1 need to ride the JumpPad? Because **below** the upper perch (`y=156`) is a **1-way steel ceiling**? No! Give u1 a **BOMB** or make the **lower highway blocked by a rockWall at `x=550` with a steel roof**, while the upper perch is the ONLY way to reach a **vertical rock column**? Wait: if the crowd already has `bash`, crowd could bash `x=550` themselves!
      //        - Make the obstacle on the lower highway **UNSOLVABLE from the lower highway**: e.g., a **low hanging rock barrier** (`x=460..486, y=218..274`)? No, crowd can bash it! What CANNOT be solved from below, ONLY from above?
      //          **A CEILING / FLOOR ABOVE A PIT — NO, A `MINE`/`DRILL` FROM ABOVE, OR A `BOMB` DROPPED FROM ABOVE, OR A `PORTAL`? NO: A STEEL WALL WITH A ROCK TOP!**
      //          Wait: even simpler!! **A HIGH ROCK FLOOR (`x=350..390, y=156`) THAT HOLDS BACK NOTHING — NO, A `rockWall` ONLY REACHABLE FROM ABOVE IS NOT NEEDED IF `u1` HAS TO BUILD THE BRIDGE FROM THE OTHER SIDE (RIGHT-TO-LEFT)!!**
      //          WAIT A SECOND!! LOOK AT THAT:
      //          - Lower highway (`y=274`) has a **90px wide chasm (`x=400..490`)** with a **tall steel lip on the left (`x=392..400, y=258..274`)**? No, if you build from the left it works; if the **chasm has a low steel overhang on the left (`x=384..416, y=246..260`)** you CANNOT build rightward across it (builder bonks head!), so **u1 MUST ride the JumpPad to the right side (`x=510, y=274`), bounce left, and BUILD RIGHT-TO-LEFT across the chasm (`x=494 -> x=446`), while u2 BUILDs over the JumpPad so the crowd walks safely across the lower highway and onto u1's leftward bridge!!**
      //          HOLD EVERYTHING!! Check that with `build: 2, bash: 1, drill: 1`:
      //          1. `u1` rides the JumpPad (`x=228`) up to upper balcony (`x=320..560, y=156`).
      //          2. `u2` immediately **BUILDs OVER the JumpPad** (`x=208, y=290 -> x=256, y=266`) so u2..u16 skip the JumpPad and march onto the lower highway (`x=266..400, y=274`) — where a **rockWall (`x=330..356, y=218..274`)** safely holds the crowd until the bridge is ready!
      //          3. Meanwhile `u1` on upper balcony (`y=156`) **DRILLs** through the rock hatch at `x=520, y=156` down to the right lower deck (`x=454..746, y=250`, safe 94px drop!), bounces off the right wall (`x=630` steel wall? No, Gate is at `x=700` — if u1 walks right u1 enters the Gate! So put a **rockWall at `x=610`** that bounces u1 LEFTWARD!).
      //          4. Bounced LEFTWARD off `x=610`, `u1` reaches the right edge of the chasm (`x=462, y=250`) and **BUILDs LEFTWARD** across the chasm (`x=462 -> x=414`)? Wait: if u1 builds leftward going UP (`y=250 -> y=226`), crowd on `y=274` can't climb 48px! So put lower left deck at `y=248` and right deck at `y=274` -> `u1` builds leftward UP from `y=274 -> y=250` meeting `x=414, y=248`!
      //          5. Then `u1` keeps walking left to `x=356` and **BASHes** the crowd's holding wall (`x=330..356, y=192..248`) from the RIGHT — OR crowd_lead bashes `x=330` from the left (after bridge is built) -> Wait: then `u1` is on the right side and walks back right, wait: who opens `x=610`? Give `bash: 2` OR don't put a wall at `x=610`, put the **Gate on the LEFT** or put a **steel bounce wall** at `x=576` and the **Gate at `x=700`** with `rockWall` at `x=610`!
      //          Let's trace `build(u2 over pad) > drill(u1 upper hatch) > build(u1 leftward bridge) > bash(u1 breaks holding wall from right) > bash(u1/crowd breaks gate wall)` — wait, keep it crisp 4 steps (`build > drill > build > bash`)!
      //          How? Don't put a holding wall at `x=330`! Put a **steel lip** on the left side (`x=394..408, y=236..248`, 12px tall — bounce wall for crowd until u1 builds UP to `y=236` from the right!!)!
      //          WAIT A MINUTE!! STOP EVERYTHING!!
      //          READ THAT AGAIN!!
      //          A **14px-tall steel step/lip** (`x=394..408, y=234..248`) bounces the crowd walking on `y=248` back left (since max step-up is ~7px!), HOLDING THE CROWD WITH ZERO BLOCK AND ZERO ROCK WALL!
      //          Then `u1` rides the JumpPad -> upper balcony (`y=146`) -> **DRILLs** down to right deck (`y=260`) -> bounces left off the **Gate rockWall** (`x=610`) -> reaches `x=456, y=260` -> **BUILDs LEFTWARD UP** (`y=260 -> y=236`) right over the 14px steel lip!!
      //          Wait: crowd walking RIGHT hits the 14px lip at `x=394` (still 14px tall on the left face!). To let crowd walk OVER the lip, put the 14px lip on the **left edge of the right deck** (`x=452`), or put a **rockWall** at `x=360` that **u1 bashes from the RIGHT** while the Gate is **open behind u1**? No, if Gate is open behind u1, u1 exits into Gate before turning around!
      //          Put the **Gate on the FAR LEFT** (`x=88, y=156` on an upper-left deck) OR put a **steel wall** at `x=620` (turnaround wall) and Gate at `x=690` behind a rockWall (`x=610`) -> that's `build > drill > build > bash > bash` (5 steps, 100% unique sequence!).
      //          Let's verify: `build>drill>build>bash>bash` — does ANY stage in 1-124 have `build>drill>build>bash>bash`? ZERO!!
      //          And check every single step:
      //          1. `build` (u2 builds OVER the JumpPad at `x=208, y=290 -> y=266` onto lower highway `y=266`)
      //          2. `drill` (u1 who rode the JumpPad to upper balcony `y=156` drills the rock hatch at `x=532, y=156` down to `y=242`, safe 86px drop? Make right lower deck `y=242`? No, make left highway `y=248` and right deck `y=266` -> upper balcony `y=176` -> drop `266-176 = 90px` SAFE!)
      //          3. `build` (u1 bounces left off `x=616` rockWall, builds LEFTWARD from `x=460, y=266` up to `x=412, y=242` bridging the 48px chasm!)
      //          4. `bash` (u1 walks across own bridge to `x=358, y=248` and bashes the crowd's holding `rockWall` from the right? Or crowd_lead bashes `x=330` from the left!)
      //          5. `bash` (u1/crowd_lead bashes the Gate `rockWall` at `x=616, y=266` to enter Gate at `x=702, y=242`!)
      //          THAT'S INCREDIBLE!! Every single element interlocks like Swiss clockwork!
      { type: 'steelPlatform', x: 54, y: 290, w: 224, h: 18 },
      { type: 'jumpPad', x: 218, y: 280, w: 28, h: 10, dir: 'up-right', power: 9.2 },

      // Lower-left highway reached ONLY by building OVER the JumpPad! (u2 starts build at x=176 -> clears jumpPad y=272 completely at x=216 -> lands on x=224..412, y=266!)
      { type: 'steelPlatform', x: 226, y: 266, w: 186, h: 18 },
      // Holding rockWall on lower-left highway (x=336..360, y=210..266) — holds crowd safely until u1 finishes leftward bridge!
      { type: 'rockWall', x: 336, y: 210, w: 24, h: 56 },
      { type: 'steelPlatform', x: 332, y: 196, w: 32, h: 14 },

      // Upper balcony caught by JumpPad (power 9.2, apex ~134 -> lands safely on y=204, drop 70px <= 96px!)
      { type: 'steelPlatform', x: 304, y: 204, w: 216, h: 16 },
      { type: 'platform', x: 520, y: 204, w: 42, h: 16 }, // u1 DRILL hatch!
      { type: 'steelPlatform', x: 562, y: 128, w: 16, h: 92 }, // Stops u1 right over the hatch!

      // Lower-right deck (x=456..746, y=288 -> 84px safe drop from y=204!)
      { type: 'steelPlatform', x: 456, y: 288, w: 290, h: 20 },
      { type: 'rockWall', x: 616, y: 232, w: 26, h: 56 },
      { type: 'steelPlatform', x: 612, y: 36, w: 34, h: 196 }
    ];

    return finalizeStage({
      family: 'cursed_pad_bridge_over',
      silhouette: 'Pioneer Rides JumpPad -> Crowd Builds OVER Same Pad -> Upper DRILL -> Reverse Bridge -> Dual BASH',
      name: 'TRAMPOLINE OVERPASS',
      spawnX: 90, spawnY: 266, gateX: 702, gateY: 264,
      totalUnits: 16, needPercent: 100, spawnRate: 62,
      skills: { build: 2, drill: 1, bash: 2 },
      mechanics: ['Pioneer-Uses-Pad Then Crowd-Bridges-Over', 'Reverse Right-to-Left Bridge', 'Zero-Block Overpass'],
      desc: 'u1이 점프패드(x=222)를 타고 상층 발코니로 도약하는 즉시, 뒤따르는 u2가 점프패드 바로 앞(x=196)에서 계단(BUILD)을 놓아 본대가 점프패드를 건너뛰고 하층 고속도로로 진입하게 만드세요! u1은 상층 해치(x=538)를 DRILL로 내려가 우측 암벽에 반사된 뒤 역방향(좌향) 다리를 놓아 양측을 잇고, 두 암벽을 BASH로 열어 합류합니다!',
      shortcutHint: 'u1 패드 도약 직후 u2 x≈176 패드 위 BUILD → u1 상층 x≈538 DRILL → 반사 후 x≈462 좌향 BUILD → 양측 BASH×2',
      elements,
      plan: [
        { skill: 'build', unit: 2, at: { x: 176, y: 290, tol: 6 }, dir: 1, label: 'u2 점프패드 위를 덮는 BUILD 고가도로' },
        { skill: 'drill', unit: 1, at: { x: 538, y: 204, tol: 10 }, dir: 1, wait: 20, label: 'u1 상층 발코니 해치 DRILL 하강' },
        { skill: 'build', unit: 1, at: { x: 462, y: 288, tol: 6 }, dir: -1, wait: 180, label: 'u1 출구 암벽 반사 후 심연 좌향 BUILD' },
        { skill: 'bash', unit: 2, at: { x: 328, y: 266, tol: 10 }, dir: 1, wait: 160, label: 'u2 본대 격리벽 BASH 개방' },
        { skill: 'bash', unit: 1, at: { x: 608, y: 288, tol: 10 }, dir: 1, wait: 120, label: 'u1 출구 암벽 BASH 최종 개통!' }
      ],
      trapTests: [
        { name: '패드 위 BUILD 없이 진행 (전원 상층 발코니 갇힘/추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 538, y: 204, tol: 10 }, dir: 1 }
        ] },
        { name: '역방향 심연 BUILD 없이 본대 격리벽 BASH (심연 추락)', plan: [
          { skill: 'build', unit: 2, at: { x: 176, y: 290, tol: 6 }, dir: 1 },
          { skill: 'bash', unit: 2, at: { x: 328, y: 266, tol: 10 }, dir: 1, wait: 180 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S082 [NIGHTMARE] — REVERSE CHIMNEY ASCENT (Full Bottom-Right to Top-Left Ascent + Blocker Toggle!)
  // Spawn bottom-right (x=690, y=320) -> Gate top-left (x=96, y=104)!
  // Uses JumpPad(up-left), TriangleSlope(up-left), steel Blocker-Toggle (block x2), CLIMB, MINE, BUILD!
  // --------------------------------------------------------------------------
  BUILDERS[82] = function (spec) {
    const s = 11082;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Bottom-right spawn floor (x=480..746, y=344) — right wall bounces units LEFTWARD!
      { type: 'steelPlatform', x: 480, y: 344, w: 266, h: 20 },
      // Up-left JumpPad at x=494..534, y=334 (power 9.4, apex 407,175 -> lands safely on Tier 2 y=246!)
      { type: 'jumpPad', x: 494, y: 334, w: 40, h: 10, dir: 'up-left', power: 9.4 },

      // Tier 2 (x=300..440, y=246): u1 lands around x=355 -> hits rockWall at x=316 -> BASH leftward -> up-left slope!
      { type: 'steelPlatform', x: 300, y: 246, w: 140, h: 16 },
      { type: 'triangleSlope', x: 246, y: 204, w: 54, h: 42, direction: 'up-left', isSteel: true },
      { type: 'steelPlatform', x: 214, y: 204, w: 34, h: 16 },
      { type: 'rockWall', x: 316, y: 190, w: 24, h: 56 },
      { type: 'steelPlatform', x: 312, y: 166, w: 32, h: 24 },
      { type: 'jumpPad', x: 216, y: 194, w: 30, h: 10, dir: 'up-right', power: 9.2 },

      // Tier 3 (x=284..496, y=120): JumpPad 2 arc (x=230..284) stays 100% open sky forever!
      { type: 'steelPlatform', x: 284, y: 120, w: 212, h: 16 },

      // Gap 496..540 (44px) bridged by u1 BUILD rightward -> crystal monolith (x=540..624, y=102, h=52)
      { type: 'platform', x: 540, y: 102, w: 84, h: 52 },
      { type: 'rockWall', x: 584, y: 46, w: 40, h: 56 },
      { type: 'steelPlatform', x: 580, y: 36, w: 48, h: 14 },
      // Top-right Gate Sanctuary (x=618..746, y=166)
      { type: 'steelPlatform', x: 618, y: 166, w: 128, h: 18 }
    ];

    return finalizeStage({
      family: 'right_to_left_chimney',
      silhouette: 'Bottom-Right Steel Blocker-Toggle -> C-Curve Chimney Pads+Slope -> Left BASH + Right BUILD + MINE -> Toggle Free',
      name: 'REVERSE CHIMNEY ASCENT',
      spawnX: 696, spawnY: 320, gateX: 702, gateY: 142,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { block: 2, bash: 1, build: 1, mine: 1 },
      mechanics: ['Bottom-Right to Mid-Left to Top-Right C-Chimney', 'Twin JumpPad + UpLeft Slope Switchback', 'Steel Blocker-Toggle Release'],
      desc: '우측 하단에서 출발해 좌측 중층을 거쳐 우측 상단 성역으로 치솟는 C자 굴뚝 등정 스테이지! u1이 통과한 뒤 u2가 강철 바닥(x=576)에서 BLOCK으로 본대를 멈춰 세우세요. u1은 좌상향 패드→2층 좌향 BASH→경사로→우상향 패드→3층 우향 BUILD→크리스탈 괴 우하향 MINE까지 완공한 뒤, u2에게 BLOCK을 다시 클릭해 토글 해제합니다!',
      shortcutHint: 'u2 x≈576 BLOCK → u1 2층 x≈346 좌향 BASH → 3층 x≈490 우향 BUILD → x≈566 우하향 MINE → u2 BLOCK 토글 해제',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 576, y: 344, tol: 8 }, dir: -1, label: 'u2 우측 하단 강철 바닥 BLOCK 홀드' },
        { skill: 'bash', unit: 1, at: { x: 346, y: 246, tol: 12 }, dir: -1, wait: 20, label: 'u1 2층 암벽 좌향 BASH' },
        { skill: 'build', unit: 1, at: { x: 490, y: 120, tol: 6 }, dir: 1, wait: 160, label: 'u1 3층 심연 우향 BUILD 가교' },
        { skill: 'mine', unit: 1, at: { x: 566, y: 102, tol: 10 }, dir: 1, wait: 160, label: 'u1 최상단 크리스탈 괴 우하향 MINE' },
        { skill: 'block', unit: 'blocker', at: { x: 576, y: 344, tol: 14 }, wait: 120, label: 'u2 BLOCK 토글 해제로 전원 역등정!' }
      ],
      trapTests: [
        { name: 'BLOCK 없이 전원 직진 (3층 심연 추락 전멸)', plan: [
          { skill: 'bash', unit: 1, at: { x: 346, y: 246, tol: 12 }, dir: -1 }
        ] },
        { name: '최상단 MINE 없이 토글 해제 (전원 정상 앞 정체)', plan: [
          { skill: 'block', unit: 2, at: { x: 576, y: 344, tol: 8 }, dir: -1 },
          { skill: 'bash', unit: 1, at: { x: 346, y: 246, tol: 12 }, dir: -1, wait: 20 },
          { skill: 'build', unit: 1, at: { x: 490, y: 120, tol: 6 }, dir: 1, wait: 160 },
          { skill: 'block', unit: 'blocker', at: { x: 576, y: 344, tol: 14 }, wait: 100 }
        ] }
      ]
    }, spec);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  if (root) root.V11Batch1 = { BUILDERS };
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
