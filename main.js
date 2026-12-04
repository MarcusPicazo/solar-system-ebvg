/**
 * Project: Science Educational Web App
 * Institution: Colegio Berta von Glümer
 * Developed by: Marco Escalona
 * Role: Front-End Developer
 * Year: 2026
 */

// --- GESTIÓN DE IDIOMA Y UI ---
let currentLang = "es";
let isIntroAnimationActive = false; // Control para la animación de inicio

const uiTexts = {
  es: {
    title: "Explorador Cósmico",
    dest: "Destino: ",
    zoom: "VIAJE",
    defaultOpt: "Ir a...",
    names: [
      "Sol",
      "Mercurio",
      "Venus",
      "Tierra",
      "Marte",
      "Júpiter",
      "Saturno",
      "Urano",
      "Neptuno",
      "Galaxia",
    ],
    startTitle: "Explorador Cósmico",
    startSub: "Un viaje interactivo por nuestro vecindario estelar",
    startBtn: "Comenzar Viaje",
    clickHint: "¡Click para saber más!",
  },
  en: {
    title: "Cosmic Explorer",
    dest: "Destination: ",
    zoom: "JOURNEY",
    defaultOpt: "Go to...",
    names: [
      "Sun",
      "Mercury",
      "Venus",
      "Earth",
      "Mars",
      "Jupiter",
      "Saturn",
      "Uranus",
      "Neptune",
      "Galaxy",
    ],
    startTitle: "Cosmic Explorer",
    startSub: "An interactive journey through our stellar neighborhood",
    startBtn: "Start Journey",
    clickHint: "Click for more info!",
  },
};

// --- FUNCIONES UI Y ANIMACIÓN DE ENTRADA ---
function startExperience() {
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("ui").classList.remove("hidden");
  document.getElementById("lang-controls").classList.remove("hidden");

  // Iniciar animación
  isIntroAnimationActive = true;
  // Ocultar etiquetas inmediatamente
  updateLabels(100);

  // Animación de Zoom Automático: De la Galaxia (100) al Sol (0)
  const duration = 5000; // 5 segundos de viaje épico
  const startVal = 100;
  const endVal = 0;
  const startTime = performance.now();

  function introLoop(time) {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Función de suavizado (ease-out-cubic) para un aterrizaje suave en el Sol
    const ease = 1 - Math.pow(1 - progress, 3);

    const currentVal = startVal - startVal * ease;

    // Actualizar slider y cámara
    slider.value = currentVal;
    updateState();

    if (progress < 1) {
      requestAnimationFrame(introLoop);
    } else {
      // Fin de animación
      isIntroAnimationActive = false;
      // Forzar actualización para mostrar la etiqueta del Sol
      updateLabels(0);
    }
  }
  requestAnimationFrame(introLoop);
}

function closeModal() {
  document.getElementById("info-modal").classList.remove("visible");
}

function showModal(data) {
  const modal = document.getElementById("info-modal");
  const title = document.getElementById("modal-title");
  const text = document.getElementById("modal-text");

  title.innerText = currentLang === "es" ? data.name.es : data.name.en;
  text.innerText =
    currentLang === "es" ? data.details.es : data.details.en;

  modal.classList.add("visible");
}

// --- 1. CONFIGURACIÓN ---
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.000005);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  5000000
);
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;

document
  .getElementById("canvas-container")
  .appendChild(renderer.domElement);

const activeLabels = [];
const labelsContainer = document.getElementById("labels-container");

// Búho Profesor SVG
const owlSvgContent = `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(0, 5)">
          <path d="M35 90 L30 98 L40 98 Z" fill="#FFA500" />
          <path d="M65 90 L60 98 L70 98 Z" fill="#FFA500" />
          <ellipse cx="50" cy="55" rx="38" ry="40" fill="#4682B4" stroke="#2F4F4F" stroke-width="2"/>
          <ellipse cx="50" cy="60" rx="25" ry="30" fill="#F0F8FF" />
          <circle cx="35" cy="40" r="14" fill="white" stroke="#2F4F4F" stroke-width="1.5"/>
          <circle cx="65" cy="40" r="14" fill="white" stroke="#2F4F4F" stroke-width="1.5"/>
          <circle cx="35" cy="40" r="7" fill="#1E90FF"/> 
          <circle cx="65" cy="40" r="7" fill="#1E90FF"/>
          <circle cx="35" cy="40" r="3" fill="black"><animate attributeName="cy" values="40;41;40" dur="4s" repeatCount="indefinite" /></circle>
          <circle cx="65" cy="40" r="3" fill="black"><animate attributeName="cy" values="40;41;40" dur="4s" repeatCount="indefinite" /></circle>
          <path d="M46 48 L54 48 L50 56 Z" fill="#FFA500" stroke="#CC8400" stroke-width="1"/>
          <path d="M20 70 L50 80 L80 70 L80 60 L50 70 L20 60 Z" fill="#8B4513" stroke="#5A3A22" stroke-width="1"/>
          <path d="M20 60 Q35 55 50 70 Q65 55 80 60 L80 70 Q65 65 50 80 Q35 65 20 70 Z" fill="#FFFAFA" stroke="#DDD" stroke-width="1"/>
          <path d="M10 55 Q5 70 20 75" fill="#4682B4" stroke="#2F4F4F" stroke-width="2"/> 
          <path d="M90 55 Q95 70 80 75" fill="#4682B4" stroke="#2F4F4F" stroke-width="2"/> 
          <path d="M20 20 L50 35 L80 20 L50 5 Z" fill="#191970" stroke="#000" stroke-width="1"/>
          <path d="M25 20 L25 28 Q50 35 75 28 L75 20" fill="#191970" stroke="#000" stroke-width="1"/>
          <line x1="80" y1="20" x2="80" y2="40" stroke="#4169E1" stroke-width="2"/> 
          <circle cx="80" cy="40" r="3" fill="#4169E1"/>
      </g>
  </svg>`;

