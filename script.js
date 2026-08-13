/* ============================================================
   UNIVERSO ROMÂNTICO — lógica
   Conteúdos editáveis no topo; o resto é o "motor" do site.
   ============================================================ */
'use strict';

/* ============================================================
   CONTEÚDOS EDITÁVEIS
   Troque os textos abaixo quando quiser — nada mais muda.
   ============================================================ */

// Data de início do relacionamento (AAAA-MM-DDTHH:MM:SS)
const RELATIONSHIP_START = '2026-07-10T00:00:00';

// Cartas (7) — um envelope para cada título
const CARTAS = [
  {
    titulo: 'Para você',
    texto:
      'Neste pequeno universo eu construí estrelas, planetas e órbitas — tudo para girar em torno de uma única pessoa: você.\n\nEspero que, ao abrir cada carta, você sinta o que eu sinto todos os dias: que você é, e sempre será, o meu centro.\n\nCom todo o meu universo,\nteu.',
  },
  {
    titulo: 'Sobre seus olhos',
    texto:
      'Se eu pudesse escolher uma constelação, escolheria seus olhos.\n\nEles guardam o azul mais profundo nas noites claras e o rosa mais suave quando você sorri. Não há estrela no céu que brilhe como você olha para mim.',
  },
  {
    titulo: 'Uma coisa que nunca disse',
    texto:
      'Existe uma coisa que eu nunca tive coragem de dizer em voz alta...\n\nÉ que eu já sonhava com você antes mesmo de te conhecer. E que toda vez que você aparece, o universo inteiro fica em silêncio para te olhar.',
  },
  {
    titulo: 'Quando sentir saudade',
    texto:
      'Se um dia a saudade apertar, olhe para o céu.\n\nCada estrela que você vir foi colocada aqui por mim, só para te lembrar que, onde eu estiver, meu coração estará orbitando você.',
  },
  {
    titulo: 'Para o meu amor',
    texto:
      'Amor, você não precisa ser perfeito — e mesmo assim, é.\n\nObrigado por cada risada, cada abraço, cada momento que transformou este universo em casa. Eu te amo mais do que todas as estrelas que eu já desenhei aqui.',
  },
  {
    titulo: 'Do poeta',
    texto:
      'Dizem que poetas falam de amor como quem conhece o céu.\n\nMas eu só descobri o que era o céu quando você chegou. Cada verso que eu escrevo é um planeta pequeno — e todos eles orbitam você.\n\nDo poeta que é todo seu.',
  },
  {
    titulo: 'Última carta',
    texto:
      'Esta é a última carta — porque depois dela não haverá mais "cartas": tudo o que eu queria dizer já foi escrito, e tudo o que ainda vier, eu direi olhando nos seus olhos.\n\nVocê é o final de todas as minhas histórias.\n\nPara sempre, seu.',
  },
];

// Poemas (6) — folhas flutuantes
const POEMAS = [
  {
    titulo: 'Gravidade',
    texto:
      'Antes de você, eu achava\ngravidade coisa de estrela.\nDepois, descobri que ela\nmora no teu riso e no teu nome.\n\nTudo o que eu penso,\nde um jeito calmo e certo,\nvolta sempre para perto\nde onde você está.',
  },
  {
    titulo: 'Constelação',
    texto:
      'Se eu pudesse desenhar o céu,\ndesenharia só você —\nmil constelações bordadas\nna pele que eu chamo de lar.\n\nCada estrela é um beijo teu\nque eu guardei no escuro;\nquando eu fecho os olhos,\né você que ilumina o mundo.',
  },
  {
    titulo: 'Órbita',
    texto:
      'Eu fui cometa a vida inteira\n— passava e ninguém me via.\nAí você abriu os braços\ne me deu uma órbita.\n\nNão é gravidade, não é acaso:\né vontade. Eu escolhi te rodear,\nporque perto de você\né o único lugar onde eu quero estar.',
  },
  {
    titulo: 'Noite clara',
    texto:
      'A noite está clara\nde tanto te pensar.\nO escuro não existe\nonde você está.\n\nSe eu pudesse te dar uma coisa,\ndaria o meu amanhecer —\npara você acordar sabendo\nque foi amado ao dormir.',
  },
  {
    titulo: 'Seu nome',
    texto:
      'Seu nome é a única palavra\nque o meu coração sabe dizer.\nDigo ela baixinho no meio da multidão,\ndigo em pensamento o dia inteiro.\n\nUm nome tão pequeno —\ne segura o céu inteiro de pé.',
  },
  {
    titulo: 'Para sempre',
    texto:
      'Para sempre não é um tempo,\né um jeito de estar.\nÉ olhar para você\ne não querer olhar mais nada.\n\nQue as nossas noites continuem\nse encontrando no escuro,\ndevagar, como quem sabe\nque tem a vida inteira.',
  },
];

// Memórias (5) — cada uma vira uma estrela clicável
const MEMORIAS = [
  {
    titulo: 'O primeiro "oi"',
    imagem: 'memorias/memoria-1.png',
    texto:
      'Nem fazíamos ideia de que um simples "oi" mudaria a trajetória de tudo. Foi a primeira estrela a brilhar no nosso céu.',
  },
  {
    titulo: 'O começo',
    imagem: 'memorias/memoria-2.jpg',
    texto:
      'Foi o dia em que começamos oficialmente essa história. Dois universos se cruzaram, e eu nunca mais olhei para o céu do mesmo jeito.',
  },
  {
    titulo: 'A primeira noite de conversa',
    imagem: 'memorias/memoria-3.jpg',
    texto:
      'Conversamos até o céu mudar de cor. Foi a noite em que eu percebi: você é o meu lugar.',
  },
  {
    titulo: 'Você, sempre',
    imagem: 'memorias/memoria-4.jpg',
    texto:
      'Não foi um dia grande. Era você sendo você. E foi aí que entendi que o universo inteiro estava, o tempo todo, girando em torno de você.',
  },
];

// Música — pode ser um vídeo do YouTube (recomendado), um mp3 local
// ou (se os dois estiverem vazios) uma melodia ambiente gerada no navegador.
const MUSICA_INFO = {
  titulo: 'ANAVITÓRIA, Vitor Kley - Pupila',
  soundcloud: null, // sem faixa oficial no SoundCloud desta música
  youtube: null, // YouTube não carrega no aparelho — a música toca do arquivo local
  arquivo: 'music/pupila.mp3', // a música em MP3 dentro da pasta music/
};

// Surpresa — mensagem especial
const SURPRESA = {
  mensagem:
    'Você abriu o planeta mais secreto deste universo…\n\nE aqui dentro só existe uma verdade:\n\ntodas as estrelas, os planetas, as cartas, os poemas e cada dia deste contador existem por um único motivo — você.\n\nVocê é, foi e sempre será o centro deste pequeno universo.\n\nEu te amo.',
};

// Mensagens ao fazer um pedido (estrela cadente)
const DESEJOS = [
  'pedido feito ✨ que ele caia exatamente onde você desejar',
  'pedido enviado para a estrela mais bonita do céu ✨',
  'esse desejo foi anotado no céu — ele vai acontecer ✨',
  'a estrela cadente levou o seu pedido direto pro meu coração ✨',
  'pedido registrado. o universo já começou a trabalhar nele ✨',
  'seu pedido foi para outra galáxia — o universo vai encontrar um jeito ✨',
  'a estrela pegou o seu pedido e voou para o infinito ✨',
];

// Frases que o cometa mensageiro deixa no céu
const COMETAS = [
  'estou pensando em você',
  'você é a minha estrela favorita',
  'o céu fica mais bonito quando você olha',
  'te amo, daqui até a lua e de volta',
  'saudades de você',
  'meu universo inteiro é você',
];

// Carta de outro universo — entregue por uma nave depois de 30s
const CARTA_NAVE = {
  titulo: 'carta de outro universo',
  texto:
    'Há universos que jamais conheceremos, separados de nós por distâncias que nem a luz ousaria atravessar, mas esta carta encontrou seu caminho até você. Ela atravessou nebulosas, passou por estrelas que nasceram e morreram durante a viagem, e veio de um lugar onde o tempo talvez tenha outra forma. Se chegou às suas mãos, então existe uma pequena parte daquele universo que agora pertence a este. E talvez seja por isso que, entre bilhões de estrelas, entre infinitos mundos possíveis, esta mensagem tenha escolhido justamente você.\n\nNão procure meu nome entre as linhas, pois ele pertence a um céu que não existe no seu mapa. Apenas guarde estas palavras como quem guarda uma estrela distante: em algum lugar além de tudo aquilo que seus olhos podem alcançar, existe alguém contemplando o mesmo infinito e pensando em você. E se um dia olhar para o céu e sentir que uma estrela parece brilhar diferente das outras, talvez seja apenas a minha maneira de dizer, atravessando universos, que mesmo a eternidade encontrou uma forma de lembrar de você.',
};

// O robô criador — aparece no espaço negro quando você chama (ícone no canto)
const ROBO = {
  mensagens: [
    'Você está aqui. As estrelas perceberam isso.',
    'Sabe de uma coisa? Este universo tem apenas uma função.',
    'E essa função não cabe em códigos, nem em nenhuma órbita.',
    'Tudo o que você vê foi pensado em você, na noite em que você chegasse.',
    'As cartas esperavam pelas suas mãos. Os poemas, pelo seu olhar.',
    'O coração no centro não pulsa sozinho: ele pulsava contando os dias.',
    'Cada estrela foi colocada na mesma direção de você. Não há acaso.',
    'Se este lugar parece feito de amor, é porque foi. Só para quem está lendo agora.',
    'As funções são poucas. Na verdade, existe só uma: você.',
    'E se ele não disser isso em voz alta, eu digo: você é a razão deste universo.',
    '...Ridículo, eu sei. Mas é assim que humanos guardam o que amam.',
    'Olhe ao redor, viajante. Tudo aqui respira por você.',
    'E não se preocupe com o fim desta conversa: ainda vamos nos encontrar muitas vezes. Eu estarei nos próximos sites, contando as estrelas até você chegar.',
  ],
};

// Planetas (funções) que orbitam o coração
const PLANETS = [
  { id: 'cartas', nome: 'Cartas', icone: '💌', cor: '#6fc7ff', corDark: '#2b5f9e', glow: 'rgba(111,199,255,0.55)', anel: true,  frac: 0.07 },
  { id: 'poemas', nome: 'Poemas', icone: '🪶', cor: '#c3a6f0', corDark: '#5b3f9e', glow: 'rgba(179,136,255,0.55)', anel: false, frac: 0.42 },
  { id: 'tempo', nome: 'Nosso tempo', icone: '⏳', cor: '#5ee6e6', corDark: '#2a7f8f', glow: 'rgba(53,214,230,0.55)', anel: false, frac: 0.77 },
  { id: 'memorias', nome: 'Memórias', icone: '✦', cor: '#7c8fe8', corDark: '#121b3d', glow: 'rgba(90,120,255,0.5)', anel: true, dark: true, frac: 0.19 },
  { id: 'musica', nome: 'Música', icone: '🎵', cor: '#ff9ec7', corDark: '#b04a78', glow: 'rgba(255,126,176,0.55)', anel: true, frac: 0.54 },
  { id: 'surpresa', nome: 'Surpresa', icone: '✨', cor: '#ffd98f', corDark: '#b8863a', glow: 'rgba(255,217,143,0.5)', anel: false, frac: 0.89 },
];

// Diâmetros das órbitas (vmin) e velocidades (s) — do mais rápido ao mais lento
const ORBIT_R = [36, 48, 60, 72, 84, 96];
const ORBIT_DUR = [26, 36, 48, 62, 80, 100];

// Cores do coração (ciclo suave): azul-claro → ciano → azul → rosa-claro → rosa → lilás
const PALETAS = [
  { cor: '#7fd4f7', glow: '#5fb6f0' },
  { cor: '#5ee6f2', glow: '#37d0e2' },
  { cor: '#5b8df0', glow: '#4a6fe0' },
  { cor: '#ffb8d3', glow: '#ff9ec4' },
  { cor: '#ff85b4', glow: '#ff6fa4' },
  { cor: '#c4a6ec', glow: '#b08de0' },
];

