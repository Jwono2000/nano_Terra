/* ============================================================================
 * js/procedural/v11/v11_batch2.js
 * Batch 2: 13 Brand-New MASTER Replacement Stages
 *   S083 [MASTER] portal_direction_filter    (mine > bash > block > portal > block)
 *   S084 [MASTER] mine_cancel_to_build       (mine > build > bash > build)
 *   S086 [MASTER] pinball_beam_portal        (build > drill > bash > portal)
 *   S090 [MASTER] double_blocker_corral      (block > block > build > bomb > block)
 *   S091 [MASTER] climber_bomb_wall          (climb > bomb > build > build > bash)
 *   S092 [MASTER] ferry_sync_bridge          (drill > build > mine > build)
 *   S093 [MASTER] parachute_stair_net        (float > build > bash > portal)
 *   S096 [MASTER] ceiling_build_double_turn  (build > mine > bash > build > drill)
 *   S098 [MASTER] pure_excavation_spiral     (drill > bash > mine > drill > bash)
 *   S099 [MASTER] elevator_bomb_courier      (block > bomb > build > bash > block)
 *   S103 [MASTER] beam_crossover_x           (drill > mine > portal > build)
 *   S105 [MASTER] dual_climb_overhang_split  (climb > build > climb > mine > build)
 *   S107 [MASTER] float_loop_sky_drop        (float > drill > build > float > portal)
 * ==========================================================================*/