// --- 2. TEXTURAS ---

function createTexture(width, height, drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.encoding = THREE.sRGBEncoding;
  return tex;
}

const earthTexture = createTexture(2048, 1024, (ctx, w, h) => {
  ctx.fillStyle = "#0033cc";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#228B22";
  for (let i = 0; i < 700; i++) {
    const cx = Math.random() * w,
      cy = Math.random() * h,
      r = Math.random() * 40 + 5;
    ctx.beginPath();
    ctx.moveTo(cx + r, cy);
    for (let angle = 0; angle < Math.PI * 2; angle += 0.5) {
      ctx.lineTo(
        cx + Math.cos(angle) * (r + (Math.random() - 0.5) * 15),
        cy + Math.sin(angle) * (r + (Math.random() - 0.5) * 15)
      );
    }
    ctx.fill();
  }
});

const marsTexture = createTexture(1024, 512, (ctx, w, h) => {
  ctx.fillStyle = "#c1440e";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(70, 20, 0, 0.3)";
  for (let i = 0; i < 300; i++) {
    ctx.beginPath();
    ctx.arc(
      Math.random() * w,
      Math.random() * h,
      Math.random() * 40,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
});

const jupiterTexture = createTexture(1024, 1024, (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  const colors = [
    "#5c4a3d",
    "#9e8e76",
    "#b5a594",
    "#e3dccb",
    "#d6bbaa",
    "#e3dccb",
    "#b5a594",
    "#9e8e76",
    "#5c4a3d",
    "#42332a",
  ];
  colors.forEach((c, i) => grad.addColorStop(i / colors.length, c));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "overlay";
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fillRect(0, Math.random() * h, w, Math.random() * 20);
  }
});

const rockTexture = createTexture(512, 512, (ctx, w, h) => {
  ctx.fillStyle = "#999";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#777";
  for (let i = 0; i < 1000; i++)
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  for (let i = 0; i < 50; i++) {
    ctx.beginPath();
    ctx.arc(
      Math.random() * w,
      Math.random() * h,
      Math.random() * 10,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
});

const sunTexture = createTexture(1024, 512, (ctx, w, h) => {
  const grad = ctx.createRadialGradient(
    w / 2,
    h / 2,
    w / 10,
    w / 2,
    h / 2,
    w / 2
  );
  grad.addColorStop(0, "#fff");
  grad.addColorStop(0.2, "#ffcc00");
  grad.addColorStop(1, "#ff4500");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
});

const starSprite = createTexture(64, 64, (ctx, w, h) => {
  const grad = ctx.createRadialGradient(
    w / 2,
    h / 2,
    0,
    w / 2,
    h / 2,
    w / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.2, "rgba(255, 255, 255, 0.8)");
  grad.addColorStop(0.5, "rgba(255, 255, 255, 0.2)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
});

// --- 3. CONSTRUCCIÓN ---

const universeGroup = new THREE.Group();
scene.add(universeGroup);

// Estrellas de fondo
const starsGeo = new THREE.BufferGeometry();
const starsCount = 5000;
const starsPos = new Float32Array(starsCount * 3);
const starsSizes = new Float32Array(starsCount);

for (let i = 0; i < starsCount; i++) {
  const r = 40000 + Math.random() * 40000;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  starsPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  starsPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  starsPos[i * 3 + 2] = r * Math.cos(phi);
  starsSizes[i] = Math.random() * 20 + 10;
}

starsGeo.setAttribute("position", new THREE.BufferAttribute(starsPos, 3));
starsGeo.setAttribute("size", new THREE.BufferAttribute(starsSizes, 1));
const starsMat = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 25,
  map: starSprite,
  transparent: true,
  opacity: 0.8,
  sizeAttenuation: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});
const starField = new THREE.Points(starsGeo, starsMat);
scene.add(starField);

const galaxyGroup = new THREE.Group();
universeGroup.add(galaxyGroup);
const galCount = 60000;
const galGeo = new THREE.BufferGeometry();
const galPos = new Float32Array(galCount * 3);
const galCol = new Float32Array(galCount * 3);
const colCenter = new THREE.Color(0xffeebb),
  colEdge = new THREE.Color(0x5533aa);

for (let i = 0; i < galCount; i++) {
  const i3 = i * 3,
    r = Math.random() * 20000,
    spin = r * 0.0005,
    branch = (i % 4) * ((Math.PI * 2) / 4);
  const angle = spin + branch;
  galPos[i3] = Math.cos(angle) * r + (Math.random() - 0.5) * 1000;
  galPos[i3 + 1] = (Math.random() - 0.5) * 400 * (1 - r / 20000);
  galPos[i3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 1000;
  const mixed = colCenter.clone().lerp(colEdge, r / 15000);
  galCol[i3] = mixed.r;
  galCol[i3 + 1] = mixed.g;
  galCol[i3 + 2] = mixed.b;
}
galGeo.setAttribute("position", new THREE.BufferAttribute(galPos, 3));
galGeo.setAttribute("color", new THREE.BufferAttribute(galCol, 3));
const galaxyMat = new THREE.PointsMaterial({
  size: 15,
  vertexColors: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  opacity: 0.8,
  transparent: true,
});
const galaxy = new THREE.Points(galGeo, galaxyMat);
galaxyGroup.add(galaxy);

const solarSystemOffset = new THREE.Vector3(12000, 0, 0);
const solarSystemGroup = new THREE.Group();
solarSystemGroup.position.copy(solarSystemOffset);
universeGroup.add(solarSystemGroup);

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(20, 64, 64),
  new THREE.MeshBasicMaterial({ map: sunTexture })
);
solarSystemGroup.add(sun);
sun.add(new THREE.PointLight(0xffffff, 2, 5000));
const sunGlow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: createTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        w / 2
      );
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.2, "rgba(255,200,50,0.8)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }),
    color: 0xffaa00,
    blending: THREE.AdditiveBlending,
  })
);
sunGlow.scale.set(150, 150, 1);
sun.add(sunGlow);

