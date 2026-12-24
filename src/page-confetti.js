// Gold foil flecks and plum petals drift down over the open book while a leaf
// turns. The foil flashes as it tumbles; the petals fall flat and soft.
const FOILS = 150, PETALS = 64;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
const FOIL_TINTS = [[1, .83, .42], [1, .92, .62], [1, .72, .30], [1, .96, .80]];
const PETAL_TINTS = [[.93, .30, .36], [.98, .52, .58], [.86, .20, .28], [1, .72, .76]];

function makeLayer(T, count, additive) {
  const position = new Float32Array(count * 3);
  const tint = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const alpha = new Float32Array(count);
  const spin = new Float32Array(count);
  const vel = new Float32Array(count * 3);
  const age = new Float32Array(count);
  const ttl = new Float32Array(count);
  const baseSize = new Float32Array(count);
  const phase = new Float32Array(count);
  const sway = new Float32Array(count);
  const spinRate = new Float32Array(count);
  const geometry = new T.BufferGeometry();
  const attrs = {
    position: new T.BufferAttribute(position, 3),
    tint: new T.BufferAttribute(tint, 3),
    size: new T.BufferAttribute(size, 1),
    alpha: new T.BufferAttribute(alpha, 1),
    spin: new T.BufferAttribute(spin, 1)
  };
  for (const key in attrs) geometry.setAttribute(key, attrs[key].setUsage(T.DynamicDrawUsage));
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: additive ? T.AdditiveBlending : T.NormalBlending,
    uniforms: { drawing: { value: new T.Vector2() } },
    vertexShader: `
      uniform vec2 drawing;
      attribute vec3 tint;
      attribute float size;
      attribute float alpha;
      attribute float spin;
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSpin;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(size*drawing.y*.5*projectionMatrix[1][1]/max(.01,gl_Position.w),1.,72.);
        vTint=tint;
        vAlpha=alpha;
        vSpin=spin;
      }`,
    fragmentShader: additive ? `
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSpin;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float c=cos(vSpin),s=sin(vSpin);
        vec2 q=vec2(c*p.x-s*p.y,s*p.x+c*p.y);
        // The foil turns edge-on as it tumbles, so its width breathes.
        float flip=abs(cos(vSpin*2.3));
        float d=abs(q.x)/(.14+.52*flip)+abs(q.y)/.66;
        if(d>1.)discard;
        float edge=1.-smoothstep(.7,1.,d);
        gl_FragColor=vec4(vTint*(.5+.9*flip)*edge,vAlpha*edge);
        #include <colorspace_fragment>
      }` : `
      varying vec3 vTint;
      varying float vAlpha;
      varying float vSpin;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float c=cos(vSpin),s=sin(vSpin);
        vec2 q=vec2(c*p.x-s*p.y,s*p.x+c*p.y);
        // A teardrop petal, paler towards the tip with a faint centre vein.
        float width=.58*(1.-.35*q.y);
        float d=length(vec2(q.x/max(.05,width),q.y*.98));
        if(d>1.)discard;
        float soft=1.-smoothstep(.8,1.,d);
        float vein=exp(-abs(q.x)*14.)*.22;
        vec3 col=mix(vTint,vec3(1.,.88,.9),clamp(q.y*.5+.5,0.,1.)*.5+vein);
        gl_FragColor=vec4(col*(.86+.14*q.x),vAlpha*soft);
        #include <colorspace_fragment>
      }`
  });
  const points = new T.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 8;
  points.visible = false;
  points.onBeforeRender = renderer => renderer.getDrawingBufferSize(material.uniforms.drawing.value);
  return { count, additive, points, attrs, position, tint, size, alpha, spin, vel, age, ttl, baseSize, phase, sway, spinRate };
}

export function createConfetti(T, root) {
  const foil = makeLayer(T, FOILS, true), petals = makeLayer(T, PETALS, false);
  foil.points.name = 'Gold foil confetti';
  petals.points.name = 'Plum petals';
  root.add(petals.points, foil.points);
  let alive = 0;

  function release(layer) {
    const tints = layer.additive ? FOIL_TINTS : PETAL_TINTS;
    for (let i = 0; i < layer.count; i++) {
      const j = i * 3, c = pick(tints);
      // Staggered heights so the shower keeps arriving for a couple of seconds.
      layer.position[j] = rand(-5.6, 5.6);
      layer.position[j + 1] = rand(4.0, 7.6);
      layer.position[j + 2] = rand(-1.8, 2.9);
      layer.vel[j] = rand(-.22, .22); layer.vel[j + 1] = -rand(.7, 1.3); layer.vel[j + 2] = rand(-.08, .08);
      layer.tint[j] = c[0]; layer.tint[j + 1] = c[1]; layer.tint[j + 2] = c[2];
      layer.age[i] = 0; layer.ttl[i] = rand(4.4, 6.4);
      layer.baseSize[i] = layer.additive ? rand(.18, .32) : rand(.2, .32);
      layer.phase[i] = rand(0, 6.283); layer.sway[i] = rand(.15, .5);
      layer.spin[i] = rand(0, 6.283); layer.spinRate[i] = rand(1.2, 4.5) * (Math.random() < .5 ? -1 : 1);
      layer.size[i] = layer.baseSize[i]; layer.alpha[i] = 0;
    }
    layer.points.visible = true;
  }

  function step(layer, dt) {
    let live = 0;
    for (let i = 0; i < layer.count; i++) {
      if (layer.age[i] >= layer.ttl[i]) { layer.alpha[i] = 0; continue; }
      layer.age[i] += dt;
      if (layer.age[i] >= layer.ttl[i]) { layer.alpha[i] = 0; continue; }
      live++;
      const j = i * 3, t = layer.age[i];
      layer.position[j] += (layer.vel[j] + Math.sin(t * 1.7 + layer.phase[i]) * layer.sway[i]) * dt;
      layer.position[j + 1] += layer.vel[j + 1] * dt;
      layer.position[j + 2] += (layer.vel[j + 2] + Math.cos(t * 1.3 + layer.phase[i]) * layer.sway[i] * .4) * dt;
      layer.spin[i] += layer.spinRate[i] * dt;
      const fade = Math.min(1, t / .35) * Math.min(1, (layer.ttl[i] - t) / 1.3);
      layer.alpha[i] = .92 * fade * (layer.additive ? .35 + .65 * Math.abs(Math.sin(t * 5.5 + layer.phase[i])) : 1);
    }
    layer.points.visible = live > 0;
    if (live) for (const key in layer.attrs) layer.attrs[key].needsUpdate = true;
    return live;
  }

  return {
    // Start a fresh shower; the current one is replaced.
    shower() { release(foil); release(petals); alive = 1; },
    update(dt) {
      dt = Math.max(0, Math.min(dt, .32));
      if (!dt || !alive) return;
      alive = step(foil, dt) + step(petals, dt);
    },
    get active() { return alive > 0; }
  };
}