/* ============================================================
   PEQUENOS UTILITÁRIOS
   ============================================================ */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
function rand(min, max) { return min + Math.random() * (max - min); }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }

const isMobile = window.innerWidth < 720 || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
const DPR = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
const COUNT_SCALE = isMobile ? 0.55 : 1;

/* ============================================================
   FUNDO ESPACIAL (Three.js)
   ============================================================ */
let bg = null;

function initBackground() {
  if (typeof THREE === 'undefined') return; // Three.js não carregou — o site segue sem o fundo

  const canvas = $('#bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(DPR);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050816);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.z = 34;

  // --- estrelas: material com twinkle por partícula ---
  function pointMaterial(colorA, colorB, sizeK) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColorA: { value: new THREE.Color(colorA) },
        uColorB: { value: new THREE.Color(colorB) },
        uPixelRatio: { value: DPR },
        uTime: { value: 0 },
        uSizeK: { value: sizeK },
        uOpacity: { value: 0 },
        uFlare: { value: 0 },
        uFlareIndex: { value: 0 },
      },
      vertexShader: [
        'attribute float aSize;',
        'attribute float aSeed;',
        'attribute float aIndex;',
        'uniform float uPixelRatio;',
        'uniform float uTime;',
        'uniform float uSizeK;',
        'uniform float uFlare;',
        'uniform float uFlareIndex;',
        'varying float vSeed;',
        'varying float vTw;',
        'varying float vFlare;',
        'void main() {',
        '  vSeed = aSeed;',
        '  float tw = 0.72 + 0.28 * sin(uTime * (1.0 + aSeed * 2.1) + aSeed * 62.0);',
        '  vTw = tw;',
        '  vFlare = uFlare * exp(-pow((aIndex - uFlareIndex) * 120.0, 2.0));',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_PointSize = aSize * uPixelRatio * (uSizeK / -mv.z) * (tw + vFlare * 3.0);',
        '  gl_Position = projectionMatrix * mv;',
        '}',
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColorA;',
        'uniform vec3 uColorB;',
        'uniform float uOpacity;',
        'varying float vSeed;',
        'varying float vTw;',
        'varying float vFlare;',
        'void main() {',
        '  float d = distance(gl_PointCoord, vec2(0.5));',
        '  if (d > 0.5) discard;',
        '  float glow = smoothstep(0.5, 0.0, d);',
        '  vec3 col = mix(uColorA, uColorB, vSeed);',
        '  float a = glow * uOpacity * (vTw * (0.4 + 0.6 * vSeed) + vFlare * 3.0);',
        '  gl_FragColor = vec4(col + vec3(vFlare * 1.3), a);',
        '}',
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }

  function starLayer(colorA, colorB, count, sizeMin, sizeMax, zMin, zMax, spreadX, spreadY, sizeK) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);
    const idx = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rand(-spreadX, spreadX);
      pos[i * 3 + 1] = rand(-spreadY, spreadY);
      pos[i * 3 + 2] = -zMin - rand(0, zMax - zMin);
      sizes[i] = rand(sizeMin, sizeMax);
      seeds[i] = Math.random();
      idx[i] = i / count;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aIndex', new THREE.BufferAttribute(idx, 1));
    const mat = pointMaterial(colorA, colorB, sizeK);
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    scene.add(pts);
    return { points: pts, material: mat };
  }

  const starLayers = [
    starLayer(0x9fc4ff, 0xffffff, Math.round(1100 * COUNT_SCALE), 0.6, 1.5, 25, 70, 42, 25, 26),
    starLayer(0xffa8c8, 0xcfe0ff, Math.round(480 * COUNT_SCALE), 1.2, 2.4, 10, 22, 38, 23, 32),
    starLayer(0xffd7e4, 0xffffff, Math.round(160 * COUNT_SCALE), 2.2, 4.2, 4, 9, 32, 20, 40),
  ];

  // --- textura radial para nebulosas ---
  function radialTexture(stops) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  // --- nebulosas muito sutis (azul, violeta, rosa) ---
  const nebulae = [];
  const nebCfg = [
    { x: -14, y: 6, z: -18, s: 46, rgb: '30,47,102', a: 0.13 },
    { x: 14, y: -5, z: -24, s: 54, rgb: '58,42,107', a: 0.11 },
    { x: 0, y: 9, z: -30, s: 60, rgb: '22,73,90', a: 0.1 },
    { x: 12, y: 7, z: -14, s: 36, rgb: '90,36,80', a: 0.08 },
  ];
  nebCfg.forEach(function (nc) {
    const tex = radialTexture([
      [0, 'rgba(' + nc.rgb + ',' + nc.a + ')'],
      [0.5, 'rgba(' + nc.rgb + ',' + (nc.a * 0.45) + ')'],
      [1, 'rgba(' + nc.rgb + ',0)'],
    ]);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(nc.s, nc.s), mat);
    mesh.position.set(nc.x, nc.y, nc.z);
    scene.add(mesh);
    nebulae.push({ mesh, material: mat, spin: rand(-0.005, 0.005) });
  });

  // --- partículas de poeira luminosa derivando ---
  const dustCount = Math.round(240 * COUNT_SCALE);
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  const dustVel = new Float32Array(dustCount * 3);
  const dustSizes = new Float32Array(dustCount);
  const dustSeeds = new Float32Array(dustCount);
  const dustIdx = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = rand(-42, 42);
    dustPos[i * 3 + 1] = rand(-25, 25);
    dustPos[i * 3 + 2] = rand(-25, -2);
    dustVel[i * 3] = rand(-0.05, 0.05);
    dustVel[i * 3 + 1] = rand(-0.04, 0.04);
    dustVel[i * 3 + 2] = rand(-0.03, 0.03);
    dustSizes[i] = rand(0.8, 2.1);
    dustSeeds[i] = Math.random();
    dustIdx[i] = i / dustCount;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSizes, 1));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeeds, 1));
  dustGeo.setAttribute('aIndex', new THREE.BufferAttribute(dustIdx, 1));
  const dustMat = pointMaterial(0xffa8c8, 0x9fb6ff, 18);
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  // --- câmera suave (parallax do mouse + viagens) ---
  const camPos = { x: 0, y: 0, z: 34, tx: 0, ty: 0, tz: 34 };
  let dustSpeedFactor = 1;

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  bg = {
    scene, camera, camPos, starLayers, nebulae,
    dustGeo, dustPos, dustVel, dustCount, dustMat,
    update: function (delta, elapsed, mouse) {
      if (!isMobile) {
        camPos.tx = mouse.x * 2.6;
        camPos.ty = mouse.y * 1.6;
      } else {
        camPos.tx = Math.sin(elapsed * 0.05) * 1.4;
        camPos.ty = Math.cos(elapsed * 0.04) * 0.9;
      }
      camPos.x = lerp(camPos.x, camPos.tx, 0.05);
      camPos.y = lerp(camPos.y, camPos.ty, 0.05);
      camPos.z = lerp(camPos.z, camPos.tz, 0.06);
      camera.position.set(camPos.x, camPos.y, camPos.z);
      camera.lookAt(0, 0, 0);

      // poeira deriva um pouco mais rápido com música
      const target = (typeof musicPlaying !== 'undefined' && musicPlaying) ? 1.7 : 1;
      dustSpeedFactor = lerp(dustSpeedFactor, target, 0.03);

      const pArr = dustGeo.attributes.position.array;
      for (let i = 0; i < dustCount; i++) {
        const i3 = i * 3;
        pArr[i3] += dustVel[i3] * delta * dustSpeedFactor;
        pArr[i3 + 1] += dustVel[i3 + 1] * delta * dustSpeedFactor;
        pArr[i3 + 2] += dustVel[i3 + 2] * delta * dustSpeedFactor;
        if (pArr[i3] > 42) pArr[i3] = -42; else if (pArr[i3] < -42) pArr[i3] = 42;
        if (pArr[i3 + 1] > 25) pArr[i3 + 1] = -25; else if (pArr[i3 + 1] < -25) pArr[i3 + 1] = 25;
        if (pArr[i3 + 2] > -2) pArr[i3 + 2] = -25; else if (pArr[i3 + 2] < -25) pArr[i3 + 2] = -2;
      }
      dustGeo.attributes.position.needsUpdate = true;

      // brilho do flare (estrela do fundo) decai a cada frame
      for (let s = 0; s < starLayers.length; s++) {
        const u = starLayers[s].material.uniforms;
        if (u.uFlare.value > 0) u.uFlare.value = Math.max(0, u.uFlare.value - delta * 1.6);
      }

      for (let s = 0; s < starLayers.length; s++) starLayers[s].material.uniforms.uTime.value = elapsed;
      dustMat.uniforms.uTime.value = elapsed;
      for (let n = 0; n < nebulae.length; n++) nebulae[n].mesh.rotation.z += delta * nebulae[n].spin;

      renderer.render(scene, camera);
    },
    // faz uma estrela distante (atrás do sistema solar) brilhar forte
    flareStar: function () {
      const layer = starLayers[0];
      const geo = layer.points.geometry;
      const count = geo.attributes.position.count;
      if (!count) return null;
      const i = Math.floor(Math.random() * count);
      const u = layer.material.uniforms;
      u.uFlareIndex.value = geo.attributes.aIndex.getX(i);
      u.uFlare.value = 1;
      const px = new THREE.Vector3(
        geo.attributes.position.getX(i),
        geo.attributes.position.getY(i),
        geo.attributes.position.getZ(i)
      ).project(camera);
      return {
        x: (px.x * 0.5 + 0.5) * window.innerWidth,
        y: (-px.y * 0.5 + 0.5) * window.innerHeight,
      };
    },
  };
}

/* ============================================================
   SISTEMA SOLAR (órbitas + planetas, gerados a partir de PLANETS)
   ============================================================ */
const planetEls = {};