// --- FUNCIÓN DE ETIQUETAS MEJORADA CON CLICK ---

function createLabel(obj, data, targetVal) {
  const div = document.createElement("div");
  div.className = "planet-label";
  div.innerHTML = `
          <div class="owl-container" id="owl-${data.val}">
              <div class="click-hint"></div>
              <div class="owl-fact"></div>
              <div class="owl-icon">${owlSvgContent}</div>
          </div>
          <div class="label-content">
              <div class="planet-name"></div>
              <div class="planet-stats"></div>
              <div class="planet-desc"></div>
          </div>
      `;
  labelsContainer.appendChild(div);

  const owlContainer = div.querySelector(".owl-container");
  owlContainer.addEventListener("click", (e) => {
    e.stopPropagation();
    showModal(data);
  });

  activeLabels.push({
    element: div,
    obj: obj,
    targetVal: targetVal,
    data: data,
    owl: owlContainer,
  });

  updateLabelContent(div, data);
}

function updateLabelContent(div, data) {
  const lang = currentLang;

  div.querySelector(".owl-fact").innerText =
    lang === "es" ? data.funFact.es : data.funFact.en;
  div.querySelector(".click-hint").innerText = uiTexts[lang].clickHint;
  div.querySelector(".planet-name").innerText =
    lang === "es" ? data.name.es : data.name.en;
  div.querySelector(".planet-desc").innerText =
    lang === "es" ? data.desc.es : data.desc.en;

  const stats = lang === "es" ? data.stats.es : data.stats.en;
  const statsHtml = stats
    .map(
      (s) =>
        `<div class="stat-row"><span class="stat-label">${s.l}:</span><span class="stat-val">${s.v}</span></div>`
    )
    .join("");
  div.querySelector(".planet-stats").innerHTML = statsHtml;
}

// --- OBJETOS CELESTES ---
const planets = [];

function addPlanet(data) {
  const grp = new THREE.Group();
  grp.position.set(data.x, 0, 0);

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(data.size, 64, 64),
    data.tex
      ? new THREE.MeshStandardMaterial({ map: data.tex, roughness: 0.8 })
      : new THREE.MeshStandardMaterial({
          color: data.col,
          roughness: 0.6,
        })
  );
  grp.add(mesh);

  if (data.ring) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(data.size * 1.4, data.size * 2.4, 64),
      new THREE.MeshBasicMaterial({
        color: 0xcfb596,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      })
    );
    ring.rotation.x = Math.PI / 2.5;
    grp.add(ring);
  }

  if (data.name.es === "Tierra") {
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(data.size * 1.02, 64, 64),
      new THREE.MeshPhongMaterial({
        map: createTexture(1024, 512, (ctx, w, h) => {
          ctx.fillStyle = "rgba(0,0,0,0)";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(255,255,255,0.7)";
          for (let i = 0; i < 500; i++)
            ctx.beginPath(),
              ctx.arc(
                Math.random() * w,
                Math.random() * h,
                Math.random() * 20,
                0,
                Math.PI * 2
              ),
              ctx.fill();
        }),
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      })
    );
    mesh.add(clouds);
  }

  const orbit = new THREE.Mesh(
    new THREE.RingGeometry(data.x - 0.3, data.x + 0.3, 128),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      opacity: 0.05,
      transparent: true,
      side: THREE.DoubleSide,
    })
  );
  orbit.rotation.x = Math.PI / 2;
  solarSystemGroup.add(orbit);

  solarSystemGroup.add(grp);
  createLabel(grp, data, data.val);
  planets.push({ ...data, obj: grp });
  return grp;
}