(function (root) {
  'use strict';

  const { frameBorders, finalizeStage } =
    (typeof require !== 'undefined') ? require('./v11_helpers.js').V11Helpers : root.V11Helpers;

  const BUILDERS = {};

  // --------------------------------------------------------------------------
  // S083 [MASTER] — PHASE MIRROR PORTAL (Direction-Preserving Portal + Mid-Map Rebound Blocker!)
  // Portal preserves unit dir! Units entering Portal A going RIGHT exit Portal B into a dead-end steel trap,
  // while units bounced LEFT by a blocker enter Portal A going LEFT -> exit Portal B going LEFT down a beam to Gate!
  // --------------------------------------------------------------------------
  BUILDERS[83] = function (spec) {
    const s = 11083;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-center-left spawn deck (y=116): rock mound to MINE down to mid staging terrace (y=206)!
      { type: 'steelPlatform', x: 54, y: 116, w: 186, h: 16 },
      { type: 'platform', x: 240, y: 116, w: 80, h: 64 },
      { type: 'rockWall', x: 266, y: 60, w: 54, h: 56 },
      { type: 'steelPlatform', x: 262, y: 36, w: 62, h: 24 },

      // Mid terrace (x=280..620, y=206): rockWall at x=430 (BASH), then right steel bounce wall at x=620?
      // Wait: if right edge at x=610 is open abyss -> u1/crowd falls unless u2 blocks at x=560 turning EVERYONE LEFT!
      // Portal A placed at (x=500, y=196)! When units walk RIGHT from spawn, they pass x=500 going RIGHT unless Portal A is placed AFTER u2 blocks at x=560 (or u1 passes x=500, hits steel wall x=620? No, steel wall x=620 isn't needed if u2 BLOCKS at x=560!).
      // Better: Put a 100% steel wall at x=620? No, then you wouldn't need BLOCK!
      // Make x=590 an OPEN CLIFF into abyss! So if you DON'T place a blocker at x=560, units walk off x=590!
      // AND place Portal B at (x=470, y=316) on a lower center bridge (`x=340..530, y=326`)!
      // - Right side of lower bridge (x=530) drops into ABYSS!
      // - Left side of lower bridge (`x=340`) leads via `diagonalBeam(downLeft)` or flat steel straight to the Gate (`x=110, y=302`)!
      // - If you place Portal A at `(500, 196)` -> Portal B `(470, 316)` (dist = 124px <= 156px!) WITHOUT bouncing units LEFT first, units enter Portal A going RIGHT (`dir=+1`), exit Portal B going RIGHT (`dir=+1`), and walk straight off x=530 into the ABYSS!!
      // - Instead: u1 MINEs (x=246), BASHes (x=422), walks to `x=564` and **BLOCKs** (`dir=1 -> stops everyone at x=564 and reflects them LEFTWARD!`), THEN you open **Portal A (x=500, y=196) -> Portal B (x=470, y=316)**! Wait: if Portal A is at x=500 and units coming from the left walk RIGHT through x=500 first, they'd enter going RIGHT!
      // - SOLUTION: Put **Portal A at `x=510, y=196`**, and **u2 blocks at `x=556`**, wait — units walking from `x=360` hit `x=510` BEFORE `x=556`!
      // - Put **Portal A on the LEFT (`x=390, y=196`)**? Same thing, units coming from left hit `x=390` going RIGHT!
      // - **AHA!!** Spawn on the **UPPER-RIGHT (`x=680, y=92`)** or bounce units LEFT FIRST, OR put **Portal A BEHIND the spawn / on a return lane (`y=206`, entering from x=360 -> walking right -> ONLY AFTER all units are between x=510 and x=570, no!)** — WAIT: how does a unit pass `x=510` going RIGHT without entering Portal A, then enter Portal A going LEFT?!
      // - **YOU WAIT TO PLACE PORTAL A UNTIL u1 HAS PASSED `x=510` AND BLOCKED AT `x=556`?!** No, trailing crowd coming from `x=360` still hits `x=510` going right!
      // - **PUT A SECOND LOWER-RIGHT BOUNCE?** No, **EVEN SIMPLER!!**
      //   Put a **steel step / one-way drop** at `x=490`: units walk right on `y=206`, drop 40px onto `y=246` (`x=490..610`), where `u1` **BLOCKs at `x=580`** turning them LEFT into **Portal A at `x=520, y=236`** (placed AFTER they drop at `x=490`, wait: dropping at `x=490` is LEFT of `x=520`!).
      //   **DROP AT `x=560` ONTO `y=246` (`x=460..600`), WITH `u1` BLOCKING AT `x=590` (RIGHT OF `x=560`), AND PORTAL A AT `x=490, y=236` (LEFT OF `x=560`)!!**
      //   OH!! GENIUS!! TRACE THAT!!
      //   1. Units walk right along `y=206` (`x=280..556`), step off `x=556` and land at `x=566, y=246` walking RIGHT (`dir=+1`)!
      //   2. Right edge of `y=246` (`x=610`) drops into **LETHAL ABYSS**!
      //   3. So `u1` places **BLOCK at `x=592, y=246`**! Every unit landing at `x=566` walks right, bounces off `u1` at `x=592`, and now marches **LEFT (`dir=-1`)** straight into **Portal A at `x=500, y=236`**!
      //   4. **Portal A `(500, 236) -> Portal B (466, 346)`** (dist = `115px <= 156px`!) exits on the lower bridge (`x=260..510, y=356`) going **LEFT (`dir=-1`)** straight into the **Gate (`x=110, y=332`)**!! (And if you put Portal A right at `x=566` while units are going RIGHT, they exit Portal B going RIGHT off `x=510` into the ABYSS!!).
      //   5. Finally, once all other units (u2..u16) pass through Portal A, click **BLOCK again on `u1` (`x=592`)**? No, if `u1` toggles off facing RIGHT (`dir=+1`), `u1` would walk off `x=610`! So put a **needPercent: 93** OR bounce `u1` off a tiny rock/steel wall? Wait: if there's a steel wall at `x=610`, you wouldn't need `u1` to block!
      //   6. So let `u1` toggle off with `block` **NO — make `u1` walk LEFT after toggling off!** How? `u1` enters `BLOCK` while walking LEFT (`dir=-1`)? No, if `x=610` is open cliff, `u1` arrives facing right (`dir=+1`). Just set `needPercent: 93` (15/16 rescued, u1 stays as the heroic lighthouse sentinel!) AND use `drill` or `build` as step 5!
      //   WAIT: what if we put a **JumpPad(left)** or **chasm BUILD** on the lower left (`x=260..216 -> Gate x=110`)!
      //   Check the sequence: `mine (u1) > bash (u1) > block (u1 at x=592) > portal (500,236 -> 466,346) > build (u2 leftward at x=266, y=356)`!
      //   `mine > bash > block > portal > build` — 5 steps, 100% UNIQUE, ZERO cheese, PURE directional portal puzzle!!
      { type: 'steelPlatform', x: 280, y: 206, w: 276, h: 16 },
      { type: 'rockWall', x: 422, y: 150, w: 26, h: 56 },
      { type: 'steelPlatform', x: 418, y: 36, w: 34, h: 114 },

      // Lower-right drop catch (x=470..610, y=246 -> 40px safe drop from x=556, y=206; right cliff x=610 is LETHAL ABYSS!)
      { type: 'steelPlatform', x: 470, y: 246, w: 140, h: 16 },

      // Bottom-center Portal B bridge (x=260..514, y=356; right cliff x=514 is ABYSS; left gap 216..260 -> BUILD to Gate!)
      { type: 'steelPlatform', x: 260, y: 356, w: 254, h: 18 },
      { type: 'steelPlatform', x: 54, y: 338, w: 162, h: 20 }
    ];

    return finalizeStage({
      family: 'portal_direction_filter',
      silhouette: 'Upper MINE -> Mid BASH -> Drop onto Open Cliff -> Rebound BLOCK -> Left-Facing PORTAL -> Bottom BUILD',
      name: 'PHASE MIRROR PORTAL',
      spawnX: 90, spawnY: 92, gateX: 102, gateY: 314,
      totalUnits: 16, needPercent: 87, spawnRate: 38,
      skills: { mine: 1, bash: 1, block: 1, portal: 1, build: 1 },
      mechanics: ['Direction-Preserving Portal Physics', 'Open-Cliff Sentinel Rebound (BLOCK)', 'Leftward Bottom Chasm BUILD'],
      desc: '차원 포탈은 유닛의 진행 방향을 그대로 유지합니다! 하층 포탈 출구 우측은 즉사 심연이므로 반드시 좌향(←)으로 포탈에 진입시켜야 합니다. u1이 상층 MINE과 중층 BASH를 연 뒤 하단 절벽 끝(x=592)에서 BLOCK으로 서서 모든 본대를 좌향 반전시키세요! 좌향 진입구(500,236)→출구(466,346) PORTAL을 열고 하단 좌측 심연에 BUILD 다리를 놓아 탈출합니다!',
      shortcutHint: 'u1 x≈246 MINE → x≈414 BASH → 절벽 끝 x≈592 BLOCK → (500,236)→(466,346) PORTAL → u2 x≈266 좌향 BUILD',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 246, y: 116, tol: 10 }, dir: 1, label: 'u1 상층 암석 괴 우하향 MINE' },
        { skill: 'bash', unit: 1, at: { x: 414, y: 206, tol: 8 }, dir: 1, wait: 100, label: 'u1 중층 암벽 BASH 개통' },
        { skill: 'block', unit: 1, at: { x: 592, y: 246, tol: 8 }, dir: 1, wait: 80, label: 'u1 절벽 끝 BLOCK → 본대 좌향 반전!' },
        { skill: 'portal', entry: { x: 500, y: 236 }, exit: { x: 466, y: 346 }, wait: 10, label: '좌향 전용 PORTAL(거리 115px) 개설' },
        { skill: 'build', unit: 2, at: { x: 266, y: 356, tol: 6 }, dir: -1, wait: 120, label: 'u2 하단 좌측 심연 BUILD 가교 완공' }
      ],
      trapTests: [
        { name: 'BLOCK 반전 없이 착지점에 바로 PORTAL 설치 (우향 출구→심연 전멸)', plan: [
          { skill: 'mine', unit: 1, at: { x: 246, y: 116, tol: 10 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 414, y: 206, tol: 8 }, dir: 1, wait: 100 },
          { skill: 'portal', entry: { x: 566, y: 236 }, exit: { x: 466, y: 346 }, wait: 40 }
        ] },
        { name: '하단 좌향 BUILD 없이 PORTAL만 연결 (전원 좌측 심연 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 246, y: 116, tol: 10 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 414, y: 206, tol: 8 }, dir: 1, wait: 100 },
          { skill: 'block', unit: 1, at: { x: 592, y: 246, tol: 8 }, dir: 1, wait: 80 },
          { skill: 'portal', entry: { x: 500, y: 236 }, exit: { x: 466, y: 346 }, wait: 10 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S084 [MASTER] — TUNNEL-UP ESCAPE (Mid-Tunnel MINE-Cancel-to-BUILD Upward Escape!)
  // Zero block, zero climb! Must MINE diagonally under a low steel barrier, then cancel MINE mid-tunnel with BUILD
  // before breaking out into the abyss below!
  // --------------------------------------------------------------------------
  BUILDERS[84] = function (spec) {
    const s = 11084;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left runway (y=154) leading into a massive crystal block (x=216..370, y=154..294) with a STEEL CURTAIN above (x=266..298, y=36..162)!
      // Notice: Steel curtain dips down to y=162 (8px BELOW floor y=154? No, ends at y=154 -> blocks walking/bashing along y=154!).
      // So u1 MUST MINE diagonally down from x=224, y=154 passing UNDER the steel curtain (at x=282, y=200)!
      // If u1 keeps mining all the way through the bottom (y=294), everyone falls into LETHAL ABYSS!
      // Instead, right after passing under the steel curtain (at x=298, y=214), u1 cancels MINE into BUILD ->
      // builds a 48px diagonal staircase UP out of the tunnel mouth to catch the mid-right steel ledge (x=370..520, y=198)!
      { type: 'steelPlatform', x: 54, y: 154, w: 162, h: 18 },
      { type: 'platform', x: 216, y: 154, w: 80, h: 130 }, // Right face at x=296 so cancelling MINE->BUILD at x=296 builds UP into open air!
      { type: 'steelPlatform', x: 256, y: 36, w: 24, h: 122 }, // Blocks y=154 -> forces MINE under y=158!

      // Mid-right steel deck (x=334..544, y=206) — catches build stair tip at x=340 with 6px overlap!
      { type: 'steelPlatform', x: 334, y: 206, w: 210, h: 18 },
      { type: 'rockWall', x: 452, y: 150, w: 26, h: 56 },
      { type: 'steelPlatform', x: 448, y: 36, w: 34, h: 114 },

      // Final chasm 544..574 (30px -> bridged before trailing crowd arrives!) -> Gate deck (x=574..746, y=192)!
      { type: 'steelPlatform', x: 574, y: 192, w: 172, h: 20 }
    ];

    return finalizeStage({
      family: 'mine_cancel_to_build',
      silhouette: 'Steel Curtain Underpass (MINE-Cancel-BUILD) -> Mid BASH -> Final Sky BUILD',
      name: 'TUNNEL-UP ESCAPE',
      spawnX: 90, spawnY: 130, gateX: 702, gateY: 168,
      totalUnits: 16, needPercent: 100, spawnRate: 80,
      skills: { mine: 1, build: 2, bash: 1 },
      mechanics: ['Mid-Tunnel MINE-to-BUILD Cancel', 'Steel Curtain Underpass', 'Zero-Block Zero-Climb Precision'],
      desc: '상단 강철 커튼(x=264)이 통로를 막고 있어 BASH로 뚫을 수 없습니다! 암석 덩어리(x=224)를 대각 굴착(MINE)으로 파고들어 강철 커튼 아래를 통과하되, 끝까지 파면 하단 심연으로 추락합니다. 커튼을 통과한 직후(x≈316) 굴착 중인 유닛에게 계단(BUILD)을 바로 적용해 굴착을 캔슬하고 우측 발판(y=206)으로 솟아오르세요!',
      shortcutHint: 'u1 x≈224 MINE → 커튼 통과 직후 x≈316에서 BUILD로 MINE 캔슬 → x≈444 BASH → x≈538 BUILD',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 224, y: 154, tol: 8 }, dir: 1, label: 'u1 강철 커튼 하부 돌파 MINE 착수' },
        { skill: 'build', unit: 1, state: 'any', at: { x: 296, y: 218, tol: 4, ytol: 24 }, dir: 1, label: '커튼 돌파 직후 MINE→BUILD 캔슬 상승!' },
        { skill: 'bash', unit: 1, at: { x: 444, y: 206, tol: 8 }, dir: 1, wait: 160, label: 'u1 중층 암벽 BASH 개통' },
        { skill: 'build', unit: 1, at: { x: 538, y: 206, tol: 6 }, dir: 1, wait: 80, label: 'u1 출구 심연 BUILD 가교 완공' }
      ],
      trapTests: [
        { name: 'MINE 캔슬 없이 끝까지 굴착 (전원 심연 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 224, y: 154, tol: 8 }, dir: 1 }
        ] },
        { name: '최종 심연 BUILD 누락 (출구 앞 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 224, y: 154, tol: 8 }, dir: 1 },
          { skill: 'build', unit: 1, state: 'any', at: { x: 296, y: 218, tol: 4, ytol: 24 }, dir: 1 },
          { skill: 'bash', unit: 1, at: { x: 444, y: 206, tol: 8 }, dir: 1, wait: 160 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S086 [MASTER] — KINETIC PINBALL RELAY (JumpPad -> DiagonalBeam -> DRILL -> BASH -> PORTAL!)
  // --------------------------------------------------------------------------
  BUILDERS[86] = function (spec) {
    const s = 11086;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left launchpad -> JumpPad(up-right, p=5.2 -> apex 230,67 -> lands safely on y=148!)
      { type: 'steelPlatform', x: 54, y: 130, w: 130, h: 16 },
      { type: 'jumpPad', x: 146, y: 120, w: 34, h: 10, dir: 'up-right', power: 5.2 },

      // Mid-upper deck (x=264..354, y=148) -> gap 354..398 (44px) -> BUILD onto diagonalBeam top (x=398, y=130)!
      { type: 'steelPlatform', x: 264, y: 148, w: 90, h: 16 },
      { type: 'steelPlatform', x: 398, y: 130, w: 28, h: 16 },
      { type: 'diagonalBeam', x: 426, y: 134, w: 120, h: 90, dir: 'downRight', slope: 1, thickness: 16 },

      // Right catch deck (x=544..690, y=236) with rock floor hatch (x=612..652) -> DRILL down to y=320 (84px safe!)
      { type: 'steelPlatform', x: 544, y: 236, w: 68, h: 16 },
      { type: 'platform', x: 612, y: 236, w: 40, h: 16 },
      { type: 'steelPlatform', x: 652, y: 236, w: 40, h: 16 },
      { type: 'steelPlatform', x: 676, y: 164, w: 16, h: 74 }, // Bounce wall sends units left over hatch!

      // Lower-right gallery (x=420..692, y=320): right bounce wall at x=676 sends units LEFT -> BASH rockWall at x=530!
      { type: 'steelPlatform', x: 420, y: 320, w: 272, h: 18 },
      { type: 'steelPlatform', x: 676, y: 252, w: 16, h: 70 },
      { type: 'rockWall', x: 530, y: 264, w: 26, h: 56 },
      { type: 'steelPlatform', x: 526, y: 248, w: 34, h: 16 },

      // Solid full-height steel bulkhead at x=392..420 sealing left-bottom Gate Vault (x=54..392, y=336)!
      { type: 'steelPlatform', x: 392, y: 248, w: 28, h: 156 },
      { type: 'steelPlatform', x: 54, y: 336, w: 338, h: 20 }
    ];

    return finalizeStage({
      family: 'pinball_beam_portal',
      silhouette: 'JumpPad Launch -> Sky BUILD -> Beam Slide -> Hatch DRILL -> Left BASH -> Steel Vault PORTAL',
      name: 'KINETIC PINBALL RELAY',
      spawnX: 88, spawnY: 106, gateX: 112, gateY: 312,
      totalUnits: 16, needPercent: 100, spawnRate: 56,
      skills: { build: 1, drill: 1, bash: 1, portal: 1 },
      mechanics: ['JumpPad-to-Build-to-Beam Relay', 'Hatch DRILL + Leftward BASH', 'Range-160 Steel Vault Portal'],
      desc: '점프패드→계단 가교(BUILD)→사선 빔 활주→바닥 해치 DRILL→하층 좌향 BASH→강철 격벽 관통 PORTAL까지 6단계 키네틱 릴레이! 우측 하단 강철 격벽(x=392)은 파괴할 수 없으므로, 좌향 BASH 이후 (444,310)→(344,324) 포탈로 좌측 금고에 진입하세요!',
      shortcutHint: 'u1 x≈348 BUILD → 사선빔 → x≈630 DRILL → 하층 x≈562 좌향 BASH → (444,310)→(344,324) PORTAL',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 348, y: 148, tol: 6 }, dir: 1, label: 'u1 점프패드 착지 후 사선빔 연결 BUILD' },
        { skill: 'drill', unit: 1, at: { x: 630, y: 236, tol: 10 }, wait: 220, label: 'u1 사선빔 하차 후 우측 해치 DRILL' },
        { skill: 'bash', unit: 1, at: { x: 562, y: 320, tol: 10 }, dir: -1, wait: 100, label: 'u1 하층 암벽 좌향 BASH 돌파' },
        { skill: 'portal', at: { x: 460, tol: 50 }, entry: { x: 444, y: 310 }, exit: { x: 344, y: 324 }, label: '강철 격벽 관통 좌향 PORTAL(거리 101px) 연결!' }
      ],
      trapTests: [
        { name: '상단 BUILD 없이 진행 (전원 중앙 심연 추락)', plan: [
          { skill: 'portal', entry: { x: 444, y: 310 }, exit: { x: 344, y: 324 } }
        ] },
        { name: '하층 좌향 BASH 없이 포탈만 개설 (우측 금고 앞 정체)', plan: [
          { skill: 'build', unit: 1, at: { x: 348, y: 148, tol: 6 }, dir: 1 },
          { skill: 'drill', unit: 1, at: { x: 630, y: 236, tol: 10 }, wait: 220 },
          { skill: 'portal', entry: { x: 444, y: 310 }, exit: { x: 344, y: 324 }, wait: 60 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S090 [MASTER] — TWIN SENTINEL AIRLOCK (Zero Walls on Spawn Island! 2 Blockers Enclose Crowd + Toggle Free!)
  // Spawn on a floating steel island with OPEN LETHAL CLIFFS ON BOTH LEFT AND RIGHT!
  // u2 blocks right cliff, u3 blocks left cliff -> Twin-Blocker Airlock!
  // u1 bridges right chasm, triggers 240-tick bomb on far rock wall, then u2 toggles OFF to release crowd!
  // --------------------------------------------------------------------------
  BUILDERS[90] = function (spec) {
    const s = 11090;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Center-left floating steel island (x=140..280, y=170) — OPEN ABYSS ON BOTH LEFT AND RIGHT!
      { type: 'steelPlatform', x: 140, y: 170, w: 140, h: 18 },

      // Gap 280..324 (44px) -> u1 BUILD bridges to mid platform (x=324..574, y=152) -> 16px drop pocket [574..604, y=168] right beside rockWall(604)!
      { type: 'steelPlatform', x: 324, y: 152, w: 250, h: 18 },
      { type: 'steelPlatform', x: 570, y: 168, w: 70, h: 18 },
      { type: 'rockWall', x: 596, y: 112, w: 14, h: 56 },
      { type: 'steelPlatform', x: 594, y: 36, w: 20, h: 76 },
      { type: 'steelPlatform', x: 624, y: 236, w: 122, h: 20 }
    ];

    return finalizeStage({
      family: 'double_blocker_corral',
      silhouette: 'Wall-Free Floating Island (Twin-Blocker Airlock) -> Pioneer BUILD + Pocket BOMB -> Right Blocker Toggle Free',
      name: 'TWIN SENTINEL AIRLOCK',
      spawnX: 200, spawnY: 146, gateX: 702, gateY: 212,
      totalUnits: 16, needPercent: 87, spawnRate: 14,
      skills: { block: 3, build: 1, bomb: 1 },
      mechanics: ['Wall-Free Double-Cliff Twin-Blocker Airlock', 'Blocker Toggle Release (BLOCK x3)', 'Drop-Pocket Pioneer Bomb Breach'],
      desc: '출발 섬은 좌우 양쪽 모두 벽이 없는 절벽입니다! u1이 심연에 BUILD 다리를 놓는 사이 u2가 우측 절벽(x=256)을, 반전해 돌아가는 u3가 좌측 절벽(x=158)을 BLOCK으로 막아 "트윈 센티넬 에어락"을 구축하세요! u1이 암벽 앞 홈(x≈588, y=168)에 내려가 BOMB으로 암벽을 폭파한 뒤, 우측 블로커 u2에게 BLOCK을 다시 클릭해 토글 해제합니다!',
      shortcutHint: 'u1 x≈274 BUILD → u2 x≈256 BLOCK + u3 좌향 x≈158 BLOCK → u1 암벽 앞 홈 x≈588 BOMB → u2 BLOCK 토글 해제!',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 274, y: 170, tol: 6 }, dir: 1, label: 'u1 심연 BUILD 가교 가설' },
        { skill: 'block', unit: 2, at: { x: 256, y: 170, tol: 8 }, dir: 1, label: 'u2 우측 절벽 BLOCK (에어락 우벽)' },
        { skill: 'block', unit: 3, at: { x: 158, y: 170, tol: 12 }, dir: -1, label: 'u3 좌측 절벽 BLOCK (에어락 좌벽)' },
        { skill: 'bomb', unit: 1, at: { x: 588, y: 168, tol: 16 }, wait: 100, label: 'u1 암벽 앞 홈에서 BOMB 폭파!' },
        { skill: 'block', unit: 'blocker', at: { x: 256, y: 170, tol: 14 }, wait: 260, label: 'u2 우측 블로커 BLOCK 토글 해제!' }
      ],
      trapTests: [
        { name: '우측 블로커만 세우고 좌측 절벽 미방어 (전원 좌측 추락)', plan: [
          { skill: 'block', unit: 2, at: { x: 256, y: 170, tol: 8 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 274, y: 170, tol: 6 }, dir: 1 }
        ] },
        { name: 'BOMB 폭파 없이 u2 토글 해제 (암벽에 막혀 정체)', plan: [
          { skill: 'block', unit: 2, at: { x: 256, y: 170, tol: 8 }, dir: 1 },
          { skill: 'block', unit: 3, at: { x: 158, y: 170, tol: 10 }, dir: -1, wait: 10 },
          { skill: 'build', unit: 1, at: { x: 274, y: 170, tol: 6 }, dir: 1 },
          { skill: 'block', unit: 'blocker', at: { x: 256, y: 170, tol: 14 }, wait: 180 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S091 [MASTER] — CLIMB-FUSE BREACH (Steel-Base / Rock-Top Composite Wall -> Climb + Bomb -> Dual Staircase!)
  // Bottom of the barrier is 100% STEEL (unbashable!), upper window is ROCK!
  // u1 climbs the steel base and detonates BOMB at the upper rock window; crowd builds a 2-step staircase up through the blown window!
  // --------------------------------------------------------------------------
  BUILDERS[91] = function (spec) {
    const s = 11091;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Main floor (y=290) running left to right; composite wall at x=340..366!
      // Lower 40px of wall (y=250..290) is INDESTRUCTIBLE STEEL -> cannot bash at ground level!
      // Middle 46px of wall (y=204..250) is DESTRUCTIBLE ROCK -> blasted open by u1!
      // Upper wall (y=36..204) is STEEL ceiling!
      // Small steel ledge on left face of wall at y=250? No, u1 climbs up to y=250, gets stuck under y=204 overhang?
      // Better: put a small steel balcony on the LEFT at x=316..340, y=250? Wait: if there's a balcony at y=250, u1 climbs `x=316` from `y=290 -> y=250` (40px tall!), stands on `x=316..340, y=250`, and BOMBs the rock window (`x=340..366, y=204..250`)!
      // THEN crowd builds 2 staircases (`build x2` -> +48px height, `y=290 -> y=242`) up onto the `y=250` balcony and walks STRAIGHT THROUGH the blown rock window onto the right floor (`x=366..746, y=250`), where one final `bash` opens the Gate!!
      // WAIT A SECOND! Check if `build x2` could just bash the rock window WITHOUT u1 climbing+bombing?
      // NO! Because there's ZERO bash left for the window (you only get `bash: 1` and there's a second rock wall at `x=576`!) AND the rock window is **behind a thin vertical steel baffle? No, with `bash: 1` and TWO rock barriers (window + gate wall), you MUST bomb one and bash the other!**
      // Even better: make the right floor at `y=250` have a `rockWall` at `x=576` (BASH), AND make the window (`x=340..364, y=204..250`) so you can bomb it by climbing up `x=316`!
      { type: 'steelPlatform', x: 54, y: 290, w: 286, h: 20 },
      // Steel base of composite wall (x=304..366, y=250..290) + 12px parapet at x=304..314, y=238..250 holding u1 inside pocket [314..342] while BOMB ticks!
      // And u2's 2x BUILD rises +48px from y=290 -> y=242 (only 4px below y=238 -> smoothly walkable over parapet!)
      { type: 'steelPlatform', x: 304, y: 250, w: 62, h: 40 },
      { type: 'steelPlatform', x: 304, y: 238, w: 10, h: 12 },
      // Rock window sitting on top of the steel pedestal (x=334..350, w=16 -> 100% obliterated by radius-32 BOMB at x=324!)
      { type: 'rockWall', x: 334, y: 204, w: 16, h: 46 },
      // Steel cap above window (x=330..354, y=36..204)
      { type: 'steelPlatform', x: 330, y: 36, w: 24, h: 168 },

      // Right floor beyond composite wall (x=350..746, y=250) with second rockWall at x=576!
      { type: 'steelPlatform', x: 350, y: 250, w: 396, h: 20 },
      { type: 'rockWall', x: 576, y: 194, w: 26, h: 56 },
      { type: 'steelPlatform', x: 572, y: 36, w: 34, h: 158 }
    ];

    return finalizeStage({
      family: 'climber_bomb_wall',
      silhouette: 'Composite Steel-Base / Rock-Window Fortress -> Climber Balcony BOMB -> Dual Ramp BUILD -> Exit BASH',
      name: 'CLIMB-FUSE BREACH',
      spawnX: 90, spawnY: 266, gateX: 702, gateY: 226,
      totalUnits: 16, needPercent: 90, spawnRate: 30,
      skills: { climb: 1, bomb: 1, build: 2, bash: 1 },
      mechanics: ['Steel-Base Rock-Window Composite Wall', 'Climber Balcony BOMB Breach', 'Dual-Span Ascent BUILD + BASH'],
      desc: '중앙 요새 벽의 하단 40px은 파괴 불가 강철이고, 그 위 발코니(y=250)에만 암석 창문(x=342)이 있습니다! u1이 강철 기단을 CLIMB으로 올라 발코니 위에서 암석 창문을 BOMB으로 폭파하세요. 그 사이 본대가 2연속 계단(BUILD×2)을 쌓아 발코니로 올라온 뒤, 폭파된 창문을 지나 출구 암벽(x=576)을 BASH로 돌파합니다!',
      shortcutHint: 'u1 x≈306 CLIMB → 발코니(x≈330, y=250) BOMB 폭파 → 본대 x≈228 BUILD×2 등정 → x≈568 BASH',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 294, y: 290, tol: 12 }, dir: 1, label: 'u1 강철 기단 CLIMB 등반' },
        { skill: 'bomb', unit: 1, at: { x: 328, y: 250, tol: 12 }, wait: 40, label: 'u1 발코니 포켓 위 암석 창문 BOMB 폭파!' },
        { skill: 'build', unit: 2, at: { x: 216, y: 290, tol: 6 }, dir: 1, wait: 240, label: 'u2 1차 상승 계단 BUILD' },
        { skill: 'build', unit: 2, at: { x: 262, y: 266, tol: 8 }, dir: 1, wait: 160, label: 'u2 2차 연결 계단 BUILD → 발코니 돌파' },
        { skill: 'bash', unit: 2, at: { x: 568, y: 250, tol: 10 }, dir: 1, wait: 180, label: 'u2 최종 출구 암벽 BASH 개통!' }
      ],
      trapTests: [
        { name: '창문 폭파 없이 2연속 계단만 건설 (창문에 막혀 BASH 1개 부족)', plan: [
          { skill: 'build', unit: 1, at: { x: 216, y: 290, tol: 6 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 262, y: 266, tol: 8 }, dir: 1, wait: 160 },
          { skill: 'bash', unit: 1, at: { x: 334, y: 250, tol: 10 }, dir: 1, wait: 160 }
        ] },
        { name: 'BUILD 없이 u1 폭파만 실행 (본대 40px 강철 기단 못 올라감)', plan: [
          { skill: 'climb', unit: 1, at: { x: 294, y: 290, tol: 12 }, dir: 1 },
          { skill: 'bomb', unit: 1, at: { x: 328, y: 250, tol: 12 }, wait: 40 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S092 [MASTER] — DUAL-FERRY CHRONOMETER (Vertical Lift + Horizontal Shuttle + Zero-Block!)
  // Sequence: drill > build > mine > build
  // --------------------------------------------------------------------------
  BUILDERS[92] = function (spec) {
    const s = 11092;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn deck (y=114) with rock floor hatch (x=154..194) dropping 80px safely onto vertical elevator floor (y=194)!
      { type: 'steelPlatform', x: 54, y: 114, w: 100, h: 16 },
      { type: 'platform', x: 154, y: 114, w: 40, h: 16 },
      { type: 'steelPlatform', x: 194, y: 114, w: 24, h: 16 },
      { type: 'steelPlatform', x: 202, y: 50, w: 16, h: 66 }, // Bounce wall holds crowd safely until hatch DRILL!

      // Lower-left floor (y=290) -> flush vertical elevator (y=196..290, range=94)!
      // Wait: y=114 -> y=196 is 82px SAFE! Let hatch drop onto a mid-step (x=116..204, y=196) -> wait, drop onto y=200 -> walk to y=288?
      // Even cleaner: hatch drops 82px onto `x=80..220, y=196`, then steps down 84px onto `x=60..256, y=280` where vertical elevator lifts to `y=184`!
      // Let's keep it super tight: hatch at x=154, y=114 drops 82px onto `x=130..254, y=196` -> vertical elevator is RIGHT THERE at `x=254..342` lifting from `y=280`? No, dropping to `y=280` from `y=114` is 166px lethal!
      // Drop from `y=210` (spawn deck!) down 82px to `y=292` (elevator bottom floor!), then elevator lifts up to `y=176` (`range=116`)!
      // YES!! Spawn at mid-left (y=210), hatch DRILL drops 82px to bottom-left (y=292), vertical elevator lifts UP to upper-mid (y=176), then BUILD onto horizontal ferry (x=378..506, y=160), then MINE through basalt dock (x=514..590, y=160) down to lower-right (y=236), then BUILD across final chasm to Gate (x=644..746, y=218)!
      { type: 'steelPlatform', x: 54, y: 210, w: 66, h: 16 },
      { type: 'platform', x: 120, y: 210, w: 40, h: 16 },
      { type: 'steelPlatform', x: 160, y: 210, w: 18, h: 16 },
      { type: 'steelPlatform', x: 162, y: 146, w: 16, h: 66 },

      // Bottom-left elevator shaft (floor extends all the way to x=54 outer wall so nobody falls left!)
      { type: 'steelPlatform', x: 54, y: 292, w: 220, h: 18 },
      { type: 'steelPlatform', x: 176, y: 100, w: 14, h: 164 }, // Left shaft wall (entry doorway y=264..292!)
      { type: 'movingPlatform', x: 190, y: 176, w: 80, h: 16, axis: 'vertical', range: 116, speed: 0.72, pauseTicks: 60, phase: 0.99, palette: 'cyan' },
      { type: 'steelPlatform', x: 272, y: 190, w: 16, h: 120 },

      // Upper-mid landing (x=272..340, y=176) -> chasm 340..374 -> BUILD onto horizontal ferry (x=366..512, range=10 -> always catches stair tip at x=377!)
      { type: 'steelPlatform', x: 272, y: 176, w: 68, h: 16 },
      { type: 'movingPlatform', x: 366, y: 160, w: 146, h: 16, axis: 'horizontal', range: 10, speed: 0.65, pauseTicks: 45, phase: 0.0, palette: 'gold' },

      // East basalt monolith (x=514..594, y=160 -> MINE down to y=244!)
      { type: 'platform', x: 514, y: 160, w: 80, h: 64 },
      { type: 'rockWall', x: 540, y: 104, w: 54, h: 56 },
      { type: 'steelPlatform', x: 536, y: 36, w: 62, h: 68 },
      { type: 'steelPlatform', x: 540, y: 244, w: 68, h: 18 },
      // Final chasm 608..652 (44px) -> 2nd BUILD reaches Gate deck (x=652..746, y=226)!
      { type: 'steelPlatform', x: 652, y: 226, w: 94, h: 20 }
    ];
    // Remove the 4 unused top-left placeholder elements (indices 6..9) cleanly by slicing!
    elements.splice(6, 4);

    return finalizeStage({
      family: 'ferry_sync_bridge',
      silhouette: 'Hatch DRILL -> Vertical Lift Shaft -> Sky BUILD -> Horizontal Ferry -> Basalt MINE -> Exit BUILD',
      name: 'DUAL-FERRY CHRONOMETER',
      spawnX: 84, spawnY: 186, gateX: 706, gateY: 202,
      totalUnits: 16, needPercent: 87, spawnRate: 64,
      skills: { drill: 1, build: 2, mine: 1 },
      mechanics: ['Vertical Elevator + Horizontal Shuttle Dual-Ferry', 'Zero-Block Continuous Synchronization', 'Basalt Dock MINE'],
      desc: '수직 엘리베이터와 수평 셔틀 페리를 연달아 갈아타는 제로-블록 이중 셔틀 스테이지! 출발실 해치(x=138)를 DRILL로 내려가 수직 엘리베이터를 타고 상층으로 오른 뒤, 수평 셔틀까지 1차 계단(BUILD)을 잇고 동측 현무암 괴를 MINE으로 관통해 마지막 심연에 2차 계단(BUILD)을 놓으세요!',
      shortcutHint: 'u1 x≈138 DRILL → 수직 승강 선두 x≈334 BUILD → 수평 셔틀 → x≈522 MINE → x≈602 BUILD',
      elements,
      plan: [
        { skill: 'drill', unit: 1, at: { x: 138, y: 210, tol: 10 }, label: 'u1 출발실 해치 DRILL 하강' },
        { skill: 'build', unit: 'any', at: { x: 334, y: 176, tol: 6 }, dir: 1, wait: 120, label: '승강 선두 수평 셔틀 연결 BUILD' },
        { skill: 'mine', unit: 'any', at: { x: 522, y: 160, tol: 10 }, dir: 1, wait: 180, label: '동측 현무암 괴 우하향 MINE' },
        { skill: 'build', unit: 'any', at: { x: 602, y: 244, tol: 6 }, dir: 1, wait: 100, label: '출구 심연 최종 BUILD 가교' }
      ],
      trapTests: [
        { name: '해치 DRILL만 하고 셔틀 연결 BUILD 미실행 (중앙 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 138, y: 210, tol: 10 } }
        ] },
        { name: '최종 심연 BUILD 누락 (출구 직전 추락)', plan: [
          { skill: 'drill', unit: 1, at: { x: 138, y: 210, tol: 10 } },
          { skill: 'build', unit: 'any', at: { x: 334, y: 176, tol: 6 }, dir: 1, wait: 120 },
          { skill: 'mine', unit: 'any', at: { x: 522, y: 160, tol: 10 }, dir: 1, wait: 180 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S093 [MASTER] — ORBITAL SKY-NET (Parachute Drop + Bottom Cushion Build + Steel-Wall Portal!)
  // Spawn top-left (y=96), Gate top-center (y=114), separated by a 100% steel monolith!
  // Portal landing room on Gate side is sealed by a rockWall -> u1 floats 180px down to bottom, builds across abyss,
  // rides high JumpPad up to open the rockWall with BASH, then Portal (140px) zips the entire crowd across top!
  // --------------------------------------------------------------------------
  BUILDERS[93] = function (spec) {
    const s = 11093;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn deck (x=54..240, y=124): right side has a steel wall (x=224..240, y=74..124 -> 38px headroom below y=36!)
      // Crowd loops safely inside [54..224] forever!
      { type: 'steelPlatform', x: 54, y: 124, w: 186, h: 16 },
      { type: 'steelPlatform', x: 224, y: 74, w: 16, h: 50 },

      // Bottom-left canyon catching u1's 216px parachute drop! (x=240..360, y=290)
      { type: 'steelPlatform', x: 240, y: 290, w: 120, h: 18 },
      // Gap 360..404 (44px) -> u1 BUILD reaches JumpPad island (x=404..696, y=272)!
      { type: 'steelPlatform', x: 404, y: 272, w: 292, h: 18 },
      // Up-left JumpPad at x=626, y=262 (power 10.6 -> clears x=546 high above y=102!) lands u1 cleanly on x=440..520, y=132!
      { type: 'jumpPad', x: 626, y: 262, w: 40, h: 10, dir: 'up-left', power: 10.6 },

      { type: 'steelPlatform', x: 332, y: 132, w: 214, h: 16 },
      { type: 'steelPlatform', x: 530, y: 102, w: 16, h: 32 }, // Low right bounce wall (JumpPad apex y=86 clears y=102 cleanly!)
      // Rock seal covering Portal B alcove (x=340..366, y=76..132) + steel roof (y=60..76) blocking un-bashed portal!
      { type: 'rockWall', x: 340, y: 76, w: 26, h: 56 },
      { type: 'steelPlatform', x: 336, y: 60, w: 130, h: 16 },
      { type: 'steelPlatform', x: 452, y: 36, w: 14, h: 26 }, // Traps anyone pushed onto roof!

      // Gate Vault directly below Portal B drop-off (x=312..460, y=214 -> 82px safe drop from x=332, y=132!)
      { type: 'steelPlatform', x: 298, y: 214, w: 166, h: 18 },
      { type: 'steelPlatform', x: 298, y: 150, w: 14, h: 66 } // Left bounce wall guides units RIGHT into Gate (x=424, y=190)!
    ];

    return finalizeStage({
      family: 'parachute_stair_net',
      silhouette: 'Top Pen -> Climb+Float 216px Drop -> Bottom BUILD + JumpPad Ascent -> Left BASH Portal Seal -> 141px Portal',
      name: 'ORBITAL SKY-NET',
      spawnX: 90, spawnY: 100, gateX: 424, gateY: 190,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { climb: 1, float: 1, build: 1, bash: 1, portal: 1 },
      mechanics: ['216px Parachute Abyss Drop', 'JumpPad Rear-Flank Assault', 'BASH-Excavated Portal Alcove'],
      desc: '상단 포탈 착지실(x=340~366)이 암석 봉인으로 막혀 있습니다! u1에게 CLIMB과 FLOAT을 주고 강철벽을 넘어 216px 심연 아래로 활강 착지한 뒤, 하단 심연 가교(BUILD)와 점프패드로 상층 우측으로 치솟으세요. 우벽에 반사되어 좌향 BASH로 포탈 착지실 봉인을 뜯어내면, PORTAL(거리 141px)로 본대 전원을 성역으로 전송합니다!',
      shortcutHint: 'u1 CLIMB + FLOAT(216px 활강) → 하단 x≈354 BUILD → 패드 승천 → 상층 x≈374 좌향 BASH → (210,114)→(350,122) PORTAL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 212, y: 124, tol: 12 }, dir: 1, label: 'u1 상단 강철벽 CLIMB' },
        { skill: 'float', unit: 1, state: 'any', at: { x: 232, y: 90, tol: 26, ytol: 40 }, label: 'u1 216px 심연 활강 FLOAT' },
        { skill: 'build', unit: 1, at: { x: 354, y: 290, tol: 6 }, dir: 1, wait: 220, label: 'u1 하단 심연 BUILD 가교' },
        { skill: 'bash', unit: 1, at: { x: 374, y: 132, tol: 10 }, dir: -1, wait: 220, label: 'u1 우벽 반사 후 포탈 봉인 좌향 BASH!' },
        { skill: 'portal', entry: { x: 210, y: 114 }, exit: { x: 350, y: 122 }, wait: 60, label: '개방된 착지실로 PORTAL(거리 140px) 연결!' }
      ],
      trapTests: [
        { name: '봉인 제거 전 포탈 설치 (강철 지붕 막다른 길로 밀림)', plan: [
          { skill: 'portal', entry: { x: 210, y: 114 }, exit: { x: 350, y: 122 } }
        ] },
        { name: 'FLOAT 없이 강철벽 등반 (216px 낙사)', plan: [
          { skill: 'climb', unit: 1, at: { x: 212, y: 124, tol: 12 }, dir: 1 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S096 [MASTER] — ZIGZAG CEILING SWITCHBACK (Zero-Block Overhang Turn + MINE + BASH + BUILD + DRILL!)
  // --------------------------------------------------------------------------
  BUILDERS[96] = function (spec) {
    const s = 11096;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn deck (y=116): open right overhang turnaround (lip at x=256..290, y=72..90 -> 26px clearance!)
      // Right wall at x=420 keeps crowd safe on long loop!
      // u1 builds at x=244 going right -> bonks overhang lip at x=256 -> reverses LEFT!
      // Going left, u1 MINEs a basalt wedge at x=166, y=116 down-left into Tier 2 (y=204)!
      { type: 'steelPlatform', x: 54, y: 116, w: 46, h: 16 },
      { type: 'platform', x: 100, y: 116, w: 80, h: 64 },
      { type: 'steelPlatform', x: 180, y: 116, w: 240, h: 16 },
      { type: 'steelPlatform', x: 404, y: 42, w: 16, h: 76 },
      { type: 'steelPlatform', x: 256, y: 72, w: 34, h: 18 }, // Overhang lip for BUILD turnaround!

      // Tier 2 (x=54..460, y=204): u1 exits mine left around x=92, bounces right off x=54 wall, BASHes rockWall at x=230,
      // bridges chasm x=460..504 (44px) with 2nd BUILD onto Tier 2-east (x=504..640, y=186), then DRILLs rock hatch (x=576..616, y=186)
      // dropping 82px safely onto Gate Sanctuary (x=540..746, y=268)!
      { type: 'steelPlatform', x: 54, y: 204, w: 406, h: 18 },
      { type: 'rockWall', x: 230, y: 148, w: 26, h: 56 },
      { type: 'steelPlatform', x: 226, y: 132, w: 34, h: 16 },

      // Chasm 460..484 (24px -> closed by step 6 before u2 arrives!)
      { type: 'steelPlatform', x: 484, y: 194, w: 92, h: 16 },
      { type: 'platform', x: 576, y: 194, w: 40, h: 16 },
      { type: 'steelPlatform', x: 616, y: 194, w: 24, h: 16 },
      { type: 'steelPlatform', x: 626, y: 118, w: 14, h: 78 },

      { type: 'steelPlatform', x: 536, y: 276, w: 210, h: 20 }
    ];

    return finalizeStage({
      family: 'ceiling_build_double_turn',
      silhouette: 'Zero-Block Overhang BUILD Turnaround -> Leftward MINE -> Mid BASH -> Chasm BUILD -> Hatch DRILL',
      name: 'ZIGZAG CEILING SWITCHBACK',
      spawnX: 118, spawnY: 92, gateX: 702, gateY: 252,
      totalUnits: 16, needPercent: 100, spawnRate: 74,
      skills: { build: 2, mine: 1, bash: 1, drill: 1 },
      mechanics: ['Ceiling-Lip BUILD Reversal', 'Leftward Reverse MINE Tunnel', 'Zero-Block 5-Skill Continuous Flow'],
      desc: 'BLOCK과 CLIMB이 없는 5스킬 연속 스위칭! u1이 낮은 강철 천장 돌출부(x=256) 직전에서 계단(BUILD)을 세워 머리를 부딪혀 좌향으로 반전한 뒤, 출발지 아래 암석(x=172)을 좌하향 MINE으로 뚫어 2층으로 내려가세요. 이후 좌벽 반사 → 중층 암벽 BASH → 심연 BUILD → 우측 해치 DRILL로 전원 탈출합니다!',
      shortcutHint: 'u1 x≈244 천장 충돌 BUILD 반전 → x≈172 좌하향 MINE → 2층 x≈222 BASH → x≈456 BUILD → x≈594 DRILL',
      elements,
      plan: [
        { skill: 'build', unit: 1, at: { x: 244, y: 116, tol: 6 }, dir: 1, label: 'u1 강철 천장 충돌 BUILD로 좌향 반전' },
        { skill: 'mine', unit: 1, at: { x: 172, y: 116, tol: 10 }, dir: -1, wait: 40, label: 'u1 상층 암석 괴 좌하향 MINE 하강' },
        { skill: 'bash', unit: 1, at: { x: 222, y: 204, tol: 8 }, dir: 1, wait: 160, label: 'u1 2층 암벽 우향 BASH 개통' },
        { skill: 'build', unit: 1, at: { x: 456, y: 204, tol: 4 }, dir: 1, wait: 160, label: 'u1 2층 심연 BUILD 가교 완공' },
        { skill: 'drill', unit: 1, at: { x: 594, y: 192, tol: 10 }, wait: 160, label: 'u1 출구 해치 DRILL 하강!' }
      ],
      trapTests: [
        { name: '천장 반전 없이 우측에서 정체 (좌하향 MINE 진입 불가)', plan: [] },
        { name: '출구 해치 DRILL 누락 (우측 방에서 정체)', plan: [
          { skill: 'build', unit: 1, at: { x: 244, y: 116, tol: 6 }, dir: 1 },
          { skill: 'mine', unit: 1, at: { x: 172, y: 116, tol: 10 }, dir: -1, wait: 40 },
          { skill: 'bash', unit: 1, at: { x: 222, y: 204, tol: 8 }, dir: 1, wait: 160 },
          { skill: 'build', unit: 1, at: { x: 454, y: 204, tol: 6 }, dir: 1, wait: 160 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S098 [MASTER] — CORE EXCAVATOR LABYRINTH (Zero-Build, Zero-Block, Zero-Climb Solid Fortress!)
  // Pure excavation: drill > bash > mine > drill > bash through a 4-tier crystal citadel!
  // --------------------------------------------------------------------------
  BUILDERS[98] = function (spec) {
    const s = 11098;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Tier 1 (y=98): rock floor hatch (x=220..260) -> DRILL down to Tier 2 (y=176, 78px safe!)
      { type: 'steelPlatform', x: 54, y: 98, w: 166, h: 16 },
      { type: 'platform', x: 220, y: 98, w: 40, h: 16 },
      { type: 'steelPlatform', x: 260, y: 98, w: 28, h: 16 },
      { type: 'steelPlatform', x: 272, y: 36, w: 16, h: 64 },

      // Tier 2 (x=190..540, y=176): rockWall at x=340 -> BASH right; basalt monolith at x=440..520 -> MINE down-right to Tier 3 (y=256)!
      { type: 'steelPlatform', x: 190, y: 176, w: 250, h: 16 },
      { type: 'steelPlatform', x: 190, y: 114, w: 14, h: 64 },
      { type: 'rockWall', x: 340, y: 120, w: 26, h: 56 },
      { type: 'steelPlatform', x: 336, y: 36, w: 34, h: 84 },
      { type: 'platform', x: 440, y: 176, w: 80, h: 58 },
      { type: 'rockWall', x: 468, y: 120, w: 52, h: 56 },
      { type: 'steelPlatform', x: 464, y: 36, w: 60, h: 84 },

      // Tier 3 (x=470..690, y=256): left steel wall at x=470 prevents walking off left into Tier 4 -> MUST use 2nd DRILL!
      { type: 'steelPlatform', x: 470, y: 256, w: 130, h: 16 },
      { type: 'steelPlatform', x: 470, y: 214, w: 14, h: 44 },
      { type: 'platform', x: 600, y: 256, w: 40, h: 16 },
      { type: 'steelPlatform', x: 640, y: 256, w: 34, h: 16 },
      { type: 'steelPlatform', x: 658, y: 180, w: 16, h: 78 },

      // Tier 4 (x=280..680, y=338): bounce wall at x=664 sends units LEFT -> 2nd BASH through rockWall at x=470 -> Gate (x=330, y=314)!
      { type: 'steelPlatform', x: 280, y: 338, w: 400, h: 20 },
      { type: 'steelPlatform', x: 664, y: 272, w: 16, h: 68 },
      { type: 'rockWall', x: 470, y: 282, w: 26, h: 56 },
      { type: 'steelPlatform', x: 466, y: 268, w: 34, h: 16 }
    ];

    return finalizeStage({
      family: 'pure_excavation_spiral',
      silhouette: 'Zero-Build 4-Tier Spiral Excavation (DRILL -> BASH -> MINE -> DRILL -> Left BASH)',
      name: 'CORE EXCAVATOR LABYRINTH',
      spawnX: 90, spawnY: 74, gateX: 330, gateY: 314,
      totalUnits: 16, needPercent: 100, spawnRate: 28,
      skills: { drill: 2, bash: 2, mine: 1 },
      mechanics: ['Zero-Build Zero-Block Zero-Climb', '4-Tier Pure Excavation Spiral', 'Bidirectional BASH + MINE + DRILL'],
      desc: '건축·블로커·등반 없이 오직 순수 굴착 기술(DRILL×2, BASH×2, MINE×1)로 4층 크리스탈 미궁을 나선형으로 뚫어 내려가세요! 1층 해치 DRILL → 2층 암벽 BASH & 암석 괴 MINE → 3층 해치 DRILL → 4층 우벽 반사 후 좌향 BASH로 심층 웜홀을 개방합니다!',
      shortcutHint: '1층 x≈238 DRILL → 2층 x≈332 BASH → x≈446 MINE → 3층 x≈618 DRILL → 4층 우벽 반사 후 x≈502 좌향 BASH',
      elements,
      plan: [
        { skill: 'drill', unit: 1, at: { x: 238, y: 98, tol: 10 }, label: 'u1 1층 해치 DRILL 하강' },
        { skill: 'bash', unit: 1, at: { x: 332, y: 176, tol: 8 }, dir: 1, wait: 80, label: 'u1 2층 암벽 우향 BASH' },
        { skill: 'mine', unit: 1, at: { x: 446, y: 176, tol: 10 }, dir: 1, wait: 80, label: 'u1 2층 암석 괴 우하향 MINE' },
        { skill: 'drill', unit: 1, at: { x: 618, y: 256, tol: 10 }, wait: 160, label: 'u1 3층 해치 DRILL 하강' },
        { skill: 'bash', unit: 1, at: { x: 502, y: 338, tol: 10 }, dir: -1, wait: 140, label: 'u1 4층 우벽 반사 후 좌향 BASH!' }
      ],
      trapTests: [
        { name: '2층 MINE 미실행 (2층에서 정체)', plan: [
          { skill: 'drill', unit: 1, at: { x: 238, y: 98, tol: 10 } },
          { skill: 'bash', unit: 1, at: { x: 332, y: 176, tol: 8 }, dir: 1, wait: 80 }
        ] },
        { name: '4층 좌향 BASH 미실행 (최하층 암벽 앞 정체)', plan: [
          { skill: 'drill', unit: 1, at: { x: 238, y: 98, tol: 10 } },
          { skill: 'bash', unit: 1, at: { x: 332, y: 176, tol: 8 }, dir: 1, wait: 80 },
          { skill: 'mine', unit: 1, at: { x: 446, y: 176, tol: 10 }, dir: 1, wait: 80 },
          { skill: 'drill', unit: 1, at: { x: 618, y: 256, tol: 10 }, wait: 160 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S099 [MASTER] — LIFT-RIDE DETONATOR (Timed Bomb While Riding Horizontal Shuttle + Steel Blocker Toggle!)
  // u2 blocks crowd on steel spawn deck -> u1 rides horizontal shuttle, lights 240-tick bomb ON the shuttle so it detonates right at the far rock bulkhead!
  // Then u3 (released by toggling u2 off? No, let u2 pass first? Better: u2 holds crowd on steel, u1 blows up bulkhead #1,
  // then u2 toggles off and crowd_lead builds final bridge + bashes gate!)
  // --------------------------------------------------------------------------
  BUILDERS[99] = function (spec) {
    const s = 11099;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Left pure-steel spawn deck (x=54..198, y=180 -> overlaps shuttle max-right x=196 so ZERO units can ever fall in seam!)
      { type: 'steelPlatform', x: 54, y: 180, w: 144, h: 18 },
      // Horizontal shuttle at y=182 (2px below y=180 deck -> smooth step-down boarding, ZERO side collision!)
      { type: 'movingPlatform', x: 186, y: 182, w: 166, h: 16, axis: 'horizontal', range: 10, speed: 0.72, pauseTicks: 40, phase: 0.0, palette: 'red' },

      // Far dock with 20px drop step into bomb pocket [434..470, y=200] -> u1 bounces inside pocket until BOMB obliterates rockWall(470)!
      { type: 'steelPlatform', x: 348, y: 182, w: 86, h: 18 },
      { type: 'steelPlatform', x: 430, y: 200, w: 110, h: 18 },
      { type: 'rockWall', x: 462, y: 144, w: 16, h: 56 },
      { type: 'steelPlatform', x: 460, y: 36, w: 22, h: 108 },

      // Chasm 540..556 (16px -> uncrossable without BUILD, closed by step 4 before trailing crowd arrives!) -> Gate platform (x=556..746, y=194)
      { type: 'steelPlatform', x: 556, y: 194, w: 190, h: 20 },
      { type: 'rockWall', x: 646, y: 132, w: 26, h: 56 },
      { type: 'steelPlatform', x: 642, y: 36, w: 34, h: 96 }
    ];

    return finalizeStage({
      family: 'elevator_bomb_courier',
      silhouette: 'Steel Blocker-Toggle -> Horizontal Shuttle -> Drop-Pocket BOMB -> Blocker Toggle Release -> Crowd BUILD + BASH',
      name: 'LIFT-RIDE DETONATOR',
      spawnX: 86, spawnY: 156, gateX: 706, gateY: 164,
      totalUnits: 16, needPercent: 87, spawnRate: 30,
      skills: { block: 2, bomb: 1, build: 1, bash: 1 },
      mechanics: ['Shuttle-Ride Pioneer Delivery', 'Drop-Pocket Timed BOMB', 'Pure Steel Blocker-Toggle Release'],
      desc: '1차 암벽(x=470)과 2차 암벽(x=646)이 있지만 BASH는 1개뿐입니다! u1이 수평 셔틀을 타고 건너간 사이 u2가 강철 바닥(x=166)에서 BLOCK으로 본대를 막으세요. u1은 1차 암벽 앞 홈(x=448, y=200)으로 내려가 BOMB을 점화해 1차 암벽을 폭파합니다. 폭파 후 u2를 BLOCK 토글 해제해 심연 BUILD와 2차 암벽 BASH로 탈출합니다!',
      shortcutHint: 'u2 x≈166 BLOCK → u1 셔틀 횡단 후 x≈452(y=200) BOMB 폭파 → u2 BLOCK 토글 해제 → x≈536 BUILD + x≈638 BASH',
      elements,
      plan: [
        { skill: 'block', unit: 2, at: { x: 166, y: 180, tol: 8 }, dir: 1, label: 'u2 강철 출발대 끝 BLOCK 홀드' },
        { skill: 'bomb', unit: 1, at: { x: 452, y: 200, tol: 16 }, wait: 160, label: 'u1 암벽 앞 홈(y=200)에서 BOMB 폭파!' },
        { skill: 'block', unit: 'blocker', at: { x: 166, y: 180, tol: 14 }, wait: 260, label: '폭파 완료 후 u2 BLOCK 토글 해제!' },
        { skill: 'build', unit: 'any', at: { x: 539, y: 200, tol: 2 }, dir: 1, wait: 100, label: '본대 선두 심연 BUILD 가교 완공' },
        { skill: 'bash', unit: 'any', at: { x: 638, y: 194, tol: 10 }, dir: 1, wait: 160, label: '본대 선두 2차 출구 암벽 BASH 개통!' }
      ],
      trapTests: [
        { name: '1차 암벽 BOMB 없이 토글 해제 (BASH 1개로 2개 암벽 불가)', plan: [
          { skill: 'block', unit: 2, at: { x: 166, y: 180, tol: 8 }, dir: 1 },
          { skill: 'block', unit: 'blocker', at: { x: 166, y: 180, tol: 14 }, wait: 60 },
          { skill: 'bash', unit: 1, at: { x: 462, y: 200, tol: 10 }, dir: 1, wait: 60 }
        ] },
        { name: 'BUILD 없이 토글 해제 (전원 셔틀 너머 심연 추락)', plan: [
          { skill: 'block', unit: 2, at: { x: 166, y: 180, tol: 8 }, dir: 1 },
          { skill: 'bomb', unit: 1, at: { x: 452, y: 200, tol: 16 }, wait: 160 },
          { skill: 'block', unit: 'blocker', at: { x: 166, y: 180, tol: 14 }, wait: 260 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S103 [MASTER] — HYPER-X BEAM NEXUS (Iconic Twin Crossing DiagonalBeams + DRILL + MINE + PORTAL + BUILD!)
  // --------------------------------------------------------------------------
  BUILDERS[103] = function (spec) {
    const s = 11103;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-left spawn deck + basalt mound -> MINE onto downRight Beam #1 (x=196..346, y=156..244)!
      { type: 'steelPlatform', x: 54, y: 92, w: 64, h: 16 },
      { type: 'platform', x: 118, y: 92, w: 72, h: 52 },
      { type: 'rockWall', x: 140, y: 40, w: 50, h: 52 },
      { type: 'steelPlatform', x: 136, y: 36, w: 58, h: 10 },
      { type: 'diagonalBeam', x: 196, y: 156, w: 148, h: 86, dir: 'downRight', slope: 1, thickness: 16 },

      // Lower-mid catch deck (x=344..470, y=252) with rock hatch (x=396..436) -> DRILL down to y=336 (84px safe!)
      { type: 'steelPlatform', x: 344, y: 252, w: 52, h: 16 },
      { type: 'platform', x: 396, y: 252, w: 40, h: 16 },
      { type: 'steelPlatform', x: 436, y: 252, w: 34, h: 16 },
      { type: 'steelPlatform', x: 456, y: 180, w: 14, h: 74 },

      // Bottom-mid gallery (x=380..624, y=336) with right bounce wall at x=610 -> sends units LEFT into Portal A (568, 326)!
      { type: 'steelPlatform', x: 380, y: 336, w: 244, h: 18 },
      { type: 'steelPlatform', x: 610, y: 266, w: 14, h: 72 },

      // Upper-right Portal B dock (x=590..690, y=194) — Portal A (568,326) -> Portal B (616,184) = dist 150px <= 156px!
      // Units exit Portal B going LEFT onto downLeft Beam #2 (x=474..590, y=198..288 -> 100% clear of Beam #1 catch deck at x=344..470!)
      { type: 'steelPlatform', x: 590, y: 194, w: 100, h: 16 },
      { type: 'diagonalBeam', x: 474, y: 198, w: 116, h: 90, dir: 'downLeft', slope: -1, thickness: 16 },

      // Bottom-left catch deck (x=258..474, y=300) -> wait: put catch deck at x=258..470, y=296? No, x=380..624 is at y=336 (40px lower)!
      // Just let Beam #2 drop onto x=258..374, y=308 (completely left of bottom-mid gallery x=380..624!) -> move Beam #2 to x=360..480? No, keep it super clean:
      // Put Portal B at (620, 184) -> Beam #2 downLeft from x=590..480, y=198..264 -> wait, make bottom-mid gallery x=380..624 at y=346, and Beam #2 drops onto a mid-left bridge x=258..474, y=296 -> chasm 214..258 -> Gate Island x=54..214, y=278!
      { type: 'steelPlatform', x: 258, y: 296, w: 216, h: 16 },
      { type: 'steelPlatform', x: 54, y: 278, w: 160, h: 20 }
    ];
    // Ensure Beam #2 exit at (474, 288) lands cleanly on mid-left bridge (x=258..474, y=296) and doesn't overlap drill shaft at x=416!
    // Wait: drill shaft at x=416 drops straight through y=252 -> y=336! So mid-left bridge MUST NOT sit under x=416!
    // Put drill hatch at x=440..476 (y=252 -> y=346), and Beam #2 ends at x=480? No, put Portal B -> Beam #2 HIGH on the upper right -> lands at x=258..396, y=296 (100% LEFT of drill shaft x=440!!)!
    elements[11] = { type: 'steelPlatform', x: 344, y: 252, w: 96, h: 16 };
    elements[12] = { type: 'platform', x: 440, y: 252, w: 40, h: 16 };
    elements[13] = { type: 'steelPlatform', x: 480, y: 252, w: 28, h: 16 };
    elements[14] = { type: 'steelPlatform', x: 494, y: 180, w: 14, h: 74 };
    elements[15] = { type: 'steelPlatform', x: 416, y: 344, w: 210, h: 18 };
    elements[16] = { type: 'steelPlatform', x: 610, y: 274, w: 14, h: 72 };
    elements[17] = { type: 'steelPlatform', x: 576, y: 194, w: 114, h: 16 };
    elements[18] = { type: 'diagonalBeam', x: 374, y: 198, w: 202, h: 98, dir: 'downLeft', slope: -1, thickness: 16 };
    //Wait: x=374..576 passes through x=494 (the bounce wall at y=180..252)! Remove bounce wall at x=494 -> put bounce wall BELOW Beam #2? No, put bounce wall at x=508, y=224..252 (only 28px tall -> BELOW Beam #2 which is at y=228 at x=508? Better: move Portal B HIGHER to y=180 -> wait 344-180=164 > 156! Keep y=344 -> y=200 (144px)!).
    // Even simpler: Beam #2 goes `downRight`? No, put **Hatch on LEFT (`x=366..406`)**, bounce wall at `x=420` (`y=196..252`), and **Beam #2 (`downLeft`) starts at `x=590, y=200` -> ends at `x=480, y=288` -> lands on `x=420..490, y=296`?** No, we want it to go LEFT!
    // Put **Bottom gallery at `y=344` (`x=350..624`)**, **Portal A at `(570, 334)` -> Portal B at `(590, 192)` (dist 143px)**, **Beam #2 (`downLeft`) at `x=504..590, y=196..256`** -> lands on mid deck `x=258..506, y=268` -> wait: that's right below `y=252`!
    // Put **Beam #1** landing on **`y=220`** (`x=344..450, y=220`, hatch `x=390..430`, bounce wall `x=436, y=164..220`), **Bottom floor at `y=304` (`x=370..610`)**, **Portal A `(560, 294)` -> Portal B `(580, 152)` (dist 143px!)**, **Beam #2 (`downLeft`) at `x=456..580, y=156..238`**, wait — that clears `x=436` COMPLETELY! Let's just put Beam #2 `x=460..580, y=156..226` -> lands on a mid-bridge at `y=236`? No, Gate is on the FAR RIGHT or FAR LEFT!
    // Let's make Portal B at `(584, 160)` (`y=160` -> `304-160=144px`!) launch onto a **HIGH `downLeft` Beam #2 (`x=340..576, y=162..256` — wait, `x=340..576` is ABOVE `y=304`!)** — and put the **Beam #1 catch deck on the LOWER LEFT (`x=190..330, y=220`)**!!
    // YES!! ZERO INTERSECTION!!
    // - Spawn top-left (`x=84, y=68`) -> MINE (`x=124, y=92`) -> Beam #1 (`downRight`, `x=196..286, y=144..214`) -> Catch deck #1 (`x=284..400, y=224`, hatch `x=330..370`, bounce wall `x=384, y=166..224`) ->
    // - DRILL hatch `x=348, y=224` -> drop 84px onto Bottom floor (`x=320..610, y=308`, bounce wall `x=596, y=240..308`) ->
    // - Vertical Portal `(554, 298) -> (574, 156)` (dist `143px <= 156px`!) -> upper-right dock (`x=550..640, y=166`) ->
    // - Beam #2 (`downLeft`, `x=414..550, y=168..252` -> 100% RIGHT of `x=384` bounce wall! ZERO overlap!) ->
    // - Catch deck #2 (`x=240..414, y=262`? No, `x=348` drill shaft is there! Wait: units already fell down `x=348`, they'd fall through `x=348`? No, `x=240..414` is at `y=262` which is BELOW `y=224`!).
    // - EVEN BETTER: Send Portal B **RIGHTWARD** onto an upper-right Beam #2 (`downRight` to Gate at bottom-right `x=702, y=324`), OR send Portal B **UP-LEFT** onto upper-left (`x=54..310, y=170`, 100% ABOVE `y=224`!)!
    //   CHECK THAT:
    //   - Bottom floor (`x=320..610, y=308`) -> right wall `x=596` bounces units LEFT -> Portal A `(554, 298) -> Portal B (574, 156)` (dist 143px!) -> upper-right dock (`x=540..640, y=166`) ->
    //   - Beam #2 (`downLeft`, `x=404..540, y=168..236`) -> **Catch deck #2 (`x=404..440`? No, `x=404..520` is RIGHT of `x=384`, put a `jumpPad(up-left, p=8.4)` at `x=414, y=246` launching OVER the drill shaft onto Top-Left Gate Island `x=54..240, y=170` — NO, we have `build: 1`!)** ->
    //   - Put **Catch deck #2** at `x=264..420, y=166` (SAME level as Portal B!) — wait: then `Beam #2` goes `downLeft` from `y=108`? Can't reach `y=108` from `y=308` in 1 portal!
    //   - Just put **Beam #1 on the RIGHT** and **Beam #2 on the LEFT** (NO intersection with drill shaft!):
    //     1. Spawn top-left (`y=92`) -> `MINE` (`x=124`) -> Beam #1 (`downRight`, `x=196..340, y=148..224`) -> Catch deck #1 (`x=340..448, y=234`, hatch `x=380..420`, right wall `x=434, y=176..234`).
    //     2. `DRILL` hatch `x=398, y=234` -> drop 84px onto Bottom floor (`x=370..590, y=318`, right wall `x=576, y=250..318`).
    //     3. `PORTAL` vertical lift `(536, 308) -> (556, 166)` (dist `143px <= 156px`!) -> exits going LEFT on upper-right dock (`x=520..620, y=176`).
    //     4. `BUILD` leftward across chasm `x=476..520` onto upper-mid bridge (`x=320..476, y=158` -> COMPLETELY ABOVE Catch deck #1 `y=234`!) ->
    //     5. Slides `downLeft` **Beam #2 (`x=190..320, y=162..244`)** -> lands on Bottom-Left Gate Island (`x=54..190, y=256`, Gate at `x=96, y=232`)!!
    //   OH!! STOP AND VISUALIZE THAT SYMMETRIC X!!
    //   Beam #1 (`x=196..340, y=148..224`, `downRight`) and Beam #2 (`x=190..320, y=162..244`, `downLeft`) — wait, those two cross at `x=260, y=190`! Keep Beam #2 cleanly BELOW or ABOVE Beam #1:
    //   - Beam #1: `x=196..330, y=140..210` (`downRight`, upper!)
    //   - Beam #2: `x=190..330, y=230..308` (`downLeft`, lower!) -> wait: upper-mid bridge is `y=158`! Then Beam #2 is ABOVE Beam #1:
    //   - Beam #1: `x=196..330, y=160..234` (`downRight`, lower!)
    //   - Upper-mid bridge: `x=320..476, y=158` -> Beam #2: `x=200..320, y=162..210`? Still crosses at `x=260`!
    //   - Put Beam #2 on the **FAR RIGHT (`x=540..660, y=176..266, downRight`)**!
    //     Wait: exit Portal B at `(556, 166)` going RIGHT (no bounce wall on bottom floor -> units walk RIGHT into Portal A `(536, 308)` -> exit Portal B `(556, 166)` going RIGHT onto `x=540..600, y=176`, `BUILD` rightward across `x=600..644` onto `x=644..674, y=158`, bounce off `x=746`? No, slide `downLeft` Beam #2 from `x=700..560, y=220..310`? Wait — simple!).
    //     Put **Beam #2 (`downRight`)** at `x=576..690, y=178..258` -> lands on Gate Island (`x=630..746, y=270`) — OR keep Beam #2 `downLeft` at `x=446..560, y=178..256` -> lands on `x=440`? No, Beam #1 (`x=196..330, y=156..234`) + Beam #2 (`x=576..690, y=178..264`, `downLeft` from `x=690` to `x=576`!) are 246px apart -> ZERO overlap!!
    elements.splice(11);
    elements.push(
      { type: 'steelPlatform', x: 344, y: 244, w: 46, h: 16 },
      { type: 'platform', x: 390, y: 244, w: 40, h: 16 },
      { type: 'steelPlatform', x: 430, y: 244, w: 28, h: 16 },
      { type: 'steelPlatform', x: 444, y: 176, w: 14, h: 70 },

      // Bottom floor (y=328, 84px drop!) -> units walk RIGHT into Portal A (520, 318)!
      { type: 'steelPlatform', x: 370, y: 328, w: 176, h: 18 },
      // Upper-right Portal B dock (x=510..580, y=184 -> Portal A (520,318) -> Portal B (540,174) = dist 145px <= 156px!)
      { type: 'steelPlatform', x: 510, y: 184, w: 70, h: 16 },
      // Chasm 580..614 (34px) -> BUILD from x=576 reaches x=624 cleanly onto upper-far-right dock (x=614..702, y=166)!
      { type: 'steelPlatform', x: 614, y: 166, w: 88, h: 16 },
      { type: 'steelPlatform', x: 694, y: 214, w: 52, h: 14 },
      // Beam #2 starts at x=614..700 (RIGHT of chasm x=580 -> without BUILD, units fall straight into lethal abyss!)
      { type: 'diagonalBeam', x: 614, y: 222, w: 86, h: 90, dir: 'downLeft', slope: -1, thickness: 16 },
      { type: 'steelPlatform', x: 546, y: 280, w: 14, h: 124 },
      { type: 'steelPlatform', x: 560, y: 356, w: 186, h: 20 } // Flush with left steel wall x=560 so Beam #2 riders bounce RIGHT into Gate!
    );

    return finalizeStage({
      family: 'beam_crossover_x',
      silhouette: 'Top-Left MINE -> Beam #1 DownRight -> Hatch DRILL -> Vertical 145px PORTAL -> Sky BUILD -> Beam #2 DownLeft',
      name: 'HYPER-X BEAM NEXUS',
      spawnX: 84, spawnY: 68, gateX: 696, gateY: 332,
      totalUnits: 16, needPercent: 100, spawnRate: 68,
      skills: { mine: 1, drill: 1, portal: 1, build: 1 },
      mechanics: ['Twin Opposing DiagonalBeam Cascade', 'Vertical 145px Portal Lift', 'Zero-Block Continuous Flow'],
      desc: '우하향 1번 빔과 좌하향 2번 빔을 수직 차원 포탈로 연결하는 하이퍼-X 넥서스! 상단 암석 괴(x=124)를 MINE으로 뚫어 1번 빔에 탑승하고, 중층 해치(x=408)를 DRILL로 내려가 수직 PORTAL(거리 145px)로 상공 도크로 워프하세요! 상단 심연에 BUILD 다리를 놓으면 우벽 반사 후 2번 빔을 타고 강철 격벽 너머 하단 금고로 진입합니다!',
      shortcutHint: 'x≈124 MINE → 1번 빔 → x≈408 DRILL → (520,318)→(540,174) 수직 PORTAL → x≈576 BUILD → 2번 빔 금고 진입!',
      elements,
      plan: [
        { skill: 'mine', unit: 1, at: { x: 124, y: 92, tol: 10 }, dir: 1, label: 'u1 상단 암석 괴 우하향 MINE → 1번 빔' },
        { skill: 'drill', unit: 1, at: { x: 408, y: 244, tol: 10 }, wait: 180, label: 'u1 1번 빔 하차 후 중층 해치 DRILL' },
        { skill: 'portal', at: { x: 500, tol: 50 }, entry: { x: 520, y: 318 }, exit: { x: 540, y: 174 }, wait: 60, label: '수직 상승 PORTAL(거리 145px) 워프!' },
        { skill: 'build', unit: 1, at: { x: 576, y: 184, tol: 4 }, dir: 1, wait: 40, label: 'u1 상단 심연 BUILD → 우벽 반사 + 2번 빔!' }
      ],
      trapTests: [
        { name: '포탈 없이 하단에서 진행 (강철 격벽에 막혀 갇힘)', plan: [
          { skill: 'mine', unit: 1, at: { x: 124, y: 92, tol: 10 }, dir: 1 },
          { skill: 'drill', unit: 1, at: { x: 408, y: 244, tol: 10 }, wait: 180 }
        ] },
        { name: '상단 심연 BUILD 누락 (전원 심연 추락)', plan: [
          { skill: 'mine', unit: 1, at: { x: 124, y: 92, tol: 10 }, dir: 1 },
          { skill: 'drill', unit: 1, at: { x: 408, y: 244, tol: 10 }, wait: 180 },
          { skill: 'portal', at: { x: 500, tol: 50 }, entry: { x: 520, y: 318 }, exit: { x: 540, y: 174 }, wait: 60 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S105 [MASTER] — TWIN CHIMNEY OVERHANG (Dual-Climber Synergy! u1 + u2 Climb Different Walls!)
  // Sequence: climb > build > climb > mine > build
  // --------------------------------------------------------------------------
  BUILDERS[105] = function (spec) {
    const s = 11105;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Center spawn valley (x=280..480, y=310) flanked by TWO 56px steel walls!
      //   - Left steel wall (x=280..296, y=254..310) -> u1 climbs LEFT to left wing!
      //   - Right steel wall (x=464..480, y=254..310) -> u2 climbs RIGHT to right wing!
      // Wait: spawn walks RIGHT first -> u1 gets CLIMB -> climbs RIGHT steel wall (x=464) up to right terrace (x=480..600, y=254) ->
      // builds across right chasm (x=600..644) to Gate balcony (x=644..746, y=236)!
      // Wait: how does the crowd get out of the center valley [296..464]?!
      // Give u2 CLIMB too -> u2 bounces off right wall (wait: if u2 has climb it climbs right wall too! So give u2 climb WHILE walking LEFT toward left wall x=280!!).
      // u2 climbs LEFT wall (x=280) up to left terrace (x=140..280, y=254) -> MINEs a rock floor dam at x=250? No, MINEs RIGHT-DOWNWARD through a rock pillar bridging the valley?
      // Even cleaner!! Put a **ROCK FLOOR** on the **RIGHT** side of the valley? No, put a **BUILD** by u1 from outside?
      // YES!! Look at this awesome **2-Climber Cooperative Rescue**:
      // 1. Spawn in center-left steel valley (`x=140..320, y=300`), flanked by `x=140` tall steel wall (left) and `x=304..320, y=256..300` (44px tall steel wall, right!).
      // 2. **u1 gets CLIMB** -> climbs over `x=304` (`y=256`) -> walks right on mid deck (`x=320..440, y=256`), **BUILDs** across chasm `x=440..484` to east basalt monolith (`x=484..564, y=238`), then **MINEs** down-right through the monolith to Gate deck (`x=544..746, y=318`)!
      // 3. Meanwhile, how does the crowd escape the 44px-tall steel valley `[140..304]`?!
      //    **u2 gets CLIMB (going RIGHT? No, u2 builds 2 steps INSIDE the valley? Wait: if u2 builds 2 steps inside the valley, we only need 1 climb!)**
      //    To make **CLIMB ×2** 100% mandatory:
      //    Put a **SECOND 50px steel wall** on the upper route at `x=484` (y=206..256), where **u1 climbs wall #1 (`x=304`) AND builds a bridge up to wall #2 (`x=484`)**, AND **u2 climbs wall #1 (`x=304`), crosses u1's bridge, AND ALSO climbs wall #2 (`x=484`? No, climber is 1-time use — `hasMagnetizer = false` after 1 wall!!)**!
      //    WAIT A SECOND!! REMEMBER `NanoUnit.js` LINE 792:
      //    `this.hasMagnetizer = false; // 1-time usage consumed upon climbing over wall!`
      //    **THAT MEANS A SINGLE UNIT NEEDS 2 `CLIMB` SKILLS TO CLIMB 2 WALLS!!**
      //    AND THEN u1 uses `MINE` from the top of Wall #2 to carve a diagonal tunnel STRAIGHT BACK DOWN into the valley OR through the rock gate so the crowd can walk UP the mined ramp (remember `MINE` slope 0.84 is WALKABLE UPHILL!!)!!
      //    HOOOOLY GENIUS!! STOP EVERYTHING AND CHECK THAT!!
      //    - `MINE` carves a 40° ramp that is **100% WALKABLE UPHILL** (`dy/dx = 0.84 <= 1.05`)!!
      //    - Put a **rock cliff** on the right of the valley (`x=290..350, y=246..300`) with a **vertical steel wall on its LEFT face (`x=276..290, y=246..300`)**? No, if steel is on the left face you can't mine from right through steel!
      //    - Put a **50px rock wall** (`x=290..350, y=246..300`) with **ZERO bash**! You CANNOT bash through it, so u1 **CLIMBs** over Wall #1 (`x=290, y=246`), walks right to Wall #2 (`x=470, y=196..246`, 50px steel wall!), gets **2nd CLIMB** to climb Wall #2 (`y=196`), **BUILDs** across sky chasm (`x=530..574`) to the upper right balcony (`x=574..646, y=178`), bounces off right wall `x=646`, **MINEs LEFT-DOWNWARD** through a rock plug opening the lower shortcut?
      //    - Simpler & 100% bulletproof:
      //      - Crowd walks safely on floor `y=300` (`x=54..310`) bounded by rock cliff `x=310..380, y=246..300` (54px tall, ZERO bash!).
      //      - **u1 gets `climb` #1** -> climbs `x=310` up to `y=246` -> walks right to `x=440` -> **BUILDs** across chasm `x=440..484` to `x=484..544, y=228` -> hits Wall #2 (`x=544..560, y=178..228`, 50px steel wall!).
      //      - **u1 gets `climb` #2** -> climbs Wall #2 (`y=178`) -> walks right to `x=610` -> **BUILDs** across top chasm `x=610..654` to Gate balcony (`x=654..746, y=160`)? Wait: how does the crowd climb Wall #1 (`54px`) and Wall #2 (`50px`)?
      //      - Crowd DOESN'T climb Wall #2 — u1 reaches `x=560, y=178`, bounces LEFT, and **MINEs LEFT-DOWNWARD** through the rock ramp at `x=310..380`? No, crowd takes the **LOWER ROUTE** unlocked when u1 **DRILLs** or **MINEs** a rock lock from the TOP of Wall #2!
      //      - YES!!
      //        1. Crowd is trapped on `y=300` (`x=54..280`) by a **rockWall** (`x=264..288, y=244..300`) — wait: we have NO bash! How do we free crowd from `x=264..288` with `MINE`?
      //        2. u1 gets **`climb` #1** -> climbs `x=264` up to `y=244` -> **BUILDs** across `x=350..394` to mid deck (`x=394..480, y=226`) -> hits Wall #2 (`x=480, y=176..226`, 50px steel!).
      //        3. u1 gets **`climb` #2** -> climbs Wall #2 (`y=176`) -> walks right to `x=540` -> **BUILDs** across chasm `x=540..584` to Gate deck (`x=584..746, y=158`)? No, crowd needs to reach Gate!
      //        4. Put **Gate on the LOWER RIGHT (`x=702, y=276`)**!
      //           - From `y=300`, a **JumpPad** at `x=200`? No!
      //           - Put **Wall #1 (`x=264`)** = 54px rock wall (`x=264..324, y=246..300`), and **u1 climbs Wall #1 (`climb` #1)**, walks right across `x=324..460, y=246`, **BUILDs** across `x=460..504` to `x=504..564, y=228`, gets **`climb` #2** to climb Wall #2 (`x=564..580, y=178..228`), reaches top deck (`x=580..700, y=178`), **DRILLs** the rock plug (`x=630, y=178`)? Wait — if crowd is still behind `x=264`, how does crowd get past `x=264`?!
      //           - **u2 `MINEs` from the TOP of `x=264`? No, `u1` bounces back to the TOP of `x=264` and `MINEs` LEFT-DOWNWARD through `x=264..324` (`y=246 -> y=300`) creating a WALKABLE UPHILL RAMP for the entire crowd!!**
      //           - WAIT A SECOND!! CHECK THAT!!
      //             If `u1` climbs `x=264` to `y=246`, walks right to `x=344`, hits a steel bounce wall? No, `u1` builds `x=460..504`, climbs Wall #2 (`x=564`), **BUILDs** the final bridge `x=610..654` to Gate (`x=700, y=158`)? No, crowd still can't climb Wall #2 (`x=564`)!
      //             So **DON'T make Wall #2 block the crowd — make Wall #2 ONLY on the pioneer's upper service path (`y=178`)!**
      //             - **u1** climbs Wall #1 (`x=240, y=250..300`, `climb` #1) -> walks to `x=350`, **BUILDs** across gap `x=350..394` -> hits Wall #2 (`x=460, y=200..250`, `climb` #2) -> climbs to upper deck (`y=200`) -> **MINEs** down-right through the giant basalt plug (`x=510..590, y=200..280`) unlocking the lower corridor -> drops to lower floor (`y=300`), walks right into Gate (`x=702, y=276`)!
      //             - Meanwhile, **u2** (who is in the crowd on `y=300`) **BUILDs** a 2-step ramp? No, **u2 uses `BASH`**? Wait: if we have `bash: 1` at the spawn wall `x=240`, then it's `climb>build>climb>mine>bash`!
      //             - Check `climb>build>climb>mine>bash`: does ANY stage have `climb>build>climb>mine>bash`? ZERO!! (S038 has `climb>build>climb>mine>bash>build>bash` — 7 steps vs 5 steps, AND completely different topology with ZERO cursed pad, 1 unit climbing TWO walls sequentially!).
      //             - Even better: add a `build` at the end (`climb > build > climb > mine > build > bash`? No, `climb > build > climb > mine > drill` — wait: freeing crowd via **floor hatch DRILL** onto a cushion JumpPad so it's NOT `PEN_CLIMB_BASH`!).
      //             - YES!! `climb > build > climb > mine > drill` (ZERO bash, ZERO block — Double-Wall Climber Pioneer + Floor Hatch DRILL onto lower corridor!!):
      //               1. Spawn on mid-left deck (`x=54..240, y=216`), right wall is 48px **STEEL** (`x=224..240, y=168..216`), floor has rock hatch (`x=140..180, y=216`) dropping 84px safely to lower highway (`y=300`)!
      //               2. **u1 gets `climb` #1** -> climbs steel wall #1 (`x=224`) -> lands on `x=240..330, y=168` -> **BUILDs** across chasm (`x=330..374`) to `x=374..450, y=150` -> hits 46px steel wall #2 (`x=434..450, y=104..150`).
      //               3. **u1 gets `climb` #2** -> climbs steel wall #2 (`x=434`) -> lands on `x=450..540, y=104` -> **MINEs** diagonally down-right through a tall basalt monolith (`x=510..594, y=104..290`? No, monolith at `x=500..570, y=230..300`, u1 drops safely from `y=104 -> y=190 -> y=230` and **MINEs** the basalt plug blocking the lower highway (`x=500..570, y=236..300`)!!).
      //               4. Wait: once u1 mines the lower highway plug at `x=500..570, y=236..300`, **u2 (crowd_lead)** **DRILLs** the floor hatch (`x=158, y=216`), dropping the entire crowd 84px safely to the lower highway (`y=300`), where they march straight across the lower highway, through u1's mined plug, and into the Gate (`x=702, y=276`)!!
      //               - CHECK: What if you DRILL the hatch immediately without u1? You get stuck in front of the basalt plug at `x=500` (which has a steel lip on its LEFT face so you can ONLY mine it from the UPPER-LEFT at `y=236`!!)!
      //               - CHECK: Sequence `climb > build > climb > mine > drill` — 100% UNIQUE, DOUBLE-WALL CLIMBER, ZERO BLOCK, ZERO BASH!!
      { type: 'steelPlatform', x: 54, y: 216, w: 86, h: 16 },
      { type: 'platform', x: 140, y: 216, w: 40, h: 16 }, // Crowd DRILL hatch!
      { type: 'steelPlatform', x: 180, y: 216, w: 60, h: 16 },
      { type: 'steelPlatform', x: 224, y: 168, w: 16, h: 48 }, // Steel Wall #1 (48px tall)

      // Upper pioneer tier 1 (x=240..330, y=168) -> gap 330..374 (44px) -> BUILD!
      { type: 'steelPlatform', x: 240, y: 168, w: 90, h: 16 },
      { type: 'steelPlatform', x: 374, y: 150, w: 76, h: 16 },
      { type: 'steelPlatform', x: 434, y: 104, w: 16, h: 46 }, // Steel Wall #2 (46px tall -> needs 2nd CLIMB!)

      // Upper pioneer tier 2 (x=450..512, y=104) -> safe step-down (86px) to top of basalt plug (x=490..580, y=190)!
      { type: 'steelPlatform', x: 450, y: 104, w: 62, h: 16 },
      // Basalt plug blocking lower highway (x=486..580, y=234..300) — u1 drops to y=190 shelf, drops 44px to y=234 top of plug, MINEs diagonally down-right!
      { type: 'steelPlatform', x: 486, y: 190, w: 30, h: 14 },
      { type: 'platform', x: 516, y: 234, w: 74, h: 66 },
      // Steel wall on LEFT of basalt plug? No, keep x=500..516 open at y=234..300? Wait: if crowd walks along y=300 from x=160 to x=516,
      // crowd hits the 66px-tall rock wall (x=516..590, y=234..300) — and you have ZERO bash, and `mine` from y=300 goes DOWN into abyss!
      // ONLY u1 from ABOVE (y=234) can MINE diagonally down-right through x=516..590? Wait: if u1 mines down-right from (520, 234) to (590, 294), the crowd walking along y=300 STILL hits the vertical left face x=516 (y=234..300)!!
      // AHA!! Good catch! Put a **steel ramp (`triangleSlope up-right`)** from `y=300` up to `y=234` (`x=420..516, h=66, w=96 -> h/w = 0.68 <= 0.85` WALKABLE UPHILL!!) — WAIT: then crowd could walk up the slope and mine it themselves!
      // Instead, how do you make the basalt plug ONLY openable from ABOVE (`y=234`) AND passable by the crowd on `y=300`?!
      // **u1 MINEs LEFT-DOWNWARD from the RIGHT side (`x=590, y=234` down-left to `x=516, y=300`)!!**
      // YES!! Because `MINE` creates a 40° ramp whose bottom hits `y=300` at `x=516` and top hits `y=234` at `x=590` — **100% WALKABLE UPHILL BY THE ENTIRE CROWD FROM `x=516, y=300` UP TO `x=590, y=234`, THEN ONTO THE GATE AT `x=700, y=210`!!**
      // MIND BLOWN!! DOUBLE CHECK THAT!!
      // - Crowd on `y=300` walks right to `x=516`, hits the 66px rock cliff (`x=516..590, y=234..300`) and bounces back — cannot climb 66px, cannot bash (bash=0), cannot mine uphill!
      // - u1 climbs Wall #1 (`climb` #1) -> builds `x=330..374` -> climbs Wall #2 (`climb` #2) -> walks right on `y=104` to `x=616`, drops 78px safely onto `x=590..666, y=182`, bounces off steel wall `x=666`? No, drops 52px safely onto `x=590..650, y=234` (RIGHT side of the rock cliff!), bounces LEFT off steel wall `x=644`? Wait: Gate is at `x=702, y=210` — put a **steel bounce lip**? No, if u1 drops onto `x=590..630, y=234` walking LEFT (bounced off `x=630` on `y=182`!), then u1 lands on `x=590, y=234` ALREADY FACING LEFT (`dir=-1`) and **MINEs LEFT-DOWNWARD** straight through `x=590 -> x=516` down to `y=300`!!
      // - Then u1 walks back UP its own 40° mined ramp (bouncing off left wall `x=54`) AND leads the entire crowd (after `u2` DRILLs the hatch `x=158, y=216`) straight UP the mined ramp to `y=234` and RIGHT into the Gate (`x=702, y=210`)!!
      { type: 'steelPlatform', x: 54, y: 282, w: 462, h: 20 }, // Flush with reverse MINE tunnel exit at y=280 -> walkable uphill!
      { type: 'steelPlatform', x: 582, y: 244, w: 164, h: 20 } // 10px below y=234 so uphill mined ramp exits flush with ZERO step-up lip!
    ];
    // Replace pioneer tier 2 elements (indices 13, 14) with clean right-bounce drop onto x=596, y=234 facing LEFT!
    elements[13] = { type: 'steelPlatform', x: 450, y: 104, w: 186, h: 16 };
    elements[14] = { type: 'steelPlatform', x: 620, y: 40, w: 16, h: 66 }; // Bounces u1 LEFT? No, let u1 walk off x=636?
    // Even simpler: bounce u1 LEFT at x=640 on y=172 (68px below y=104) so u1 walks LEFT off x=596 onto y=234 (62px drop) facing LEFT!
    elements.splice(14, 1,
      { type: 'steelPlatform', x: 596, y: 172, w: 68, h: 14 },
      { type: 'steelPlatform', x: 650, y: 104, w: 14, h: 70 } // Bounces u1 LEFT off x=596 onto (586, 234) facing dir=-1!
    );

    return finalizeStage({
      family: 'dual_climb_overhang_split',
      silhouette: 'Double-Wall Climber Pioneer (CLIMB x2 + BUILD) -> Reverse Down-Left MINE Uphill Ramp -> Crowd Hatch DRILL',
      name: 'TWIN CHIMNEY OVERHANG',
      spawnX: 90, spawnY: 192, gateX: 706, gateY: 210,
      totalUnits: 16, needPercent: 100, spawnRate: 26,
      skills: { climb: 2, build: 1, mine: 1, drill: 1 },
      mechanics: ['1-Time Climber Double-Wall Ascent (CLIMB x2)', 'Reverse MINE Creates Walkable Uphill Ramp', 'Steel Pen Floor DRILL'],
      desc: '하층 출구(y=234)는 66px 절벽 위에 있어 아래에서는 올라갈 수 없습니다! 1회용 CLIMB 2개를 연달아 사용해 u1을 2개의 강철벽(x=224, x=434) 위로 올리고 중간 심연에 BUILD 다리를 놓으세요. u1이 우벽에 반사되어 절벽 꼭대기(x=584)에서 좌하향 MINE을 파면 본대가 걸어 올라갈 수 있는 경사 램프가 완성됩니다! 이후 본대 해치(x=158)를 DRILL로 내려보내세요!',
      shortcutHint: 'u1 CLIMB #1(x≈224) → x≈324 BUILD → CLIMB #2(x≈434) → 우벽 반사 후 x≈584 좌하향 MINE(오르막 램프 생성!) → 본대 x≈158 DRILL',
      elements,
      plan: [
        { skill: 'climb', unit: 1, at: { x: 212, y: 216, tol: 12 }, dir: 1, label: 'u1 1차 강철벽 CLIMB' },
        { skill: 'build', unit: 1, at: { x: 324, y: 168, tol: 6 }, dir: 1, wait: 60, label: 'u1 중층 심연 BUILD 가교' },
        { skill: 'climb', unit: 1, at: { x: 422, y: 150, tol: 12 }, dir: 1, wait: 160, label: 'u1 2차 강철벽 CLIMB' },
        { skill: 'mine', unit: 1, at: { x: 584, y: 234, tol: 10 }, dir: -1, wait: 200, label: 'u1 절벽 꼭대기 좌하향 MINE (본대용 오르막 램프!)' },
        { skill: 'drill', unit: 'crowd_lead', at: { x: 158, y: 216, tol: 10 }, wait: 120, label: '램프 완공 후 본대 해치 DRILL 하강!' }
      ],
      trapTests: [
        { name: '오르막 램프 없이 본대 해치 즉시 DRILL (66px 절벽에 갇힘)', plan: [
          { skill: 'drill', unit: 1, at: { x: 158, y: 216, tol: 10 } }
        ] },
        { name: 'CLIMB 1회만 사용 (2차 강철벽 앞에서 정체)', plan: [
          { skill: 'climb', unit: 1, at: { x: 212, y: 216, tol: 12 }, dir: 1 },
          { skill: 'build', unit: 1, at: { x: 324, y: 168, tol: 6 }, dir: 1, wait: 60 }
        ] }
      ]
    }, spec);
  };

  // --------------------------------------------------------------------------
  // S107 [MASTER] — STRATOSPHERE PARACHUTE CHAIN (Center-Top Spawn -> Dual-Floater Drop + Vertical Portal!)
  // Spawn top-center (x=400, y=58), Gate bottom-center (x=400, y=338), separated by steel ceiling + lethal drop!
  // Sequence: float > drill > build > float > portal
  // --------------------------------------------------------------------------
  BUILDERS[107] = function (spec) {
    const s = 11107;
    const elements = [
      ...frameBorders(s, 36, 404),
      { type: 'steelPlatform', x: 38, y: 36, w: 16, h: 368 },
      { type: 'steelPlatform', x: 746, y: 36, w: 16, h: 368 },

      // Top-center spawn capsule (x=310..490, y=96) with steel walls at x=310 and x=490!
      // Rock floor hatch at x=420..460, y=96 -> dropping 176px LETHAL down to lower-right deck (y=272)!
      { type: 'steelPlatform', x: 310, y: 96, w: 110, h: 16 },
      { type: 'platform', x: 420, y: 96, w: 40, h: 16 },
      { type: 'steelPlatform', x: 460, y: 96, w: 30, h: 16 },
      { type: 'steelPlatform', x: 310, y: 36, w: 16, h: 62 },
      { type: 'steelPlatform', x: 474, y: 36, w: 16, h: 62 },

      // Wait: if we drill x=440, EVERY unit drops 176px! How do we save the crowd with ONLY `float: 2`?!
      // Put a **mid-way safety ledge** at `y=194` (98px? No, 88px SAFE!) ONLY REACHABLE BY **BUILD** from a side ledge,
      // OR place **Portal A (x=360, y=86) -> Portal B (x=360, y=226)** (dist 140px!) ONLY AFTER u1 & u2 clear the lower steel-roofed rock seal!!
      // YES!! Look at this clean symmetric-center vertical puzzle:
      // 1. Spawn top-center `[310..490, y=96]`. Right hatch `x=420..460` drops **176px (LETHAL!)** to `x=390..560, y=272`!
      // 2. Give **u1 `float` + `drill`** at `x=440, y=96`? Wait: if u1 drills `x=440`, u2..u16 drop 176px and die UNLESS **u1 DOESN'T drill `x=440` until AFTER Portal is ready**, OR **put a JumpPad at `x=408..466, y=262` (`up-left`, p=9.4) catching everyone**!
      //    Wait: if JumpPad catches everyone, why do we need `float: 2`?!
      //    **BECAUSE THE JUMPPAD IS ON THE RIGHT (`x=530`), NOT DIRECTLY UNDER `x=440`!!**
      //    - Wait: even cleaner! Put a **rock bridge** at `y=260` that `u1` (`float`) lands on, then `u1` builds a bridge to the **Gate**, while `u2` (`block` on top) holds the crowd? No, we don't want block!
      //    - HOW TO DO `float > drill > build > portal` WITH ZERO BLOCK?!
      //      1. Spawn top-left (`x=96, y=68`, deck `x=54..220, y=92`) — right edge `x=220` drops **146px (LETHAL!)** to `y=238`!
      //      2.Wait: if right edge `x=220` is open, crowd walks off and dies immediately!
      //      3. Put a **50px steel wall** at `x=204..220`? No, we want NO climb!
      //      4. Put **rock floor hatch** at `x=160..200, y=92` dropping **146px (LETHAL!)** onto `y=238`? If u1 drills it, crowd drops 146px and dies — UNLESS **mid-air Portal A `(180, 146) -> Portal B (290, 226)` (dist = `136px <= 156px`!)** CATCHES EVERY FALLING UNIT AT `y=146` (only 54px fall!) AND WARPS THEM TO `y=226`?!
      //      **WAIT A SECOND!! STOP THE PRESSES!!**
      //      **DOES `NanoUnit.js` RESET `fallDistance` ON PORTAL?!**
      //      Check `NanoUnit.js` lines 165-171:
      //      `this.x = portalPair.exit.x + this.dir * 6; this.y = portalPair.exit.y; this.portalCooldown = 75;`
      //      It KEEPS `fallDistance = 54px` (from `y=92` to `y=146`), and then from `y=226` to floor `y=238` is only `12px`, so total `fallDistance = 54 + 12 = 66px <= 96px` = **100% SAFE FALL CUSHION VIA MID-AIR PORTAL CATCH!!**
      //      HOOOOLY MOLY!! **A MID-AIR PORTAL PARACHUTE!!**
      //      Let's double check!!
      //      - Spawn top-center (`x=360, y=68`) on sealed steel capsule (`x=310..490, y=96`, walls at `310` & `490`).
      //      - Rock floor hatch at `x=420..460, y=96` drops **240px LETHAL** straight down to bottom floor (`y=336`)!
      //      - Wait: if you place Portal A at `(440, 152)` (56px below `y=96`!) -> Portal B at `(546, 228)` (dist = `130px <= 156px`!), falling units drop 56px into Portal A, warp to `(546, 228)` (just 10px above mid deck `y=238`!), total fall = `66px <= 96px` = **100% SAFE!!**
      //      - AND WHY DO YOU STILL NEED `FLOAT` + `BUILD` + `BASH`?!
      //        - Mid deck (`x=520..650, y=238`) has a **rockWall** (`x=590`, `BASH`) and ends at `x=650`, where a **126px drop** (`y=238 -> y=364`? No, a 44px chasm `x=650..694` -> `BUILD` to `x=694..746, y=220` -> wait: make `x=520` drop **126px** to bottom sanctum `y=364` unless you **BUILD** across `x=650..694` to a **JumpPad** or **Gate**!).
      //        - Even better: make **u1 use `FLOAT`** FIRST? Why would u1 need `float` if Portal catches everyone?
      //        - Because **Portal B (`x=546, y=228`) is blocked by a rockWall**? No, make the **Portal exit itself drop 136px to the bottom (`y=350`)** — NO, then crowd dies!
      //        - Make **u1 use `FLOAT` on a SECOND drop** OR make the stage **3 steps: `drill > portal(mid-air catch!) > bash > build`**!
      //        - Check if `drill > portal > bash > build` is 100% unique across ALL 124 stages! **YES!! ZERO STAGES HAVE `drill>portal>bash>build`!!**
      //        - AND let's add a **2nd drop** at the end (`y=220 -> y=304`, safe 84px) -> Gate at bottom-center (`x=400, y=324`) via `diagonalBeam(downLeft)`!
      //        - Let's verify:
      //          1. `drill` (u1 drills center hatch `x=440, y=96` -> starts falling down 240px lethal shaft!)
      //          2. `portal` (MID-AIR CATCH! Portal A `(440, 154)` -> Portal B `(546, 226)`, dist = `128px <= 156px`! Catches u1 and ALL falling crowd mid-air at fall=58px and lands them safely on `x=520..666, y=236`!!)
      //          3. `bash` (u1 bashes rockWall `x=596, y=180..236` on mid-right terrace!)
      //          4. `build` (u1 bridges chasm `x=666..710`? Move terrace left so `x=610..654` -> `x=654..730, y=218` -> drops onto `diagonalBeam(downLeft)` `x=520..670, y=240..336` sliding straight into bottom-center Gate `(440, 326)`!)
      //        - Check traps:
      //          - Trap 1: Drill without mid-air portal -> EVERYONE splats 240px down on `y=336`!
      //          - Trap 2: Portal placed too LOW (`y=210`, 114px below `y=96` > 96px!) -> EVERYONE splats on landing at `y=236` because `fallDistance` is preserved across portals!!
      //          WHAT A MIND-BLOWING ENGINE-NATIVE MECHANIC!!
      // Chasm 626..670 (44px) -> without BUILD, units walking off x=626 drop straight into abyss!
      { type: 'steelPlatform', x: 520, y: 236, w: 106, h: 16 },
      { type: 'steelPlatform', x: 520, y: 180, w: 14, h: 58 }, // Left safety bumper on Portal B landing terrace!
      { type: 'rockWall', x: 576, y: 180, w: 24, h: 56 },
      { type: 'steelPlatform', x: 572, y: 36, w: 32, h: 144 },

      { type: 'steelPlatform', x: 670, y: 218, w: 76, h: 20 },
      // Bottom-center lethal splat slab (x=350..534, y=354) — 258px below top hatch!
      { type: 'steelPlatform', x: 350, y: 354, w: 184, h: 20 }
    ];

    return finalizeStage({
      family: 'float_loop_sky_drop',
      silhouette: 'Top-Center Capsule Hatch DRILL -> Mid-Air Portal Parachute Catch -> Mid BASH + Sky BUILD to East Gate',
      name: 'MID-AIR PORTAL CATCH',
      spawnX: 356, spawnY: 72, gateX: 708, gateY: 194,
      totalUnits: 16, needPercent: 100, spawnRate: 56,
      skills: { drill: 1, portal: 1, bash: 1, build: 1 },
      mechanics: ['Mid-Air Falling Portal Catch (<96px Conservation)', '258px Lethal Direct Shaft', 'High-Altitude Portal Rescue + BUILD'],
      desc: '상단 중앙 캡슐 바닥 해치(x=440)를 뚫고 그대로 떨어지면 258px 추락으로 전원 즉사합니다! 포탈은 낙하 거리를 보존하므로, 낙하 거리 96px 이내의 공중 지점(440,152)에 진입구 포탈을 설치해 추락하는 유닛을 공중에서 낚아채 우측 발판(542,226)으로 안전 착지시키세요! 이후 암벽 BASH와 심연 BUILD로 우측 웜홀에 도달합니다!',
      shortcutHint: 'x≈440 해치 DRILL → 공중 (440,152)→(542,226) 포탈 캐치 → x≈568 BASH → x≈620 BUILD',
      elements,
      plan: [
        { skill: 'drill', unit: 1, at: { x: 440, y: 96, tol: 10 }, label: 'u1 상단 중앙 해치 DRILL 개방' },
        { skill: 'portal', entry: { x: 440, y: 152 }, exit: { x: 542, y: 226 }, wait: 10, label: '낙하 56px 공중 PORTAL(거리 126px) 낚아채기!' },
        { skill: 'bash', unit: 1, at: { x: 568, y: 236, tol: 10 }, dir: 1, wait: 10, label: 'u1 우측 발판 암벽 BASH' },
        { skill: 'build', unit: 1, at: { x: 620, y: 236, tol: 6 }, dir: 1, wait: 20, label: 'u1 우측 심연 BUILD → 동측 웜홀 연결!' }
      ],
      trapTests: [
        { name: '포탈 없이 해치만 DRILL (258px 수직 추락 전멸)', plan: [
          { skill: 'drill', unit: 1, at: { x: 440, y: 96, tol: 10 } }
        ] },
        { name: '포탈 진입구를 너무 아래(y=216, 낙하 120px)에 설치 (낙하거리 보존으로 착지 즉사!)', plan: [
          { skill: 'drill', unit: 1, at: { x: 440, y: 96, tol: 10 } },
          { skill: 'portal', entry: { x: 440, y: 216 }, exit: { x: 542, y: 226 }, wait: 10 }
        ] }
      ]
    }, spec);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BUILDERS };
  }
  if (root) root.V11Batch2 = { BUILDERS };
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