function buildSolarSystem() {
  const container = $('#solar-system');
  PLANETS.forEach(function (p, i) {
    const orbit = document.createElement('div');
    orbit.className = 'orbit';
    orbit.style.setProperty('--r', ORBIT_R[i] + 'vmin');
    orbit.style.setProperty('--dur', ORBIT_DUR[i] + 's');
    orbit.style.setProperty('--delay', (-ORBIT_DUR[i] * p.frac).toFixed(2) + 's');

    const planet = document.createElement('div');
    planet.className = 'planet' + (p.dark ? ' planet--dark' : '');
    planet.style.setProperty('--dur', ORBIT_DUR[i] + 's');
    planet.style.setProperty('--delay', (-ORBIT_DUR[i] * p.frac).toFixed(2) + 's');
    planet.style.setProperty('--pc', p.cor);
    planet.style.setProperty('--pc-d', p.corDark);
    planet.style.setProperty('--glow', p.glow);

    planet.innerHTML =
      '<div class="planet-glow"></div>' +
      '<div class="planet-float">' +
        '<div class="planet-body">' +
          '<div class="planet-sphere"><span class="planet-icon">' + p.icone + '</span></div>' +
          (p.anel ? '<div class="planet-ring"></div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="planet-label">' + p.nome + '</div>';

    planet.addEventListener('click', function () { openSection(p.id); });
    planet.addEventListener('touchend', function (e) {
      e.preventDefault();
      openSection(p.id);
    });

    orbit.appendChild(planet);
    container.appendChild(orbit);
    planetEls[p.id] = planet;
  });
}

/* ============================================================
   CORAÇÃO — paletas, batida, brilhos e partículas
   ============================================================ */
let paletaIndex = 0;
let hoverSparkTimer = null;

function aplicarPaleta(i) {
  const pal = PALETAS[i % PALETAS.length];
  const hw = $('#heart-wrap');
  hw.style.setProperty('--heart-color', pal.cor);
  hw.style.setProperty('--glow', pal.glow);
}

function initHeart() {
  aplicarPaleta(0);
  setInterval(function () {
    paletaIndex = (paletaIndex + 1) % PALETAS.length;
    aplicarPaleta(paletaIndex);
  }, 3500);

  const heartWrap = $('#heart-stage');

  // hover: partículas pequenas ao redor
  const podeHover = window.matchMedia('(hover: hover)').matches;
  if (podeHover) {
    heartWrap.addEventListener('mouseenter', function () {
      if (hoverSparkTimer) return;
      hoverSparkTimer = setInterval(function () {
        const r = heartWrap.getBoundingClientRect();
        const x = r.left + r.width * rand(0.1, 0.9);
        const y = r.top + r.height * rand(0.15, 0.85);
        spawnSpark(x, y, 2);
      }, 380);
    });
    heartWrap.addEventListener('mouseleave', function () {
      clearInterval(hoverSparkTimer);
      hoverSparkTimer = null;
    });
  }

  // clique: só conta quando toca no próprio coração (não perto dele)
  const heartBody = $('#heart-core .heart-main');
  heartBody.addEventListener('click', function () {
    const r = heartWrap.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    gsap.timeline()
      .to(heartWrap, { scale: 1.13, duration: 0.18, ease: 'power2.out' })
      .to(heartWrap, { scale: 0.97, duration: 0.16, ease: 'power2.in' })
      .to(heartWrap, { scale: 1.06, duration: 0.13, ease: 'power2.out' })
      .to(heartWrap, { scale: 1, duration: 0.32, ease: 'power2.out' });
    burstHearts(cx, cy, 16);
  });
}

/* ============================================================
   EFEITOS — partículas, corações, estrelas de viagem
   ============================================================ */
const fxLayer = $('#fx-layer');

function spawnSpark(x, y, n) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'fx-spark';
    const tam = rand(3, 6);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    fxLayer.appendChild(s);
    const dx = rand(-36, 36);
    const dy = rand(-46, -6);
    gsap.fromTo(s, { x: 0, y: 0, opacity: 1 }, {
      x: dx, y: dy, opacity: 0, duration: rand(0.7, 1.2), ease: 'power1.out',
      onComplete: function () { s.remove(); },
    });
  }
}

function burstHearts(x, y, count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'fx-heart';
    const tam = rand(8, 22);
    heart.style.setProperty('--tam', tam + 'px');
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    fxLayer.appendChild(heart);
    const ang = rand(0, Math.PI * 2);
    const dist = rand(40, 130);
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist - 18;
    gsap.fromTo(heart, { scale: 0.3, rotation: 0, opacity: 1 }, {
      x: dx, y: dy, scale: rand(0.7, 1.4), rotation: rand(-140, 140),
      opacity: 0, duration: rand(0.9, 1.5), ease: 'power2.out',
      onComplete: function () { heart.remove(); },
    });
  }
  spawnSpark(x, y, 5);
}

function spawnStreaks() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const n = isMobile ? 6 : 10;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'fx-star';
    s.style.left = rand(0, vw) + 'px';
    s.style.top = rand(8, vh * 0.9) + 'px';
    s.style.width = rand(40, 90) + 'px';
    const dir = Math.random() < 0.5 ? 1 : -1;
    fxLayer.appendChild(s);
    gsap.fromTo(s, { x: -40 * dir, opacity: 0 }, {
      x: rand(120, 260) * dir, opacity: 1, duration: rand(0.7, 1.3), ease: 'power1.out',
      yoyo: true, repeat: 1,
      onComplete: function () { s.remove(); },
    });
  }
}

/* ============================================================
   METEOROS — estrela cadente (pedido) e cometa mensageiro
   ============================================================ */

function rotaMeteoro() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const sx = w * rand(0.05, 0.35);
  const sy = h * rand(-0.05, 0.25);
  const ex = Math.min(w * 0.85, sx + w * rand(0.5, 0.75));
  const ey = Math.min(h * 0.85, sy + h * rand(0.25, 0.5));
  return { sx: sx, sy: sy, ex: ex, ey: ey };
}

function spawnMeteoro(opts) {
  const rot = opts.rota || rotaMeteoro();
  const cor = opts.cor || '#ffe3b3';
  const dur = opts.dur || 1.6;
  const dx = rot.ex - rot.sx;
  const dy = rot.ey - rot.sy;
  const ang = Math.atan2(dy, dx) * 180 / Math.PI;

  const meteor = document.createElement('div');
  meteor.className = 'meteor';
  meteor.style.setProperty('--meteor-cor', cor);
  meteor.innerHTML = '<div class="meteor__tail"></div><div class="meteor__head"></div>';

  let msg = null;
  if (opts.msg) {
    msg = document.createElement('div');
    msg.className = 'meteor__msg';
    msg.textContent = opts.msg;
    meteor.appendChild(msg);
    gsap.set(msg, { rotation: -ang });
  }

  // cometa do pedido: maior, vermelho e com brilho em forma de X
  if (opts.pedido) {
    meteor.classList.add('meteor--pedido');
    const xWrap = document.createElement('div');
    xWrap.className = 'meteor__x-wrap';
    const x = document.createElement('div');
    x.className = 'meteor__x';
    xWrap.appendChild(x);
    meteor.appendChild(xWrap);
    // o wrapper segura o X "de pé" na tela; o X interno gira no próprio eixo
    gsap.set(xWrap, { rotation: -ang, xPercent: -50, yPercent: -50 });
    gsap.to(x, { rotation: 360, duration: 2.2, ease: 'none', repeat: -1 });
  }

  fxLayer.appendChild(meteor);
  gsap.set(meteor, { x: rot.sx, y: rot.sy, rotation: ang, opacity: 0 });

  const tl = gsap.timeline({
    onComplete: function () {
      meteor.remove();
      if (opts.depois) opts.depois(rot.ex, rot.ey);
    },
  });
  tl.to(meteor, { opacity: 1, duration: 0.1 }, 0)
    .to(meteor, { x: rot.ex, y: rot.ey, duration: dur, ease: 'power1.out' }, 0.05)
    .to(meteor, { opacity: 0, duration: 0.5, ease: 'power1.out' }, '-=0.5');
  if (msg) {
    // a mensagem aparece junto com o cometa, não no meio do caminho
    tl.to(msg, { opacity: 1, duration: 0.3, ease: 'power1.out' }, 0)
      .to(msg, { opacity: 0, duration: 0.4, ease: 'power1.out' }, dur * 0.8);
  }

  // cometas detectam colisão com o coração e com os planetas
  if (msg) {
    let atingiu = null;
    const checker = setInterval(function () {
      if (atingiu || !document.body.contains(meteor)) { clearInterval(checker); return; }
      const alvo = checarColisao(meteor);
      if (alvo === 'heart') {
        atingiu = alvo;
        clearInterval(checker);
        cometaAtingiuCora();
      } else if (alvo) {
        atingiu = alvo;
        clearInterval(checker);
        cometaAtingiuPlaneta(alvo);
      }
    }, 180);
  }

  // cometas de fundo congelam junto com o universo; o do pedido não
  if (!opts.pedido) {
    tweensAmbientais.push(tl);
    if (uiFrozen) tl.pause();
  }
}

/* --- colisão do cometa com o coração / planetas --- */
let orbitRaioPx = {};
function atualizarOrbitRaioPx() {
  orbitRaioPx = {};
  for (const id in planetEls) {
    const orb = planetEls[id].closest('.orbit');
    if (orb) orbitRaioPx[id] = parseFloat(getComputedStyle(orb).width) / 2;
  }
}

function checarColisao(meteor) {
  const r = meteor.getBoundingClientRect();
  // o cometa "bate" pela cabeça (ponta dianteira do meteoro)
  const mx = r.left + 6;
  const my = r.top + 6;

  // coração central
  const hc = $('#heart-core').getBoundingClientRect();
  const hx = hc.left + hc.width / 2;
  const hy = hc.top + hc.height / 2;
  if (Math.hypot(mx - hx, my - hy) < hc.width * 0.85) return 'heart';

  // planetas: checa a faixa da órbita antes do rect exato (mais barato)
  const cw = window.innerWidth / 2;
  const ch = window.innerHeight / 2;
  const dCentro = Math.hypot(mx - cw, my - ch);
  for (const id in planetEls) {
    const raio = orbitRaioPx[id];
    if (raio === undefined || Math.abs(dCentro - raio) > 90) continue;
    const body = planetEls[id].querySelector('.planet-body');
    const br = body.getBoundingClientRect();
    const bx = br.left + br.width / 2;
    const by = br.top + br.height / 2;
    if (Math.hypot(mx - bx, my - by) < br.width * 1.0) return id;
  }
  return null;
}

let cometaCoraTimer = null;
function cometaAtingiuCora() {
  // coração muda de cor (dourado) ao ser atingido e volta depois
  const hw = $('#heart-wrap');
  hw.style.setProperty('--heart-color', '#ffd98f');
  hw.style.setProperty('--glow', '#ffc36b');
  clearTimeout(cometaCoraTimer);
  cometaCoraTimer = setTimeout(function () { aplicarPaleta(paletaIndex); }, 1600);
  burstHearts(window.innerWidth / 2, window.innerHeight / 2, 16);
}

function cometaAtingiuPlaneta(id) {
  const body = planetEls[id].querySelector('.planet-body');
  const br = body.getBoundingClientRect();
  const x = br.left + br.width / 2;
  const y = br.top + br.height / 2;
  const cor = getComputedStyle(body).getPropertyValue('--pc').trim() || '#ffffff';
  explosaoPlaneta(x, y, cor);
}

function explosaoPlaneta(x, y, cor) {
  // onda de choque
  const onda = document.createElement('div');
  onda.className = 'fx-explosao-onda';
  onda.style.left = x + 'px';
  onda.style.top = y + 'px';
  onda.style.borderColor = cor;
  onda.style.boxShadow = '0 0 26px ' + cor;
  fxLayer.appendChild(onda);
  gsap.fromTo(onda, { scale: 0.2, opacity: 1 }, {
    scale: 2.8, opacity: 0, duration: 0.65, ease: 'power2.out',
    onComplete: function () { onda.remove(); },
  });
  // estilhaços coloridos
  const n = isMobile ? 14 : 22;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'fx-explosao';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.background = cor;
    p.style.boxShadow = '0 0 10px ' + cor;
    const tam = rand(5, 12);
    p.style.width = tam + 'px';
    p.style.height = tam + 'px';
    fxLayer.appendChild(p);
    const ang = rand(0, Math.PI * 2);
    const dist = rand(34, 130);
    gsap.fromTo(p, { x: 0, y: 0, scale: 1, opacity: 1 }, {
      x: Math.cos(ang) * dist,
      y: Math.sin(ang) * dist,
      scale: rand(0.2, 0.9),
      opacity: 0,
      duration: rand(0.7, 1.3),
      ease: 'power2.out',
      onComplete: function () { p.remove(); },
    });
  }
}