// DATOS COMPLETOS (Bilingüe + Info Extendida)
// Fuentes de cada dato: ver DATA_SOURCES.md (NASA, IAU, ONU, USGS).
// El número de lunas cambia seguido: actualiza MOONS y MOONS_AS_OF juntos.
const MOONS_AS_OF = { es: "a agosto 2026", en: "as of Aug 2026" };
const MOONS = { jupiter: 115, saturn: 293, uranus: 29, neptune: 16 };
const moonsWithDate = (n, lang) => `${n} (${MOONS_AS_OF[lang]})`;

const waypointsData = [
  {
    val: 0,
    obj: sun,
    name: { es: "Sol", en: "Sun" },
    offset: { x: 20, y: 5, z: 40 },
    desc: {
      es: "La estrella que nos da vida.",
      en: "The star that gives us life.",
    },
    funFact: { es: "¡Canto constantemente!", en: "I sing constantly!" },
    details: {
      es: "El Sol es el corazón de nuestro sistema solar.\n\nDatos Asombrosos:\n• Es una estrella enana amarilla y está a mitad de su vida.\n• Su gravedad es tan fuerte que mantiene a todos los planetas en órbita.\n• Su superficie (la fotosfera) está a unos 5,500 °C, pero su núcleo llega a unos 15 millones de °C. ¡Ahí el hidrógeno se convierte en helio!\n• La luz tarda unos 8 minutos en llegar a la Tierra, ¡así que siempre ves el Sol como era hace 8 minutos!\n• Las manchas solares son zonas más 'frías' causadas por el magnetismo del Sol. ¡Algunas son más grandes que la Tierra!",
      en: "The Sun is the heart of our solar system.\n\nAmazing Facts:\n• It is a yellow dwarf star, about halfway through its life.\n• Its gravity is so strong it keeps all planets in orbit.\n• Its surface (the photosphere) is about 5,500 °C, but its core reaches about 15 million °C. That's where hydrogen turns into helium!\n• Light takes about 8 minutes to reach Earth, so you always see the Sun as it was 8 minutes ago!\n• Sunspots are 'cooler' areas caused by the Sun's magnetism. Some are bigger than Earth!",
    },
    stats: {
      es: [
        { l: "Temp. superficie", v: "5,500 °C" },
        { l: "Temp. núcleo", v: "15 millones °C" },
        { l: "Edad", v: "4,600 millones de años" },
        { l: "Masa", v: "99.8% del sistema solar" },
      ],
      en: [
        { l: "Surface temp", v: "5,500 °C" },
        { l: "Core temp", v: "15 million °C" },
        { l: "Age", v: "4.6 billion years" },
        { l: "Mass", v: "99.8% of the Solar System" },
      ],
    },
  },
  {
    val: 10,
    x: 40,
    size: 1,
    tex: rockTexture,
    name: { es: "Mercurio", en: "Mercury" },
    offset: { x: 5, y: 1, z: 8 },
    desc: {
      es: "Pequeño y con temperaturas extremas.",
      en: "Small and extremely hot/cold.",
    },
    funFact: {
      es: "¡Me encojo al enfriarme!",
      en: "I shrink as I cool down!",
    },
    details: {
      es: "Mercurio es un mundo de extremos.\n\nCuriosidades:\n• De día alcanza 430 °C, pero de noche baja a -180 °C porque casi no tiene atmósfera para guardar el calor.\n• Es el planeta más rápido: viaja a 47 km por segundo.\n• La Cuenca Caloris es un cráter de impacto de unos 1,550 km de ancho: ¡más ancho que el estado de Texas!\n• Un año dura solo 88 días terrestres.",
      en: "Mercury is a world of extremes.\n\nCuriosities:\n• By day it reaches 430 °C, but at night it drops to -180 °C because it has almost no atmosphere to hold heat.\n• It is the fastest planet: it travels at 47 km per second.\n• The Caloris Basin is an impact crater about 1,550 km wide: wider than the state of Texas!\n• A year lasts only 88 Earth days.",
    },
    stats: {
      es: [
        { l: "Diámetro", v: "4,880 km" },
        { l: "Rotación", v: "59 días terrestres" },
        { l: "Atmósfera", v: "Casi inexistente" },
        { l: "Lunas", v: "0" },
      ],
      en: [
        { l: "Diameter", v: "4,880 km" },
        { l: "Rotation", v: "59 Earth days" },
        { l: "Atmosphere", v: "Almost none" },
        { l: "Moons", v: "0" },
      ],
    },
  },
  {
    val: 20,
    x: 60,
    size: 2.2,
    col: 0xffdcb4,
    name: { es: "Venus", en: "Venus" },
    offset: { x: 6, y: 2, z: 12 },
    desc: {
      es: "El planeta más caliente e infernal.",
      en: "The hottest, hellish planet.",
    },
    funFact: { es: "¡Giro al revés!", en: "I spin backwards!" },
    details: {
      es: "Venus es el gemelo malvado de la Tierra.\n\nEl Infierno del Sistema:\n• Tiene miles de volcanes, y algunos podrían seguir activos.\n• Su atmósfera de CO2 crea un efecto invernadero brutal: su superficie está tan caliente que el plomo se derretiría.\n• Un día en Venus (una vuelta sobre sí mismo: 243 días terrestres) es más largo que su año (una vuelta al Sol: 225 días terrestres).\n• Gira al revés, quizá por un choque gigante en el pasado.",
      en: "Venus is Earth's evil twin.\n\nThe System's Hell:\n• It has thousands of volcanoes, and some may still be active.\n• Its CO2 atmosphere creates a brutal greenhouse effect: the surface is so hot that lead would melt.\n• A day on Venus (one spin: 243 Earth days) is longer than its year (one trip around the Sun: 225 Earth days).\n• It spins backwards, maybe because of a giant crash in the past.",
    },
    stats: {
      es: [
        { l: "Temp", v: "464 °C" },
        { l: "Rotación", v: "Retrógrada" },
        { l: "Atmósfera", v: "CO2 denso" },
        { l: "Lunas", v: "0" },
      ],
      en: [
        { l: "Temp", v: "464 °C" },
        { l: "Rotation", v: "Retrograde" },
        { l: "Atmosphere", v: "Dense CO2" },
        { l: "Moons", v: "0" },
      ],
    },
  },
  {
    val: 30,
    x: 90,
    size: 2.3,
    tex: earthTexture,
    name: { es: "Tierra", en: "Earth" },
    offset: { x: 7, y: 2, z: 15 },
    desc: {
      es: "Nuestro hogar, el planeta azul.",
      en: "Our home, the blue marble.",
    },
    funFact: {
      es: "¡Soy el único con chocolate!",
      en: "I'm the only one with chocolate!",
    },
    details: {
      es: "La Tierra es un oasis en el espacio.\n\nDatos de nuestro hogar:\n• Nuestra atmósfera tiene 5 capas que nos protegen de meteoritos y radiación.\n• La Luna se aleja de nosotros 3.8 cm cada año.\n• El lugar más profundo, la Fosa de las Marianas, es más profundo que la altura del Everest.\n• Tenemos auroras gracias a que nuestro campo magnético choca con el viento solar.",
      en: "Earth is an oasis in space.\n\nFacts about our home:\n• Our atmosphere has 5 layers protecting us from meteors and radiation.\n• The Moon moves away from us 3.8 cm every year.\n• The deepest place, the Mariana Trench, is deeper than Everest is tall.\n• We have auroras thanks to our magnetic field clashing with the solar wind.",
    },
    stats: {
      es: [
        { l: "Población", v: "Más de 8,000 millones" },
        { l: "Agua", v: "71% de la superficie" },
        { l: "Lunas", v: "1 (la Luna)" },
      ],
      en: [
        { l: "Population", v: "Over 8 billion" },
        { l: "Water", v: "71% of the surface" },
        { l: "Moons", v: "1 (the Moon)" },
      ],
    },
  },
  {
    val: 40,
    x: 120,
    size: 1.2,
    tex: marsTexture,
    name: { es: "Marte", en: "Mars" },
    offset: { x: 5, y: 2, z: 10 },
    desc: {
      es: "El planeta rojo y oxidado.",
      en: "The dusty red planet.",
    },
    funFact: {
      es: "¡Mis atardeceres son azules!",
      en: "My sunsets are blue!",
    },
    details: {
      es: "Marte es el objetivo de los futuros exploradores.\n\nMaravillas Marcianas:\n• Tiene casquetes polares de hielo de agua y de hielo seco (dióxido de carbono congelado).\n• Sus tormentas de polvo pueden cubrir todo el planeta durante meses.\n• El rover Curiosity encontró evidencia de que Marte tuvo ríos y lagos en el pasado.\n• Su gravedad es solo el 38% de la de la Tierra, ¡podrías saltar lejísimos!",
      en: "Mars is the target for future explorers.\n\nMartian Wonders:\n• It has polar caps of water ice and dry ice (frozen carbon dioxide).\n• Its dust storms can cover the entire planet for months.\n• The Curiosity rover found evidence that Mars had rivers and lakes in the past.\n• Its gravity is only 38% of Earth's, you could jump really high!",
    },
    stats: {
      es: [
        { l: "Montaña", v: "Monte Olimpo" },
        { l: "Misiones", v: "Curiosity, Perseverance…" },
        { l: "Color", v: "Óxido de hierro" },
        { l: "Lunas", v: "2 (Fobos y Deimos)" },
      ],
      en: [
        { l: "Mountain", v: "Olympus Mons" },
        { l: "Missions", v: "Curiosity, Perseverance…" },
        { l: "Color", v: "Iron oxide" },
        { l: "Moons", v: "2 (Phobos and Deimos)" },
      ],
    },
  },
  {
    val: 50,
    x: 200,
    size: 15,
    tex: jupiterTexture,
    name: { es: "Júpiter", en: "Jupiter" },
    offset: { x: 35, y: 10, z: 60 },
    desc: { es: "El rey gigante de gas.", en: "The giant gas king." },
    funFact: { es: "¡Me caben 1,300 Tierras!", en: "1,300 Earths fit in me!" },
    details: {
      es: "A Júpiter a veces le dicen 'estrella fallida', pero tendría que tener unas 80 veces más masa para brillar como una estrella.\n\nEl Gigante:\n• Gira rapidísimo: un día dura menos de 10 horas.\n• Su campo magnético es entre 16 y 54 veces más fuerte que el de la Tierra.\n• Tiene auroras en sus polos que son más grandes que nuestro planeta entero.\n• Su luna Europa tiene un océano bajo el hielo que podría tener condiciones para la vida.",
      en: "Jupiter is sometimes called a 'failed star', but it would need about 80 times more mass to shine like a star.\n\nThe Giant:\n• It spins super fast: a day lasts less than 10 hours.\n• Its magnetic field is 16 to 54 times stronger than Earth's.\n• It has auroras at its poles larger than our entire planet.\n• Its moon Europa has an ocean under its ice that might have conditions for life.",
    },
    stats: {
      es: [
        { l: "Diámetro", v: "139,820 km" },
        { l: "Lunas", v: moonsWithDate(MOONS.jupiter, "es") },
        { l: "Gran Mancha Roja", v: "Tormenta de siglos" },
      ],
      en: [
        { l: "Diameter", v: "139,820 km" },
        { l: "Moons", v: moonsWithDate(MOONS.jupiter, "en") },
        { l: "Great Red Spot", v: "Centuries-old storm" },
      ],
    },
  },
  {
    val: 60,
    x: 280,
    size: 13,
    col: 0xe0cda8,
    ring: true,
    name: { es: "Saturno", en: "Saturn" },
    offset: { x: 40, y: 15, z: 70 },
    desc: { es: "La joya de los anillos.", en: "The jewel with rings." },
    funFact: {
      es: "¡Podría flotar en una bañera!",
      en: "I would float in a bathtub!",
    },
    details: {
      es: "Saturno es el señor de los anillos.\n\nCuriosidades:\n• En su polo norte tiene una tormenta extraña con forma de hexágono.\n• Su luna Titán es la única luna con una atmósfera densa, y tiene lagos de metano líquido.\n• Despide más energía al espacio de la que recibe del Sol.\n• Sus anillos se van deshaciendo poco a poco: podrían desaparecer en unos 100 a 300 millones de años.",
      en: "Saturn is the lord of the rings.\n\nCuriosities:\n• At its north pole, it has a strange storm shaped like a hexagon.\n• Its moon Titan is the only moon with a dense atmosphere, and it has lakes of liquid methane.\n• It gives off more energy into space than it receives from the Sun.\n• Its rings are slowly falling apart: they could disappear in about 100 to 300 million years.",
    },
    stats: {
      es: [
        { l: "Anillos", v: "Hielo y roca" },
        { l: "Densidad", v: "Menor que el agua" },
        { l: "Día", v: "10.7 horas" },
        { l: "Lunas", v: moonsWithDate(MOONS.saturn, "es") },
      ],
      en: [
        { l: "Rings", v: "Ice and rock" },
        { l: "Density", v: "Less than water" },
        { l: "Day", v: "10.7 hours" },
        { l: "Moons", v: moonsWithDate(MOONS.saturn, "en") },
      ],
    },
  },
  {
    val: 70,
    x: 350,
    size: 6,
    col: 0xace5ee,
    name: { es: "Urano", en: "Uranus" },
    offset: { x: 20, y: 5, z: 40 },
    desc: {
      es: "El gigante que rueda de lado.",
      en: "The giant rolling on its side.",
    },
    funFact: {
      es: "¡Huelo a huevos podridos!",
      en: "I smell like rotten eggs!",
    },
    details: {
      es: "Urano es un mundo misterioso y helado.\n\nEl Planeta Tumbado:\n• Tarda 84 años terrestres en dar una vuelta al Sol.\n• Tiene 13 anillos, pero son muy oscuros y difíciles de ver.\n• Casi todas sus lunas tienen nombres de personajes de obras de William Shakespeare y Alexander Pope.\n• Es el planeta gigante que menos calor propio despide.",
      en: "Uranus is a mysterious, icy world.\n\nThe Tilted Planet:\n• It takes 84 Earth years to orbit the Sun once.\n• It has 13 rings, but they are very dark and hard to see.\n• Almost all its moons are named after characters from works by William Shakespeare and Alexander Pope.\n• It is the giant planet that gives off the least heat of its own.",
    },
    stats: {
      es: [
        { l: "Temp. mínima", v: "-224 °C" },
        { l: "Eje", v: "Inclinado 98°" },
        { l: "Color", v: "Metano" },
        { l: "Lunas", v: moonsWithDate(MOONS.uranus, "es") },
      ],
      en: [
        { l: "Lowest temp", v: "-224 °C" },
        { l: "Axis", v: "Tilted 98°" },
        { l: "Color", v: "Methane" },
        { l: "Moons", v: moonsWithDate(MOONS.uranus, "en") },
      ],
    },
  },
  {
    val: 80,
    x: 410,
    size: 6,
    col: 0x4b70dd,
    name: { es: "Neptuno", en: "Neptune" },
    offset: { x: 20, y: 5, z: 40 },
    desc: { es: "Vientos supersónicos.", en: "Supersonic winds." },
    funFact: {
      es: "¡Quizá aquí lluevan diamantes!",
      en: "It might rain diamonds here!",
    },
    details: {
      es: "Neptuno es el planeta más lejano del Sol.\n\nEl Gigante Ventoso:\n• Tiene tormentas oscuras, como la Gran Mancha Oscura, que aparecen y desaparecen.\n• Su luna Tritón le da vueltas al revés y lanza géiseres de gas de nitrógeno y polvo.\n• Tarda 165 años en dar una vuelta al Sol: desde que se descubrió en 1846 solo ha completado una.\n• Es casi 4 veces más ancho que la Tierra.",
      en: "Neptune is the farthest planet from the Sun.\n\nThe Windy Giant:\n• It has dark storms, like the Great Dark Spot, that appear and disappear.\n• Its moon Triton orbits it backwards and shoots geysers of nitrogen gas and dust.\n• It takes 165 years to orbit the Sun: since its discovery in 1846 it has completed only one lap.\n• It is almost 4 times wider than Earth.",
    },
    stats: {
      es: [
        { l: "Viento", v: "Más de 2,000 km/h" },
        { l: "Año", v: "165 años terrestres" },
        { l: "Descubierto", v: "Con matemáticas" },
        { l: "Lunas", v: moonsWithDate(MOONS.neptune, "es") },
      ],
      en: [
        { l: "Wind", v: "Over 2,000 km/h" },
        { l: "Year", v: "165 Earth years" },
        { l: "Found", v: "With math" },
        { l: "Moons", v: moonsWithDate(MOONS.neptune, "en") },
      ],
    },
  },
  {
    val: 100,
    obj: galaxyGroup,
    name: { es: "Vía Láctea", en: "Milky Way" },
    offset: { x: 0, y: 4000, z: 8000 },
    desc: { es: "Nuestra ciudad estelar.", en: "Our stellar city." },
    funFact: { es: "¡Quizá choque con Andrómeda!", en: "I might crash into Andromeda!" },
    details: {
      es: "La Vía Láctea es inmensa y antigua.\n\nNuestro Vecindario:\n• Es casi tan vieja como el universo mismo: unos 13,600 millones de años.\n• Es parte del 'Grupo Local' de galaxias, junto con Andrómeda y Triángulo.\n• Se mueve por el espacio a unos 600 km por segundo.\n• La luz tarda unos 100,000 años en cruzarla de lado a lado.",
      en: "The Milky Way is immense and ancient.\n\nOur Neighborhood:\n• It is almost as old as the universe itself: about 13.6 billion years.\n• It is part of the 'Local Group' of galaxies, along with Andromeda and Triangulum.\n• It moves through space at about 600 km per second.\n• Light takes about 100,000 years to cross it from side to side.",
    },
    stats: {
      es: [
        { l: "Estrellas", v: "De 100,000 a 400,000 millones" },
        { l: "Tipo", v: "Espiral barrada" },
        { l: "Diámetro", v: "Unos 100,000 años luz" },
      ],
      en: [
        { l: "Stars", v: "100 to 400 billion" },
        { l: "Type", v: "Barred spiral" },
        { l: "Diameter", v: "About 100,000 light-years" },
      ],
    },
  },
];

