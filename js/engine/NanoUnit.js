// --- Nano-Unit FSM & Animated High-Visibility Crimson Actor ---
const STATE = {
  FALLING: 'FALLING',
  WALKING: 'WALKING',
  CLIMBING: 'CLIMBING',
  FLOATING: 'FLOATING',
  PLASMA_CUTTING: 'PLASMA_CUTTING',
  THERMAL_DRILLING: 'THERMAL_DRILLING',
  DIAGONAL_MINING: 'DIAGONAL_MINING',
  BOMBING_COUNTDOWN: 'BOMBING_COUNTDOWN',
  BUILDING_3D_PRINT: 'BUILDING_3D_PRINT',
  BLOCKING_SHIELD: 'BLOCKING_SHIELD',
  BEAM_SLIDING: 'BEAM_SLIDING',
  EXITING: 'EXITING',
  DEAD: 'DEAD'
};

class NanoUnit {
  constructor(id, x, y, dir = 1) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.dir = dir;
    this.vx = dir * 1.25;
    this.vy = 0;
    this.vxDrag = 0.985;
    this.state = STATE.FALLING;
    this.fallDistance = 0;
    this.maxSafeFall = 96; // Reduced by 20% from 120px to 96px for tighter fall risk
    
    this.hasMagnetizer = false;
    this.hasAntiGrav = false;
    this.hasPlasmaCutter = false;

