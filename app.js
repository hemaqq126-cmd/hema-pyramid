import * as THREE from './three.module.min.js';

/* ─────────────────────────────────────────────────────────────
   DEV.H E M A — «هرم هيما»
   A 3D Egyptian desert-night portfolio. Every face of the
   pyramid is a real section you can open. All visuals are
   drawn in code (canvas textures + geometry) — no stock images.
   ───────────────────────────────────────────────────────────── */

const isMobile = window.matchMedia('(max-width: 760px)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);

/* ── content ─────────────────────────────────────────────── */
const PROJECTS = [
  {
    ar: 'عربيتك', en: 'ARABIYTEK', kicker: 'موقع محتوى', accent: '#087e68',
    url: 'https://arabiytek.vercel.app',
    desc: 'موقع بيشرح أعطال العربيات بالعربي: العَرَض اللي بتحس بيه، السبب الحقيقي، واللي تفحصه بنفسك قبل الورشة.',
    stack: ['Next.js', 'SEO', 'Arabic content']
  },
  {
    ar: 'ReReach', en: 'REREACH', kicker: 'منصة تسويق', accent: '#e94b24',
    url: 'https://re-reach.vercel.app',
    desc: 'منصة بتحوّل محادثات صفحتك على فيسبوك لحملات قابلة للقياس، من غير ما تكسر قواعد ميتا.',
    stack: ['Postgres', 'Prisma', 'Meta Messenger API']
  },
  {
    ar: 'تذكير', en: 'TAZKEER', kicker: 'تجربة ويب وموبايل', accent: '#f4c542',
    url: 'https://tazkeerquran.pages.dev/',
    desc: 'مصحف كامل وأذكار ومواقيت صلاة، شغالة من غير نت ومن غير إعلانات ومن غير حساب.',
    stack: ['PWA', 'Offline-first', 'Web + app']
  },
  {
    ar: 'MAWA HQ', en: 'MAWA', kicker: 'تطبيق ويب', accent: '#182b43',
    url: 'https://hemaqq126-cmd.github.io/Munder-Difflin/',
    desc: 'مكتب افتراضي بفريق ومهام وأقسام، بتشوف فيه الشغل ماشي قدامك على خريطة واحدة.',
    stack: ['Three.js', 'Local-first', 'Arabic UI']
  }
];

const SECTIONS = {
  about: {
    kicker: '01 · ABOUT',
    title: 'حكايتي',
    html: `
      <p><strong>أنا هيما.</strong> مطور مواقع وتطبيقات من مصر.</p>
      <p>بحب الشغل اللي شكله حلو وبيشتغل صح في نفس الوقت. ببدأ من الفكرة، أرسم الشكل، وأكتب الكود اللي شغال ورا الشكل ده.</p>
      <p>اللي بيميّزني إني مش بكتب كود وبس — بفكر في الحكاية اللي الزائر لازم يفتكرها.</p>
      <p>الهرم اللي انت واقف قدامه دلوقتي مثال: كل ضلع فيه قسم من الموقع، عشان تفتكر المكان مش بس الكلام.</p>
      <ul class="chips">
        <li>مواقع وتطبيقات</li><li>واجهات عربية-first</li><li>من مصر</li><li>تفاصيل صغيرة بتفرق</li>
      </ul>`
  },
  projects: {
    kicker: '02 · WORK',
    title: 'شغل المعلم',
    html: PROJECTS.map(p => `
      <a class="card" href="${p.url}" target="_blank" rel="noopener noreferrer" style="--accent:${p.accent}">
        <span class="card-kicker">${p.kicker}</span>
        <h3>${p.ar} <span>${p.en}</span></h3>
        <p>${p.desc}</p>
        <ul class="chips">${p.stack.map(s => `<li>${s}</li>`).join('')}</ul>
        <span class="go">افتح الموقع</span>
      </a>`).join('') +
      `<p style="font-size:13px;color:rgba(243,230,206,.55);margin-top:6px">كل اللينكات دي مواقع شغالة على النت — افتحها وشوف بنفسك.</p>`
  },
  skills: {
    kicker: '03 · TOOLKIT',
    title: 'العِدّة بتاعة المعلم',
    html: `
      <p>العدة اللي بشتغل بيها، من غير نسب ولا أرقام — إنت هتشوف الشغل نفسه في قسم المشاريع.</p>
      <p><strong>الواجهة</strong></p>
      <ul class="chips"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>React</li><li>Next.js</li></ul>
      <p><strong>السيرفر</strong></p>
      <ul class="chips"><li>Node.js</li><li>APIs</li><li>Databases</li></ul>
      <p><strong>التصميم</strong></p>
      <ul class="chips"><li>UI/UX</li><li>Responsive</li><li>Figma</li></ul>
      <p><strong>الحركة</strong></p>
      <ul class="chips"><li>Three.js</li><li>GSAP</li><li>Framer Motion</li></ul>`
  },
  workflow: {
    kicker: '04 · PROCESS',
    title: 'بنشتغل إزاي؟',
    html: `
      <p>أربع محطات، من أول الفكرة لحد ما الموقع يطلع للناس.</p>
      <ol class="steps">
        <li><h3>الفكرة</h3><p>بنقعد نفهم إنت عايز توصل لإيه ولمين، ونطلّع الفكرة في جملة واحدة واضحة.</p></li>
        <li><h3>الرسم والتخطيط</h3><p>بنرسم الشكل والمسارات قبل أي كود: الصفحات، الألوان، والخط اللي يمشي فيه الزائر.</p></li>
        <li><h3>التنفيذ</h3><p>بنكتب الكود على مراحل، وكل مرحلة بتطلع على لينك تجربه بنفسك بدل ما تسمع عنه.</p></li>
        <li><h3>التسليم</h3><p>بننشر الموقع، نتأكد إنه سريع وشغال على الموبايل، ونسلّمك مفاتيحه.</p></li>
      </ol>`
  },
  contact: {
    kicker: '05 · CONTACT',
    title: 'كلمني يا هندسة',
    html: `
      <p>عندك فكرة؟ تعالى ننفذها سوا.</p>
      <p style="font-size:13.5px;color:rgba(243,230,206,.6)">لو لقيت خانة فاضية معناها إني لسه مضفتش بياناتها هنا — مش هحطلك رقم أو لينك مش بتاعي.</p>
      <ul class="contact-list">
        <li><a href="mailto:ebrahimqutb0@gmail.com"><span class="k">EMAIL</span><span class="v">ebrahimqutb0@gmail.com</span></a></li>
        <li><a href="https://wa.me/201202328114" target="_blank" rel="noopener noreferrer"><span class="k">WHATSAPP</span><span class="v">+20 120 232 8114</span></a></li>
        <li><a href="https://github.com/hemaqq126-cmd" target="_blank" rel="noopener noreferrer"><span class="k">GITHUB</span><span class="v">hemaqq126-cmd</span></a></li>
        <li><span class="todo"><span class="k">LINKEDIN</span><span class="v">محتاج بياناتك</span></span></li>
      </ul>`
  }
};

const GATE_ORDER = ['about', 'skills', 'projects', 'workflow', 'contact'];
const GATE_AZ = isMobile
  ? [2.5133, -2.5133, 0, 1.2566, -1.2566]   /* ring: one plaque in front, swipe to walk round */
  : [-0.62, -0.31, 0, 0.31, 0.62];          /* arc: the whole row in view */
const GATE_LABEL = { about: 'حكايتي', projects: 'شغلي', skills: 'العِدّة', workflow: 'الطريقة', contact: 'كلمني' };
const GATE_EN = { about: 'ABOUT', projects: 'WORK', skills: 'TOOLKIT', workflow: 'PROCESS', contact: 'CONTACT' };
const GATE_COLOR = { about: '#f4c542', projects: '#e94b24', skills: '#087e68', workflow: '#f3e6ce', contact: '#f4c542' };

/* ── dom ─────────────────────────────────────────────────── */
const stage = document.getElementById('stage');
const hero = document.getElementById('hero');
const hint = document.getElementById('hint');
const panel = document.getElementById('panel');
const panelKicker = document.getElementById('panel-kicker');
const panelTitle = document.getElementById('panel-title');
const panelBody = document.getElementById('panel-body');
const panelClose = document.getElementById('panel-close');
const loader = document.getElementById('loader');

let activeSection = null;

function openSection(id, opts = {}) {
  const s = SECTIONS[id];
  if (!s) return;
  activeSection = id;
  panelKicker.textContent = s.kicker;
  panelTitle.textContent = s.title;
  panelBody.innerHTML = s.html;
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('panel-open');
  hero.classList.add('gone');
  hint.classList.add('gone');
  if (opts.focusCamera !== false) focusGate(id);
  if (params.has('noanim')) snapCamera();
  if (isMobile) panel.querySelector('.panel-scroll').scrollTop = 0;
}

function closeSection() {
  activeSection = null;
  if (params.has('noanim')) { overviewCamera(); snapCamera(); }
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('panel-open');
  hero.classList.remove('gone');
  overviewCamera();
}

document.querySelectorAll('[data-go]').forEach(btn => {
  btn.addEventListener('click', () => openSection(btn.dataset.go));
});
panelClose.addEventListener('click', closeSection);
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeSection(); });