waypointsData.forEach((wp) => {
  if (wp.val > 0 && wp.val < 100) addPlanet(wp);
  else if (wp.val === 0) createLabel(sun, wp, wp.val);
  else if (wp.val === 100) {
    const dummy = new THREE.Object3D();
    galaxyGroup.add(dummy);
    createLabel(dummy, wp, wp.val);
  }
});

// --- LÓGICA DE NAVEGACIÓN ---
const slider = document.getElementById("zoomSlider");
const selector = document.getElementById("planetSelector");
const info = document.getElementById("info-panel");

const uiTitle = document.getElementById("ui-title");
const uiZoomLabel = document.getElementById("ui-zoom-label");
const uiOptDefault = document.getElementById("ui-opt-default");
const btnEs = document.getElementById("btn-es");
const btnEn = document.getElementById("btn-en");
const startTitle = document.querySelector(".start-title");
const startSub = document.querySelector(".start-subtitle");
const startBtn = document.querySelector(".start-btn");

window.setLang = function (lang) {
  currentLang = lang;

  if (lang === "es") {
    btnEs.classList.add("active");
    btnEn.classList.remove("active");
  } else {
    btnEn.classList.add("active");
    btnEs.classList.remove("active");
  }

  const t = uiTexts[lang];
  uiTitle.innerText = t.title;
  uiZoomLabel.innerText = t.zoom;
  uiOptDefault.innerText = t.defaultOpt;
  startTitle.innerText = t.startTitle;
  startSub.innerText = t.startSub;
  startBtn.innerText = t.startBtn;

  const optIds = [
    "ui-opt-sun",
    "ui-opt-mercury",
    "ui-opt-venus",
    "ui-opt-earth",
    "ui-opt-mars",
    "ui-opt-jupiter",
    "ui-opt-saturn",
    "ui-opt-uranus",
    "ui-opt-neptune",
    "ui-opt-galaxy",
  ];
  optIds.forEach((id, idx) => {
    document.getElementById(id).innerText = t.names[idx];
  });

  activeLabels.forEach((lbl) => {
    updateLabelContent(lbl.element, lbl.data);
  });

  updateState();
};