function mostrarToast(texto) {
  const toast = $('#toast');
  toast.textContent = texto;
  gsap.killTweensOf(toast);
  clearTimeout(toast._timer);
  gsap.fromTo(toast, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
  toast._timer = setTimeout(function () {
    gsap.to(toast, { opacity: 0, y: 10, duration: 0.5, ease: 'power2.in' });
  }, 3400);
}

function abrirPedido() {
  const box = $('#wish-box');
  const btn = $('#wish-btn');
  const input = $('#wish-input');
  box.classList.add('is-aberto');
  box.classList.add('is-centro');
  btn.textContent = '✦ enviar';
  setTimeout(function () { input.focus(); }, 450);
}

function fecharPedido() {
  const box = $('#wish-box');
  const btn = $('#wish-btn');
  box.classList.remove('is-aberto');
  box.classList.remove('is-centro');
  btn.textContent = '✦ fazer um pedido';
}

function fazerPedido() {
  const btn = $('#wish-btn');
  const input = $('#wish-input');
  const box = $('#wish-box');
  const msg = DESEJOS[Math.floor(Math.random() * DESEJOS.length)];
  // a barra some na hora do envio (e o teclado fecha junto)
  input.blur();
  input.value = '';
  btn.disabled = true;
  fecharPedido();
  gsap.set(box, { opacity: 0, pointerEvents: 'none' });
  // a estrela aparece 0,17s depois do envio
  setTimeout(function () {
    tocarEstrelaSfx();
    mostrarToast(msg);
    spawnMeteoro({
      cor: '#ff4d6d',
      dur: 3,
      pedido: true,
      depois: function (x, y) {
        burstHearts(x, y, 20);
        btn.disabled = false;
        gsap.set(box, { pointerEvents: 'auto' });
        gsap.to(box, { opacity: 1, duration: 0.6, ease: 'power1.out' });
      },
    });
  }, 170);
}

function spawnCometa() {
  const qtd = isMobile ? 6 : 10; // chuva de cometas
  ultimaChuva = performance.now();
  for (let i = 0; i < qtd; i++) {
    setTimeout(function () {
      spawnMeteoro({ cor: '#a8f2d8', dur: 8 }); // chuva espalhada, sem palavras
    }, i * 300); // atraso de ~0,3s entre cada um
  }
  tocarCometaSfx();
}

/* cometa solitário: um a cada 3s, com frase — some quando a chuva vem */
let ultimaChuva = -99999;
function spawnCometaSolo() {
  const msg = COMETAS[Math.floor(Math.random() * COMETAS.length)];
  spawnMeteoro({ cor: '#a8f2d8', dur: 5, msg: msg });
  tocarEstrelaSfx();
}

let cometaSoloTimer = null;
function agendarCometaSolo() {
  clearTimeout(cometaSoloTimer);
  cometaSoloTimer = setTimeout(function () {
    // não dispara enquanto a chuva estiver na tela (dura ~11s)
    const desdeChuva = (performance.now() - ultimaChuva) / 1000;
    // nem enquanto alguma função estiver aberta
    if (qualquerFuncaoAberta() || desdeChuva < 12) {
      agendarCometaSolo(); // pula e reagenda para depois
      return;
    }
    spawnCometaSolo();
    agendarCometaSolo();
  }, 3000);
}

/* efeito sonoro do cometa — um "whoosh" suave gerado no navegador */
let sfxCtx = null;
function prepararSfx() {
  if (sfxCtx) {
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    return;
  }
  try {
    sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    sfxCtx = null;
  }
}

function tocarMeteoroSfx(alto) {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const dur = alto ? 1.2 : 1.4;

  // ar do "whoosh" (ruído filtrado que desce a frequência)
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * dur), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = sfxCtx.createBufferSource();
  noise.buffer = buf;
  const bp = sfxCtx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(alto ? 1750 : 1500, t0);
  bp.frequency.exponentialRampToValueAtTime(alto ? 340 : 280, t0 + dur);
  bp.Q.value = 1.1;
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.linearRampToValueAtTime(alto ? 0.05 : 0.06, t0 + 0.32);
  ng.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  noise.connect(bp).connect(ng).connect(sfxCtx.destination);
  noise.start(t0);

  // brilho do meteoro (varredura de nota suave)
  const osc = sfxCtx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(alto ? 880 : 760, t0);
  osc.frequency.exponentialRampToValueAtTime(alto ? 260 : 240, t0 + 1.15);
  const og = sfxCtx.createGain();
  og.gain.setValueAtTime(0.0001, t0);
  og.gain.linearRampToValueAtTime(alto ? 0.09 : 0.1, t0 + 0.28);
  og.gain.linearRampToValueAtTime(0.0001, t0 + 1.35);
  osc.connect(og).connect(sfxCtx.destination);
  osc.start(t0);
  osc.stop(t0 + 1.5);

  // tilintar de estrela no fim (só no pedido)
  if (alto) {
    [1568, 2093].forEach(function (freq, k) {
      const o = sfxCtx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq;
      const g = sfxCtx.createGain();
      const tt = t0 + 0.65 + k * 0.13;
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.linearRampToValueAtTime(0.045, tt + 0.02);
      g.gain.linearRampToValueAtTime(0.0001, tt + 0.4);
      o.connect(g).connect(sfxCtx.destination);
      o.start(tt);
      o.stop(tt + 0.45);
    });
  }
}

/* "fuuu" — cometa como um jato passando no céu (ruído que desce de tom) */
function tocarCometaSfx() {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const dur = 2.0;

  // ar do "fuuu" (ruído filtrado em faixa estreita descendo de tom)
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * dur), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = sfxCtx.createBufferSource();
  noise.buffer = buf;
  const bp = sfxCtx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(950, t0);
  bp.frequency.exponentialRampToValueAtTime(200, t0 + dur * 0.85);
  bp.Q.value = 0.8;
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.linearRampToValueAtTime(0.09, t0 + 0.45); // cresce devagar
  ng.gain.linearRampToValueAtTime(0.03, t0 + dur * 0.55);
  ng.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  noise.connect(bp).connect(ng).connect(sfxCtx.destination);
  noise.start(t0);

  // ronco grave do "motor" do cometa
  const osc = sfxCtx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, t0);
  osc.frequency.exponentialRampToValueAtTime(55, t0 + dur);
  const lp = sfxCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 380;
  const og = sfxCtx.createGain();
  og.gain.setValueAtTime(0.0001, t0);
  og.gain.linearRampToValueAtTime(0.05, t0 + 0.4);
  og.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(lp).connect(og).connect(sfxCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.1);
}

function tocarEstrelaSfx() { tocarMeteoroSfx(true); }

