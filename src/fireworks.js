// Midnight fireworks above the open book. Shells rise from behind the paper
// skyline and open into rose palms, ice / jade chrysanthemums with gold tips,
// champagne double rings with a rose-gold outer shell, gold brocade willows,
// violet rings, crimson peonies and blue-violet doubles. Sparks are defined in
// sRGB and converted to linear, so they stay saturated in the additive shader
// instead of cooling straight to white; trails, crackle, glitter and a soft
// afterglow follow the reference piece 星火跨年夜.
const lin = hex => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.pow(v / 255, 2.1));
};
const pal = (main, second, core, deep, tip, tipDeep, secondDeep) => ({
  main: lin(main), second: lin(second), core: lin(core), deep: lin(deep),
  tip: tip ? lin(tip) : null, tipDeep: tipDeep ? lin(tipDeep) : null,
  secondDeep: lin(secondDeep || deep)
});
const PALS = {
  pink: pal('#ff5cb4', '#ff9ed6', '#ffe6f5', '#b0155e'),
  ice: pal('#38b6ff', '#8fe0ff', '#e6f6ff', '#3c55ff', '#ffbf3a', '#d2630f'),
  jade: pal('#2fe08c', '#8ff2c0', '#eafff3', '#0e9a64', '#ffbf3a', '#d2630f'),
  gold: pal('#ffbe3c', '#ffe08a', '#fff3d4', '#e46f12'),
  rose: pal('#ff7ab4', '#ffc0dd', '#ffe9f3', '#c22a6c'),
  violet: pal('#a273ff', '#d4b4ff', '#f0e8ff', '#5b2bd6'),
  crimson: pal('#ff4646', '#ff9c7a', '#ffe9dc', '#c8181c'),
  goldrose: pal('#ffb23c', '#ff6fae', '#ffe9b8', '#ff7a1e', null, null, '#c92a72')
};
// [kind, palette] pairs — the order keeps the sky varied but never monotone.
const SHELLS = [
  ['palm', 'pink'], ['palm', 'pink'], ['chrys', 'ice'], ['chrys', 'ice'],
  ['double', 'goldrose'], ['double', 'goldrose'], ['willow', 'gold'], ['willow', 'gold'],
  ['chrys', 'jade'], ['ring', 'violet'], ['peony', 'crimson'], ['double', 'violet']
];
const GOLD = lin('#ffbf3a'), CHAMP = lin('#ffe08a'), EMBER = lin('#ff7a12');
const ROCKET = lin('#ffc457'), ROCKET_COOL = lin('#ff8a1e'), STEAM = lin('#ffe0b0'), STEAM_COOL = lin('#ff9a4a');
const TRAIL = 1, GLITTER = 2;
const TRAIL_RATE = 22, TRAIL_TIME = .52;
const CAPACITY = 14000;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
const smooth = (low, high, x) => { const f = Math.min(1, Math.max(0, (x - low) / (high - low))); return f * f * (3 - 2 * f); };
const mix = (a, b, t) => a + (b - a) * t;