function updateState() {
  const val = parseFloat(slider.value);

  let wpPrev = waypointsData[0];
  let wpNext = waypointsData[waypointsData.length - 1];

  for (let i = 0; i < waypointsData.length - 1; i++) {
    if (val >= waypointsData[i].val && val <= waypointsData[i + 1].val) {
      wpPrev = waypointsData[i];
      wpNext = waypointsData[i + 1];
      break;
    }
  }

  const range = wpNext.val - wpPrev.val;
  const progress = (val - wpPrev.val) / range;

  function getWpWorldPos(wp) {
    const base =
      wp.val === 100
        ? new THREE.Vector3(0, 0, 0)
        : solarSystemOffset.clone();
    const localPos = wp.obj
      ? wp.obj.position
      : new THREE.Vector3(wp.x, 0, 0);
    if (wp.val > 0 && wp.val < 100) {
      const p = planets.find((p) => p.val === wp.val);
      if (p) localPos.copy(p.obj.position);
    }
    return base.add(localPos);
  }

  const posPrev = getWpWorldPos(wpPrev);
  const posNext = getWpWorldPos(wpNext);

  const lookPrev = posPrev.clone();
  const lookNext = posNext.clone();

  const camPrev = posPrev
    .clone()
    .add(
      new THREE.Vector3(wpPrev.offset.x, wpPrev.offset.y, wpPrev.offset.z)
    );
  const camNext = posNext
    .clone()
    .add(
      new THREE.Vector3(wpNext.offset.x, wpNext.offset.y, wpNext.offset.z)
    );

  const currentCamPos = new THREE.Vector3().lerpVectors(
    camPrev,
    camNext,
    progress
  );
  const currentLookAt = new THREE.Vector3().lerpVectors(
    lookPrev,
    lookNext,
    progress
  );

  targetCameraPos.copy(currentCamPos);
  targetLookAt.copy(currentLookAt);

  let destData = progress > 0.5 ? wpNext : wpPrev;
  let destName =
    currentLang === "es" ? destData.name.es : destData.name.en;
  info.innerText = uiTexts[currentLang].dest + destName;

  updateLabels(val);
}