/* "buush" — explosão suave de estrela ao longe */
function tocarBoomSfx() {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const dur = 0.7;

  // corpo da explosão (ruído com filtro descendo)
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * dur), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = sfxCtx.createBufferSource();
  noise.buffer = buf;
  const lp = sfxCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(1200, t0);
  lp.frequency.exponentialRampToValueAtTime(110, t0 + dur);
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.linearRampToValueAtTime(0.3, t0 + 0.02);
  ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  noise.connect(lp).connect(ng).connect(sfxCtx.destination);
  noise.start(t0);

  // "buu" grave por baixo
  const osc = sfxCtx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(90, t0);
  osc.frequency.exponentialRampToValueAtTime(40, t0 + dur);
  const og = sfxCtx.createGain();
  og.gain.setValueAtTime(0.0001, t0);
  og.gain.linearRampToValueAtTime(0.26, t0 + 0.03);
  og.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(og).connect(sfxCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/* estrela de fundo brilha a cada 5s, com "buush" */
let brilhoTimer = null;
function agendarBrilhoEstrela() {
  clearTimeout(brilhoTimer);
  brilhoTimer = setTimeout(function () {
    if (!qualquerFuncaoAberta()) brilharEstrela();
    agendarBrilhoEstrela();
  }, 5000);
}

function brilharEstrela() {
  if (!bg || !bg.flareStar) return;
  const p = bg.flareStar();
  if (!p) return;
  const flash = document.createElement('div');
  flash.className = 'star-flash';
  flash.style.left = p.x.toFixed(1) + 'px';
  flash.style.top = p.y.toFixed(1) + 'px';
  document.body.appendChild(flash);
  setTimeout(function () { flash.remove(); }, 1300);
}

/* ============================================================
   NAVE — entrega a carta de outro universo após 30s
   ============================================================ */
let naveTimer = null;
let naveEntregue = false;

function agendarNave() {
  clearTimeout(naveTimer);
  naveTimer = setTimeout(naveEntrega, 30000);
}

function naveEntrega() {
  if (naveEntregue) return;
  // se o usuário estiver dentro de uma função do sistema, espera
  if (qualquerFuncaoAberta()) {
    clearTimeout(naveTimer);
    naveTimer = setTimeout(naveEntrega, 2500);
    return;
  }
  naveEntregue = true;

  const cena = $('#nave-cena');
  if (!cena) return;
  const nave = $('#nave');
  const carta = $('#nave-carta');
  const tag = $('#nave-carta-tag');

  cena.classList.add('is-ativa');
  cena.setAttribute('aria-hidden', 'false');

  const w = window.innerWidth;
  const h = window.innerHeight;
  const xDest = 20; // canto superior esquerdo
  const yDest = 20;
  const cartaW = 92;
  const cartaH = cartaW * 0.75;

  gsap.set(nave, { x: -140, y: h * 0.12, rotation: -10, opacity: 1 });
  gsap.set(carta, { left: xDest - cartaW / 2, top: yDest + 26, opacity: 0, scale: 0.7 });
  gsap.set(tag, { left: xDest - cartaW / 2, top: yDest + 26 + cartaH + 8, opacity: 0 });

  const tl = gsap.timeline();

  // nave chega do lado direito, paira e fica esperando o clique
  tl.to(nave, { x: xDest, y: yDest, rotation: -5, duration: 4.4, ease: 'power2.out' }, 0)
    .to(nave, { rotation: 0, duration: 1, ease: 'power1.out' }, '-=1.2')
    .add(function () {
      // solta a carta (desliza para baixo da nave)
      tocarCartaSfx();
      gsap.fromTo(carta, { y: -22, opacity: 0 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' });
      gsap.to(tag, { opacity: 1, duration: 0.6, ease: 'power1.out' });
      carta.classList.add('is-entregue');
      carta.setAttribute('aria-hidden', 'false');
      tag.setAttribute('aria-hidden', 'false');
    }, '-=0.4')
    // a nave só vai embora quando a pessoa clicar nela (ver abrirCartaNave)
    .to(nave, { y: yDest - 16, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' }, '-=0.5');

  tweensAmbientais.push(tl);
  if (uiFrozen) tl.pause();
}

function abrirCartaNave() {
  const carta = $('#nave-carta');
  if (!carta || !carta.classList.contains('is-entregue')) return; // só depois de entregue
  tocarCartaSfx();
  openModal(CARTA_NAVE.titulo, CARTA_NAVE.texto, 'poema');

  // a nave vai embora ao ser clicada
  const nave = $('#nave');
  if (nave && !nave._saiu) {
    nave._saiu = true;
    gsap.killTweensOf(nave);
    gsap.to(nave, {
      x: window.innerWidth * 1.3,
      y: window.innerHeight * 0.05,
      rotation: 14,
      opacity: 0,
      duration: 2.6,
      ease: 'power1.in',
    });
  }

  // depois de lida, a carta vai para o canto da tela (para reler quando quiser)
  if (carta.classList.contains('is-lida')) return;
  carta.classList.add('is-lida');
  const tag = $('#nave-carta-tag');
  const cartaW = 92;
  const cartaH = cartaW * 0.75;
  const x = 18;
  const y = window.innerHeight - cartaH - 52;
  gsap.to(carta, { left: x, top: y, duration: 0.9, ease: 'power2.out' });
  gsap.to(tag, { left: x, top: y + cartaH + 8, duration: 0.9, ease: 'power2.out' });
}

/* ============================================================
   ROBO CRIADOR — o espaço negro
   ============================================================ */
let roboAberto = false;
let roboMensagemIndex = -1;
let roboDigitando = false;
let roboTyper = null;
let posturaRobo = 'flutuar';
let posturaTimer = null;
let roboAntenaTimer = null;
let roboAlvoX = 0, roboAlvoY = 0, roboOlharX = 0, roboOlharY = 0;
let roboPoseY = 0, roboPoseRot = 0;

function montarEstrelasRobo() {
  const container = $('#robo-estrelas');
  if (!container) return;
  const n = isMobile ? 34 : 60;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'robo-cena__estrela';
    const tam = rand(1.5, 3.2);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    s.style.left = rand(0, 100) + '%';
    s.style.top = rand(0, 100) + '%';
    s.style.setProperty('--tw-dur', rand(2.2, 5.5) + 's');
    s.style.animationDelay = rand(0, 4) + 's';
    container.appendChild(s);
  }
  // partículas que sobem lentamente (imersão)
  const pn = isMobile ? 8 : 14;
  for (let i = 0; i < pn; i++) {
    const p = document.createElement('div');
    p.className = 'robo-cena__pix';
    const tam = rand(3, 8);
    p.style.width = tam + 'px';
    p.style.height = tam + 'px';
    p.style.left = rand(4, 96) + '%';
    p.style.bottom = rand(0, 45) + '%';
    p.style.animationDelay = rand(0, 5) + 's';
    container.appendChild(p);
  }
}

/* estrelinhas de efeito dentro da própria cena do robo */
function cenaSpark(cena, x, y, n) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'fx-spark';
    const tam = rand(3, 6);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    cena.appendChild(s);
    const dx = rand(-42, 42);
    const dy = rand(-52, -8);
    gsap.fromTo(s, { x: 0, y: 0, opacity: 1 }, {
      x: dx, y: dy, opacity: 0, duration: rand(0.7, 1.2), ease: 'power1.out',
      onComplete: function () { s.remove(); },
    });
  }
}

function aparecerRobo() {
  if (roboAberto || document.body.classList.contains('section-open')) return;
  roboAberto = true;
  document.body.classList.add('robo-open');
  atualizarCongelamento();

  const cena = $('#robo-cena');
  const robo = $('#robo');
  const bolha = $('#robo-bolha');
  const tag = $('#robo-tag');

  cena.classList.add('is-ativa');
  cena.setAttribute('aria-hidden', 'false');

  // postura sempre recomeça flutuando, com os olhos abertos
  clearTimeout(posturaTimer);
  posturaRobo = 'flutuar';
  document.querySelectorAll('.robo__olho--fechado').forEach(function (o) { o.classList.remove('robo__olho--fechado'); });

  // olhar: começa no centro e passa a seguir o cursor / o dedo
  roboAlvoX = 0; roboAlvoY = 0; roboOlharX = 0; roboOlharY = 0;
  roboPoseY = 0; roboPoseRot = 0;
  window.addEventListener('mousemove', roboMouseMove, { passive: true });
  window.addEventListener('touchmove', roboTouchMove, { passive: true });
  if (isMobile) { roboAlvoY = 0.35; roboOlharY = 0.35; }
  agendarAntenaRobo();

  // estado inicial
  gsap.set(robo, { opacity: 0, scale: 0.85, y: 26 });
  gsap.set('.robo__olho', { opacity: 0 });
  gsap.set(bolha, { opacity: 0, scale: 0.9 });
  gsap.set(tag, { opacity: 0 });
  gsap.set('#robo-fechar', { opacity: 0 });

  // vida "só de fundo": o fio de energia balança e o corpo respira
  vidaFundoRobo();

  // estrelinhas que voam de todos os lados para formar o robo
  const r = robo.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = 'fx-spark';
    const tam = rand(3, 6);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    const sx = rand(0, window.innerWidth);
    const sy = rand(0, window.innerHeight);
    s.style.left = sx + 'px';
    s.style.top = sy + 'px';
    cena.appendChild(s);
    gsap.to(s, {
      x: cx - sx, y: cy - sy, duration: rand(0.9, 1.4), ease: 'power1.in',
      onComplete: function () { s.remove(); },
    });
  }

  const tl = gsap.timeline({ onComplete: function () {
    roboMensagemIndex = -1;
    proximaMensagemRobo();
    agendarPosturaRobo();
  } });

  tl.to('#robo-fechar', { opacity: 1, duration: 0.4 }, 0.4)
    .to(robo, { opacity: 1, scale: 1, y: 0, duration: 1.05, ease: 'power2.out' }, 0.1)
    // os olhos de traço acendem por último
    .to('.robo__olho', { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0.85)
    .add(function () {
      cenaSpark(cena, r.left + r.width * 0.31, r.top + r.height * 0.17, 5);
      cenaSpark(cena, r.left + r.width * 0.69, r.top + r.height * 0.17, 5);
      tocarBipSfx('curto');
    }, 1.05)
    .to(tag, { opacity: 1, duration: 0.6 }, 1.35);
}

/* o robo reage ao falar: antenas laterais, pulinho e brilho nos olhos.
   o pulinho preserva a postura atual (flutuar/tela) */
function animarFalaRobo(cena) {
  const robo = $('#robo');
  const r = robo.getBoundingClientRect();
  const sy = gsap.getProperty(robo, 'scaleY') || 1;
  const sx = gsap.getProperty(robo, 'scaleX') || 1;
  const yAtual = gsap.getProperty(robo, 'y') || 0;
  clearTimeout(roboAntenaTimer);
  gsap.delayedCall(1.4, agendarAntenaRobo);
  gsap.fromTo('.robo__antena-lat--l', { rotation: 0 }, { rotation: -9, duration: 0.24, yoyo: true, repeat: 1, ease: 'power1.out' });
  gsap.fromTo('.robo__antena-lat--r', { rotation: 0 }, { rotation: 9, duration: 0.24, yoyo: true, repeat: 1, ease: 'power1.out' });
  gsap.fromTo(robo,
    { y: yAtual, scaleX: sx, scaleY: sy },
    { y: yAtual - 7, scaleX: sx * 1.03, scaleY: sy * 1.03, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' });
  gsap.fromTo('.robo__olho', { filter: 'brightness(1)' }, { filter: 'brightness(1.55)', duration: 0.35, yoyo: true, repeat: 1, ease: 'power1.out' });
  cenaSpark(cena, r.left + r.width * 0.5, r.top + r.height * 0.4, 5);
}

function proximaMensagemRobo() {
  if (!roboAberto) return;
  if (roboDigitando) {
    // toque enquanto digita: mostra a frase inteira de uma vez
    clearInterval(roboTyper);
    roboTyper = null;
    roboDigitando = false;
    $('#robo-bolha-texto').textContent = ROBO.mensagens[roboMensagemIndex];
    return;
  }
  roboMensagemIndex++;
  if (roboMensagemIndex >= ROBO.mensagens.length) { fecharRobo(); return; }

  const cena = $('#robo-cena');
  const bolha = $('#robo-bolha');
  const texto = $('#robo-bolha-texto');
  const tag = $('#robo-tag');

  animarFalaRobo(cena);
  tocarBipSfx(roboMensagemIndex === 0 ? 'longo' : (Math.random() < 0.5 ? 'curto' : 'longo'));

  bolha.classList.add('is-visivel');
  bolha.setAttribute('aria-hidden', 'false');
  gsap.killTweensOf(bolha);
  gsap.to(bolha, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)' });
  gsap.to(tag, { opacity: 0, duration: 0.2 });

  gsap.killTweensOf(texto);
  texto.textContent = '';
  roboDigitando = true;
  const msg = ROBO.mensagens[roboMensagemIndex];
  let i = 0;
  roboTyper = setInterval(function () {
    i++;
    texto.textContent = msg.slice(0, i);
    if (i >= msg.length) {
      clearInterval(roboTyper);
      roboTyper = null;
      roboDigitando = false;
      // última mensagem: a dica vira "fechar"
      if (roboMensagemIndex === ROBO.mensagens.length - 1) {
        tag.textContent = 'toque para fechar';
        gsap.to(tag, { opacity: 0.85, duration: 0.5 });
      }
    }
  }, 32);
}

function fecharRobo() {
  if (!roboAberto) return;
  roboDigitando = false;
  clearInterval(roboTyper);
  roboTyper = null;
  clearTimeout(posturaTimer);
  clearTimeout(roboAntenaTimer);
  window.removeEventListener('mousemove', roboMouseMove);
  window.removeEventListener('touchmove', roboTouchMove);
  posturaRobo = 'flutuar';
  document.querySelectorAll('.robo__olho--fechado').forEach(function (o) { o.classList.remove('robo__olho--fechado'); });

  const cena = $('#robo-cena');
  const robo = $('#robo');
  const bolha = $('#robo-bolha');
  const tag = $('#robo-tag');

  gsap.killTweensOf(robo);
  gsap.killTweensOf('.robo__corpo');
  gsap.killTweensOf('.robo__cabeca');
  gsap.killTweensOf('.robo__braco');

  const tl = gsap.timeline({ onComplete: function () {
    cena.classList.remove('is-ativa');
    cena.setAttribute('aria-hidden', 'true');
    bolha.classList.remove('is-visivel');
    bolha.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('robo-open');
    roboAberto = false;
    atualizarCongelamento();
    $('#robo-bolha-texto').textContent = '';
    tag.textContent = 'toque no robo';
    // depois do adeus, o caminho de volta some da tela
    $('#robo-btn').classList.add('robo-btn--escondido');
  } });

  // o robô acena "tchau" com a mão antes de se despedir
  tl.add(function () { tocarBipSfx('curto'); }, 0)
    .to('.robo__braco--1', { rotation: 38, duration: 0.35, ease: 'power2.out', svgOrigin: '164 305' }, 0.05)
    .to('.robo__braco--1', { rotation: 26, duration: 0.18, yoyo: true, repeat: 3, ease: 'power1.inOut', svgOrigin: '164 305' }, 0.45)
    .add(function () { tocarBipSfx('longo'); }, 0.55)
    .to('.robo__braco--1', { rotation: 0, duration: 0.3, ease: 'power2.inOut', svgOrigin: '164 305' }, 1.25)
    // no adeus, o robô fecha os olhos e apaga o brilho antes de sumir
    .add(function () {
      document.querySelectorAll('.robo__olho').forEach(function (o) { o.classList.add('robo__olho--fechado'); });
    }, 1.45)
    .to('.robo__olho', { opacity: 0, duration: 0.3, ease: 'power1.in' }, 1.5)
    .to(robo, { scale: 0.9, y: -10, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.6)
    .to(bolha, { opacity: 0, scale: 0.9, duration: 0.3, ease: 'power1.in' }, 1.65)
    .to('#robo-fechar', { opacity: 0, duration: 0.25 }, 1.6)
    .to(tag, { opacity: 0, duration: 0.25 }, 1.6)
    .to(cena, { opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.85);
}

/* ============================================================
   POSTURAS DO ROBO — flutuando, olhando para a tela e recarregando
   ============================================================ */

/* vida de fundo: o corpo respira e os braços balançam suavemente (engrenagens giram via CSS) */
function vidaFundoRobo() {
  gsap.killTweensOf('.robo__corpo');
  gsap.killTweensOf('.robo__braco--1');
  gsap.killTweensOf('.robo__braco--2');
  gsap.fromTo('.robo__corpo', { scaleY: 1 }, { scaleY: 1.02, duration: 1.7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.fromTo('.robo__braco--1', { rotation: 0 }, { rotation: 2.5, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', svgOrigin: '164 305' });
  gsap.fromTo('.robo__braco--2', { rotation: 0 }, { rotation: -2.5, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', svgOrigin: '336 305' });
}

/* antena que mexe sozinha de vez em quando (idle vivo) */
function agendarAntenaRobo() {
  clearTimeout(roboAntenaTimer);
  roboAntenaTimer = setTimeout(function () {
    if (!roboAberto) return;
    const lado = Math.random() < 0.5 ? '.robo__antena-lat--l' : '.robo__antena-lat--r';
    const dir = Math.random() < 0.5 ? -9 : 9;
    gsap.fromTo(lado, { rotation: 0 }, {
      rotation: dir, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out',
      onComplete: function () { gsap.set(lado, { rotation: 0 }); },
    });
    agendarAntenaRobo();
  }, rand(2800, 6500));
}

/* olhos (e a cabeça) seguem o cursor / o dedo — só quando o robo está aberto */
function roboPosicaoCursor(e) {
  const robo = $('#robo');
  const r = robo.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  roboAlvoX = gsap.utils.clamp(-1, 1, (e.clientX - cx) / (r.width * 0.55));
  roboAlvoY = gsap.utils.clamp(-1, 1, (e.clientY - cy) / (r.height * 0.55));
}

function roboMouseMove(e) { roboPosicaoCursor(e); }

function roboTouchMove(e) {
  if (!e.touches || !e.touches.length) return;
  const t = e.touches[0];
  roboPosicaoCursor({ clientX: t.clientX, clientY: t.clientY });
}

/* postura base da cabeça por pose; o olhar do cursor soma por cima */
function roboCabecaBase() {
  if (posturaRobo === 'tela') return { y: 10, rot: 5 };
  return { y: 0, rot: 0 };
}

/* roda a cada frame: suaviza o alvo do olhar e aplica nos olhos e na cabeça */
function roboTickerSegue() {
  if (!roboAberto) return;
  const base = roboCabecaBase();
  roboPoseY += (base.y - roboPoseY) * 0.06;
  roboPoseRot += (base.rot - roboPoseRot) * 0.06;
  roboOlharX += (roboAlvoX - roboOlharX) * 0.12;
  roboOlharY += (roboAlvoY - roboOlharY) * 0.12;
  gsap.set('.robo__cabeca', { y: roboPoseY + roboOlharY * 4, rotation: roboPoseRot + roboOlharX * 5 });
  gsap.set('.robo__olho-inner', { x: roboOlharX * 7, y: roboOlharY * 4 });
}

/* agenda a próxima troca de postura (sempre muda de pose de vez em quando) */
function agendarPosturaRobo() {
  clearTimeout(posturaTimer);
  posturaTimer = setTimeout(function () {
    if (!roboAberto) return;
    const pesos = ['flutuar', 'flutuar', 'tela', 'flutuar', 'tela', 'flutuar'];
    const prox = pesos[Math.floor(Math.random() * pesos.length)];
    mudarPosturaRobo(prox);
    agendarPosturaRobo();
  }, rand(5200, 9200));
}

/* troca a postura do robo com transição suave */
function mudarPosturaRobo(postura) {
  if (!roboAberto || postura === posturaRobo) return;
  posturaRobo = postura;

  const robo = $('#robo');
  gsap.killTweensOf(robo);
  gsap.killTweensOf('.robo__corpo');
  gsap.killTweensOf('.robo__cabeca');
  gsap.killTweensOf('.robo__braco');

  const olhoL = document.querySelector('.robo__olho--l');
  const olhoR = document.querySelector('.robo__olho--r');

  if (postura === 'flutuar') {
    // flutua ereto, olhando em frente
    olhoL.classList.remove('robo__olho--fechado');
    olhoR.classList.remove('robo__olho--fechado');
    const tl = gsap.timeline({ onComplete: vidaFundoRobo });
    tl.to(robo, { scaleX: 1, scaleY: 1, y: 0, duration: 1.0, ease: 'power2.inOut' }, 0)
      .to('.robo__corpo', { scaleY: 1, duration: 0.9, ease: 'power2.out' }, 0)
      .to('.robo__braco--1, .robo__braco--2', { scaleX: 1, scaleY: 1, duration: 0.8, ease: 'power2.out' }, 0);
  } else if (postura === 'tela') {
    // se inclina para frente e encara quem está na frente da tela
    gsap.to(robo, { scaleX: 1.06, scaleY: 1.06, y: -4, duration: 1.0, ease: 'power2.inOut' });
    gsap.to('.robo__corpo', { scaleY: 1.03, duration: 0.9, ease: 'power2.out' });
    gsap.to('.robo__braco--1, .robo__braco--2', { scaleX: 1.06, scaleY: 1.06, duration: 0.8, ease: 'power2.out' });
  }
}

/* ============================================================
   BIPS DO ROBO — sons sintetizados (Web Audio), estilo robô
   ============================================================ */

/* prepara o áudio para os bipes (chamado no primeiro toque) */
function precarregarBips() {
  prepararSfx();
}

/* toca um bip do robô (curto ou sequência longa) */
function tocarBipSfx(tipo) {
  tocarBipSintetico(tipo);
}

/* bip sintetizado: tons quadrados com decaimento, estilo robô clássico */
function tocarBipSintetico(tipo) {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const longo = tipo === 'longo';

  const bips = longo
    ? [{ f: 520, d: 0.16, at: 0.00 }, { f: 660, d: 0.16, at: 0.22 }, { f: 780, d: 0.24, at: 0.44 }]
    : [{ f: 620, d: 0.12, at: 0.00 }, { f: 820, d: 0.18, at: 0.14 }];

  bips.forEach(function (b) {
    const t = t0 + b.at;
    const o = sfxCtx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(b.f, t);
    const g = sfxCtx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + b.d);
    o.connect(g).connect(sfxCtx.destination);
    o.start(t);
    o.stop(t + b.d + 0.05);
  });

  // "clique" de estática no fim, para dar cara de máquina
  const fim = t0 + bips[bips.length - 1].at + 0.05;
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * 0.06), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const ns = sfxCtx.createBufferSource();
  ns.buffer = buf;
  const lp = sfxCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 1600;
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, fim);
  ng.gain.linearRampToValueAtTime(0.03, fim + 0.03);
  ng.gain.linearRampToValueAtTime(0.0001, fim + 0.06);
  ns.connect(lp).connect(ng).connect(sfxCtx.destination);
  ns.start(fim);
}

/* som discreto de papel ao abrir uma carta */
function tocarCartaSfx() {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const dur = 0.2;
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * dur), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = sfxCtx.createBufferSource();
  noise.buffer = buf;
  const lp = sfxCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 950;
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.linearRampToValueAtTime(0.05, t0 + 0.02);
  ng.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  noise.connect(lp).connect(ng).connect(sfxCtx.destination);
  noise.start(t0);
}

/* som curto de "galáxia" ao entrar no universo */
function tocarGalaxiaSfx() {
  prepararSfx();
  if (!sfxCtx) return;
  if (sfxCtx.state === 'suspended') sfxCtx.resume();
  const t0 = sfxCtx.currentTime;
  const dur = 1.6;

  // whoosh de abertura (ruído que sobe, como o céu se abrindo)
  const buf = sfxCtx.createBuffer(1, Math.floor(sfxCtx.sampleRate * dur), sfxCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = sfxCtx.createBufferSource();
  noise.buffer = buf;
  const bp = sfxCtx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(220, t0);
  bp.frequency.exponentialRampToValueAtTime(1600, t0 + dur);
  bp.Q.value = 1.4;
  const ng = sfxCtx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.linearRampToValueAtTime(0.045, t0 + 0.5);
  ng.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  noise.connect(bp).connect(ng).connect(sfxCtx.destination);
  noise.start(t0);

  // arpejo de estrelas (notas curtas subindo, como pontinhos acendendo)
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (freq, k) {
    const o = sfxCtx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const g = sfxCtx.createGain();
    const tt = t0 + 0.12 + k * 0.09;
    g.gain.setValueAtTime(0.0001, tt);
    g.gain.linearRampToValueAtTime(0.06, tt + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.6);
    o.connect(g).connect(sfxCtx.destination);
    o.start(tt);
    o.stop(tt + 0.7);
  });
}

let cometaTimer = null;
function agendarCometa() {
  clearTimeout(cometaTimer);
  cometaTimer = setTimeout(function () {
    if (!qualquerFuncaoAberta()) spawnCometa();
    agendarCometa();
  }, 17000);
}

/* ============================================================
   NAVEGAÇÃO — viajar entre os "mundos" (planetas)
   ============================================================ */
let busy = false;
let currentSection = null;
let lastPlanetBody = null;

function openSection(id) {
  if (busy || currentSection) return;
  busy = true;
  currentSection = id;
  document.body.classList.add('section-open');
  atualizarCongelamento();

  const sec = document.getElementById('sec-' + id);
  const planet = planetEls[id];
  const body = planet ? planet.querySelector('.planet-body') : null;
  lastPlanetBody = body;

  // Surpresa: prepara a mensagem antes de abrir
  if (id === 'surpresa') {
    $('#surpresa-msg').textContent = SURPRESA.mensagem;
  }

  const tl = gsap.timeline({ onComplete: function () { busy = false; } });

  tl.to(body, { scale: 3.2, opacity: 0, duration: 0.8, ease: 'power2.in' }, 0);
  tl.to('#solar-system', { opacity: 0, scale: 1.07, filter: 'blur(7px)', duration: 0.85, ease: 'power2.in' }, 0);
  tl.to('#heart-stage', { opacity: 0, scale: 1.12, duration: 0.85, ease: 'power2.in' }, 0);
  tl.to('#veil', { opacity: 0.62, duration: 0.55, ease: 'power1.in' }, 0);
  tl.add(function () {
    spawnStreaks();
    if (bg) gsap.to(bg.camPos, { tz: 26, duration: 1.1, ease: 'power2.inOut' });
  }, 0.15);
  tl.add(function () {
    sec.classList.add('is-open');
    sec.setAttribute('aria-hidden', 'false');
    gsap.fromTo(sec, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power1.out' });
    gsap.from(sec.querySelector('.sec-inner'), { opacity: 0, y: 26, duration: 0.55, ease: 'power2.out' });
    if (id === 'surpresa') {
      setTimeout(function () {
        burstHearts(window.innerWidth / 2, window.innerHeight * 0.42, 26);
      }, 350);
    }
  }, 0.55);
}

function closeSection() {
  if (busy || !currentSection) return;
  busy = true;
  const id = currentSection;
  currentSection = null;
  document.body.classList.remove('section-open');
  atualizarCongelamento();

  const sec = document.getElementById('sec-' + id);

  const tl = gsap.timeline({ onComplete: function () { busy = false; } });
  tl.to(sec, { opacity: 0, duration: 0.35, ease: 'power1.in' });
  tl.add(function () {
    sec.classList.remove('is-open');
    sec.setAttribute('aria-hidden', 'true');
  });
  tl.to('#veil', { opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.2);
  tl.to('#solar-system', { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 0.25);
  tl.to('#heart-stage', { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.3);
  tl.add(function () {
    if (lastPlanetBody) gsap.set(lastPlanetBody, { scale: 1, opacity: 1 });
    if (bg) gsap.to(bg.camPos, { tz: 34, duration: 1.2, ease: 'power2.inOut' });
    spawnStreaks();
  }, 0.5);
}

// botões "voltar"
$$('[data-voltar]').forEach(function (btn) {
  btn.addEventListener('click', closeSection);
});

/* ============================================================
   CARTAS — envelopes
   ============================================================ */
function buildCartas() {
  const grid = $('#cartas-grid');
  CARTAS.forEach(function (carta, i) {
    const env = document.createElement('div');
    env.className = 'envelope';
    env.setAttribute('role', 'button');
    env.setAttribute('tabindex', '0');
    env.innerHTML =
      '<div class="envelope__caixa">' +
        '<div class="envelope__papel"></div>' +
        '<div class="envelope__flap"></div>' +
        '<div class="envelope__front"></div>' +
        '<div class="envelope__selo"></div>' +
      '</div>' +
      '<div class="envelope__titulo">' + carta.titulo + '</div>';
    env.addEventListener('click', function () { openEnvelope(env, carta); });
    env.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(env, carta); }
    });
    grid.appendChild(env);
  });
}

function openEnvelope(env, carta) {
  if (env.classList.contains('is-open')) return;
  env.classList.add('is-open');
  tocarCartaSfx();
  setTimeout(function () {
    openModal(carta.titulo, carta.texto, 'carta');
  }, 520);
}

/* ============================================================
   POEMAS — folhas flutuantes
   ============================================================ */
function buildPoemas() {
  const grid = $('#poemas-grid');
  POEMAS.forEach(function (poema) {
    const folha = document.createElement('div');
    folha.className = 'folha';
    folha.setAttribute('role', 'button');
    folha.setAttribute('tabindex', '0');
    folha.innerHTML =
      '<div class="folha__linha"></div>' +
      '<div class="folha__linha"></div>' +
      '<div class="folha__titulo">' + poema.titulo + '</div>' +
      '<div class="folha__veja">abrir poema</div>';
    folha.addEventListener('click', function () { openModal(poema.titulo, poema.texto, 'poema'); });
    folha.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(poema.titulo, poema.texto, 'poema'); }
    });
    grid.appendChild(folha);
  });
}

/* ============================================================
   CONTADOR — "estamos juntos há"
   ============================================================ */
function atualizarContador() {
  const inicio = new Date(RELATIONSHIP_START);
  const agora = new Date();
  let diff = agora.getTime() - inicio.getTime();
  if (diff < 0) diff = 0;

  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor((diff % 86400000) / 3600000);
  const minutos = Math.floor((diff % 3600000) / 60000);
  const segundos = Math.floor((diff % 60000) / 1000);

  const pad = function (v) { return String(v).padStart(2, '0'); };

  $('#c-dias').textContent = dias;
  $('#c-detalhe').textContent = pad(horas) + ' horas • ' + pad(minutos) + ' minutos • ' + pad(segundos) + ' segundos';
}

function initContador() {
  let data;
  try {
    data = new Date(RELATIONSHIP_START).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch (e) {
    data = new Date(RELATIONSHIP_START).toLocaleDateString('pt-BR');
  }
  $('#c-data').textContent = 'desde ' + data;
  atualizarContador();
  setInterval(atualizarContador, 1000);
}

/* ============================================================
   MEMÓRIAS — estrelas clicáveis
   ============================================================ */
function buildMemorias() {
  const sky = $('#memorias-sky');
  const CORES_ESTRELA = ['#ff1744', '#c026ff', '#2979ff']; // vermelho, roxo, azul bem vivos
  const n = Math.max(10, MEMORIAS.length + 6);
  for (let i = 0; i < n; i++) {
    const star = document.createElement('div');
    star.className = 'memoria-star';
    const tam = rand(14, 34);
    star.style.setProperty('--tam', tam + 'px');
    star.style.left = rand(4, 94) + '%';
    star.style.top = rand(6, 90) + '%';
    star.style.animationDelay = rand(0, 3) + 's';
    star.setAttribute('role', 'button');
    star.setAttribute('tabindex', '0');
    if (i < MEMORIAS.length) {
      const m = MEMORIAS[i];
      // estrelas com memória ficam coloridas (e um pouco maiores)
      star.style.setProperty('--star-cor', CORES_ESTRELA[i % CORES_ESTRELA.length]);
      star.style.setProperty('--tam', Math.max(tam, 28) + 'px');
      star.title = m.titulo;
      star.addEventListener('click', function () { openModal(m.titulo, m.texto, 'memoria', m.data, m.imagem); });
      star.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(m.titulo, m.texto, 'memoria', m.data, m.imagem); }
      });
    }
    sky.appendChild(star);
  }
}

/* ============================================================
   MÚSICA — player (YouTube, mp3 opcional ou melodia gerada)
   ============================================================ */
let musicPlaying = false;
let audioCtx = null;
let masterGain = null;
let chordTimer = null;
let chordIdx = 0;
let audioEl = null;
let ytPlayer = null;
let ytPlayPending = false;
let ytFailed = false;
let ytLoadTimer = null;

// progressão suave: Am → F → C → G
const CHORDS = [
  { bass: 110.00, notes: [164.81, 220.00, 261.63] }, // Am
  { bass: 87.31,  notes: [174.61, 220.00, 261.63] }, // F
  { bass: 130.81, notes: [196.00, 261.63, 329.63] }, // C
  { bass: 98.00,  notes: [146.83, 196.00, 246.94] }, // G
];

function tocarAcorde() {
  if (!musicPlaying || !audioCtx) return;
  const acorde = CHORDS[chordIdx % CHORDS.length];
  chordIdx++;
  const t0 = audioCtx.currentTime;

  // baixo suave
  const bass = audioCtx.createOscillator();
  bass.type = 'triangle';
  bass.frequency.value = acorde.bass;
  const bg = audioCtx.createGain();
  bg.gain.setValueAtTime(0.0001, t0);
  bg.gain.linearRampToValueAtTime(0.16, t0 + 0.6);
  bg.gain.linearRampToValueAtTime(0.0001, t0 + 4.4);
  bass.connect(bg).connect(masterGain);
  bass.start(t0);
  bass.stop(t0 + 4.6);

  // notas do acorde
  acorde.notes.forEach(function (freq, k) {
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.detune.value = k % 2 === 0 ? -3 : 4; // leve "desafinação" para um som mais cheio
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.32, t0 + 1.4);
    g.gain.linearRampToValueAtTime(0.0001, t0 + 4.2);
    osc.connect(g).connect(masterGain);
    osc.start(t0);
    osc.stop(t0 + 4.4);
  });
}

function iniciarGerador() {
  if (audioCtx) { audioCtx.resume(); return; }
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.13;
  masterGain.connect(audioCtx.destination);
  tocarAcorde();
  chordTimer = setInterval(tocarAcorde, 4100);
}

function pararGerador() {
  if (chordTimer) { clearInterval(chordTimer); chordTimer = null; }
  if (masterGain) masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.7);
}

function syncMusicUI() {
  const btn = $('#music-btn');
  const player = $('.player');
  const disc = $('#disc');
  btn.textContent = musicPlaying ? '❚❚' : '▶';
  player.classList.toggle('is-playing', musicPlaying);
  disc.classList.toggle('is-playing', musicPlaying);
  document.body.classList.toggle('music-on', musicPlaying);
}

// carrega a API do YouTube (sem ela o player do site não tem áudio)
function initYouTubeAPI() {
  if (window.YT && YT.Player) return;
  if (document.getElementById('yt-api-script')) return;
  const s = document.createElement('script');
  s.id = 'yt-api-script';
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
}

// função global que a API do YouTube chama quando termina de carregar
function onYouTubeIframeAPIReady() {
  if (!MUSICA_INFO.youtube) return;
  if (ytLoadTimer) { clearTimeout(ytLoadTimer); ytLoadTimer = null; }
  ytPlayer = new YT.Player('youtube-player', {
    width: '320',
    height: '180',
    videoId: MUSICA_INFO.youtube,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      loop: 1,
      playlist: MUSICA_INFO.youtube,
    },
    events: {
      onReady: function () {
        if (ytPlayPending) {
          ytPlayPending = false;
          musicPlaying = true;
          ytPlayer.playVideo();
          syncMusicUI();
        }
      },
      onStateChange: function (e) {
        if (e.data === YT.PlayerState.ENDED) {
          if (ytPlayer) ytPlayer.playVideo(); // volta para o começo (loop manual)
        } else if (e.data === YT.PlayerState.PLAYING) {
          if (!musicPlaying) { musicPlaying = true; syncMusicUI(); }
        } else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.CUED) {
          if (musicPlaying) { musicPlaying = false; syncMusicUI(); }
        }
      },
      onError: function () {
        ytPlayer = null;
        ytFailed = true;
        $('#music-note').textContent = 'não consegui carregar o YouTube — melodia ambiente no lugar';
      },
    },
  });
}

