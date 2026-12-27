(() => {
  // lib/random.ts
  function random(seed) {
    return () => {
      seed = seed + 1831565813 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // lib/sound.ts
  var CALLS = [
    [0, 0.86],
    [1.01, 0.7],
    [1.86, 0.53],
    [2.54, 0.44],
    [3.13, 0.42],
    [3.7, 0.32],
    [4.17, 0.46]
  ];
  var FLOCK = [4.78, 2.7];
  var crowsDid = (what) => window.dispatchEvent(new CustomEvent("crows", { detail: what }));
  var between = (a, b) => a + Math.random() * (b - a);
  function createSound(src) {
    let ctx = null;
    let out;
    let echo;
    let calls = null;
    let noise;
    let on = false;
    let next = 0;
    function setUp() {
      ctx = new AudioContext();
      const limit = ctx.createDynamicsCompressor();
      out = ctx.createGain();
      out.gain.value = 0;
      out.connect(limit).connect(ctx.destination);
      const rate = ctx.sampleRate;
      const hall = ctx.createBuffer(2, rate * 3, rate);
      for (let c = 0; c < 2; c++) {
        const d = hall.getChannelData(c);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2;
      }
      echo = ctx.createConvolver();
      echo.buffer = hall;
      const wet = ctx.createGain();
      wet.gain.value = 0.55;
      echo.connect(wet).connect(out);
      noise = ctx.createBuffer(1, rate * 4, rate);
      const n = noise.getChannelData(0);
      for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
      const wind = ctx.createBufferSource();
      wind.buffer = noise;
      wind.loop = true;
      const low = ctx.createBiquadFilter();
      low.type = "bandpass";
      low.frequency.value = 240;
      low.Q.value = 0.6;
      const level = ctx.createGain();
      level.gain.value = 0.05;
      const swell = ctx.createOscillator();
      swell.frequency.value = 0.07;
      const depth = ctx.createGain();
      depth.gain.value = 0.028;
      swell.connect(depth).connect(level.gain);
      wind.connect(low).connect(level).connect(out);
      wind.start();
      swell.start();
      fetch(src).then((res) => res.arrayBuffer()).then((bytes) => ctx.decodeAudioData(bytes)).then((buffer) => {
        calls = buffer;
        if (on) play("burst");
      }).catch(() => {
      });
    }
    function send(node, gain, pan, far) {
      const g = ctx.createGain();
      g.gain.value = gain;
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      node.connect(g).connect(p);
      const dry = ctx.createGain();
      dry.gain.value = 1 - far * 0.75;
      p.connect(dry).connect(out);
      p.connect(echo);
    }
    function call(delay, gain, far = Math.random(), clip = CALLS[Math.random() * CALLS.length | 0]) {
      if (!calls) return;
      const voice = ctx.createBufferSource();
      voice.buffer = calls;
      voice.playbackRate.value = between(0.82, 1.04);
      const air = ctx.createBiquadFilter();
      air.type = "lowpass";
      air.frequency.value = 7e3 - far * 4500;
      voice.connect(air);
      send(air, gain * (1 - far * 0.5), between(-0.9, 0.9), far);
      voice.start(ctx.currentTime + delay, clip[0], clip[1]);
    }
    function wings(delay, beats, gain) {
      const from = ctx.currentTime + delay;
      const air = ctx.createBufferSource();
      air.buffer = noise;
      const tone = ctx.createBiquadFilter();
      tone.type = "bandpass";
      tone.frequency.value = between(420, 900);
      tone.Q.value = 0.8;
      const flap = ctx.createGain();
      flap.gain.value = 0;
      const gap = between(0.075, 0.115);
      for (let i = 0; i < beats; i++) {
        const t = from + i * gap;
        flap.gain.setValueAtTime(1e-4, t);
        flap.gain.exponentialRampToValueAtTime(1 - i / beats * 0.7, t + gap * 0.3);
        flap.gain.exponentialRampToValueAtTime(0.02, t + gap * 0.95);
      }
      flap.gain.linearRampToValueAtTime(0, from + beats * gap);
      air.connect(tone).connect(flap);
      send(flap, gain, between(-0.8, 0.8), 0.25);
      air.start(from, between(0, 2), beats * gap + 0.05);
    }
    function play(what) {
      if (!on || !ctx) return;
      if (what === "scatter") {
        wings(0, 7, 0.3);
        wings(0.06, 9, 0.22);
        if (Math.random() < 0.55) call(between(0.05, 0.25), 0.3, between(0.1, 0.5));
        return;
      }
      call(0, 0.3, 0.45, FLOCK);
      for (let i = 0; i < 4; i++) call(between(0.1, 2.2), 0.42);
      for (let i = 0; i < 9; i++) wings(between(0, 1.3), 8 + (Math.random() * 10 | 0), 0.26);
    }
    function wait() {
      clearTimeout(next);
      next = window.setTimeout(() => {
        if (on && ctx?.state === "running") call(0, 0.3, between(0.6, 1));
        wait();
      }, between(7e3, 16e3));
    }
    return {
      /** Must be called from a click: browsers block sound before one. */
      start() {
        on = true;
        if (!ctx) setUp();
        ctx.resume();
        out.gain.setTargetAtTime(0.9, ctx.currentTime, 0.12);
        play("burst");
        wait();
      },
      stop() {
        on = false;
        clearTimeout(next);
        if (!ctx) return;
        out.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
        window.setTimeout(() => !on && ctx?.suspend(), 700);
      },
      play,
      close() {
        on = false;
        clearTimeout(next);
        ctx?.close();
        ctx = null;
      }
    };
  }
  function mountSound(root) {
    const button = root.querySelector("button");
    const card = root.querySelector("[data-card]");
    const player = root.querySelector("[data-player]");
    const sound = createSound(root.dataset.crows);
    let on = false;
    function toggle() {
      on = !on;
      button.setAttribute("aria-pressed", String(on));
      card.hidden = !on;
      if (on) {
        sound.start();
        window.dispatchEvent(new Event("crows-startle"));
        if (player.dataset.player) {
          const frame = document.createElement("iframe");
          const id = player.dataset.player;
          frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&loop=1&playlist=${id}&playsinline=1&enablejsapi=1`;
          frame.allow = "autoplay; encrypted-media";
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          frame.title = "Senya, on YouTube";
          frame.onload = () => {
            const quieter = JSON.stringify({ event: "command", func: "setVolume", args: [45] });
            setTimeout(() => frame.contentWindow?.postMessage(quieter, "*"), 900);
          };
          player.replaceChildren(frame);
        }
      } else {
        sound.stop();
        if (player.dataset.player) player.replaceChildren();
      }
    }
    const onCrows = (e) => sound.play(e.detail);
    button.addEventListener("click", toggle);
    window.addEventListener("crows", onCrows);
    return () => {
      button.removeEventListener("click", toggle);
      window.removeEventListener("crows", onCrows);
      sound.close();
    };
  }

  // lib/flock.ts
  var CROW_VERT = `#version 300 es
in vec2 aCorner;
in vec4 aBird;  // x, y, angle, size
in vec4 aState; // lift, seedA, seedB, facing
uniform vec2 uRes;
uniform float uTime, uExit;
out vec2 vUv;
out float vAlpha, vTint, vDark;

void main() {
  float a = aState.y, b = aState.z, lift = aState.x;
  float go = smoothstep(a * .35, a * .35 + .65, uExit);
  vec2 pos = aBird.xy;
  float size = aBird.w, facing = aState.w;
  vDark = 0.;

  if (go > 0.) {
    float span = max(uRes.x, uRes.y), turn = b * 6.2832;
    bool near = fract(a * 57.31 + b * 13.7) < .09;
    // A few pass close and cover the screen. The rest leave it.
    vec2 to = near
      ? vec2(fract(a * 91.7), fract(b * 47.3)) * uRes
      : pos + vec2(cos(turn), sin(turn) - .6) * span;
    vec2 way = to - pos;
    pos += way * go * go + vec2(-way.y, way.x) * .25 * sin(go * 3.1416) * (a - .5);
    size = mix(size, near ? span * (.26 + .1 * b) : size * 2., go * go * go);
    if (go > .02) facing = way.x < 0. ? -1. : 1.;
    if (near) vDark = smoothstep(.35, .8, go);
    lift = max(lift, min(1., go * 8.));
  }

  float frame = floor(mod(uTime * (9. + a * 5.) + b * 8., 8.));
  vec2 cell = vec2(mod(frame, 4.), floor(frame / 4.));
  vUv = (cell + (aCorner * .492 + .5)) / vec2(4., 2.);
  vAlpha = smoothstep(.02, .3, lift);
  vTint = 1. - smoothstep(.1, .75, lift);

  vec2 p = vec2(aCorner.x * facing, aCorner.y) * size * mix(.6, 1., lift);
  float s = sin(aBird.z), k = cos(aBird.z);
  p = vec2(p.x * k - p.y * s, p.x * s + p.y * k) + pos;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`;
  var CROW_FRAG = `#version 300 es
precision mediump float;
uniform sampler2D uCrows;
uniform vec3 uInk, uNight;
in vec2 vUv;
in float vAlpha, vTint, vDark;
out vec4 color;
void main() {
  vec4 t = texture(uCrows, vUv);
  vec3 c = mix(t.rgb, uInk * t.a, vTint * .85);
  c = mix(c, uNight * t.a, vDark);
  color = vec4(c, t.a) * vAlpha;
}`;
  var TEXT_VERT = `#version 300 es
in vec2 aCorner;
uniform vec4 uBox; // x, y, width, height
uniform vec2 uRes;
out vec2 vUv;
void main() {
  vUv = aCorner * .5 + .5;
  vec2 p = uBox.xy + vUv * uBox.zw;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`;
  var TEXT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uGlyphs, uHome;
uniform vec4 uBox;
uniform float uGap;
uniform vec3 uInk;
in vec2 vUv;
out vec4 color;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec2 px = vUv * uBox.zw;
  // Long slanted noise, so the letters tear like feathers.
  vec2 q = mat2(.8, -.6, .6, .8) * px / uGap;
  float n = noise(q * vec2(.7, 3.2)) * .7 + noise(q * vec2(2., 7.)) * .3;
  float home = texture(uHome, vUv).r * 1.25;
  float a = texture(uGlyphs, vUv).a * smoothstep(n, n + .25, home);
  color = vec4(uInk * a, a);
}`;
  var STRIDE = 8;
  var smooth = (from, to, v) => {
    const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
    return t * t * (3 - 2 * t);
  };
  function createFlock({ canvas, runs, source, still, onReady }) {
    const context = canvas.getContext("webgl2", { antialias: false, alpha: true });
    if (!context) return null;
    const gl = context;
    function compile(vert, frag) {
      const program = gl.createProgram();
      for (const [type, code] of [
        [gl.VERTEX_SHADER, vert],
        [gl.FRAGMENT_SHADER, frag]
      ]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, code);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.bindAttribLocation(program, 0, "aCorner");
      gl.linkProgram(program);
      return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
    }
    const crowProgram = compile(CROW_VERT, CROW_FRAG);
    const textProgram = compile(TEXT_VERT, TEXT_FRAG);
    if (!crowProgram || !textProgram) return null;
    const at = (p, name) => gl.getUniformLocation(p, name);
    const crow = {
      res: at(crowProgram, "uRes"),
      time: at(crowProgram, "uTime"),
      exit: at(crowProgram, "uExit"),
      crows: at(crowProgram, "uCrows"),
      ink: at(crowProgram, "uInk"),
      night: at(crowProgram, "uNight")
    };
    const text = {
      res: at(textProgram, "uRes"),
      box: at(textProgram, "uBox"),
      gap: at(textProgram, "uGap"),
      glyphs: at(textProgram, "uGlyphs"),
      home: at(textProgram, "uHome"),
      ink: at(textProgram, "uInk")
    };
    const corners = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [name, offset] of [
      ["aBird", 0],
      ["aState", 4]
    ]) {
      const slot = gl.getAttribLocation(crowProgram, name);
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, 4, gl.FLOAT, false, STRIDE * 4, offset * 4);
      gl.vertexAttribDivisor(slot, 1);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const texture = (unit, min) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    };
    texture(0, gl.LINEAR_MIPMAP_LINEAR);
    texture(1, gl.LINEAR);
    texture(2, gl.LINEAR);
    let width = 0;
    let height = 0;
    let gap = 10;
    let count = 0;
    let total = 0;
    let data = new Float32Array(0);
    let spots = [];
    let vel = new Float32Array(0);
    let wait = new Float32Array(0);
    let homes = new Float32Array(0);
    const box = { x: 0, y: 0, w: 0, h: 0 };
    let cols = 0;
    let rows = 0;
    let owner = new Int32Array(0);
    let cells = new Uint8Array(0);
    let clock = 0;
    let exit = 0;
    let frame = 0;
    let last = 0;
    let active = true;
    let landed = still;
    const pointer = { x: -9999, y: -9999, heat: 0 };
    let quietUntil = 0;
    let ink = [1, 1, 1];
    let night = [0, 0, 0];
    function readColors() {
      const css2 = getComputedStyle(canvas);
      const read = (name, old) => {
        const hex = css2.getPropertyValue(name).trim().replace("#", "");
        return hex.length === 6 ? [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) : old;
      };
      ink = read("--ink", ink);
      night = read("--night", night);
    }
    function startle() {
      if (!ready || still || exit > 0.05) return;
      for (let i = 0; i < count; i++) {
        wait[i] = 0;
        vel[i * 2] += (Math.random() - 0.5) * 22;
        vel[i * 2 + 1] -= 5 + Math.random() * 14;
      }
    }
    function readHeading(ratio) {
      const base = canvas.getBoundingClientRect();
      const rects = runs.map((run) => run.getBoundingClientRect());
      const pad = 12;
      box.x = Math.min(...rects.map((r) => r.left)) - base.left - pad;
      box.y = Math.min(...rects.map((r) => r.top)) - base.top - pad;
      box.w = Math.max(...rects.map((r) => r.right)) - base.left + pad - box.x;
      box.h = Math.max(...rects.map((r) => r.bottom)) - base.top + pad - box.y;
      const page = document.createElement("canvas");
      page.width = Math.ceil(box.w * ratio);
      page.height = Math.ceil(box.h * ratio);
      const ctx = page.getContext("2d", { willReadFrequently: true });
      ctx.scale(ratio, ratio);
      runs.forEach((run, i) => {
        const css2 = getComputedStyle(run);
        ctx.font = `${css2.fontWeight} ${css2.fontSize} ${css2.fontFamily}`;
        const word = run.textContent ?? "";
        const m = ctx.measureText(word);
        const up = m.fontBoundingBoxAscent;
        const x = rects[i].left - base.left - box.x;
        const y = rects[i].top - base.top - box.y;
        ctx.fillText(word, x, y + (rects[i].height - up - m.fontBoundingBoxDescent) / 2 + up);
      });
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page);
      const { data: px } = ctx.getImageData(0, 0, page.width, page.height);
      const inside = (x, y) => px[(y * ratio | 0) * page.width * 4 + (x * ratio | 0) * 4 + 3] > 127;
      let area = 0;
      for (let y = 0; y < box.h; y += 3) for (let x = 0; x < box.w; x += 3) if (inside(x, y)) area += 9;
      gap = Math.sqrt(area / (width < 700 ? 380 : 820));
      const rnd = random(7);
      spots = [];
      for (let y = gap / 2; y < box.h; y += gap) {
        for (let x = gap / 2; x < box.w; x += gap) {
          const sx = x + (rnd() - 0.5) * gap * 0.5;
          const sy = y + (rnd() - 0.5) * gap * 0.5;
          if (inside(sx, sy)) spots.push(box.x + sx, box.y + sy);
        }
      }
      cols = Math.ceil(box.w / gap) * 2;
      rows = Math.ceil(box.h / gap) * 2;
      owner = new Int32Array(cols * rows);
      cells = new Uint8Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = box.x + (c + 0.5) / cols * box.w;
          const y = box.y + (r + 0.5) / rows * box.h;
          let best = Infinity;
          for (let i = 0; i < spots.length; i += 2) {
            const d = (spots[i] - x) ** 2 + (spots[i + 1] - y) ** 2;
            if (d < best) {
              best = d;
              owner[r * cols + c] = i / 2;
            }
          }
        }
      }
    }
    function build() {
      readColors();
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      readHeading(Math.min(devicePixelRatio || 1, 2));
      const rnd = random(11);
      const small = width < 700;
      count = spots.length / 2;
      total = count + (still ? 0 : small ? 5 : 9);
      data = new Float32Array(total * STRIDE);
      vel = new Float32Array(total * 2);
      wait = new Float32Array(total);
      homes = new Float32Array(count).fill(landed ? 1 : 0);
      const from = source.getBoundingClientRect();
      const base = canvas.getBoundingClientRect();
      const cx = from.left - base.left + from.width / 2;
      const cy = from.top - base.top + from.height * 0.5;
      for (let i = 0; i < total; i++) {
        const d = i * STRIDE;
        const stray = i >= count;
        const turn = rnd() * Math.PI * 2;
        const out = Math.sqrt(rnd());
        const wing = small ? 17 : 27;
        if (stray) {
          data[d] = rnd() * width;
          data[d + 1] = (0.06 + rnd() * 0.4) * height;
          data[d + 3] = wing * (0.8 + rnd() ** 2 * 1.9);
          vel[i * 2] = (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.8);
        } else {
          data[d] = landed ? spots[i * 2] : cx + Math.cos(turn) * out * from.width * 0.24;
          data[d + 1] = landed ? spots[i * 2 + 1] : cy + Math.sin(turn) * out * from.height * 0.2;
          data[d + 3] = wing * (0.65 + rnd() ** 2 * 1.15);
          vel[i * 2] = Math.cos(turn) * (5 + rnd() * 13) * (small ? 0.55 : 1);
          vel[i * 2 + 1] = (Math.sin(turn) * 8 - 7) * (small ? 0.7 : 1);
          wait[i] = landed ? 0 : rnd() ** 1.3 * 70;
        }
        data[d + 4] = stray ? 1 : 0;
        data[d + 5] = rnd();
        data[d + 6] = rnd();
        data[d + 7] = 1;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    }
    function step(dt) {
      const fast = Math.max(9, width * 0.013);
      const reach = Math.min(120, width * 0.2);
      pointer.heat *= 0.94 ** dt;
      let startled = 0;
      for (let i = 0; i < total; i++) {
        const d = i * STRIDE;
        const v = i * 2;
        const seed = data[d + 6];
        if (i >= count) {
          const sway = Math.sin(clock * 0.6 + seed * 30);
          data[d] += vel[v] * dt * (data[d + 3] / 30);
          data[d + 1] += sway * 0.3 * dt;
          data[d + 2] = sway * 0.12;
          data[d + 7] = Math.sign(vel[v]);
          const edge = data[d + 3] * 1.5;
          if (data[d] < -edge) data[d] = width + edge;
          if (data[d] > width + edge) data[d] = -edge;
          continue;
        }
        if (wait[i] > 0) {
          wait[i] -= dt;
          continue;
        }
        const px = data[d] - pointer.x;
        const py = data[d + 1] - pointer.y;
        const near = Math.hypot(px, py);
        if (near < reach && pointer.heat > 0.05) {
          const push = (1 - near / reach) * pointer.heat * 3.4 * dt;
          vel[v] += (px / (near + 1) + (seed - 0.5)) * push;
          vel[v + 1] += (py / (near + 1) - 0.7) * push;
          if (homes[i] > 0.9) startled++;
        }
        const dx = spots[v] - data[d];
        const dy = spots[v + 1] - data[d + 1];
        const far = Math.hypot(dx, dy);
        if (far < 0.6 && Math.hypot(vel[v], vel[v + 1]) < 0.6) {
          data[d] += dx;
          data[d + 1] += dy;
          vel[v] = vel[v + 1] = 0;
        } else {
          const pace = Math.min(fast * (0.8 + seed * 0.5), far * 0.075) / (far + 1e-3);
          const drift = Math.sin(clock * 2 + seed * 9) * Math.min(1, far / 240) * 0.8;
          const ease = 1 - 0.945 ** dt;
          vel[v] += ((dx - dy * drift) * pace - vel[v]) * ease;
          vel[v + 1] += ((dy + dx * drift) * pace - vel[v + 1]) * ease;
          data[d] += vel[v] * dt;
          data[d + 1] += vel[v + 1] * dt;
        }
        data[d + 4] = Math.min(1, far / (gap * 3));
        homes[i] = 1 - smooth(gap * 0.4, gap * 1.8, far);
        if (Math.abs(vel[v]) > 0.4) data[d + 7] = Math.sign(vel[v]);
        const tilt = Math.atan2(vel[v + 1], Math.abs(vel[v]) + 2) * 0.7 * data[d + 7];
        data[d + 2] += (tilt - data[d + 2]) * (1 - 0.85 ** dt);
      }
      if (startled > 3 && clock > quietUntil) {
        quietUntil = clock + 0.55;
        crowsDid("scatter");
      }
    }
    function draw() {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      for (let k = 0; k < cells.length; k++) {
        const i = owner[k];
        const a = data[i * STRIDE + 5] * 0.35;
        const gone2 = exit > 0 ? Math.min(1, smooth(a, a + 0.65, exit) * 12) : 0;
        cells[k] = homes[i] * (1 - gone2) * 255;
      }
      gl.useProgram(textProgram);
      gl.activeTexture(gl.TEXTURE2);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cols, rows, 0, gl.RED, gl.UNSIGNED_BYTE, cells);
      gl.uniform1i(text.glyphs, 1);
      gl.uniform1i(text.home, 2);
      gl.uniform2f(text.res, width, height);
      gl.uniform4f(text.box, box.x, box.y, box.w, box.h);
      gl.uniform1f(text.gap, gap);
      gl.uniform3fv(text.ink, ink);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1);
      if (still) return;
      gl.useProgram(crowProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      gl.uniform1i(crow.crows, 0);
      gl.uniform2f(crow.res, width, height);
      gl.uniform1f(crow.time, clock);
      gl.uniform1f(crow.exit, exit);
      gl.uniform3fv(crow.ink, ink);
      gl.uniform3fv(crow.night, night);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, total);
    }
    function tick(now) {
      const ms = Math.min(50, now - (last || now - 16));
      last = now;
      clock += ms / 1e3;
      step(ms / 16.67);
      draw();
      frame = requestAnimationFrame(tick);
    }
    let ready = false;
    function update() {
      const run = ready && active && !still && !document.hidden;
      if (run && !frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.heat = 1;
    }
    let resizeTimer = 0;
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!canvas.clientWidth) return;
        if (canvas.clientWidth === width && Math.abs(canvas.clientHeight - height) < 120) return;
        landed = true;
        build();
        draw();
      }, 120);
    });
    const css = getComputedStyle(runs[0]);
    let gone = false;
    const sprite = new Image();
    sprite.src = canvas.dataset.crows;
    const font = document.fonts.load(`${css.fontSize} ${css.fontFamily.split(",")[0]}`, "Allename");
    Promise.allSettled([font, sprite.decode()]).then(([, image]) => {
      if (gone || image.status === "rejected") return;
      gl.activeTexture(gl.TEXTURE0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sprite);
      gl.generateMipmap(gl.TEXTURE_2D);
      if (canvas.clientWidth) {
        build();
        draw();
      }
      ready = true;
      onReady();
      observer.observe(canvas);
      if (!still) {
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onMove, { passive: true });
        window.addEventListener("crows-startle", startle);
        document.addEventListener("visibilitychange", update);
        update();
      }
    });
    return {
      setExit(value) {
        if (exit < 0.12 && value >= 0.12) crowsDid("leave");
        exit = value;
      },
      recolor() {
        readColors();
        if (ready && width) draw();
      },
      setActive(value) {
        active = value;
        update();
      },
      destroy() {
        gone = true;
        cancelAnimationFrame(frame);
        clearTimeout(resizeTimer);
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onMove);
        window.removeEventListener("crows-startle", startle);
        document.removeEventListener("visibilitychange", update);
      }
    };
  }
  function mountHero(hero) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flock = createFlock({
      canvas: hero.querySelector("canvas"),
      runs: [...hero.querySelectorAll("[data-run]")],
      source: hero.querySelector("[data-source]"),
      still,
      onReady: () => hero.setAttribute("data-flock", still ? "still" : "live")
    });
    if (!flock) {
      hero.setAttribute("data-flock", "off");
      return () => {
      };
    }
    const onScroll = () => {
      if (still) return;
      const range = hero.offsetHeight - innerHeight;
      if (range <= 0) return;
      const done = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / range));
      flock.setExit(done * 0.85);
      hero.style.setProperty("--exit", done.toFixed(3));
    };
    let released = false;
    let visible = true;
    const apply = () => flock.setActive(released && visible);
    const release = () => {
      released = true;
      crowsDid("burst");
      apply();
    };
    const exit = document.querySelector(".loader")?.getAnimations()[0];
    const left = Number(exit?.effect?.getTiming().delay ?? 0) - Number(exit?.currentTime ?? 0);
    const timer = setTimeout(release, exit?.playState === "running" ? Math.max(0, left + 250) : 0);
    apply();
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      apply();
    });
    seen.observe(hero);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("world-change", flock.recolor);
    onScroll();
    return () => {
      clearTimeout(timer);
      seen.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("world-change", flock.recolor);
      flock.destroy();
    };
  }

  // lib/iris.ts
  function mountIris(section) {
    const shots = [...section.querySelectorAll(".shot")];
    const notes = [...section.querySelectorAll(".note")];
    const wide = matchMedia("(min-width: 900px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const smooth2 = (t) => {
      const c = Math.min(1, Math.max(0, t));
      return c * c * (3 - 2 * c);
    };
    function update() {
      if (!section.offsetParent) return;
      const pinned = wide.matches && !still.matches;
      section.toggleAttribute("data-pinned", pinned);
      if (!pinned) {
        notes.forEach((note) => note.inert = false);
        return;
      }
      const box = section.getBoundingClientRect();
      const at = -box.top / ((box.height - innerHeight) / (shots.length - 1));
      const entering = 1 - box.top / innerHeight;
      shots.forEach((shot, i) => {
        const open = i ? (at - i + 0.8) / 0.65 : (entering - 0.35) / 0.6;
        shot.style.clipPath = `circle(${(smooth2(open) * 75).toFixed(2)}% at 50% 50%)`;
      });
      const now = Math.min(shots.length - 1, Math.max(0, Math.floor(at + 0.55)));
      notes.forEach((note, i) => note.inert = i !== now);
    }
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }

  // lib/world.ts
  function mountEye(eye) {
    function press() {
      const enter = document.body.dataset.theme !== "tsukuyomi";
      const change = () => {
        document.body.dataset.theme = enter ? "tsukuyomi" : "moonlight";
        eye.setAttribute("aria-pressed", String(enter));
        eye.querySelector("span").textContent = enter ? "Leave Tsukuyomi" : "Enter Tsukuyomi";
        window.dispatchEvent(new Event("world-change"));
        window.dispatchEvent(new Event("crows-startle"));
      };
      crowsDid("burst");
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (still || !document.startViewTransition) return change();
      const box = eye.querySelector("img").getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(change).ready.then(() => {
        const css = getComputedStyle(document.documentElement);
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
          {
            duration: parseFloat(css.getPropertyValue("--time-world")) || 1100,
            easing: css.getPropertyValue("--ease-world").trim() || "ease-in-out",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      }).catch(() => {
      });
    }
    eye.addEventListener("click", press);
    return () => eye.removeEventListener("click", press);
  }

  // ../../../tmp/entry3.ts
  var $ = (q) => document.querySelector(q);
  mountSound($(".snd"));
  mountEye($(".eye"));
  mountHero($(".hero"));
  mountIris($(".work"));
  var views = [...document.querySelectorAll("[data-view]")];
  var names = views.map((v) => v.dataset.view);
  function show() {
    const page = location.hash.slice(1) || "home";
    if (!names.includes(page)) return;
    views.forEach((v) => v.hidden = v.dataset.view !== page);
    document.querySelectorAll(".bar a").forEach((a) => {
      if (a.getAttribute("href") === "#" + page) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    scrollTo({ top: 0, behavior: "instant" });
    dispatchEvent(new Event("resize"));
  }
  addEventListener("hashchange", show);
  show();
})();