/* ── canvas textures ─────────────────────────────────────── */
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function stoneTexture() {
  const [c, x] = makeCanvas(512, 512);
  const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#d8b478');
  g.addColorStop(0.55, '#bb9257');
  g.addColorStop(1, '#8a6435');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);

  // horizontal courses of stone
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    x.fillStyle = 'rgba(48,30,12,.55)';
    x.fillRect(0, y, 512, 3);
    const blocks = 4;
    const off = (row % 2) * 64;
    for (let b = 0; b <= blocks; b++) {
      const bx = b * (512 / blocks) + off;
      x.fillStyle = 'rgba(48,30,12,.38)';
      x.fillRect(bx, y, 2, 32);
    }
    // per-block tint
    for (let b = 0; b < blocks; b++) {
      const bx = b * (512 / blocks) + off;
      x.fillStyle = `rgba(${180 + Math.random() * 40 | 0},${140 + Math.random() * 30 | 0},${90 + Math.random() * 30 | 0},.10)`;
      x.fillRect(bx + 2, y + 2, 512 / blocks - 4, 28);
    }
  }
  // vertical joints
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const off = (row % 2) * 42;
    for (let bx = 0; bx < 512; bx += 84) {
      x.fillStyle = 'rgba(40,24,8,.45)';
      x.fillRect(bx + off, y, 2.5, 32);
    }
  }
  // weathering speckles
  for (let i = 0; i < 2600; i++) {
    const r = Math.random() * 1.7;
    x.fillStyle = `rgba(${Math.random() > .5 ? '255,240,210' : '70,48,26'},${Math.random() * .16})`;
    x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, r, 0, 7); x.fill();
  }
  // vertical shading
  const vg = x.createLinearGradient(0, 0, 512, 0);
  vg.addColorStop(0, 'rgba(0,0,0,.22)');
  vg.addColorStop(0.5, 'rgba(255,240,210,.10)');
  vg.addColorStop(1, 'rgba(0,0,0,.22)');
  x.fillStyle = vg; x.fillRect(0, 0, 512, 512);

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4.5, 3.4);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function spacedText(x, text, cx, y, spacing) {
  const chars = [...text];
  const widths = chars.map(ch => x.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0) - spacing;
  let px = cx - total / 2;
  chars.forEach((ch, i) => {
    x.fillText(ch, px + widths[i] / 2 - spacing / 2, y);
    px += widths[i];
  });
}