function toggleMusic() {
  if (musicPlaying) {
    musicPlaying = false;
    ytPlayPending = false;
    if (audioEl) { audioEl.pause(); }
    else if (ytPlayer) { ytPlayer.pauseVideo(); }
    else { pararGerador(); }
  } else {
    musicPlaying = true;
    if (audioEl) {
      audioEl.play().catch(function () {});
    } else if (MUSICA_INFO.youtube && ytPlayer) {
      ytPlayer.playVideo();
    } else if (MUSICA_INFO.youtube && !ytFailed) {
      // YouTube ainda carregando: marca para tocar assim que estiver pronto
      ytPlayPending = true;
    } else {
      iniciarGerador();
    }
  }
  syncMusicUI();
}

function initMusica() {
  $('#music-title').textContent = MUSICA_INFO.titulo;

  if (MUSICA_INFO.arquivo) {
    $('#music-note').textContent = 'nossa música — tocando do arquivo local';
    audioEl = new Audio(MUSICA_INFO.arquivo);
    audioEl.loop = true;
    audioEl.addEventListener('error', function () {
      // arquivo não encontrado: cai para a melodia ambiente (o player próprio continua)
      audioEl = null;
      $('#music-note').textContent = 'não encontrei o arquivo music/pupila.mp3 — tocando melodia ambiente';
    });
  } else if (MUSICA_INFO.soundcloud) {
    mostrarEmbedPlayer();
  } else if (MUSICA_INFO.youtube) {
    // player próprio do site: o vídeo fica escondido e os controles são nossos
    $('#music-note').textContent = MUSICA_INFO.titulo + ' — aperte o play do player acima';
    initYouTubeAPI();
  } else {
    $('#music-note').textContent = 'melodia ambiente gerada no navegador — troque em MUSICA_INFO.youtube por um link do YouTube se quiser';
  }

  $('#music-btn').addEventListener('click', toggleMusic);
}