let targetCameraPos = new THREE.Vector3(0, 0, 0);
let targetLookAt = new THREE.Vector3(0, 0, 0);

function updateLabels(currentVal) {
  const screenW = window.innerWidth;
  const screenH = window.innerHeight;
  const tempV = new THREE.Vector3();

  activeLabels.forEach((lbl) => {
    const { element, obj, targetVal } = lbl;

    // Si estamos en animación de inicio, OCULTAR TODO
    if (isIntroAnimationActive) {
      element.style.opacity = 0;
      element.style.pointerEvents = "none";
      return;
    }

    const distToVal = Math.abs(currentVal - targetVal);
    const isFocused = distToVal < 4;

    if (isFocused) {
      obj.getWorldPosition(tempV);
      tempV.project(camera);

      if (Math.abs(tempV.z) > 1) {
        element.style.opacity = 0;
        return;
      }

      // Mantener la etiqueta dentro de la pantalla (importante en celular)
      const halfW = element.offsetWidth / 2;
      const rawX = (tempV.x * 0.5 + 0.5) * screenW;
      const x =
        halfW * 2 + 16 > screenW
          ? screenW / 2
          : Math.min(Math.max(rawX, halfW + 8), screenW - halfW - 8);
      const y = (tempV.y * -0.5 + 0.5) * screenH;

      element.style.opacity = 1;
      element.style.transform = `translate(-50%, -100%) scale(1)`;
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      element.style.pointerEvents = "auto";
    } else {
      element.style.opacity = 0;
      element.style.transform = `translate(-50%, -80%) scale(0.8)`;
      element.style.pointerEvents = "none";
    }
  });
}

slider.addEventListener("input", updateState);
selector.addEventListener("change", (e) => {
  slider.value = e.target.value;
  updateState();
});

function animate() {
  requestAnimationFrame(animate);

  camera.position.lerp(targetCameraPos, 0.05);

  const currentLook = new THREE.Vector3();
  camera.getWorldDirection(currentLook);
  const targetDir = new THREE.Vector3()
    .subVectors(targetLookAt, camera.position)
    .normalize();
  const newDir = currentLook.lerp(targetDir, 0.05);
  camera.lookAt(camera.position.clone().add(newDir));

  sun.rotation.y += 0.002;
  planets.forEach((p) => {
    if (p.obj.children[0]) p.obj.children[0].rotation.y += 0.005;
    if (p.obj.children[1] && p.name.es === "Tierra")
      p.obj.children[1].rotation.y += 0.006;
  });
  starField.rotation.y += 0.0002;

  updateLabels(parseFloat(slider.value));

  renderer.render(scene, camera);
}

// Init: Empezamos en la Galaxia (100) para la intro
slider.value = 100;
updateState();
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});