function gateTexture(id) {
  const W = 512, H = 704;
  const [c, x] = makeCanvas(W, H);
  const accent = GATE_COLOR[id];

  // dark carved stone
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#171410');
  g.addColorStop(.5, '#221d16');
  g.addColorStop(1, '#120f0b');
  x.fillStyle = g; x.fillRect(0, 0, W, H);

  // stone grain
  for (let i = 0; i < 1800; i++) {
    x.fillStyle = `rgba(255,235,200,${Math.random() * .05})`;
    x.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
  }

  // hieroglyph-ish carved rows
  x.strokeStyle = 'rgba(244,197,66,.14)';
  x.lineWidth = 2;
  for (let row = 0; row < 3; row++) {
    const y = 90 + row * 44;
    for (let i = 0; i < 7; i++) {
      const gx = 60 + i * 58;
      x.beginPath();
      if ((i + row) % 3 === 0) x.arc(gx, y, 9, 0, 7);
      else if ((i + row) % 3 === 1) x.rect(gx - 8, y - 8, 16, 16);
      else { x.moveTo(gx, y - 10); x.lineTo(gx + 9, y + 8); x.lineTo(gx - 9, y + 8); x.closePath(); }
      x.stroke();
    }
  }

  // outer frame
  x.strokeStyle = 'rgba(244,197,66,.55)';
  x.lineWidth = 3;
  x.strokeRect(26, 26, W - 52, H - 52);
  x.strokeStyle = 'rgba(244,197,66,.25)';
  x.lineWidth = 1;
  x.strokeRect(36, 36, W - 72, H - 72);

  // corner ticks
  x.strokeStyle = accent; x.lineWidth = 4;
  [[26, 26], [W - 26, 26], [26, H - 26], [W - 26, H - 26]].forEach(([cx, cy]) => {
    const s = 18, dx = cx < W / 2 ? 1 : -1, dy = cy < H / 2 ? 1 : -1;
    x.beginPath(); x.moveTo(cx + dx * s, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + dy * s); x.stroke();
  });

  // top english label
  x.fillStyle = 'rgba(243,230,206,.55)';
  x.font = '500 22px "Space Grotesk", sans-serif';
  x.textAlign = 'center';
  spacedText(x, GATE_EN[id], W / 2, 178, 8);

  // big arabic name
  x.fillStyle = '#f7ecd6';
  x.direction = 'rtl';
  x.textAlign = 'center';
  x.font = '900 96px Cairo, sans-serif';
  x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 18;
  x.fillText(GATE_LABEL[id], W / 2, 330);
  x.shadowBlur = 0;

  // divider
  x.strokeStyle = accent; x.lineWidth = 2;
  x.beginPath(); x.moveTo(W / 2 - 70, 372); x.lineTo(W / 2 + 70, 372); x.stroke();

  // emblem
  x.save();
  x.translate(W / 2, 470);
  x.strokeStyle = accent; x.lineWidth = 3; x.globalAlpha = .9;
  x.beginPath();
  if (id === 'projects') { x.moveTo(0, -46); x.lineTo(46, 34); x.lineTo(-46, 34); x.closePath(); }
  else if (id === 'about') { x.arc(0, 0, 40, 0, 7); x.moveTo(0, -40); x.lineTo(0, 40); x.moveTo(-40, 0); x.lineTo(40, 0); }
  else if (id === 'skills') { x.rect(-38, -38, 76, 76); x.moveTo(-38, 0); x.lineTo(38, 0); x.moveTo(0, -38); x.lineTo(0, 38); }
  else if (id === 'workflow') { x.moveTo(-40, 20); x.lineTo(-10, -20); x.lineTo(12, 12); x.lineTo(40, -30); }
  else { x.arc(0, 0, 38, 0, 7); x.moveTo(-18, 0); x.lineTo(18, 0); }
  x.stroke();
  x.restore();

  // bottom CTA
  x.fillStyle = accent;
  x.font = '700 30px Cairo, sans-serif';
  x.direction = 'rtl';
  x.fillText('ادخل', W / 2, 610);
  x.strokeStyle = 'rgba(243,230,206,.35)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(W / 2, 632); x.lineTo(W / 2, 656); x.moveTo(W / 2 - 8, 648); x.lineTo(W / 2, 656); x.lineTo(W / 2 + 8, 648); x.stroke();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function glyphTexture() {
  const [c, x] = makeCanvas(512, 512);
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512);

  // glowing course lines
  for (let row = 1; row < 16; row++) {
    const y = row * 32;
    x.fillStyle = `rgba(255,190,110,${row % 4 === 0 ? .55 : .22})`;
    x.fillRect(0, y, 512, row % 4 === 0 ? 2 : 1);
  }
  // carved glyph band
  x.strokeStyle = 'rgba(255,205,140,.85)';
  x.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const gx = 34 + i * 52, gy = 430;
    x.beginPath();
    if (i % 3 === 0) x.arc(gx, gy, 9, 0, 7);
    else if (i % 3 === 1) x.rect(gx - 8, gy - 9, 16, 18);
    else { x.moveTo(gx, gy - 11); x.lineTo(gx + 9, gy + 8); x.lineTo(gx - 9, gy + 8); x.closePath(); }
    x.stroke();
  }
  // vertical seams
  x.fillStyle = 'rgba(255,170,90,.18)';
  [128, 256, 384].forEach(sx => x.fillRect(sx, 0, 1.5, 512));

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4.5, 3.4);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function glowTexture(hex = '#fff3cf') {
  const [c, x] = makeCanvas(256, 256);
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, hex);
  g.addColorStop(.25, hex);
  g.addColorStop(1, 'rgba(255,240,200,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function poolTexture(hex) {
  const [c, x] = makeCanvas(256, 256);
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, hex);
  g.addColorStop(.45, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ── three.js scene ──────────────────────────────────────── */
let renderer, scene, camera, clock;
let gates = [], gateMeshes = [], pyramid, beamMat, coreMat, sandPoints, stars;
const pointer = new THREE.Vector2();
const raycaster = new THREE.Raycaster();
const cam = { az: 0.85, pol: 1.16, r: 36 };
const goal = { az: 0.42, pol: 1.28, r: 14.2 };
const TARGET = new THREE.Vector3(0, 2.0, 0);
const tGoal = { x: 0, y: 2.0, z: 0 };
let lastInteract = performance.now();
let dragging = false, dragMoved = 0, hovered = null;

const GATE_RADIUS = isMobile ? 6.4 : 6.6;

function buildScene() {
  renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.8 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a1018, 0.014);

  camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 500);

  clock = new THREE.Clock();

  /* sky */
  const skyGeo = new THREE.SphereGeometry(240, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: {
      top: { value: new THREE.Color('#03060d') },
      mid: { value: new THREE.Color('#0a1526') },
      bot: { value: new THREE.Color('#1b2437') }
    },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP; uniform vec3 top; uniform vec3 mid; uniform vec3 bot;
      void main(){
        float h = normalize(vP).y;
        vec3 col = mix(bot, mid, smoothstep(-0.05, 0.35, h));
        col = mix(col, top, smoothstep(0.25, 0.9, h));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  /* stars */
  const starCount = isMobile ? 700 : 1500;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 90 + Math.random() * 110;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.92 + 0.04);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) + 4;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xdfe8ff, size: isMobile ? 0.9 : 0.75, sizeAttenuation: true,
    transparent: true, opacity: .9, depthWrite: false, fog: false
  });
  stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* lights */
  scene.add(new THREE.HemisphereLight(0x5b7cb0, 0x33240e, 0.75));
  const key = new THREE.DirectionalLight(0xffd9a0, 2.6);
  key.position.set(4, 11, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9dbcff, 1.15);
  rim.position.set(-14, 7, -12);
  scene.add(rim);
  const bounce = new THREE.DirectionalLight(0xff9c4d, 0.55);
  bounce.position.set(0, -4, 6);
  scene.add(bounce);

  /* ground */
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x3a2c17, roughness: 1, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(90, 64), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  scene.add(ground);

  /* dunes */
  const duneGeo = new THREE.PlaneGeometry(300, 300, isMobile ? 40 : 70, isMobile ? 40 : 70);
  const pos = duneGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const d = Math.hypot(x, y);
    const h = Math.sin(x * 0.05) * 0.9 + Math.cos(y * 0.045) * 0.7 + Math.sin((x + y) * 0.11) * 0.35;
    pos.setZ(i, d < 34 ? h * 0.02 : h * Math.min(1, (d - 34) / 46));
  }
  duneGeo.computeVertexNormals();
  const dune = new THREE.Mesh(duneGeo, new THREE.MeshStandardMaterial({
    color: 0x2a2010, roughness: 1, flatShading: true
  }));
  dune.rotation.x = -Math.PI / 2;
  dune.position.y = -0.05;
  scene.add(dune);

  /* far pyramids on the horizon for depth */
  const farPyr = new THREE.Mesh(
    new THREE.ConeGeometry(9, 9, 4),
    new THREE.MeshBasicMaterial({ color: 0x131a26 })
  );
  farPyr.position.set(-64, 2.6, -110);
  farPyr.rotation.y = 0.35;
  scene.add(farPyr);
  const farPyr2 = new THREE.Mesh(
    new THREE.ConeGeometry(6.5, 6.5, 4),
    new THREE.MeshBasicMaterial({ color: 0x101724 })
  );
  farPyr2.position.set(-38, 1.9, -132);
  farPyr2.rotation.y = 0.2;
  scene.add(farPyr2);

  /* warm light pool on the sand under the pyramid */
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.MeshBasicMaterial({
      map: poolTexture('#ffb367'), transparent: true, opacity: .28,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.01;
  scene.add(pool);

  /* pyramid */
  const stone = stoneTexture();
  const glyphs = glyphTexture();
  const pyrMat = new THREE.MeshStandardMaterial({
    map: stone, color: 0xfff2dc, roughness: .88, metalness: .02, flatShading: true,
    emissiveMap: glyphs, emissive: new THREE.Color(0xffb257), emissiveIntensity: .55
  });
  const pyrGeo = new THREE.ConeGeometry(4.3, 6.4, 4, 1, false);
  pyramid = new THREE.Mesh(pyrGeo, pyrMat);
  pyramid.rotation.y = 0;
  pyramid.position.y = 3.2;
  pyramid.userData.section = 'contact';
  scene.add(pyramid);

  /* glowing edges so the silhouette reads in the dark */
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(pyrGeo),
    new THREE.LineBasicMaterial({ color: 0xffcf82, transparent: true, opacity: .38 })
  );
  edges.rotation.y = 0;
  edges.position.y = 3.2;
  scene.add(edges);

  /* glowing cap */
  const capMat = new THREE.MeshBasicMaterial({ color: 0xfff0c4 });
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.3, 4), capMat);
  cap.rotation.y = 0;
  cap.position.y = 6.36;
  scene.add(cap);

  /* apex glow sprite */
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('#fff4d2'), color: 0xffffff, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: .95
  }));
  glow.scale.set(1.9, 1.9, 1);
  glow.position.set(0, 6.4, 0);
  scene.add(glow);

  /* light beam */
  beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe6ae, transparent: true, opacity: .05,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.62, 15, 26, 1, true), beamMat);
  beam.position.y = 14.0;
  scene.add(beam);

  coreMat = new THREE.MeshBasicMaterial({
    color: 0xfff8e2, transparent: true, opacity: .09,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.2, 15, 20, 1, true), coreMat);
  core.position.y = 14.0;
  scene.add(core);

  /* gates — an arc of five glowing stelae, one per section */
  const slabGeo = new THREE.BoxGeometry(2.3, 3.0, 0.2);
  GATE_ORDER.forEach((id, i) => {
    const az = GATE_AZ[i];
    const grp = new THREE.Group();
    grp.position.set(Math.sin(az) * GATE_RADIUS, 1.62, Math.cos(az) * GATE_RADIUS);
    grp.rotation.y = az;

    const tex = gateTexture(id);
    const face = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    const side = new THREE.MeshStandardMaterial({ color: 0x2a2318, roughness: .95 });
    const slab = new THREE.Mesh(slabGeo, [side, side, side, side, face, side]);
    slab.userData.section = id;
    grp.add(slab);
    gateMeshes.push(slab);

    /* warm halo behind the slab so it reads against the desert */
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 4.8),
      new THREE.MeshBasicMaterial({
        map: poolTexture(GATE_COLOR[id]), transparent: true, opacity: .2,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    halo.position.z = -0.14;
    grp.add(halo);

    /* base plinth */
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.22, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x3a2f1d, roughness: 1 })
    );
    plinth.position.y = -1.6;
    grp.add(plinth);

    /* accent light strip */
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 0.07),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(GATE_COLOR[id]), transparent: true, opacity: .9 })
    );
    strip.position.set(0, -1.4, 0.12);
    grp.add(strip);

    /* ground pool */
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        map: poolTexture(GATE_COLOR[id]), transparent: true, opacity: .3,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(Math.sin(az) * GATE_RADIUS, 0.02, Math.cos(az) * GATE_RADIUS);
    scene.add(pool);

    scene.add(grp);
    gates.push({ id, az, grp, slab, pos: new THREE.Vector3(Math.sin(az) * GATE_RADIUS, 1.9, Math.cos(az) * GATE_RADIUS) });
  });

  /* sand drift */
  const sandCount = isMobile ? 260 : 620;
  const sandPos = new Float32Array(sandCount * 3);
  const sandVel = new Float32Array(sandCount);
  for (let i = 0; i < sandCount; i++) {
    sandPos[i * 3] = (Math.random() - .5) * 46;
    sandPos[i * 3 + 1] = Math.random() * 7;
    sandPos[i * 3 + 2] = (Math.random() - .5) * 46;
    sandVel[i] = 0.4 + Math.random() * 1.1;
  }
  const sandGeo = new THREE.BufferGeometry();
  sandGeo.setAttribute('position', new THREE.BufferAttribute(sandPos, 3));
  sandPoints = new THREE.Points(sandGeo, new THREE.PointsMaterial({
    color: 0xe8d6a8, size: 0.09, transparent: true, opacity: .5, depthWrite: false
  }));
  sandPoints.userData.vel = sandVel;
  scene.add(sandPoints);

  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) clock.getDelta(); });
}