// player embutido que toca dentro do site (SoundCloud primeiro, YouTube depois)
function mostrarEmbedPlayer() {
  const embed = $('#music-embed');
  if (MUSICA_INFO.soundcloud) {
    embed.innerHTML =
      '<iframe width="100%" height="400" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" src="https://w.soundcloud.com/player/?visual=true&url=' +
      encodeURIComponent(MUSICA_INFO.soundcloud) +
      '&show_artwork=true&color=%23ff7eb0"></iframe>';
    $('#music-note').textContent = 'direto do SoundCloud — aperte o play no player acima';
  } else if (MUSICA_INFO.youtube) {
    embed.innerHTML =
      '<iframe width="100%" height="220" src="https://www.youtube-nocookie.com/embed/' + MUSICA_INFO.youtube +
      '?rel=0&playsinline=1&color=white" title="' + MUSICA_INFO.titulo +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    $('#music-note').textContent = 'YouTube direto — aperte o play no player acima';
  } else {
    return;
  }
  embed.classList.add('is-visible');
  $('.player').classList.add('player--embed');
}

/* ============================================================
   MODAL — cartas, poemas e memórias
   ============================================================ */
const modal = $('#modal');
const modalCard = $('#modal-card');
const modalTitulo = $('#modal-titulo');
const modalTexto = $('#modal-texto');
const modalMeta = $('#modal-meta');