    this.timer = 0;
    this.portalCooldown = 0;
    this.stepCount = 0;
    this.maxSteps = 12;
    this.cutSteps = 0;
    this.cutStartY = 0;
    this.climbStep = 0;
    this.climbStartY = 0;
    this.bombTimer = 0;
    this.buildFinishTimer = 0;
    this.ridingPlatform = null; // Active moving platform being ridden
    this.lastDismountedPlatform = null; // Platform recently dismounted to prevent self-collision jitter
    this.dismountCooldown = 0;
    this.jumpPadCooldown = 0; // Cooldown after being launched by a JumpPad
    this.animFrame = Math.floor(Math.random() * 60);
  }

  stopSounds() {
    if (typeof SFX !== 'undefined' && SFX && SFX.stopUnitSounds) {
      SFX.stopUnitSounds(this.id);
    }
  }

  die(particles, deathType = 'splat') {
    if (this.state === STATE.DEAD) return;
    this.state = STATE.DEAD;
    this.stopSounds();

    if (deathType === 'explosion') {
      if (typeof SFX !== 'undefined' && SFX.playExplosion) SFX.playExplosion();
    } else {
      if (typeof SFX !== 'undefined' && SFX.playSplat) SFX.playSplat();
    }
  }

  update(terrain, particles, exitGate, portalPair, otherUnits, speedScale = 1, movingPlatforms = [], jumpPads = []) {
    if (this.state === STATE.DEAD) {
      this.stopSounds();
      return;
    }
    if (this.state === STATE.EXITING) return;
    this.animFrame += speedScale;

    if (this.jumpPadCooldown > 0) {
      this.jumpPadCooldown -= speedScale;
    }

    // Repulsor Jump Pad Trigger Check
    if (jumpPads && jumpPads.length > 0 && this.jumpPadCooldown <= 0 && this.state !== STATE.DEAD && this.state !== STATE.EXITING && this.state !== STATE.BLOCKING_SHIELD) {
      for (const pad of jumpPads) {
        if (pad.checkFooting(this.x, this.y)) {
          if (pad.trigger(this, particles)) {
            break;
          }
        }
      }
    }

    if (this.dismountCooldown > 0) {
      this.dismountCooldown -= speedScale;
      if (this.dismountCooldown <= 0) {
        this.lastDismountedPlatform = null;
      }
    }

    // Kinematic Moving Platform Carrier Update (전달 변위 적용 & 천장 압사 방지)
    if (this.ridingPlatform) {
      const p = this.ridingPlatform;
      const withinY = Math.abs(this.y - p.y) <= 8;

      // 발판 진행 방향 끝단 도달 시 이탈 판정:
      // 발판 끝단(캐릭터 발 및 몸체 너비 18px 기준, 완전 이탈 마진 10px)을 완전히 지날 때까지 온전히 걸어간 뒤 정확한 끝에서 이탈
      const exitOffset = 10;
      const steppingOffRight = (this.dir > 0 && this.x >= p.x + p.w + exitOffset);
      const steppingOffLeft = (this.dir < 0 && this.x <= p.x - exitOffset);
      const isDismounting = steppingOffRight || steppingOffLeft;

      // 승차 진입단(Entrance) 보호 & 출구단 여유 마진
      const minBoardingX = (this.dir > 0) ? (p.x - 4) : (p.x - exitOffset);
      const maxBoardingX = (this.dir < 0) ? (p.x + p.w + 4) : (p.x + p.w + exitOffset);
      const withinX = !isDismounting && (this.x >= minBoardingX && this.x <= maxBoardingX);

      if (withinX && withinY) {
        // 역방향 이동 발판의 출구 끝단 3px 이내에서는 유닛을 뒤로 끌어당기지 않아 부드러운 이탈 보장
        const counterMoving = (this.dir > 0 && p.dx < 0) || (this.dir < 0 && p.dx > 0);
        const nearExit = (this.dir > 0) ? (this.x >= p.x + p.w - 3) : (this.x <= p.x + 3);
        if (!(counterMoving && nearExit)) {
          this.x += p.dx;
        }
        this.y = p.y;
        this.fallDistance = 0;

        // 천장 압사(Crush / Squish) 안전장치:
        // 발판이 위로 상승할 때 머리 위가 단단한 천장에 짓눌리면 즉시 압사 처리
        if (p.dy < 0) {
          const isCeilingCrush = terrain.isSolid(this.x, this.y - 18) || terrain.isSolid(this.x, this.y - 14);
          if (isCeilingCrush) {
            this.die(particles, 'splat');
            particles.spawnBurst(this.x, this.y - 10, '#ff2255', 22, 3);
            return;
          }
        }
      } else {
        // 발판 밖으로 매끄럽고 즉각적인 이탈 (30프레임 동안 동일 발판 재흡착 방지)
        this.lastDismountedPlatform = this.ridingPlatform;
        this.dismountCooldown = 30;
        this.ridingPlatform = null;
      }
    }

    // Mission Exit Gate Trigger
    const gateTargetX = (exitGate && typeof exitGate.x === 'number') ? exitGate.x : 710;
    const gateTargetY = (exitGate && typeof exitGate.y === 'number') ? exitGate.y : 254;
    const dx = Math.abs(this.x - gateTargetX);
    const dy = Math.abs((this.y - 12) - gateTargetY);
    const distToGate = Math.hypot(dx, dy);
    if (distToGate < 36 || (dx < 26 && dy < 34)) {
      this.state = STATE.EXITING;
      this.stopSounds();
      SFX.playTeleport();
      particles.spawnBurst(this.x, this.y - 10, '#bf00ff', 24, 3.5);
      return;
    }

    if (portalPair && portalPair.entry && portalPair.exit) {
      if (this.portalCooldown > 0) {
        this.portalCooldown -= speedScale;
      } else {
        const distToEntry = Math.hypot(this.x - portalPair.entry.x, (this.y - 10) - portalPair.entry.y);
        if (distToEntry < 22) {
          this.x = portalPair.exit.x + this.dir * 6;
          this.y = portalPair.exit.y;
          this.portalCooldown = 75;
          SFX.playTeleport();
          particles.spawnBurst(portalPair.entry.x, portalPair.entry.y, '#00f3ff', 22, 3);
          particles.spawnBurst(portalPair.exit.x, portalPair.exit.y, '#bf00ff', 22, 3);
          return;
        }
      }
    }

    if (this.bombTimer > 0) {
      this.bombTimer -= speedScale;
      if (Math.random() < 0.35) {
        particles.spawnBurst(this.x + (Math.random() - 0.5) * 16, this.y - 12 + (Math.random() - 0.5) * 16, '#00f3ff', 2, 1.5);
      }
      if (this.bombTimer <= 0) {
        this.die(particles, 'explosion');
        terrain.carveCircle(this.x, this.y - 10, 32, particles);
        return;
      }
    }

    switch (this.state) {
      case STATE.FALLING:
      case STATE.FLOATING:
        this.updateFalling(terrain, particles, speedScale, movingPlatforms, jumpPads);
        break;
      case STATE.WALKING:
        this.updateWalking(terrain, particles, otherUnits, speedScale, movingPlatforms, jumpPads);
        break;
      case STATE.CLIMBING:
        this.updateClimbing(terrain, particles, speedScale);
        break;
      case STATE.PLASMA_CUTTING:
        this.updatePlasmaCutter(terrain, particles, speedScale);
        break;
      case STATE.THERMAL_DRILLING:
        this.updateThermalDrill(terrain, particles, speedScale);
        break;
      case STATE.DIAGONAL_MINING:
        this.updateDiagonalMining(terrain, particles, speedScale);
        break;
      case STATE.BUILDING_3D_PRINT:
        this.update3DPrinter(terrain, particles, speedScale);
        break;
      case STATE.BLOCKING_SHIELD:
        this.updateBlockingShield(particles, speedScale);
        break;
      case STATE.BEAM_SLIDING:
        this.updateBeamSliding(terrain, particles, speedScale);
        break;
    }
  }

  updateFalling(terrain, particles, speedScale, movingPlatforms = [], jumpPads = []) {
    const isFloater = this.hasAntiGrav || this.state === STATE.FLOATING;
    
    if (isFloater) {
      this.vy = 0.85;
      if (particles && Math.random() < 0.5) {
        particles.spawnBurst(this.x + (Math.random() - 0.5) * 6, this.y + 2, '#cceeff', 2, 1.2);
        particles.spawnBurst(this.x + (Math.random() - 0.5) * 4, this.y + 1, '#00f3ff', 2, 1.0);
      }
    } else if (this.vy < 0) {
      // Upward launch boost from JumpPad (decelerate smoothly with gravity)
      this.vy += 0.22 * speedScale;
      // Head-ceiling collision check while airborne upwards
      if (terrain.isSolid(this.x, this.y - 18) || terrain.isSolid(this.x, this.y - 14)) {
        this.vy = 0; // Bonk head and begin falling downward
      }
    } else {
      this.vy = Math.min(3.6, (this.vy || 0) + 0.15 * speedScale);
    }

    // Apply horizontal airborne momentum if launched with directional angle
    if (this.vx && Math.abs(this.vx) > 0.05) {
      const nextAirX = this.x + this.vx * speedScale;
      // Check lateral wall collision while airborne
      if (terrain.isSolid(nextAirX, this.y - 10)) {
        this.dir = -this.dir;
        this.vx = -this.vx * 0.4; // Bounce off wall
      } else {
        this.x = nextAirX;
      }
      // Air drag on horizontal velocity:
      // JumpPad launch uses 0.985 matching calculateTrajectory exactly;
      // ledge drop uses 0.965 for subtle natural step-off parabola
      const drag = (this.vxDrag !== undefined) ? this.vxDrag : 0.985;
      this.vx *= Math.pow(drag, speedScale);
    }

    const prevFootY = this.y;
    this.y += this.vy * speedScale;
    if (this.vy > 0) {
      this.fallDistance += this.vy * speedScale;
    }

    // Bottom Screen Abyss / Void Kill Zone
    if (this.y >= 425) {
      this.die(particles, 'splat');
      particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      return;
    }

    // While ascending upwards (vy < 0), skip floor landing check!
    if (this.vy < 0) {
      return;
    }

    // 1. Moving Platform Landing Check (움직이는 발판 착지 판정)
    if (movingPlatforms && movingPlatforms.length > 0) {
      for (const p of movingPlatforms) {
        if (p === this.lastDismountedPlatform && this.dismountCooldown > 0) continue;
        if (this.x >= p.x - 2 && this.x <= p.x + p.w + 2) {
          if (prevFootY <= p.y + 4 && this.y >= p.y - 2) {
            if (this.fallDistance > this.maxSafeFall && !isFloater) {
              this.die(particles, 'splat');
              particles.spawnBurst(this.x, p.y - 8, '#ff2255', 20, 3);
            } else {
              this.state = STATE.WALKING;
              this.fallDistance = 0;
              this.vy = 0;
              this.vx = 0;
              this.vxDrag = 0.985;
              this.y = p.y;
              this.ridingPlatform = p;
              this.hasAntiGrav = false;
            }
            return;
          }
        }
      }
    }

    // 1.5. Jump Pad Landing / Kinetic Re-launch Guard (점프패드 안전 착지 및 연속 도약 판정)
    if (jumpPads && jumpPads.length > 0) {
      for (const pad of jumpPads) {
        if (this.x >= pad.x - 4 && this.x <= pad.x + pad.w + 4) {
          if (prevFootY <= pad.y + 6 && this.y >= pad.y - 4) {
            // Jump pad surface completely cushions and negates all fall damage
            this.fallDistance = 0;
            this.hasAntiGrav = false;
            this.y = pad.y;

            // Trigger immediate kinetic re-launch if available
            if (this.jumpPadCooldown <= 0) {
              if (pad.trigger(this, particles)) {
                return;
              }
            }

            // If unit is in cooldown, safely land and walk on the pad surface instead of falling through into the abyss!
            this.state = STATE.WALKING;
            this.vy = 0;
            this.vx = 0;
            this.vxDrag = 0.985;
            this.ridingPlatform = null;
            this.lastDismountedPlatform = null;
            return;
          }
        }
      }
    }

    // 2. Moving Platform Horizontal Pusher / Non-Penetration Guard:
    // 낙하/부유 중인 유닛과 이동 발판이 접촉할 때, 발판의 진행 방향 및 위치에 맞춰 유닛을 안전하게 밀어내어
    // 발판 끝단 직전 관통/뚫림 현상을 원천 방지
    if (movingPlatforms && movingPlatforms.length > 0) {
      const exitOffset = 10;
      for (const p of movingPlatforms) {
        // 발판의 두께(몸체) 높이와 유닛 몸통이 겹치는 경우
        const isAtPlatformLevel = (this.y >= p.y - 2) && (this.y - 22 <= p.y + p.h);
        if (!isAtPlatformLevel) continue;

        if (this.x >= p.x + p.w - 14) {
          // 우측 끝단 외곽으로 안전 유지
          const minSafeX = p.x + p.w + exitOffset;
          if (this.x < minSafeX) {
            this.x = minSafeX;
          }
        } else if (this.x <= p.x + 14) {
          // 좌측 끝단 외곽으로 안전 유지
          const maxSafeX = p.x - exitOffset;
          if (this.x > maxSafeX) {
            this.x = maxSafeX;
          }
        }
      }
    }

    // 1.8. Diagonal Steel Beam Ramp Catch (사선빔 착지 시 경사 미끄러짐 스케이트 진입)
    if (terrain.getDiagonalBeamAt && this.vy >= 0) {
      const beamContact = terrain.getDiagonalBeamAt(this.x, this.y, 8);
      if (beamContact && !beamContact.isBottomEnd) {
        if (this.fallDistance > this.maxSafeFall && !isFloater) {
          this.die(particles, 'splat');
          if (particles) {
            particles.spawnBurst(this.x, beamContact.topY - 8, '#ff2255', 20, 3);
          }
          return;
        }
        this.state = STATE.BEAM_SLIDING;
        this.dir = beamContact.slopeDir;
        this.vx = this.dir * 1.38;
        this.y = beamContact.topY;
        this.vy = 0;
        this.fallDistance = 0;
        this.ridingPlatform = null;
        this.lastDismountedPlatform = null;
        this.dismountCooldown = 0;
        if (particles) {
          particles.spawnBurst(this.x, this.y, '#00f3ff', 8, 1.8);
        }
        if (typeof SFX !== 'undefined' && SFX.playSlide) {
          SFX.playSlide();
        }
        return;
      }
    }

    // 2. Static Terrain Landing Check (고정 지형 착지 판정)
    if (terrain.isSolid(this.x, this.y + 1)) {
      const startY = this.y;
      const maxSnapUp = Math.max(8, Math.ceil(Math.abs(this.vy * speedScale)) + 6);
      let snapped = 0;
      while (terrain.isSolid(this.x, this.y) && this.y > 0 && snapped < maxSnapUp) {
        this.y--;
        snapped++;
      }

      // If unit is embedded inside a tall wall rather than landing on a floor surface,
      // push out horizontally instead of teleporting up to the top of the wall.
      if (terrain.isSolid(this.x, this.y)) {
        this.y = startY;
        const primaryDir = -this.dir || -1;
        let poppedOut = false;
        for (const searchDir of [primaryDir, -primaryDir]) {
          for (let d = 1; d <= 16; d++) {
            const cx = this.x + searchDir * d;
            if (!terrain.isSolid(cx, this.y) && !terrain.isSolid(cx, this.y - 10)) {
              this.x = cx;
              poppedOut = true;
              break;
            }
          }
          if (poppedOut) break;
        }
        this.vx = 0;
        return;
      }

      if (this.fallDistance > this.maxSafeFall && !isFloater) {
        this.die(particles, 'splat');
        particles.spawnBurst(this.x, this.y - 8, '#ff2255', 20, 3);
      } else {
        this.state = STATE.WALKING;
        this.ridingPlatform = null; // 고정 지형 위에 착지
        this.lastDismountedPlatform = null;
        this.dismountCooldown = 0;
        this.fallDistance = 0;
        this.vy = 0;
        this.vx = 0;
        this.vxDrag = 0.985;
        this.hasAntiGrav = false;
      }
    }
  }

  updateWalking(terrain, particles, otherUnits, speedScale, movingPlatforms = [], jumpPads = []) {
    // Abyss / Screen Edge Out-of-Bounds Check
    if (this.y >= 425 || this.x < -30 || this.x > 830) {
      this.die(particles, 'splat');
      particles.spawnBurst(Math.max(10, Math.min(790, this.x)), 425, '#ff2255', 18, 3);
      return;
    }

    // 0. 사선빔 탑승 및 미끄러짐 스케이트 진입 검사
    if (terrain.getDiagonalBeamAt) {
      const beamContact = terrain.getDiagonalBeamAt(this.x, this.y, 8) || 
                          terrain.getDiagonalBeamAt(this.x + this.dir * 3, this.y, 8);
      if (beamContact && !beamContact.isBottomEnd) {
        this.state = STATE.BEAM_SLIDING;
        this.dir = beamContact.slopeDir;
        this.vx = this.dir * 1.38;
        this.y = beamContact.topY;
        this.fallDistance = 0;
        this.ridingPlatform = null;
        this.lastDismountedPlatform = null;
        this.dismountCooldown = 0;
        if (typeof SFX !== 'undefined' && SFX.playSlide) {
          SFX.playSlide();
        }
        return;
      }
    }

    let foundGround = false;

    // 1. 움직이는 플랫폼 상단 승차 발판 검사 (유닛이 실제로 발판 상단 표면에 서 있을 때만 탑승)
    if (movingPlatforms && movingPlatforms.length > 0) {
      const exitOffset = 10;
      for (const p of movingPlatforms) {
        if (p === this.lastDismountedPlatform && this.dismountCooldown > 0) continue;
        // 진행 방향 출구 끝단을 완전히 넘은 발판은 재흡착 방지
        if (this.dir > 0 && this.x >= p.x + p.w + exitOffset) continue;
        if (this.dir < 0 && this.x <= p.x - exitOffset) continue;

        // 현재 탑승 중인 발판은 exitOffset 마진까지 온전히 탑승 유지 허용
        const margin = (p === this.ridingPlatform) ? exitOffset : 0;
        if (p.checkFooting(this.x, this.y, 6, margin)) {
          foundGround = true;
          this.ridingPlatform = p;
          this.y = p.y;
          break;
        }
      }
    }

    // 2. 고정 지형 발 밑 검사
    if (!foundGround) {
      for (let dy = -3; dy <= 6; dy++) {
        if (terrain.isSolid(this.x, this.y + dy)) {
          this.y += Math.max(0, dy - 1);
          foundGround = true;
          this.ridingPlatform = null; // 고정 지형 위
          this.lastDismountedPlatform = null;
          this.dismountCooldown = 0;
          break;
        }
      }
    }

    // 3. 고정 지형 직접 착지 실패 시, 전방 1~4px 인접 지형 검사 (발판-지형 사이 미세 틈새 매끄러운 승하차)
    if (!foundGround) {
      for (let fwd = 1; fwd <= 4; fwd++) {
        const fwdX = this.x + this.dir * fwd;
        for (let dy = -3; dy <= 6; dy++) {
          if (terrain.isSolid(fwdX, this.y + dy)) {
            this.x = fwdX;
            this.y += Math.max(0, dy - 1);
            foundGround = true;
            this.ridingPlatform = null;
            this.lastDismountedPlatform = null;
            this.dismountCooldown = 0;
            break;
          }
        }
        if (foundGround) break;
      }
    }

    // 3.5. 점프패드 상단 발판 검사 (공중에 설치된 점프패드 위에서도 발이 빠지지 않고 견고하게 지지)
    if (!foundGround && jumpPads && jumpPads.length > 0) {
      for (const pad of jumpPads) {
        if (this.x >= pad.x - 2 && this.x <= pad.x + pad.w + 2 && Math.abs(this.y - pad.y) <= 4) {
          this.y = pad.y;
          foundGround = true;
          this.ridingPlatform = null;
          break;
        }
      }
    }

    if (!foundGround && !terrain.isSolid(this.x, this.y + 1)) {
      if (this.ridingPlatform) {
        this.lastDismountedPlatform = this.ridingPlatform;
        this.dismountCooldown = 30;
        this.ridingPlatform = null;
      }
      // 발판/절벽 밖으로 한 걸음 전진하며 즉시 낙하 상태 진입 (자연스러운 미세 포물선 궤적 부여)
      this.x += this.dir * 1.25 * speedScale;
      this.state = (this.hasAntiGrav) ? STATE.FLOATING : STATE.FALLING;
      this.fallDistance = 0;
      this.vy = 0;
      this.vx = this.dir * 0.85 * speedScale; // 걷던 속도에 맞추어 아주 자연스럽게 완만한 포물선을 그리며 낙하
      this.vxDrag = 0.965; // 절벽 보행 낙하 시 미세 포물선 감쇠율
      return;
    }

    // 4. 움직이는 발판의 측면 충돌 및 수평 밀기(Pusher) 물리:
    // 유닛이 발판 상단이 아닌 고정 지형(지면)에 서 있을 때, 다가오는 발판 측면과 충돌하면
    // 부자연스럽게 발판 위로 워프하지 않고 발판의 이동 방향과 속도에 맞춰 전방으로 밀림
    if (movingPlatforms && movingPlatforms.length > 0) {
      for (const p of movingPlatforms) {
        if (p === this.ridingPlatform) continue;
        if (p === this.lastDismountedPlatform && this.dismountCooldown > 0) continue;

        // 발판의 두께(몸체) 높이와 유닛 몸통이 겹치는 경우 (상단 탑승 중인 유닛 제외: this.y > p.y + 4)
        const isPlatformBodyLevel = (this.y > p.y + 4) && (this.y - 12 < p.y + p.h);
        if (!isPlatformBodyLevel) continue;

        // A. 발판이 우측으로 이동 중: 우측 선두면(p.x + p.w)에 접촉한 유닛만 전방으로 밀어냄
        if (p.dx > 0) {
          const rightEdge = p.x + p.w;
          // 발판 우측 끝단 선두면에 닿은 경우만 밀기 (발판 몸체 중간이나 전체 범위를 대상으로 하지 않음)
          if (this.x >= rightEdge - 6 && this.x <= rightEdge + 4) {
            // 발판과 마주보고 걷고 있었다면 밀리는 방향(우측)으로 몸을 돌림
            if (this.dir < 0) {
              this.dir = 1;
              this.vx = 1.25;
            }
            this.x = Math.max(this.x, rightEdge + 2);
            // 벽 사이에 끼여 압사(Squash)되는지 안전 검사
            if (terrain.isSolid(this.x + 2, this.y - 6)) {
              this.die(particles, 'splat');
              particles.spawnBurst(this.x, this.y - 8, '#ff2255', 20, 3);
              return;
            }
            continue;
          }
          // 발판 후미(좌측면)로 뒤따라 걸어가다 부딪히는 경우 벽 반사
          if (this.dir < 0 && this.x > p.x && this.x < p.x + 6) {
            this.dir = 1;
            this.vx = 1.25;
            this.x = p.x - 2;
            return;
          }
        }
        // B. 발판이 좌측으로 이동 중: 좌측 선두면(p.x)에 접촉한 유닛만 좌측으로 밀어냄
        else if (p.dx < 0) {
          const leftEdge = p.x;
          // 발판 좌측 끝단 선두면에 닿은 경우만 밀기
          if (this.x <= leftEdge + 6 && this.x >= leftEdge - 4) {
            // 발판과 마주보고 걷고 있었다면 밀리는 방향(좌측)으로 몸을 돌림
            if (this.dir > 0) {
              this.dir = -1;
              this.vx = 0;
            }
            this.x = Math.min(this.x, leftEdge - 2);
            // 벽 사이에 끼여 압사(Squash)되는지 안전 검사
            if (terrain.isSolid(this.x - 2, this.y - 6)) {
              this.die(particles, 'splat');
              particles.spawnBurst(this.x, this.y - 8, '#ff2255', 20, 3);
              return;
            }
            continue;
          }
          // 발판 후미(우측면)로 뒤따라 걸어가다 부딪히는 경우 벽 반사
          if (this.dir > 0 && this.x < p.x + p.w && this.x > p.x + p.w - 6) {
            this.dir = -1;
            this.vx = 0;
            this.x = p.x + p.w + 2;
            return;
          }
        }
        // C. 정지 상태(턴어라운드 대기) 발판: 외부 접근 시 일반 벽 충돌 반사
        else {
          const nextSideX = this.x + this.dir * 3;
          const isApproachingFromOutside = (this.dir > 0 && this.x < p.x) || (this.dir < 0 && this.x > p.x + p.w);
          if (isApproachingFromOutside && p.containsPoint(nextSideX, this.y - 8)) {
            this.dir = -this.dir;
            this.vx = 0;
            this.x += this.dir * 2;
            return;
          }
        }
      }
    }

    // Two-way barrier: Blocks incoming units from BOTH Left and Right!
    for (const u of otherUnits) {
      if (u.id !== this.id && u.state === STATE.BLOCKING_SHIELD) {
        if (Math.abs(this.x - u.x) < 18 && Math.abs(this.y - u.y) < 18) {
          this.dir = (this.x < u.x) ? -1 : 1;
          this.vx = 0;
          this.x += this.dir * 2;
          return;
        }
      }
    }

    const nextX = this.x + this.dir * 1.25 * speedScale;

    if (Math.random() < 0.08) {
      particles.spawnBurst(this.x - this.dir * 4, this.y - 1, '#00f3ff', 1, 0.8);
    }

    // 1) 오르막 단차/경사로 등반(Climbing step / ramp) 우선 시도:
    //    - 디딜 발판(targetY + 1 또는 targetY)이 solid이고,
    //    - 머리/가슴 공간(targetY - 1, targetY - 10, targetY - 18)이 비어있으면 경사로/계단으로 정상 등반!
    //    - 높은 수직벽은 머리/가슴 공간이 막혀 있으므로 등반 루프를 통과하지 못함
    let climbed = false;
    for (let h = 1; h <= 8; h++) {
      const targetY = this.y - h;
      // 디딜 곳(targetY + 1 또는 targetY)이 solid인지 검사
      const hasGroundAtStep = terrain.isSolid(nextX, targetY + 1) || terrain.isSolid(nextX, targetY);
      // 디딘 곳 바로 위(targetY - 1) 및 상체/머리 공간 검사 (수직벽이면 막혀서 통과 불가, 경사로는 통과)
      const isSpaceAbove = !terrain.isSolid(nextX, targetY - 1) && 
        (terrain.isNaturalSolid ? !terrain.isNaturalSolid(nextX, targetY - 10) : !terrain.isSolid(nextX, targetY - 10)) &&
        (terrain.isNaturalSolid ? !terrain.isNaturalSolid(nextX, targetY - 18) : !terrain.isSolid(nextX, targetY - 18));

      if (hasGroundAtStep && isSpaceAbove) {
        // 디딜 바닥이 계단(3)인 경우:
        // 오직 반대 방향 계단만 있고 내 방향 계단은 전혀 없는 경우(내리막 계단의 바닥 끝단)만 올라타지 않음!
        if (terrain.hasOnlyReverseStair && terrain.hasOnlyReverseStair(nextX, targetY, this.dir)) {
          continue;
        }

        // 경사로/다각형 등반 허용 각도 제한:
        // 대각굴착 각도(40°) + 5° = 약 45° (tan(45°) = 1.0, tan(46.4°) = 1.05)
        // 전방 4.0px 지점에서 지형 높이가 4.2px 이상 솟아있으면 45도를 초과하는 가파른 경사이므로 등반하지 않고 반전!
        const isStair = terrain.hasClimbableStair && terrain.hasClimbableStair(nextX, targetY, this.dir);
        if (!isStair) {
          const slopeCheckDist = 4.0;
          const maxAllowedRise = slopeCheckDist * 1.05; // 4.2px (약 46.4° 이내 완만한 경사만 허용)
          const checkSlopeX = nextX + this.dir * slopeCheckDist;
          const checkSlopeY = targetY - maxAllowedRise;
          const isSlopeTooSteep = terrain.isNaturalSolid ? 
            terrain.isNaturalSolid(checkSlopeX, checkSlopeY) : 
            terrain.isSolid(checkSlopeX, checkSlopeY);
          if (isSlopeTooSteep) {
            continue;
          }
        }

        // 오르막 경사로/단차 등반 성공!
        this.x = nextX;
        this.y = targetY;
        climbed = true;
        break;
      }
    }

    if (climbed) {
      return;
    }

    // 2) 등반하지 못한 경우: 높은 수직벽(가슴/머리 cy = -20 ~ -9) 또는 진행 불가능한 단차(nextX) 충돌 판정
    //    - 전방 마진 5.0px으로 가슴/머리 높이 벽을 감지하여 수직 강철벽/암벽 속 파고듦 방지
    //    - 경사면은 가슴/머리 높이가 허공이므로 오인식되지 않음
    const frontMargin = 5.0;
    let isHighWallAhead = false;
    for (let cy = -20; cy <= -9; cy += 3) {
      const checkX = nextX + this.dir * frontMargin;
      const checkY = this.y + cy;
      if (terrain.isNaturalSolid ? terrain.isNaturalSolid(checkX, checkY) : (terrain.isSolid(checkX, checkY) && !terrain.isStructure(checkX, checkY))) {
        isHighWallAhead = true;
        break;
      }
    }

    // 등반할 수 없는 높은 단차(단차 높이 > 8px)가 바로 앞에 있는 경우 검사
    const isDirectObstacle = terrain.isNaturalSolid ? 
      (terrain.isNaturalSolid(nextX, this.y - 2) || terrain.isNaturalSolid(nextX, this.y - 4)) : false;

    const isBlockedByHardWall = isHighWallAhead || isDirectObstacle;

    if (isBlockedByHardWall) {
      if (this.hasPlasmaCutter) {
        if (terrain.isSteel(nextX + this.dir * 4, this.y - 10)) {
          while ((terrain.isNaturalSolid ? terrain.isNaturalSolid(this.x + this.dir * 7, this.y - 10) : terrain.isSolid(this.x + this.dir * 7, this.y - 10)) && !terrain.isSolid(this.x - this.dir * 2, this.y - 10)) {
            this.x -= this.dir * 0.5;
          }
          this.dir = -this.dir;
          this.vx = this.dir * 1.25;
          this.hasPlasmaCutter = false;
          return;
        }

        this.state = STATE.PLASMA_CUTTING;
        this.hasPlasmaCutter = false;
        this.cutSteps = 0;
        this.cutStartY = Math.round(this.y);
        SFX.playLaser();
        particles.spawnBurst(this.x, this.y - 10, '#00f3ff', 16, 2.5);
        return;
      }

      if (this.hasMagnetizer) {
        this.state = STATE.CLIMBING;
        this.climbStep = 0;
        this.climbStartY = this.y;
        while (!terrain.isSolid(this.x + this.dir * 1.5, this.y) && !terrain.isSolid(this.x + this.dir * 1.5, this.y - 10)) {
          this.x += this.dir * 1;
        }
      } else {
        // 벽 속 파고듦 방지: 전방 신체가 벽 표면에 접촉했으면 벽 바깥쪽으로 정돈 후 턴어라운드
        while ((terrain.isNaturalSolid ? terrain.isNaturalSolid(this.x + this.dir * 7, this.y - 10) : terrain.isSolid(this.x + this.dir * 7, this.y - 10)) && !terrain.isSolid(this.x - this.dir * 2, this.y - 10)) {
          this.x -= this.dir * 0.5;
        }
        this.dir = -this.dir;
        this.vx = this.dir * 1.25;
      }
    } else {
      // 진짜 벽이 없으므로 수평 전진 (계단 밑 공간 및 역방향 계단 통과)
      this.x = nextX;
    }
  }

  updateClimbing(terrain, particles, speedScale) {
    // Steady, realistic climbing speed matching walking pace
    this.y -= 1.15 * speedScale;
    this.climbStep = (this.climbStep || 0) + 0.35 * speedScale;

    if (Math.random() < 0.2) {
      const armOffset = (Math.floor(this.climbStep) % 2 === 0) ? -18 : -10;
      particles.spawnBurst(this.x + (this.dir > 0 ? 5 : -5), this.y + armOffset, '#00f3ff', 2, 1.0);
    }

    if (this.y >= 425) {
      this.die(particles, 'splat');
      particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      return;
    }

    if (this.y <= 22 || terrain.isSolid(this.x, this.y - 22)) {
      this.stopSounds();
      this.dir = -this.dir;
      this.vx = this.dir * 1.25;
      this.state = STATE.FALLING;
      this.fallDistance = 0;
      this.vy = 0;
      this.hasMagnetizer = false; // 1-time usage consumed
      return;
    }

    if (this.climbStartY - this.y > 8) {
      const wallCheckX = this.x + this.dir * 4;
      const isWallAtHead = terrain.isSolid(wallCheckX, this.y - 14);
      const isWallAtWaist = terrain.isSolid(wallCheckX, this.y - 6);

      if (!isWallAtHead && !isWallAtWaist) {
        this.x += this.dir * 7;
        this.y -= 2;
        this.state = STATE.WALKING;
        this.vx = this.dir * 1.25;
        this.hasMagnetizer = false; // 1-time usage consumed upon climbing over wall!
        particles.spawnBurst(this.x, this.y - 4, '#00f3ff', 8, 1.2);
      }
    }
  }

  updatePlasmaCutter(terrain, particles, speedScale) {
    // Abyss check
    if (this.y >= 425) {
      this.die(particles, 'splat');
      particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      return;
    }

    if (!this.cutStartY) this.cutStartY = Math.round(this.y);
    this.y = this.cutStartY;

    // 1. Pre-check: Check if steel barrier or constructed structure is directly in front BEFORE cutting!
    const aheadX = this.x + this.dir * 6;
    const isObstacleAhead = terrain.isSteel(aheadX, this.cutStartY - 14) || 
                            terrain.isSteel(aheadX, this.cutStartY - 22) ||
                            terrain.isSteel(aheadX, this.cutStartY - 6) ||
                            terrain.isSteel(this.x + this.dir * 4, this.cutStartY - 2);
    if (isObstacleAhead) {
      this.stopSounds();
      this.dir = -this.dir;
      this.vx = this.dir * 1.25;
      this.state = STATE.WALKING;
      this.y = this.cutStartY;
      this.cutSteps = 0;
      this.cutStartY = 0;
      this.exitSteps = 0;
      if (particles) {
        particles.spawnBurst(aheadX, this.cutStartY - 12, '#ffffff', 8, 2.5);
        particles.spawnBurst(aheadX, this.cutStartY - 12, '#ffb700', 10, 3.2);
        particles.spawnFloatingText(this.x, this.cutStartY - 20, '🛡️ STEEL!', '#ffb700');
      }
      if (typeof SFX !== 'undefined' && SFX.playHit) {
        SFX.playHit();
      }
      return;
    }

    // Start sustained continuous lightsaber / plasma cutting beam sound
    SFX.startContinuousBeam('laser_' + this.id, 'laser');

    if (this.cutSteps % 2 === 0) {
      const cutW = 42;
      const cutH = 29; // From cutStartY - 28 down to cutStartY, keeping cutStartY + 1 as planar floor
      const cutX = this.dir > 0 ? this.x - 8 : this.x - (cutW - 8);
      terrain.carveRect(cutX, this.cutStartY - 28, cutW, cutH, particles);

      // Smooth continuous forward advancement
      this.x += this.dir * 1.35 * speedScale;
      if (Math.random() < 0.45) {
        particles.spawnBurst(this.x + this.dir * 20, this.cutStartY - 14, '#00f3ff', 2, 1.2);
      }
    }
    this.cutSteps++;

    // Screen border bounds
    if (this.x < 10 || this.x > 790) {
      this.stopSounds();
      this.state = STATE.WALKING;
      this.y = this.cutStartY;
      this.cutSteps = 0;
      this.cutStartY = 0;
      this.exitSteps = 0;
      return;
    }

    // Check if there is still ANY solid rock ahead in the entire forward corridor (dist 4 to 38)
    let isSolidAhead = false;
    for (let dist = 4; dist <= 38; dist += 2) {
      const checkX = this.x + this.dir * dist;
      for (let cy = -26; cy <= 0; cy += 3) {
        if (terrain.isSolid(checkX, this.cutStartY + cy)) {
          isSolidAhead = true;
          break;
        }
      }
      if (isSolidAhead) break;
    }

    if (isSolidAhead) {
      this.exitSteps = 0; // Still cutting solid wall, keep streaming
    } else {
      this.exitSteps = (this.exitSteps || 0) + 1;

      // If wall is breached and there is no floor beneath feet, drop immediately into falling!
      const hasFloorUnderFeet = terrain.isSolid(this.x, this.y + 1) || terrain.isSolid(this.x, this.y + 4);
      if (!hasFloorUnderFeet && this.exitSteps > 4) {
        this.stopSounds();
        this.state = this.hasAntiGrav ? STATE.FLOATING : STATE.FALLING;
        this.fallDistance = 0;
        this.vy = 0;
        this.cutSteps = 0;
        this.cutStartY = 0;
        this.exitSteps = 0;
        return;
      }

      // Breached wall! Follow-through for 12 steps to let unit's body step cleanly outside
      if (this.exitSteps > 12 && this.cutSteps > 10) {
        this.stopSounds();
        const cutW = 44;
        const cutH = 29;
        const cutX = this.dir > 0 ? this.x - 8 : this.x - (cutW - 8);
        terrain.carveRect(cutX, this.cutStartY - 28, cutW, cutH, particles);

        this.state = STATE.WALKING;
        this.y = this.cutStartY;
        this.cutSteps = 0;
        this.cutStartY = 0;
        this.exitSteps = 0;
        if (particles) {
          particles.spawnBurst(this.x, this.y - 12, '#00ff88', 18, 2.5);
        }
      }
    }
  }

  updateBeamSliding(terrain, particles, speedScale) {
    if (this.y >= 425 || this.x < -30 || this.x > 830) {
      this.die(particles, 'splat');
      if (particles) particles.spawnBurst(Math.max(10, Math.min(790, this.x)), 425, '#ff2255', 18, 3);
      return;
    }

    // Normal walking speed is 1.25. Slide speed is 10% faster: 1.25 * 1.10 = 1.38
    const slideSpeed = 1.38 * speedScale;
    const nextX = this.x + this.dir * slideSpeed;
    const beamContact = terrain.getDiagonalBeamAt ? terrain.getDiagonalBeamAt(nextX, this.y, 14) : null;

    if (beamContact && !beamContact.isBottomEnd) {
      this.x = nextX;
      this.y = beamContact.topY;

      // Subtle friction micro-spark
      if (particles && Math.random() < 0.25) {
        particles.spawnBurst(this.x - this.dir * 3, this.y, '#00f3ff', 1, 0.8);
      }
    } else {
      // Reached or slid past the bottom end of the diagonal beam!
      this.x = nextX;
      if (beamContact) {
        this.y = beamContact.topY;
      }

      // Check if there is solid ground directly beneath feet at the ramp exit
      const hasGroundBelow = terrain.isSolid(this.x, this.y + 1) || 
                             terrain.isSolid(this.x, this.y + 3) ||
                             terrain.isSolid(this.x, this.y + 6);

      if (hasGroundBelow) {
        for (let dy = 0; dy <= 6; dy++) {
          if (terrain.isSolid(this.x, this.y + dy)) {
            this.y = this.y + dy - 1;
            break;
          }
        }
        this.state = STATE.WALKING;
        this.vx = this.dir * 1.25;
        this.vy = 0;
        this.fallDistance = 0;
        if (particles) {
          particles.spawnBurst(this.x, this.y, '#00ff88', 8, 1.6);
        }
      } else {
        // Launch smoothly off the end into falling/floating with forward ramp momentum!
        this.state = (this.hasAntiGrav) ? STATE.FLOATING : STATE.FALLING;
        this.vx = this.dir * 1.38;
        this.vy = 0.8;
        this.fallDistance = 0;
        if (particles) {
          particles.spawnBurst(this.x, this.y, '#00f3ff', 6, 1.5);
        }
      }
    }
  }

  updateThermalDrill(terrain, particles, speedScale) {
    // Preserve initial travel direction and eliminate horizontal inertia during vertical drill
    if (this.drillDir === undefined || this.drillDir === null) {
      this.drillDir = this.dir;
    }
    this.vx = 0;

    // 1. Pre-check: Check if directly standing on or approaching steel BEFORE cutting!
    const isObstacleBelow = terrain.isSteel(this.x, this.y + 1) || 
                            terrain.isSteel(this.x, this.y + 3) || 
                            terrain.isSteel(this.x - 4, this.y + 2) || 
                            terrain.isSteel(this.x + 4, this.y + 2) ||
                            terrain.isSteel(this.x, this.y + 5);
    if (isObstacleBelow) {
      this.stopSounds();
      if (this.drillDir !== undefined && this.drillDir !== null) {
        this.dir = this.drillDir;
        this.drillDir = null;
      }
      this.vx = 0;
      this.state = STATE.WALKING;
      this.cutSteps = 0;
      this.exitSteps = 0;
      if (particles) {
        particles.spawnBurst(this.x, this.y, '#ffffff', 8, 2.5);
        particles.spawnBurst(this.x, this.y, '#ffb700', 10, 3.2);
        particles.spawnFloatingText(this.x, this.y - 16, '🛡️ STEEL!', '#ffb700');
      }
      if (typeof SFX !== 'undefined' && SFX.playHit) {
        SFX.playHit();
      }
      return;
    }

    // Start continuous thermal core melting rumble
    SFX.startContinuousBeam('drill_' + this.id, 'drill');

    if (this.cutSteps % 2 === 0) {
      const cutW = 20;
      const cutH = 18;
      const cutX = this.x - 10;
      terrain.carveRect(cutX, this.y - 4, cutW, cutH, particles);

      // Smooth continuous downward progression
      this.y += 1.35 * speedScale;
      if (Math.random() < 0.4) {
        particles.spawnBurst(this.x, this.y, '#ff6600', 4, 1.5);
      }
    }
    this.cutSteps++;

    // Out of screen / abyss check - die with stopSounds() and splat!
    if (this.y >= 425) {
      this.die(particles, 'splat');
      particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      return;
    }

    // Check if there is still solid rock directly at the bottom tip of the drill (y + 14)
    const isSolidBelow = terrain.isSolid(this.x - 4, this.y + 14) || 
                         terrain.isSolid(this.x, this.y + 14) || 
                         terrain.isSolid(this.x + 4, this.y + 14);

    if (isSolidBelow) {
      this.exitSteps = 0; // Still drilling through current floor, keep going
    } else {
      // Breached the underside into the air gap! Follow-through for up to 8 steps
      this.exitSteps = (this.exitSteps || 0) + 1;
      if (this.exitSteps > 8 || this.cutSteps > 12) {
        this.stopSounds();
        const cutW = 20;
        const cutH = 18;
        const cutX = this.x - 10;
        terrain.carveRect(cutX, this.y - 4, cutW, cutH, particles);

        // Restore and maintain the initial travel direction, eliminating horizontal drift/wall rebound
        if (this.drillDir !== undefined && this.drillDir !== null) {
          this.dir = this.drillDir;
          this.drillDir = null;
        }
        this.vx = 0;
        this.state = this.hasAntiGrav ? STATE.FLOATING : STATE.FALLING;
        this.fallDistance = 0;
        this.vy = 0;
        this.cutSteps = 0;
        this.exitSteps = 0;
        particles.spawnBurst(this.x, this.y, '#00ff88', 16, 2.2);
      }
    }
  }

  updateDiagonalMining(terrain, particles, speedScale) {
    // Initialize mineStart origin if first step or missing
    if (this.cutSteps === 0 || this.mineStartX === undefined || this.mineStartX === null) {
      this.mineStartX = Math.round(this.x);
      this.mineDir = this.dir;
      let floorYAtStart = Math.round(this.y) + 1;
      for (let dy = -2; dy <= 4; dy++) {
        if (terrain.isSolid(this.mineStartX, Math.round(this.y) + dy)) {
          floorYAtStart = Math.round(this.y) + dy;
          break;
        }
      }
      this.mineStartY = floorYAtStart - 1;
    }

    // 1. Pre-check: Check if steel barrier or constructed structure is directly in diagonal progression path BEFORE cutting!
    const aheadX = this.x + this.dir * 6;
    const isObstacleAhead = terrain.isSteel(aheadX, this.y + 2) || 
                            terrain.isSteel(aheadX, this.y - 4) || 
                            terrain.isSteel(aheadX, this.y - 12) ||
                            terrain.isSteel(this.x + this.dir * 4, this.y + 1);
    if (isObstacleAhead) {
      this.stopSounds();
      this.mineStartX = null;
      this.mineStartY = null;
      this.mineDir = null;
      this.dir = -this.dir;
      this.vx = this.dir * 1.25;
      this.state = STATE.WALKING;
      this.cutSteps = 0;
      this.exitSteps = 0;
      if (particles) {
        particles.spawnBurst(aheadX, this.y - 4, '#ffffff', 8, 2.5);
        particles.spawnBurst(aheadX, this.y - 4, '#ffb700', 10, 3.2);
        particles.spawnFloatingText(this.x, this.y - 16, '🛡️ STEEL!', '#ffb700');
      }
      if (typeof SFX !== 'undefined' && SFX.playHit) {
        SFX.playHit();
      }
      return;
    }

    // Start continuous diagonal plasma cutter stream
    SFX.startContinuousBeam('mine_' + this.id, 'mine');

    if (this.cutSteps % 2 === 0) {
      if (terrain.carveDiagonal && this.mineStartX !== null && this.mineStartX !== undefined) {
        const fromX = this.x - this.dir * 4;
        const toX = this.x + this.dir * 20;
        terrain.carveDiagonal(this.mineStartX, this.mineStartY, this.mineDir, fromX, toX, 28, particles);
      } else {
        const cutW = 24;
        const cutH = 26;
        const cutX = this.dir > 0 ? this.x - 4 : this.x - (cutW - 4);
        terrain.carveRect(cutX, this.y - 21, cutW, cutH, particles);
      }

      // Smooth diagonal progression
      this.x += this.dir * 1.25 * speedScale;
      this.y += 1.05 * speedScale;
      this.fallDistance = 0;
      if (particles && Math.random() < 0.4) {
        particles.spawnBurst(this.x + this.dir * 6, this.y - 8, '#f0a028', 3, 1.2);
      }
    }
    this.cutSteps++;

    // Out of screen bounds check
    if (this.y >= 425 || this.x < 10 || this.x > 790) {
      this.stopSounds();
      this.mineStartX = null;
      this.mineStartY = null;
      this.mineDir = null;
      if (this.y >= 425) {
        this.die(particles, 'splat');
        particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      } else {
        this.state = STATE.WALKING;
        this.cutSteps = 0;
        this.exitSteps = 0;
      }
      return;
    }

    // 전방 대각선 굴착 통로(거리 6~24px, 머리~발끝 cy=-20~0)에 아직 암벽이 남아있는지 정밀 검사
    let isSolidAhead = false;
    for (let dist = 6; dist <= 24; dist += 3) {
      const checkX = this.x + this.dir * dist;
      for (let cy = -20; cy <= 0; cy += 4) {
        if (terrain.isNaturalSolid ? terrain.isNaturalSolid(checkX, this.y + cy) : terrain.isSolid(checkX, this.y + cy)) {
          isSolidAhead = true;
          break;
        }
      }
      if (isSolidAhead) break;
    }

    if (isSolidAhead) {
      this.exitSteps = 0; // 아직 암벽을 뚫는 중, 지속 굴착
    } else {
      // 벽 측면/바닥을 완전히 관통함! 유닛 몸체 전체가 벽 밖으로 안전하게 빠져나올 수 있도록 10스텝 여유 전진
      this.exitSteps = (this.exitSteps || 0) + 1;
      if (this.exitSteps > 10) {
        this.stopSounds();
        if (terrain.carveDiagonal && this.mineStartX !== null && this.mineStartX !== undefined) {
          const fromX = this.x - this.dir * 6;
          const toX = this.x + this.dir * 24;
          terrain.carveDiagonal(this.mineStartX, this.mineStartY, this.mineDir, fromX, toX, 28, particles);
        } else {
          const cutW = 28;
          const cutH = 26;
          const cutX = this.dir > 0 ? this.x - 6 : this.x - (cutW - 6);
          terrain.carveRect(cutX, this.y - 21, cutW, cutH, particles);
        }

        const hasFloorDirectlyBelow = terrain.isSolid(this.x, this.y + 1) || 
                                      terrain.isSolid(this.x, this.y + 3) ||
                                      terrain.isSolid(this.x, this.y + 6);
        if (hasFloorDirectlyBelow) {
          for (let dy = 0; dy <= 6; dy++) {
            if (terrain.isSolid(this.x, this.y + dy)) {
              this.y = this.y + dy - 1;
              break;
            }
          }
          this.state = STATE.WALKING;
          this.vx = this.dir * 1.25;
        } else {
          this.state = (this.hasAntiGrav) ? STATE.FLOATING : STATE.FALLING;
          this.vx = this.dir * 0.85 * speedScale;
          this.vy = 0.5;
        }
        this.cutSteps = 0;
        this.exitSteps = 0;
        this.mineStartX = null;
        this.mineStartY = null;
        this.mineDir = null;
        this.fallDistance = 0;
        if (particles) {
          particles.spawnBurst(this.x, this.y - 8, '#00ff88', 16, 2.5);
        }
      }
    }
  }

  update3DPrinter(terrain, particles, speedScale) {
    if (this.y >= 425) {
      this.die(particles, 'splat');
      particles.spawnBurst(this.x, 425, '#ff2255', 18, 3);
      return;
    }

    // 1) 레밍즈 스타일 계단 완공 포즈 (약 0.45초간 정상에 서서 만세/환호 모션)
    if (this.buildFinishTimer > 0) {
      this.buildFinishTimer -= speedScale;
      if (Math.random() < 0.25 && particles) {
        particles.spawnBurst(this.x + (Math.random() - 0.5) * 8, this.y - 20, '#00ff88', 2, 1.2);
        particles.spawnBurst(this.x + (Math.random() - 0.5) * 6, this.y - 15, '#00f3ff', 2, 1.0);
      }
      if (this.buildFinishTimer <= 0) {
        this.state = STATE.WALKING;
        this.stepCount = 0;
        this.buildFinishTimer = 0;
      }
      return;
    }

    // 2) 한 계단 한 계단 정성스럽게 짓는 템포 (14프레임 = 약 0.23초당 1계단, 총 12단 약 2.8초)
    this.timer += speedScale;

    // 빌드 진행 중 나노 프로젝션 스파크 연출
    if (this.timer < 14 && particles && Math.random() < 0.25) {
      const sparkX = this.x + this.dir * (2 + Math.random() * 6);
      const sparkY = this.y - 1 - Math.random() * 3;
      const sparkColor = (this.stepCount >= this.maxSteps - 3) ? '#ffb700' : '#00f3ff';
      particles.spawnBurst(sparkX, sparkY, sparkColor, 1, 0.7);
    }

    if (this.timer >= 14) {
      this.timer = 0;

      const nextX = this.x + this.dir * 4;
      const nextY = this.y - 2;
      if (nextY <= 20 || terrain.isSolid(nextX, nextY - 4) || terrain.isSolid(nextX, nextY - 6)) {
        this.dir = -this.dir;
        this.vx = this.dir * 0.85;
        this.state = STATE.WALKING;
        this.stepCount = 0;
        return;
      }

      terrain.buildStep(this.x, this.y, this.dir, particles);

      this.x = nextX;
      this.y = nextY;
      this.stepCount++;

      // 마지막 3계단 알림 (레밍즈 경고 칭! 칭! 칭!)
      if (this.stepCount >= this.maxSteps - 2) {
        if (typeof SFX !== 'undefined' && SFX && SFX.playBuildWarning) {
          SFX.playBuildWarning();
        }
      } else {
        if (typeof SFX !== 'undefined' && SFX && SFX.playBuildStep) {
          SFX.playBuildStep(this.stepCount);
        } else if (typeof SFX !== 'undefined' && SFX && SFX.playBuild) {
          SFX.playBuild();
        }
      }

      const headX = this.x + this.dir * 4;
      const headY = this.y - 12;
      const waistY = this.y - 6;
      if (this.y <= 20 || terrain.isSolid(headX, headY) || terrain.isSolid(headX, waistY) || terrain.isSolid(this.x, this.y - 18)) {
        this.dir = -this.dir;
        this.vx = this.dir * 0.85;
        this.state = STATE.WALKING;
        this.stepCount = 0;
        return;
      }

      // 최대 12단 완성 시: 바로 걷지 않고 꼭대기 계단에 서서 완성 축하 모션(26프레임) 돌입!
      if (this.stepCount >= this.maxSteps) {
        this.buildFinishTimer = 26;
        if (typeof SFX !== 'undefined' && SFX && SFX.playBuildFinish) {
          SFX.playBuildFinish();
        }
        if (particles) {
          particles.spawnBurst(this.x, this.y - 16, '#00ff88', 16, 2.5);
          particles.spawnBurst(this.x, this.y - 10, '#00f3ff', 12, 2.0);
        }
      }
    }
  }

  updateBlockingShield(particles, speedScale) {
    if (Math.random() < 0.25) {
      const angle = Math.random() * Math.PI * 2;
      const r = 16 + Math.random() * 4;
      particles.spawnBurst(this.x + Math.cos(angle) * r, this.y - 13 + Math.sin(angle) * r, '#00f3ff', 1, 0.6);
    }
  }

  render(ctx, actionSheetImg, isHovered = false) {
    if (this.state === STATE.DEAD || this.state === STATE.EXITING) return;

    ctx.save();
    ctx.translate(this.x, this.y);

    // --- Streamlined Head Icon Badge System ---
    const badges = [];

    // 1. Executing action badge (slow blinking)
    let executingIcon = null;
    let executingColor = '#00f3ff';
    if (this.state === STATE.PLASMA_CUTTING) {
      executingIcon = '⚡';
      executingColor = '#00f3ff';
    } else if (this.state === STATE.CLIMBING) {
      executingIcon = '🧗';
      executingColor = '#ffb700';
    } else if (this.state === STATE.THERMAL_DRILLING) {
      executingIcon = '🔥';
      executingColor = '#ff6600';
    } else if (this.state === STATE.DIAGONAL_MINING) {
      executingIcon = '⛏️';
      executingColor = '#f0a028';
    } else if (this.state === STATE.BUILDING_3D_PRINT) {
      if (this.buildFinishTimer > 0) {
        executingIcon = '✨';
        executingColor = '#00ff88';
      } else if (this.stepCount >= this.maxSteps - 3) {
        const left = this.maxSteps - this.stepCount;
        executingIcon = `🪜${left}`;
        executingColor = '#ffb700'; // 마지막 3단 주황색 경고 카운트다운!
      } else {
        executingIcon = '🪜';
        executingColor = '#00f3ff';
      }
    } else if (this.state === STATE.BLOCKING_SHIELD) {
      executingIcon = '🛡️';
      executingColor = '#00ff88';
    } else if (this.state === STATE.BEAM_SLIDING) {
      executingIcon = '⛸️';
      executingColor = '#00f3ff';
    } else if (this.state === STATE.FLOATING || (this.state === STATE.FALLING && this.hasAntiGrav)) {
      executingIcon = '🚀';
      executingColor = '#00ff88';
    }

    if (executingIcon) {
      badges.push({ icon: executingIcon, executing: true, color: executingColor });
    }

    // 2. Reserved skills (steady, no blinking)
    if (this.hasPlasmaCutter && this.state !== STATE.PLASMA_CUTTING) {
      badges.push({ icon: '⚡', executing: false, color: '#00f3ff' });
    }
    if (this.hasMagnetizer && this.state !== STATE.CLIMBING) {
      badges.push({ icon: '🧗', executing: false, color: '#ffb700' });
    }
    if (this.hasAntiGrav && this.state !== STATE.FLOATING && !(this.state === STATE.FALLING && this.hasAntiGrav)) {
      badges.push({ icon: '🚀', executing: false, color: '#00ff88' });
    }

    // Bomb countdown
    if (this.bombTimer > 0) {
      const secs = Math.ceil(this.bombTimer / 48);
      badges.push({ icon: `💣${secs}`, executing: true, color: '#ff2255' });
    }

    // Render badges horizontally centered above head at y = -32
    if (badges.length > 0) {
      ctx.save();
      const spacing = 16;
      const totalWidth = (badges.length - 1) * spacing;
      const startX = -totalWidth / 2;

      badges.forEach((b, idx) => {
        const bx = startX + idx * spacing;
        let alpha = 1.0;
        if (b.executing) {
          // Slow blink: rhythmic 16 frames on, 12 frames dimmed
          const isBlinkOn = (Math.floor(this.animFrame / 16) % 2 === 0);
          alpha = isBlinkOn ? 1.0 : 0.2;
        }

        ctx.globalAlpha = alpha;
        ctx.font = 'bold 12px "Apple Color Emoji", "Segoe UI Emoji", Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = b.color;
        ctx.fillText(b.icon, bx, -32);
      });
      ctx.restore();
    }

    if (isHovered) {
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.4)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, -12, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#00f3ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -12, 16, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (this.dir < 0) {
      ctx.scale(-1, 1);
    }

    if (actionSheetImg && actionSheetImg.complete && actionSheetImg.naturalWidth > 0) {
      let sx = 0, sy = 0, sw = 100, sh = 125;
      let destX = -10, destY = -26, destW = 20, destH = 26;

      if (this.bombTimer > 0) {
        const bombPhase = Math.max(0, Math.floor((240 - this.bombTimer) / 40)) % 6;
        const singleBombFrames = [
          { sx: 512, sy: 753, sw: 124, sh: 120 },
          { sx: 640, sy: 754, sw: 127, sh: 120 },
          { sx: 768, sy: 750, sw: 127, sh: 120 },
          { sx: 896, sy: 753, sw: 110, sh: 120 },
          { sx: 640, sy: 890, sw: 127, sh: 120 },
          { sx: 768, sy: 890, sw: 127, sh: 120 }
        ];
        const f = singleBombFrames[bombPhase];
        sx = f.sx; sy = f.sy; sw = f.sw; sh = f.sh;
        destW = 22; destH = 26; destY = -26; destX = -11;

      } else if (this.state === STATE.PLASMA_CUTTING) {
        const pulseFrame = this.cutSteps % 8;
        const isFiring = pulseFrame < 4;
        const blastCycle = isFiring ? (Math.floor(this.cutSteps * 0.4) % 3) : 0;
        const laserFrames = [
          { sx: 25, sy: 347, sw: 102, sh: 138 },
          { sx: 128, sy: 347, sw: 127, sh: 138 },
          { sx: 256, sy: 354, sw: 127, sh: 131 }
        ];
        const f = laserFrames[blastCycle];
        sx = f.sx; sy = f.sy; sw = f.sw; sh = f.sh;
        destW = 24; destH = 26; destX = -10; destY = -26;

        ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);

        ctx.save();
        if (isFiring) {
          // Intense cutting beam during rhythmic strike pulse
          ctx.strokeStyle = 'rgba(0, 243, 255, 0.45)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(10, -14);
          ctx.lineTo(34, -14);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(10, -14);
          ctx.lineTo(34, -14);
          ctx.stroke();

          ctx.fillStyle = '#ffb700';
          ctx.beginPath();
          ctx.arc(34, -14, 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Glowing ready nozzle during recharge interval
          ctx.fillStyle = '#00f3ff';
          ctx.beginPath();
          ctx.arc(12, -14, 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.restore();
        return;

      } else if (this.state === STATE.DIAGONAL_MINING) {
        const pulseFrame = this.cutSteps % 8;
        const isStriking = pulseFrame < 4;
        const blastCycle = isStriking ? (Math.floor(this.cutSteps * 0.4) % 3) : 0;
        const laserFrames = [
          { sx: 25, sy: 347, sw: 102, sh: 138 },
          { sx: 128, sy: 347, sw: 127, sh: 138 },
          { sx: 256, sy: 354, sw: 127, sh: 131 }
        ];
        const f = laserFrames[blastCycle];
        sx = f.sx; sy = f.sy; sw = f.sw; sh = f.sh;
        destW = 24; destH = 26; destX = -10; destY = -26;

        ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);

        ctx.save();
        if (isStriking) {
          ctx.strokeStyle = 'rgba(240, 160, 40, 0.55)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(8, -12);
          ctx.lineTo(24, 4);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(8, -12);
          ctx.lineTo(24, 4);
          ctx.stroke();

          ctx.fillStyle = '#ffaa00';
          ctx.beginPath();
          ctx.arc(24, 4, 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#ffb700';
          ctx.beginPath();
          ctx.arc(10, -10, 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.restore();
        return;



      } else if (this.state === STATE.BLOCKING_SHIELD) {
        sx = 535; sy = 142; sw = 104; sh = 140;
        destW = 20; destH = 26; destX = -10; destY = -26;

        ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);

        ctx.save();
        const pulse = (Math.sin(performance.now() * 0.003) * 0.5 + 0.5);
        
        const domeGrad = ctx.createRadialGradient(0, -13, 3, 0, -13, 18);
        domeGrad.addColorStop(0, 'rgba(0, 243, 255, 0.08)');
        domeGrad.addColorStop(0.7, `rgba(0, 150, 255, ${0.2 + pulse * 0.1})`);
        domeGrad.addColorStop(1.0, `rgba(0, 243, 255, ${0.45 + pulse * 0.25})`);
        ctx.fillStyle = domeGrad;
        ctx.beginPath();
        ctx.arc(0, -13, 17.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(0, 243, 255, ${0.85 + pulse * 0.15})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, -13, 17.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + pulse * 0.4})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.ellipse(0, -13, 15.5, 7, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, -30.5, 1.8, 0, Math.PI * 2);
        ctx.arc(0, 4.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
        return;

      } else if (this.state === STATE.CLIMBING) {
        const climbCycle = Math.floor(this.climbStep * 0.6) % 3;
        const climbFrames = [
          { sx: 23, sy: 527, sw: 117, sh: 179 },
          { sx: 189, sy: 526, sw: 123, sh: 181 },
          { sx: 355, sy: 526, sw: 124, sh: 181 }
        ];
        const f = climbFrames[climbCycle];
        sx = f.sx; sy = f.sy; sw = f.sw; sh = f.sh;
        destW = 20; destH = 28; destX = -18; destY = -27;

        ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);

        // Animate two magnetic arms reaching and gripping alternately!
        ctx.save();
        const armPhase = (this.climbStep * 0.8);
        const topArmY = -22 + Math.sin(armPhase) * 4;
        const botArmY = -10 - Math.sin(armPhase) * 4;

        ctx.fillStyle = '#00f3ff';
        ctx.fillRect(0, topArmY, 3, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(1, topArmY + 1, 2, 2);

        ctx.fillStyle = '#00f3ff';
        ctx.fillRect(0, botArmY, 3, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(1, botArmY + 1, 2, 2);
        ctx.restore();

        ctx.restore();
        return;

      } else if (this.state === STATE.BUILDING_3D_PRINT) {
        if (this.buildFinishTimer > 0) {
          // --- 레밍즈 완성 모션 (Victory / Cheer Pose) ---
          sx = 256; sy = 354; sw = 127; sh = 131;
          destW = 22; destH = 26; destX = -11; destY = -27;

          // 위아래 가벼운 환호 바운스
          const bounce = Math.sin(this.buildFinishTimer * 0.4) * 2;
          destY += bounce;

          ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);

          // 양손 끝 반짝이는 에너지 스파크
          ctx.save();
          ctx.fillStyle = '#00ff88';
          ctx.beginPath();
          ctx.arc(-8, destY + 4, 2.2, 0, Math.PI * 2);
          ctx.arc(8, destY + 4, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-8, destY + 4, 1.2, 0, Math.PI * 2);
          ctx.arc(8, destY + 4, 1.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // 계단 프로젝션 건설 모션
          const buildCycle = Math.floor(this.animFrame * 0.15) % 4;
          const buildFrames = [
            { sx: 535, sy: 531, sw: 88, sh: 175 },
            { sx: 661, sy: 531, sw: 88, sh: 178 },
            { sx: 787, sy: 531, sw: 88, sh: 178 },
            { sx: 912, sy: 531, sw: 88, sh: 178 }
          ];
          const f = buildFrames[buildCycle];
          sx = f.sx; sy = f.sy; sw = f.sw; sh = f.sh;
          destW = 20; destH = 28; destX = -10; destY = -28;
          ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);
        }

      } else if (this.state === STATE.FLOATING || (this.state === STATE.FALLING && this.hasAntiGrav)) {
        sx = 165; sy = 147; sw = 81; sh = 137;
        destW = 20; destH = 26; destX = -10; destY = -26;

        ctx.save();
        const thrusterFlicker = 8 + Math.sin(this.animFrame * 0.5) * 4;
        
        ctx.fillStyle = '#00f3ff';
        ctx.beginPath();
        ctx.moveTo(-6, -4);
        ctx.lineTo(-2, -4);
        ctx.lineTo(-4, -4 + thrusterFlicker);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(2, -4);
        ctx.lineTo(6, -4);
        ctx.lineTo(4, -4 + thrusterFlicker);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-4, -2, 1.5, 0, Math.PI * 2);
        ctx.arc(4, -2, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

      } else {
        // Uniform, fixed torso/head crop to eliminate horizontal stretching/squishing bug
        sx = 535; sy = 142; sw = 104; sh = 120;
        destW = 18; destH = 21; destX = -9; destY = -25;

        // Walk cycle timing
        const isWalking = (this.state === STATE.WALKING);
        const isSliding = (this.state === STATE.BEAM_SLIDING);
        const time = this.animFrame * 0.22;
        const stride = isWalking ? Math.sin(time) : 0;
        const lift = isWalking ? Math.cos(time) : 0;
        const walkBob = isWalking ? Math.abs(stride) * 1.5 : 0;

        // 1. Draw back leg & boot first (depth layering)
        let backStrideX = -stride * 4.5;
        let backLiftY = Math.max(0, -lift) * 3.5;
        let frontStrideX = stride * 4.5;
        let frontLiftY = Math.max(0, lift) * 3.5;

        if (isSliding) {
          // Subtle skate glide: front foot forward, back foot slightly trailing and raised 2px
          frontStrideX = 2.5;
          frontLiftY = 0;
          backStrideX = -3.0;
          backLiftY = 2.0;
        }

        const backFootX = 1 + backStrideX;
        const backFootY = -4.5 - backLiftY;

        ctx.save();
        // Back thigh / leg
        ctx.fillStyle = '#680a18';
        ctx.fillRect(backFootX + 0.5, -9 - walkBob, 3.5, 6);
        // Back boot
        ctx.fillStyle = '#8a0d20';
        ctx.fillRect(backFootX - 1, backFootY, 5, 4.5);
        ctx.fillStyle = '#00f3ff';
        ctx.fillRect(backFootX - 1, backFootY + 3.5, 5, 1.2);
        ctx.restore();

        // 2. Draw stable upper body (torso & helmet) with gentle vertical bob
        ctx.save();
        ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY - walkBob, destW, destH);
        ctx.restore();

        // 3. Draw front leg & boot (clearly visible stepping in front of torso)
        const frontFootX = -3.5 + frontStrideX;
        const frontFootY = -4.5 - frontLiftY;

        ctx.save();
        // Front thigh / leg
        ctx.fillStyle = '#9e0c25';
        ctx.fillRect(frontFootX + 0.5, -9 - walkBob, 3.5, 6);
        // Front boot
        ctx.fillStyle = '#e62244';
        ctx.fillRect(frontFootX - 1, frontFootY, 5, 4.5);
        ctx.fillStyle = '#00f3ff';
        ctx.fillRect(frontFootX - 1, frontFootY + 3.5, 5, 1.2);

        // Ground landing spark / subtle skate rail spark
        if ((isWalking && frontLiftY < 0.3 && Math.random() < 0.15) || (isSliding && Math.random() < 0.2)) {
          ctx.fillStyle = '#00f3ff';
          ctx.beginPath();
          ctx.arc(frontFootX + 1.5, 0, 1.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.restore();
        return;
      }

      ctx.drawImage(actionSheetImg, sx, sy, sw, sh, destX, destY, destW, destH);
    } else {
      this.renderHDChibiAstronaut(ctx);
    }

    ctx.restore();
  }

  renderHDChibiAstronaut(ctx) {
    const isWalking = (this.state === STATE.WALKING);
    const isSliding = (this.state === STATE.BEAM_SLIDING);
    const time = this.animFrame * 0.22;
    const stride = isWalking ? Math.sin(time) : 0;
    const lift = isWalking ? Math.cos(time) : 0;
    const walkBob = isWalking ? Math.abs(stride) * 1.5 : 0;

    // Back leg
    let backFootX = 1 - stride * 4.5;
    let backFootY = -4.5 - Math.max(0, -lift) * 3.5;
    // Front leg
    let frontFootX = -3.5 + stride * 4.5;
    let frontFootY = -4.5 - Math.max(0, lift) * 3.5;

    if (isSliding) {
      frontFootX = -1.0;
      frontFootY = -4.5;
      backFootX = -2.0;
      backFootY = -6.5;
    }

    ctx.fillStyle = '#680a18';
    ctx.fillRect(backFootX + 0.5, -9 - walkBob, 3.5, 6);
    ctx.fillStyle = '#8a0d20';
    ctx.fillRect(backFootX - 1, backFootY, 5, 4.5);
    ctx.fillStyle = '#00f3ff';
    ctx.fillRect(backFootX - 1, backFootY + 3.5, 5, 1.2);

    // Torso suit
    ctx.fillStyle = '#e62244';
    ctx.strokeStyle = '#3a0812';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-5.5, -12 - walkBob, 11, 8, 2.5);
    ctx.fill();
    ctx.stroke();

    // Helmet
    ctx.beginPath();
    ctx.arc(0, -18 - walkBob, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cyan visor
    ctx.fillStyle = '#00f3ff';
    ctx.beginPath();
    ctx.roundRect(-2, -21 - walkBob, 6.5, 5.5, 2.5);
    ctx.fill();

    // Front leg
    ctx.fillStyle = '#9e0c25';
    ctx.fillRect(frontFootX + 0.5, -9 - walkBob, 3.5, 6);
    ctx.fillStyle = '#e62244';
    ctx.fillRect(frontFootX - 1, frontFootY, 5, 4.5);
    ctx.fillStyle = '#00f3ff';
    ctx.fillRect(frontFootX - 1, frontFootY + 3.5, 5, 1.2);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NanoUnit, STATE };
}