function onResize() {
  if (!renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  // keep the pyramid framed on tall screens
  camera.fov = h > w * 1.25 ? 62 : 46;
  camera.updateProjectionMatrix();
  if (!activeSection) overviewCamera(); else focusGate(activeSection);
}

/* ── camera helpers ──────────────────────────────────────── */
function isTall() { return window.innerHeight > window.innerWidth * 1.25; }

function overviewCamera() {
  const tall = isTall();
  goal.az = 0.0; goal.pol = tall ? 1.34 : 1.30;
  goal.r = tall ? 20.5 : 20.0;
  tGoal.x = tall ? 0 : 1.9; tGoal.y = tall ? 5.8 : 3.2; tGoal.z = 0;
  lastInteract = performance.now();
}

function focusGate(id) {
  const g = gates.find(g => g.id === id);
  if (!g) return;
  const tall = isTall();
  goal.az = g.az; goal.pol = 1.36;
  goal.r = tall ? 9.6 : 11.6;
  tGoal.x = g.pos.x + (tall ? 0 : 3.4);
  tGoal.y = tall ? 1.4 : 1.7;
  tGoal.z = g.pos.z;
  lastInteract = performance.now();
}

function snapCamera() {
  cam.az = goal.az; cam.pol = goal.pol; cam.r = goal.r;
  TARGET.set(tGoal.x, tGoal.y, tGoal.z);
}

function applyCamera(dt) {
  const k = reduceMotion ? 1 : Math.min(1, Math.max(dt, 0.008) * 3.0);
  cam.az += (goal.az - cam.az) * k;
  cam.pol += (goal.pol - cam.pol) * k;
  cam.r += (goal.r - cam.r) * k;
  TARGET.x += (tGoal.x - TARGET.x) * k;
  TARGET.y += (tGoal.y - TARGET.y) * k;
  TARGET.z += (tGoal.z - TARGET.z) * k;
  const sp = Math.sin(cam.pol), cp = Math.cos(cam.pol);
  camera.position.set(
    TARGET.x + cam.r * sp * Math.sin(cam.az),
    TARGET.y + cam.r * cp,
    TARGET.z + cam.r * sp * Math.cos(cam.az)
  );
  camera.lookAt(TARGET);
}

/* ── interaction ─────────────────────────────────────────── */
function toNdc(clientX, clientY) {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((clientY - r.top) / r.height) * 2 + 1;
}

function pick(clientX, clientY) {
  toNdc(clientX, clientY);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects([...gateMeshes, pyramid], false);
  return hits.length ? hits[0].object.userData.section : null;
}

function bindPointer() {
  const el = renderer.domElement;
  let sx = 0, sy = 0, saz = 0, spol = 0;

  el.addEventListener('pointerdown', e => {
    dragging = true; dragMoved = 0;
    sx = e.clientX; sy = e.clientY; saz = goal.az; spol = goal.pol;
    el.setPointerCapture(e.pointerId);
    stage.classList.add('grabbing');
    lastInteract = performance.now();
  });

  el.addEventListener('pointermove', e => {
    lastInteract = performance.now();
    if (dragging) {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      dragMoved = Math.max(dragMoved, Math.hypot(dx, dy));
      goal.az = saz - dx * 0.0062;
      goal.pol = Math.max(1.02, Math.min(1.52, spol - dy * 0.0035));
      return;
    }
    const hit = pick(e.clientX, e.clientY);
    if (hit !== hovered) {
      hovered = hit;
      stage.classList.toggle('hot', !!hit);
      gateMeshes.forEach(m => {
        const on = m.userData.section === hit;
        m.material[4].color.setScalar(on ? 1.35 : 1);
      });
    }
  });

  el.addEventListener('pointerup', e => {
    dragging = false;
    stage.classList.remove('grabbing');
    if (dragMoved < 7) {
      const hit = pick(e.clientX, e.clientY);
      if (hit) openSection(hit);
    }
    lastInteract = performance.now();
  });

  el.addEventListener('pointercancel', () => { dragging = false; stage.classList.remove('grabbing'); });

  el.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) < 2) return;
    goal.r = Math.max(7.2, Math.min(22, goal.r + e.deltaY * 0.012));
    lastInteract = performance.now();
  }, { passive: true });

  window.addEventListener('keydown', e => {
    if (panel.classList.contains('open')) return;
    if (e.key === 'ArrowRight') { goal.az -= 0.12; lastInteract = performance.now(); }
    if (e.key === 'ArrowLeft') { goal.az += 0.12; lastInteract = performance.now(); }
  });
}