export function createFireworks(T, root) {
  const position = new Float32Array(CAPACITY * 3);
  const vel = new Float32Array(CAPACITY * 3);
  const tint = new Float32Array(CAPACITY * 3);
  const tint2 = new Float32Array(CAPACITY * 3);
  const size = new Float32Array(CAPACITY);
  const alpha = new Float32Array(CAPACITY);
  const aux = new Float32Array(CAPACITY * 3);      // age, life fraction, flare
  const age = new Float32Array(CAPACITY);
  const ttl = new Float32Array(CAPACITY);
  const drag = new Float32Array(CAPACITY);
  const grav = new Float32Array(CAPACITY);
  const baseSize = new Float32Array(CAPACITY);
  const baseAlpha = new Float32Array(CAPACITY);
  const fadePow = new Float32Array(CAPACITY);
  const phase = new Float32Array(CAPACITY);
  const trailAcc = new Float32Array(CAPACITY);
  const flare = new Float32Array(CAPACITY);
  const flags = new Uint8Array(CAPACITY);
  const geometry = new T.BufferGeometry();
  const attrs = {
    position: new T.BufferAttribute(position, 3),
    tint: new T.BufferAttribute(tint, 3),
    tint2: new T.BufferAttribute(tint2, 3),
    size: new T.BufferAttribute(size, 1),
    alpha: new T.BufferAttribute(alpha, 1),
    aux: new T.BufferAttribute(aux, 3)
  };
  for (const key in attrs) geometry.setAttribute(key, attrs[key].setUsage(T.DynamicDrawUsage));
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { drawing: { value: new T.Vector2() } },
    vertexShader: `
      uniform vec2 drawing;
      attribute vec3 tint;
      attribute vec3 tint2;
      attribute float size;
      attribute float alpha;
      attribute vec3 aux;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vFlare;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(size*drawing.y*.5*projectionMatrix[1][1]/max(.01,gl_Position.w),1.,160.);
        // A brief warm-white flash at birth, then the spark cools into its colour.
        vTint=mix(tint,tint2,smoothstep(.08,.9,aux.y))+vec3(1.,.92,.78)*exp(-aux.x*12.)*.12;
        vAlpha=alpha;
        vFlare=aux.z;
      }`,
    fragmentShader: `
      varying vec3 vTint;
      varying float vAlpha;
      varying float vFlare;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        if(r>1.)discard;
        float core=exp(-r*5.5);
        float halo=exp(-r*2.)*(1.-r);
        // A thin four-point glint on the brightest sparks.
        float glint=(exp(-abs(p.x)*22.)*exp(-abs(p.y)*2.6)+exp(-abs(p.y)*22.)*exp(-abs(p.x)*2.6))*(1.-r);
        gl_FragColor=vec4(vTint*(1.05*core+.55*halo+vFlare*.9*glint),vAlpha*(.92*core+.48*halo+vFlare*.6*glint));
        #include <colorspace_fragment>
      }`
  });
  const points = new T.Points(geometry, material);
  points.name = 'New Year fireworks';
  points.frustumCulled = false;
  points.renderOrder = 7;
  points.visible = false;
  points.onBeforeRender = renderer => renderer.getDrawingBufferSize(material.uniforms.drawing.value);
  root.add(points);

  let cursor = 0, live = 0;
  const rockets = [];
  const pending = [];

  // Find a free slot near the cursor. A full sky overwrites the oldest sparks.
  function alloc(skip = -1) {
    for (let n = 0; n < 96; n++) {
      const i = (cursor + n) % CAPACITY;
      if (age[i] >= ttl[i]) { cursor = (i + 1) % CAPACITY; return i; }
    }
    let i = cursor; cursor = (cursor + 1) % CAPACITY;
    if (i === skip) { i = cursor; cursor = (cursor + 1) % CAPACITY; }
    return i;
  }

  function emit(x, y, z, vx, vy, vz, c0, c1, s, life, g = 1.15, d = .9, fade = 1.5, glow = 1, flag = 0, fl = 0, skip = -1) {
    const i = alloc(skip), j = i * 3;
    // A touch of scatter so a fresh shell opens as a small ball, not one white knot.
    position[j] = x + (Math.random() - .5) * .08; position[j + 1] = y + (Math.random() - .5) * .08; position[j + 2] = z + (Math.random() - .5) * .08;
    vel[j] = vx; vel[j + 1] = vy; vel[j + 2] = vz;
    tint[j] = c0[0]; tint[j + 1] = c0[1]; tint[j + 2] = c0[2];
    tint2[j] = c1[0]; tint2[j + 1] = c1[1]; tint2[j + 2] = c1[2];
    age[i] = 0; ttl[i] = life; drag[i] = d; grav[i] = g;
    baseSize[i] = s; baseAlpha[i] = glow; fadePow[i] = fade;
    phase[i] = Math.random() * 6.283; trailAcc[i] = 0; flags[i] = flag; flare[i] = fl;
    size[i] = s * .7; alpha[i] = glow;
    aux[j] = 0; aux[j + 1] = 0; aux[j + 2] = fl;
    return i;
  }

  function shell(x, y, z, palKey, scale = 1, kind = 'peony') {
    const P = PALS[palKey] || PALS.gold;
    const up = .28;
    const sphere = (count, speedMin, speedRange, colourOf, flagOf) => {
      for (let n = 0; n < count; n++) {
        const theta = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, ring = Math.sqrt(1 - u * u);
        const speed = (speedMin + Math.pow(Math.random(), .55) * speedRange) * scale;
        const c = colourOf(n);
        emit(x, y, z, ring * Math.cos(theta) * speed, u * speed + up, ring * Math.sin(theta) * speed * .78,
          c[0], c[1], rand(.2, .32) * scale, rand(1.3, 2.6), 1.05, .86, 1.2, 1, flagOf(n), .9);
      }
    };
    if (kind === 'willow') {
      // Long gold strands that droop under their own weight.
      const count = Math.round(rand(110, 140) * scale);
      for (let n = 0; n < count; n++) {
        const theta = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, ring = Math.sqrt(1 - u * u);
        const speed = (.8 + Math.pow(Math.random(), .6) * 1.3) * scale;
        emit(x, y, z, ring * Math.cos(theta) * speed, u * speed + .5, ring * Math.sin(theta) * speed * .78,
          Math.random() < .7 ? P.main : P.second, P.deep, rand(.16, .24) * scale, rand(2.6, 3.7), 1.28, .52, 1.6, .95, TRAIL, .8);
      }
    } else if (kind === 'ring') {
      // A tilted hoop of sparks around a small inner bloom.
      const tilt = rand(-.55, .55), roll = rand(0, Math.PI);
      const ct = Math.cos(tilt), st = Math.sin(tilt), cr = Math.cos(roll), sr = Math.sin(roll);
      const count = Math.round(84 * Math.max(.7, scale));
      for (let k = 0; k < count; k++) {
        const a = k / count * Math.PI * 2, px = Math.cos(a), py = Math.sin(a);
        const speed = 2.0 * scale * rand(.97, 1.03);
        emit(x, y, z, (px * cr - py * sr * ct) * speed, (px * sr + py * cr * ct) * speed + up * .6, py * st * speed * .78,
          P.main, P.deep, .24 * scale, rand(1.6, 2.2), .8, .8, 1.3, 1, GLITTER, .9);
      }
      sphere(Math.round(46 * scale), .45, .8, () => [P.second, P.deep], () => 0);
    } else if (kind === 'double') {
      sphere(Math.round(rand(90, 110) * scale), 1.0, 1.6,
        n => Math.random() < .2 || n % 3 === 0 ? [P.second, P.secondDeep] : [P.main, P.deep],
        () => Math.random() < .25 ? GLITTER : 0);
      sphere(Math.round(rand(48, 60) * scale), .45, .8, () => [P.core, P.main], () => 0);
    } else if (kind === 'palm') {
      // A few thick rising arms, each a short run of coloured sparks.
      const arms = Math.round(rand(6, 8));
      for (let a = 0; a < arms; a++) {
        const theta = Math.random() * Math.PI * 2, u = Math.random() * .9, ring = Math.sqrt(1 - u * u);
        const dx = ring * Math.cos(theta), dy = u * .8 + .25, dz = ring * Math.sin(theta) * .78, len = Math.hypot(dx, dy, dz);
        for (let k = 0; k < 14; k++) {
          const f = k / 13, speed = (.9 + 1.9 * f) * scale / len;
          emit(x, y, z, dx * speed, dy * speed + .3, dz * speed, k % 3 ? P.main : P.second, P.deep,
            (.3 - .12 * f) * scale, rand(1.6, 2.4), 1.1, .7, 1.3, 1, TRAIL, .8);
        }
      }
      // Fine sparkling mist ring around the arms.
      sphere(Math.round(56 * scale), 1.3, .9, () => [P.second, P.deep], () => GLITTER);
    } else {
      // Peony / chrysanthemum: vivid strands, with gold-tipped sparks on chrys.
      const trail = kind === 'chrys';
      const tip = trail && P.tip;
      sphere(Math.round(rand(128, 152) * scale), 1.0, 1.6,
        n => {
          if (tip && n % 4 === 0) return [P.tip, P.tipDeep];
          const r = Math.random();
          return r < .16 ? [P.core, P.deep] : r < .78 ? [P.main, P.deep] : [P.second, P.deep];
        },
        n => {
          if (tip && n % 4 === 0) return TRAIL | GLITTER;
          return trail ? TRAIL : Math.random() < .3 ? GLITTER : 0;
        });
    }
    // A short warm flash and a soft coloured afterglow mark the heart of the shell.
    emit(x, y, z, 0, 0, 0, [1, .95, .82], [1, .8, .5], .42 * scale, .26, 0, 0, 1, 1.0, 0, 1.2);
    emit(x, y, z, 0, .06, 0, P.main, P.deep, 2.1 * scale, rand(.7, 1.0), 0, 0, 2.2, .12, 0, 0);
    // Slow golden embers rain down from every burst.
    const embers = Math.round(rand(22, 36) * scale);
    for (let n = 0; n < embers; n++) {
      const a = Math.random() * Math.PI * 2, r = rand(.4, 1.9) * scale;
      emit(x, y, z, Math.cos(a) * r * .5, rand(-.15, .55), Math.sin(a) * r * .35,
        GOLD, EMBER, rand(.1, .15), rand(2.2, 3.4), .55, .62, 1.8, .62);
    }
  }

  function rocket(x, y, z, palKey, scale, kind) {
    // Start low behind the paper skyline, climb to the chosen apex.
    rockets.push({
      x0: x * .72 + rand(-.5, .5), y0: rand(1.5, 2.1), z0: z + rand(-.4, .4),
      x, y, z, t: 0, dur: rand(.55, .86), palKey, scale, kind,
      steam: 0, wob: rand(0, 6.283), wobble: rand(.04, .15)
    });
  }

  // Blooms open in the band of sky below the chapter title, so the whole
  // flower stays in frame instead of being cut off at the top edge.
  function schedule(count, spread, scale = 1) {
    for (let n = 0; n < count; n++) {
      const [kind, palKey] = pick(SHELLS);
      pending.push({
        wait: Math.random() * spread + n * (spread / Math.max(2, count * 2.6)),
        x: rand(-4.3, 4.3), y: rand(3.3, 4.5), z: rand(-3.2, -1.2),
        palKey, scale: scale * rand(.9, 1.12), kind
      });
    }
  }

  return {
    // A short burst: the clock tower lights the first shells.
    show() { if (!live && !pending.length && !rockets.length) schedule(8, 2.6, 1.02); },
    launch(n = 1, spread = .8) { schedule(n, spread, 1); },
    // A single shell aimed at the point the reader tapped in the night sky.
    launchAt(x, y, z = -2.1, scale = 1.04) {
      const [kind, palKey] = pick(SHELLS);
      pending.push({
        wait: 0, x, y, z, palKey,
        scale: scale * rand(.95, 1.1), kind
      });
    },
    // A small distant shell for the quiet lulls between the reader's volleys.
    ambient() {
      const [kind, palKey] = pick(SHELLS);
      pending.push({
        wait: 0, x: rand(-4.7, 4.7), y: rand(3.6, 4.7), z: rand(-3.9, -3.1),
        palKey, scale: rand(.5, .68), kind
      });
    },
    // A close crackle at the tapped firecracker, firework cart or stall.
    pop(x, y, z, scale = .42) {
      shell(x, y, z, 'crimson', scale, 'peony');
      const colours = [lin('#ffd27a'), lin('#ff4a3a'), lin('#ffc257')];
      for (let n = 0; n < 26; n++) {
        const a = Math.random() * Math.PI * 2, r = rand(.35, 1.5);
        emit(x, y, z, Math.cos(a) * r * .42, rand(.15, .95), Math.sin(a) * r * .28,
          colours[n % 3], EMBER, rand(.09, .15), rand(.35, .8), .85, 1.35, 1.1, .95, GLITTER, .6);
      }
    },
    // New Year's Eve midnight: a longer, denser volley with a grand finale.
    finale() {
      schedule(30, 5.2, 1.14);
      const big = [[2.0, 0, 4.3, -2, 'gold', 1.5, 'willow'], [2.9, 2.7, 4.1, -2.4, 'goldrose', 1.35, 'double'],
        [3.7, -2.8, 4.2, -2.2, 'ice', 1.35, 'chrys'], [4.5, 0, 4.3, -1.8, 'violet', 1.65, 'ring'], [5.3, 0, 4.5, -2.1, 'gold', 1.8, 'willow']];
      for (const [wait, x, y, z, palKey, scale, kind] of big) pending.push({ wait, x, y, z, palKey, scale, kind });
    },
    update(dt) {
      dt = Math.max(0, Math.min(dt, .32));
      if (!dt) return;
      // Scheduled shells.
      for (let i = pending.length - 1; i >= 0; i--) {
        const shot = pending[i];
        shot.wait -= dt;
        if (shot.wait <= 0) {
          rocket(shot.x, shot.y, shot.z, shot.palKey, shot.scale, shot.kind);
          pending.splice(i, 1);
        }
      }
      // Rising shells and their thin trails.
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.t += dt;
        const f = Math.min(1, r.t / r.dur), ease = 1 - (1 - f) * (1 - f);
        const sway = Math.sin(r.t * 11 + r.wob) * r.wobble * (1 - f);
        const x = r.x0 + (r.x - r.x0) * ease + sway, y = r.y0 + (r.y - r.y0) * ease,
          z = r.z0 + (r.z - r.z0) * ease;
        emit(x, y, z, rand(-.08, .08), rand(-.35, -.12), rand(-.08, .08),
          ROCKET, ROCKET_COOL, rand(.16, .22), .5, .2, .4, .8, .95, 0, .6);
        r.steam += dt;
        while (r.steam > .03) {
          r.steam -= .03;
          emit(x + rand(-.06, .06), y - rand(.05, .22), z, rand(-.1, .1), rand(-.5, -.2), 0,
            STEAM, STEAM_COOL, rand(.06, .09), rand(.28, .5), .35, 1.2, 1.6, .55);
        }
        if (f >= 1) {
          shell(x, y, z, r.palKey, r.scale, r.kind);
          rockets.splice(i, 1);
        }
      }
      // Integrate every live spark. Trails are dropped while the sky is busy.
      const trails = live < CAPACITY * .7;
      let count = 0;
      for (let i = 0; i < CAPACITY; i++) {
        if (age[i] >= ttl[i]) { alpha[i] = 0; size[i] = 0; continue; }
        age[i] += dt;
        if (age[i] >= ttl[i]) { alpha[i] = 0; size[i] = 0; continue; }
        count++;
        const j = i * 3, k = Math.exp(-drag[i] * dt);
        vel[j] *= k; vel[j + 1] -= grav[i] * dt; vel[j + 2] *= k;
        position[j] += vel[j] * dt;
        position[j + 1] += vel[j + 1] * dt;
        position[j + 2] += vel[j + 2] * dt;
        const u = age[i] / ttl[i], fade = Math.pow(1 - u, fadePow[i]) * (1 - Math.pow(1 - Math.min(1, age[i] / .06), 2));
        const glitter = flags[i] & GLITTER;
        const flicker = glitter ? .30 + .70 * Math.abs(Math.sin(age[i] * 23 + phase[i])) : .86 + .14 * Math.sin(age[i] * 29 + phase[i]);
        size[i] = baseSize[i] * (.62 + .38 * fade);
        alpha[i] = baseAlpha[i] * fade * flicker;
        aux[j] = age[i]; aux[j + 1] = u; aux[j + 2] = flare[i];
        if (trails && (flags[i] & TRAIL) && age[i] < TRAIL_TIME) {
          // A fading streak left behind each spark of a chrysanthemum, willow or palm.
          trailAcc[i] += dt * TRAIL_RATE;
          while (trailAcc[i] >= 1) {
            trailAcc[i] -= 1;
            const m = smooth(.08, .9, u);
            emit(position[j] + rand(-.02, .02), position[j + 1] + rand(-.02, .02), position[j + 2],
              vel[j] * -.05 + rand(-.05, .05), vel[j + 1] * -.05 + rand(-.05, .05), vel[j + 2] * -.05,
              [mix(tint[j], tint2[j], m), mix(tint[j + 1], tint2[j + 1], m), mix(tint[j + 2], tint2[j + 2], m)],
              [tint2[j], tint2[j + 1], tint2[j + 2]],
              baseSize[i] * .4, rand(.26, .44), .25, 1.4, 1.4, .5, 0, 0, i);
          }
        }
        if (glitter && u > .42 && u < .97 && Math.random() < dt * 5) {
          // White-hot crackle as the spark burns out.
          emit(position[j] + rand(-.05, .05), position[j + 1] + rand(-.05, .05), position[j + 2],
            vel[j] * .12 + rand(-.2, .2), vel[j + 1] * .12 + rand(-.2, .2), vel[j + 2] * .12,
            [1, 1, .94], [1, .9, .6], rand(.09, .14), rand(.1, .22), .2, 1, .6, 1.3, 0, 1, i);
        }
      }
      live = count;
      points.visible = live > 0 || rockets.length > 0 || pending.length > 0;
      if (points.visible) {
        for (const key in attrs) attrs[key].needsUpdate = true;
      }
    },
    get active() { return live > 0 || rockets.length > 0 || pending.length > 0; }
  };
}