function openModal(titulo, texto, tipo, meta, imagem) {
  if (imagem) {
    modalTexto.innerHTML = '<img class="modal__imagem" src="' + imagem + '" alt="' + titulo + '">';
    modalTitulo.style.display = 'none';
  } else {
    modalTexto.textContent = texto;
    modalTitulo.textContent = titulo;
    modalTitulo.style.display = '';
  }
  modalCard.className = 'modal__card' + (tipo === 'poema' ? ' modal__card--poema' : (tipo === 'memoria' ? ' modal__card--memoria' : ''));
  if (tipo === 'memoria' && meta) { modalMeta.style.display = 'block'; modalMeta.textContent = meta || ''; }
  else { modalMeta.style.display = 'none'; }

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  atualizarCongelamento();
  gsap.fromTo(modalCard, { scale: 0.92, y: 18, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
  modalCard.scrollTop = 0;
}

function closeModal() {
  const tl = gsap.timeline({ onComplete: function () {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    atualizarCongelamento();
    gsap.set(modalCard, { scale: 1, y: 0, opacity: 1 });
    $$('.envelope.is-open').forEach(function (env) { env.classList.remove('is-open'); });
  } });
  tl.to(modalCard, { scale: 0.94, y: 14, opacity: 0, duration: 0.25, ease: 'power2.in' });
}

$('#modal-close').addEventListener('click', closeModal);
$('#modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

/* ============================================================
   LOOP PRINCIPAL + PARALLAX DO MOUSE
   ============================================================ */
const mouse = { x: 0, y: 0 };
const heartParallax = { x: 0, y: 0, tx: 0, ty: 0 };

function onPointerMove(e) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  heartParallax.tx = mouse.x * 9;
  heartParallax.ty = mouse.y * 7;
}

if (!isMobile) window.addEventListener('pointermove', onPointerMove);

let clockStart = performance.now();
let lastTime = clockStart;

/* congelamento do universo: quando uma função está aberta
   (seção, robô, modal), todo o resto congela até sair.
   o pedido é a única função que NÃO congela o resto */
const tweensAmbientais = [];
let uiFrozen = false;

function qualquerFuncaoAberta() {
  if (roboAberto) return true;
  if (document.body.classList.contains('section-open')) return true;
  return modal.classList.contains('is-open');
}

function atualizarCongelamento() {
  const frozen = qualquerFuncaoAberta();
  if (frozen === uiFrozen) return;
  uiFrozen = frozen;
  document.body.classList.toggle('ui-frozen', frozen);
  // descarta os que já terminaram e pausa/retoma os de fundo (cometas, nave)
  for (let i = tweensAmbientais.length - 1; i >= 0; i--) {
    if (tweensAmbientais[i].progress() >= 1) tweensAmbientais.splice(i, 1);
  }
  tweensAmbientais.forEach(function (t) {
    if (frozen) t.pause(); else t.resume();
  });
}

function tick(now) {
  const delta = Math.min((now - lastTime) / 1000, 1 / 30);
  lastTime = now;
  const elapsed = (now - clockStart) / 1000;

  // com alguma função aberta o resto do universo fica congelado
  if (!qualquerFuncaoAberta()) {
    if (bg) bg.update(delta, elapsed, mouse);

    // coração acompanha o mouse suavemente
    heartParallax.x = lerp(heartParallax.x, heartParallax.tx, 0.06);
    heartParallax.y = lerp(heartParallax.y, heartParallax.ty, 0.06);
    $('#heart-parallax').style.transform =
      'translate3d(' + heartParallax.x.toFixed(2) + 'px,' + heartParallax.y.toFixed(2) + 'px,0)';
  }

  requestAnimationFrame(tick);
}

/* ============================================================
   INTRO — entrada suave
   ============================================================ */
function playIntro() {
  tocarGalaxiaSfx();
  // estado inicial (sem piscar antes da intro)
  gsap.set('#veil', { opacity: 1 });
  gsap.set('#heart-stage', { opacity: 0, scale: 0.9 });
  gsap.set('#phrase', { opacity: 0, y: 10 });
  gsap.set('#hint', { opacity: 0 });
  gsap.set('.orbit', { opacity: 0 });
  $$('.planet-body').forEach(function (pb) { gsap.set(pb, { scale: 0, opacity: 0 }); });

  const tl = gsap.timeline({
    delay: 0.1,
    onComplete: function () {
      // cometas (chuva + solo) só começam depois da intro terminar
      agendarCometa();
      agendarCometaSolo();
    },
  });

  tl.to('#veil', { opacity: 0, duration: 1.5, ease: 'power2.out' });

  // estrelas / nebulosas surgem
  if (bg) {
    bg.starLayers.forEach(function (layer, i) {
      tl.to(layer.material.uniforms.uOpacity, { value: 1, duration: 2.2, ease: 'power1.out' }, 0.2 + i * 0.25);
    });
    tl.to(bg.dustMat.uniforms.uOpacity, { value: 0.5, duration: 2.4, ease: 'power1.out' }, 0.5);
    bg.nebulae.forEach(function (neb, i) {
      tl.to(neb.material, { opacity: 1, duration: 2.6, ease: 'power1.out' }, 0.6 + i * 0.25);
    });
  }

  // coração + aura
  tl.to('#heart-stage', { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.4);
  tl.fromTo('#aura', { opacity: 0 }, { opacity: 0.28, duration: 2.4, ease: 'power1.out' }, 0.9);

  // órbitas aparecem, uma por uma
  $$('.orbit').forEach(function (o, i) {
    tl.to(o, { opacity: 1, duration: 1.3, ease: 'power1.out' }, 0.7 + i * 0.12);
  });

  // planetas "nascem"
  $$('.planet-body').forEach(function (pb, i) {
    tl.to(pb, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.9 + i * 0.14);
  });

  // frase + dica + botão de pedido
  tl.to('#phrase', { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, 1.5);
  tl.to('#hint', { opacity: 1, duration: 1, ease: 'power1.out' }, 2.2);
  tl.to('#hint', { opacity: 0, duration: 1.4, ease: 'power2.inOut' }, 8.5);
  tl.to('#wish-box', { opacity: 1, y: 0, duration: 1, ease: 'power1.out' }, 2.6);

  // estrelas de fundo começam a brilhar a cada 5s após a intro
  tl.add(agendarBrilhoEstrela, 3.5);
  // a nave aparece no sistema solar 30s após a intro
  tl.add(agendarNave, 3.5);
  // o botão do robo criador surge no canto
  tl.to('#robo-btn', { opacity: 1, y: 0, duration: 1, ease: 'power1.out' }, 2.6);
}

function montarGalaxia() {
  const container = $('#galaxy-dots');
  if (!container) return;

  const dens = isMobile ? 0.6 : 1; // menos estrelas no celular
  const tilt = 0.78; // achatamento (galáxia vista um pouco de lado)
  const barraAng = 0.42; // inclinação da barra central (~24°)
  const rotInicial = 0.6; // ângulo inicial dos braços
  const partes = [];

  // 1) núcleo denso e quente (o bojo)
  const nucleo = Math.round(60 * dens);
  for (let i = 0; i < nucleo; i++) {
    const r = Math.pow(Math.random(), 2.2) * 13;
    const a = Math.random() * Math.PI * 2;
    const x = 50 + Math.cos(a) * r;
    const y = 50 + Math.sin(a) * r * tilt;
    partes.push({ x: x, y: y, tam: rand(1.5, 3.5), cls: Math.random() < 0.55 ? 'warm' : '' });
  }

  // 2) barra central (a "barra" da Via Láctea)
  const barra = Math.round(42 * dens);
  for (let i = 0; i < barra; i++) {
    const d = (Math.random() * 2 - 1) * 24; // ao longo da barra
    const s = (Math.random() * 2 - 1) * 5; // espessura
    const x = 50 + d * Math.cos(barraAng) - s * Math.sin(barraAng);
    const y = 50 + (d * Math.sin(barraAng) + s * Math.cos(barraAng)) * tilt;
    partes.push({ x: x, y: y, tam: rand(2, 4), cls: Math.random() < 0.6 ? 'warm' : '' });
  }

  // 3) braços espirais: 2 braços grandes, como uma galáxia espiral clássica
  const arms = [];
  for (let a = 0; a < 2; a++) arms.push({ offset: a * Math.PI });
  arms.forEach(function (arm) {
    const n = Math.round(255 * dens);
    for (let i = 0; i < n; i++) {
      const t = Math.pow(Math.random(), 1.2); // distribuído ao longo de todo o braço
      const raio = 11 + t * 35;
      const theta = arm.offset + t * 2.5 * Math.PI * 2 + rotInicial;
      // banda larga o bastante para o braço aparecer mesmo inclinado
      const r = raio + (Math.random() * 2 - 1) * (1.6 + t * 6);
      const a = theta + (Math.random() * 2 - 1) / (3.5 + r * 0.42);
      const x = 50 + Math.cos(a) * r;
      const y = 50 + Math.sin(a) * r * tilt;
      const azulada = Math.random() < 0.45;
      const brilho = Math.random() < 0.14; // estrelas maiores pontuam o braço
      partes.push({
        x: x,
        y: y,
        tam: brilho ? rand(4.5, 6.5) : rand(1.6, 3.8),
        cls: azulada ? 'blue' : '',
      });
    }
  });

  // 4) faixas de poeira (manchas escuras ENTRE os braços, sem escondê-los)
  const poeira = Math.round(70 * dens);
  for (let i = 0; i < poeira; i++) {
    const braco = Math.floor(Math.random() * 2);
    const t = Math.random();
    const raio = 12 + t * 32;
    const theta =
      braco * Math.PI + Math.PI / 2 +
      t * 2.5 * Math.PI * 2 + rotInicial + (Math.random() * 2 - 1) * 0.45;
    const r = raio + (Math.random() * 2 - 1) * 3.5;
    const x = 50 + Math.cos(theta) * r;
    const y = 50 + Math.sin(theta) * r * tilt;
    partes.push({ x: x, y: y, tam: rand(3.5, 7), cls: 'dust' });
  }

  // cria os elementos (aparecem do centro para fora)
  partes.forEach(function (p) {
    const dot = document.createElement('div');
    dot.className = 'galaxy__dot' + (p.cls ? ' galaxy__dot--' + p.cls : '');
    dot.style.left = p.x + '%';
    dot.style.top = p.y + '%';
    dot.style.width = p.tam + 'px';
    dot.style.height = p.tam + 'px';
    const t = Math.hypot(p.x - 50, (p.y - 50) / tilt) / 46;
    dot.style.animationDelay = (0.15 + Math.min(t, 1) * 2.3).toFixed(2) + 's';
    container.appendChild(dot);
  });
}

/* estrelas que atravessam a tela em alta velocidade na transição de entrada */
function montarWarp() {
  const warp = $('#warp');
  if (!warp) return;
  const n = isMobile ? 46 : 90;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'warp__star';
    const ang = Math.random() * Math.PI * 2;
    const dist = rand(0.4, 1) * Math.hypot(window.innerWidth, window.innerHeight);
    const tam = rand(1.5, 4);
    s.style.width = tam + 'px';
    s.style.height = tam + 'px';
    s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
    s.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
    s.style.setProperty('--dur', rand(1.1, 1.9).toFixed(2) + 's');
    s.style.setProperty('--del', rand(0, 0.45).toFixed(2) + 's');
    warp.appendChild(s);
  }
}

function initLoader(aoTerminar) {
  const loader = $('#loader');
  if (!loader) { if (aoTerminar) aoTerminar(); return; }
  montarGalaxia();

  const btn = $('#enter-btn');
  // o botão aparece quando a galáxia termina de se formar
  setTimeout(function () { btn.classList.add('is-visible'); }, 3100);

  btn.addEventListener('click', function () {
    if (loader.classList.contains('is-hidden')) return;
    btn.disabled = true;
    tocarGalaxiaSfx(); // som de imersão

    // as estrelas começam a cruzar a tela em alta velocidade
    const warp = $('#warp');
    if (warp) warp.classList.add('is-ativa');

    const tl = gsap.timeline({
      onComplete: function () {
        if (warp) warp.classList.remove('is-ativa');
        loader.classList.add('is-hidden');
        // dentro de um gesto do usuário: libera o áudio
        prepararSfx();
        if (sfxCtx && sfxCtx.state === 'suspended') sfxCtx.resume();
        if (aoTerminar) aoTerminar();
      },
    });

    // texto e botão saem de cena
    tl.to('#enter-btn', { opacity: 0, y: -6, duration: 0.25 }, 0);
    tl.to('.loader__text', { opacity: 0, duration: 0.25 }, 0);

    // as estrelas voam e o loader se dissolve sobre o sistema solar
    tl.to('.warp', { opacity: 0, duration: 0.6, ease: 'power1.in' }, 1.25);
  });
}

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
initBackground();
buildSolarSystem();
initHeart();
buildCartas();
buildPoemas();
initContador();
buildMemorias();
initMusica();

if (typeof gsap !== 'undefined') {
  $('#wish-btn').addEventListener('click', function () {
    if ($('#wish-box').classList.contains('is-aberto')) fazerPedido();
    else abrirPedido();
  });
  $('#wish-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') fazerPedido();
  });
  $('#nave-carta').addEventListener('click', abrirCartaNave);
  $('#nave').addEventListener('click', abrirCartaNave);
  $('#robo-cena').addEventListener('click', proximaMensagemRobo);
  $('#robo-fechar').addEventListener('click', function (e) { e.stopPropagation(); fecharRobo(); });
  $('#robo-btn').addEventListener('click', aparecerRobo);
  gsap.ticker.add(roboTickerSegue);
  requestAnimationFrame(tick);
  initLoader(playIntro);
}

// céu estrelado do espaço negro do robo
montarEstrelasRobo();

// estrelas da transição de entrada (warp)
montarWarp();

// deixa os bipes do robô prontos (cria o AudioContext sob demanda)
precarregarBips();

// raios das órbitas (usados na colisão cometa × planeta)
atualizarOrbitRaioPx();
window.addEventListener('resize', atualizarOrbitRaioPx);

// prepara o áudio no primeiro toque para o cometa poder soar depois
['pointerdown', 'touchstart', 'click'].forEach(function (evt) {
  window.addEventListener(evt, prepararSfx, { once: true, passive: true });
});