/* ── loop ────────────────────────────────────────────────── */
let entered = false;
function tick() {
  requestAnimationFrame(tick);
  if (document.hidden) return;

  const dt = Math.min(clock.getDelta(), 0.05);
  const t = performance.now() * 0.001;

  applyCamera(dt);

  if (!entered && cam.r < 30) { entered = true; }

  /* idle drift */
  if (!dragging && !activeSection && !reduceMotion && !params.has('noanim') && performance.now() - lastInteract > 9000) {
    goal.az += dt * 0.055;
  }

  /* gate breathing */
  gateMeshes.forEach((m, i) => {
    const on = m.userData.section === hovered;
    const k = (on ? 1.22 : 1) + Math.sin(t * 1.4 + i) * 0.045;
    m.material[4].color.setScalar(k);
  });

  /* beam shimmer */
  if (beamMat) beamMat.opacity = 0.045 + Math.sin(t * 0.9) * 0.012;
  if (coreMat) coreMat.opacity = 0.085 + Math.sin(t * 1.3 + 1) * 0.02;

  /* stars twinkle */
  if (stars) stars.material.opacity = 0.82 + Math.sin(t * 0.7) * 0.08;

  /* sand drift */
  if (sandPoints) {
    const p = sandPoints.geometry.attributes.position;
    const v = sandPoints.userData.vel;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i) + v[i] * dt * 0.55;
      let y = p.getY(i) - dt * 0.06;
      if (x > 23) x = -23;
      if (y < 0) y = 7;
      p.setX(i, x); p.setY(i, y);
    }
    p.needsUpdate = true;
  }

  if (params.has('debug')) document.title = 'DBG ' + JSON.stringify({cr:+cam.r.toFixed(2),gr:goal.r,caz:+cam.az.toFixed(2),gaz:goal.az,tx:+TARGET.x.toFixed(2),ty:+TARGET.y.toFixed(2),hz:document.hidden,sec:activeSection});

  renderer.render(scene, camera);
}

/* ── boot ────────────────────────────────────────────────── */
async function boot() {
  try {
    if (!document.createElement('canvas').getContext('webgl2') &&
        !document.createElement('canvas').getContext('webgl')) throw new Error('no webgl');

    const fontWait = Promise.all([
      document.fonts.load('900 96px Cairo'),
      document.fonts.load('700 30px Cairo'),
      document.fonts.load('600 20px Cairo'),
      document.fonts.load('500 22px "Space Grotesk"'),
      document.fonts.ready
    ]).catch(() => {});
    await Promise.race([fontWait, new Promise(r => setTimeout(r, 3000))]);

    buildScene();
    onResize();
    bindPointer();
    tick();

    if (reduceMotion || params.has('noanim')) snapCamera();

    setTimeout(() => loader.classList.add('done'), reduceMotion ? 60 : 420);
    setTimeout(() => { loader.style.display = 'none'; }, reduceMotion ? 200 : 1400);

    const wanted = params.get('open');
    if (wanted && SECTIONS[wanted]) {
      setTimeout(() => openSection(wanted), reduceMotion ? 200 : 1400);
    }
    window.__hemaReady = true;
  } catch (err) {
    // graceful fallback: keep the hero and make every section reachable without 3D
    loader.classList.add('done');
    stage.style.background = 'radial-gradient(120% 90% at 50% 0%,#1b2437,#06090f 70%)';
    hero.querySelector('.eyebrow').textContent = 'SHAREA HEMA · شارع مصري';
    window.__hemaReady = 'fallback';
  }
}

boot();
