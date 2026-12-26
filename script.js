// Hiba Es-Sbai — Portfolio complet
;(() => {
  function startPortfolio() {
    function init(name, setup) {
      try { setup(); }
      catch (error) { console.error('[Portfolio] ' + name, error); }
    }

    init('Projects', setupProjects);
    init('Accueil', () => {
// ========== LIGHT / DARK MODE ==========

const theme = document.getElementById("theme");

function updateThemeIcon() {

  const dark = document.body.classList.contains("dark");

  theme.textContent = dark ? "☀" : "☾";

  theme.setAttribute(
    "aria-label",
    dark ? "Switch to light mode" : "Switch to dark mode"
  );

}

if (theme) theme.onclick = () => {

  document.body.classList.toggle("dark");

  updateThemeIcon();

};

if (theme) updateThemeIcon();

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// Barre de progression
const progress = document.getElementById('progress');
function scrollBar() {
  const height = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const position = Math.min(1, Math.max(0, scrollY / height));
  if (progress) progress.style.transform = 'scaleX(' + position + ')';
}
window.addEventListener('scroll', scrollBar, { passive: true });
window.addEventListener('resize', scrollBar);
scrollBar();

// Apparition des sections au défilement
if ('IntersectionObserver' in window && !reduced.matches) {
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        watcher.unobserve(entry.target);
      }
    }
  }, { threshold: 0.04 });
  document.querySelectorAll('main section:not(.hero), .job').forEach(node => watcher.observe(node));
}
// ===== CURSOR GLOW EFFECT =====

const glow = document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;

let glowFrame = null;

// Smooth movement
function animateGlow() {

    glowX += (mouseX - glowX) * 0.30;
    glowY += (mouseY - glowY) * 0.30;

    glow.style.transform =
        "translate3d(" +
        glowX + "px, " +
        glowY + "px, 0) translate(-50%, -50%)";

    if (
        Math.abs(mouseX - glowX) > 0.1 ||
        Math.abs(mouseY - glowY) > 0.1
    ) {
        glowFrame = requestAnimationFrame(animateGlow);
    } else {
        glowFrame = null;
    }
}

// Detect mouse movement
document.addEventListener("mousemove", (event) => {

    if (!glow || reduced.matches) return;

    mouseX = event.clientX;
    mouseY = event.clientY;

    glow.style.opacity = "1";

    if (glowFrame === null) {
        glowFrame = requestAnimationFrame(animateGlow);
    }
});

// Hide glow when mouse leaves the page
document.addEventListener("mouseleave", () => {

    if (glow) {
        glow.style.opacity = "0";
    }
});

// ===== CONTINUOUS TYPEWRITER EFFECT =====

const specialties = [
    "Analytical Sciences",
    "Chemometrics",
    "Quality Management",
    "Data Science",
    "Spectroscopy",
    "Machine Learning",
    "Research & Development"
];

// Combine all specialties
const fullText = specialties.join(" • ");

const typewriter = document.getElementById("typewriter");

let charIndex = 0;
let isDeleting = false;

// Animation settings
const typingSpeed = 65;
const deletingSpeed = 20;
const pauseTime = 3500;
const restartDelay = 800;

function typeEffect() {

    if (!isDeleting) {

        charIndex++;

        typewriter.textContent =
            fullText.substring(0, charIndex);

        // Pause when the sentence is complete
        if (charIndex === fullText.length) {

            isDeleting = true;

            setTimeout(typeEffect, pauseTime);
            return;
        }

    } else {

        charIndex--;

        typewriter.textContent =
            fullText.substring(0, charIndex);

        // Restart after deleting everything
        if (charIndex === 0) {

            isDeleting = false;

            setTimeout(typeEffect, restartDelay);
            return;
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? deletingSpeed : typingSpeed
    );
}

// Start animation
if (typewriter) {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

        typewriter.textContent = fullText;

    } else {

        typeEffect();
    }
}
// ========================================
// ANIMATED MOLECULAR BACKGROUND
    });
    init('Particules', () => {
// ========================================

(() => {

    const canvas = document.getElementById("molecular-bg");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // ===== SETTINGS =====

    const settings = {
        particleCount: 45,
        speed: 0.18,
        connectionDistance: 120,
        mouseRadius: 130,
        particleSize: 1.5
    };

    // ===== COLORS =====

    const darkColors = [
        "192, 132, 252",
        "244, 114, 182",
        "129, 140, 248",
        "103, 232, 249"
    ];

    const lightColors = [
        "76, 29, 149",
        "126, 34, 206",
        "157, 23, 77",
        "67, 56, 202"
    ];

    let particles = [];

    let width;
    let height;

    const mouse = {
        x: null,
        y: null
    };

    // ===== CANVAS SIZE =====

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        createParticles();
    }

    // ===== PARTICLE CLASS =====

    class Particle {

        constructor() {

            this.x = Math.random() * width;
            this.y = Math.random() * height;

            this.vx = (Math.random() - 0.5)
                * settings.speed * 2;

            this.vy = (Math.random() - 0.5)
                * settings.speed * 2;

            this.radius = Math.random()
                * settings.particleSize + 1;

            this.colorIndex = Math.floor(
                Math.random() * darkColors.length
            );
        }

        // Update particle position

        update() {

            this.x += this.vx;
            this.y += this.vy;


            

            // Bounce on screen edges

            if (this.x <= 0 || this.x >= width) {
                this.vx *= -1;
                this.x = Math.max(0, Math.min(width, this.x));
            }

            if (this.y <= 0 || this.y >= height) {
                this.vy *= -1;
                this.y = Math.max(0, Math.min(height, this.y));
            }
        }

        // Draw particles

        draw(colors) {

            const color = colors[this.colorIndex];

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(" + color + ", 0.75)";

            ctx.shadowBlur = 3;
            ctx.shadowColor = "rgba(" + color + ", 0.6)";

            ctx.fill();

            ctx.shadowBlur = 0;
        }
    }

    // ===== CREATE PARTICLES =====

    function createParticles() {

        particles = [];

        const count = width < 768
            ? 35
            : settings.particleCount;

        for (let i = 0; i < count; i++) {

            particles.push(new Particle());
        }
    }

    // ===== CONNECT PARTICLES =====

    function connectParticles(isDark) {

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;

                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                if (distance < settings.connectionDistance) {

                    const opacity =
                        (1 - distance /
                        settings.connectionDistance) * 0.20;

                    ctx.beginPath();

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );

                    ctx.strokeStyle = isDark
                        ? "rgba(192, 132, 252," + opacity + ")"
                        : "rgba(109, 40, 217," + opacity + ")";

                    ctx.lineWidth = 0.8;

                    ctx.stroke();
                }
            }
        }
    }

    // ===== ANIMATION LOOP =====

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let animationId = null;

    function animateMolecules() {

        ctx.clearRect(0, 0, width, height);

        const isDark =
            document.body.classList.contains("dark");

        const colors = isDark
            ? darkColors
            : lightColors;

        particles.forEach(particle => {

            particle.update();
        });

        connectParticles(isDark);

        particles.forEach(particle => {

            particle.draw(colors);
        });

        animationId = requestAnimationFrame(
            animateMolecules
        );
    }

    // ===== MOUSE MOVEMENT =====

  // ===== PARTICLE ERASER EFFECT =====

window.addEventListener("mousemove", (event) => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

    const eraseRadius = 100;

    particles = particles.filter(particle => {

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        return distance > eraseRadius;

    });

});
    document.addEventListener("mouseleave", () => {

        mouse.x = null;
        mouse.y = null;
    });

    // ===== RESPONSIVE DESIGN =====

    window.addEventListener("resize", resizeCanvas);

    // ===== START ANIMATION =====

    function updateAnimation() {

        cancelAnimationFrame(animationId);

        if (!reducedMotion.matches && !document.hidden) {
            animateMolecules();
        }
    }

   resizeCanvas();
   createParticles();

    reducedMotion.addEventListener("change", updateAnimation);

    document.addEventListener(
        "visibilitychange",
        updateAnimation
    );

})();
    });
    init('Navigation', () => {
// ==========================================
// Navigation et sous-menu About
;(() => {
  const bar = document.getElementById("top");
  const menu = document.getElementById("nav-links");
  const toggle = document.getElementById("menu-toggle");
  const about = document.getElementById("about-trigger");
  const group = about?.closest(".about-dropdown");
  if (!bar || !menu) return;
  const desktop = matchMedia("(min-width: 901px) and (hover:hover)");
  let timeout;
  function expand(open) {
    clearTimeout(timeout);
    group?.classList.toggle("is-open", open);
    about?.setAttribute("aria-expanded", String(open));
  }
  function mobile(open) {
    expand(false);
    menu.classList.toggle("open", open);
    if (!toggle) return;
    toggle.textContent = open ? "×" : "☰";
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle?.addEventListener("click", () => mobile(!menu.classList.contains("open")));
  group?.addEventListener("mouseenter", () => { if (desktop.matches) expand(true); });
  group?.addEventListener("mouseleave", () => {
    if (desktop.matches) timeout = setTimeout(() => {
      if (!group.querySelector(".about-menu:focus-within")) expand(false);
    }, 300);
  });
  about?.addEventListener("click", e => {
    expand((desktop.matches && e.detail > 0) || !group?.classList.contains("is-open"));
  });
  group?.addEventListener("focusout", e => {
    if (!group.contains(e.relatedTarget)) expand(false);
  });
  document.addEventListener("click", e => {
    if (!bar.contains(e.target) || e.target.closest("a")) mobile(false);
    else if (!group?.contains(e.target)) expand(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (group?.classList.contains("is-open")) {
      expand(false);
      about.focus();
    } else if (menu.classList.contains("open")) {
      mobile(false);
      toggle?.focus();
    }
  });
  const links = menu.querySelectorAll('a[href^="#"]');
  const sections = ["home","about","experience","education","work","skills","contact"]
    .map(id => document.getElementById(id)).filter(Boolean);
  function refresh() {
    bar.classList.toggle("scrolled", scrollY > 50);
    let id = "home", best = -Infinity;
    for (const section of sections) {
      const y = section.getBoundingClientRect().top;
      if (y <= 160 && y > best) { id = section.id; best = y; }
    }
    links.forEach(link => {
      const active = link.hash === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
    about?.classList.toggle("active", id === "about" || id === "education");
  }
  window.addEventListener("scroll", refresh, {passive:true});
  window.addEventListener("resize", refresh);
  desktop.addEventListener("change", () => mobile(false));
  refresh();
})();
// ==========================================
    });
    init('Dashboard', () => {
// INTERACTIVE SCIENTIFIC DASHBOARD
// ==========================================

;(() => {
  const root = document.querySelector("#about");
  if (!root) return;
  const canvas = root.querySelector("#science-canvas");
  const title = root.querySelector("#science-title");
  const caption = root.querySelector("#science-caption");
  const pauseButton = root.querySelector("#science-pause");
  if (!canvas || !title || !caption || !pauseButton || !root.querySelector(".science-tabs")) return;

const tabs = document.querySelectorAll(
  "#about .science-tab"
);

// ========================================
// GLOWING TABS INDICATOR
// ========================================

const tabsContainer = document.querySelector(
  "#about .science-tabs"
);

const indicator = document.createElement("div");

indicator.className = "science-indicator";

indicator.setAttribute("aria-hidden", "true");

tabsContainer.appendChild(indicator);

function updateScienceIndicator() {

  const activeTab = tabsContainer.querySelector(
    ".science-tab.active"
  );

  if (!activeTab) return;

  const width = activeTab.offsetWidth * 0.8;

  const position = activeTab.offsetLeft
    + (activeTab.offsetWidth - width) / 2;

  indicator.style.width = width + "px";

  indicator.style.transform =
    `translateX(${position}px)`;

}

window.addEventListener(
  "resize",
  updateScienceIndicator
);

document.fonts.ready.then(updateScienceIndicator);

requestAnimationFrame(updateScienceIndicator);
  if (!canvas) return;

  const ctx = canvas.getContext("2d");



  const W = 600;
  const H = 350;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = W * ratio;
  canvas.height = H * ratio;

  ctx.scale(ratio, ratio);

  let mode = 0;

  let time = 0;

  let elapsed = 0;

  let previous = 0;

  let paused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let visible = true;

  // Durée de chaque animation en millisecondes

  const duration = 8000;

  const titles = [

    "01 / CHEMISTRY",
    "02 / SPECTROSCOPY",
    "03 / CHEMOMETRICS",
    "04 / MACHINE LEARNING"

  ];

  const captions = [

    "CH₄ — Methane",
    "Simulated NIR Spectra",
    "PCA — Simulated Scores",
    "Artificial Neural Network"

  ];

  function isDark() {

    return document.body.classList.contains("dark");

  }

  // ========================================
  // DRAW A 3D SPHERE
  // ========================================

  function sphere(x, y, radius, color, label) {

    ctx.save();

    const gradient = ctx.createRadialGradient(

      x - radius * 0.35,
      y - radius * 0.4,
      radius * 0.05,

      x,
      y,
      radius

    );

    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.25, color);
    gradient.addColorStop(0.75, color);
    gradient.addColorStop(1, "#42285f");

    ctx.shadowColor = color;
    ctx.shadowBlur = 15;

    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.shadowBlur = 0;

    ctx.fillStyle = "#20142e";

    ctx.font = `bold ${radius * 0.85}px Georgia`;

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(label, x, y);

    ctx.restore();

  }

  // ========================================
// 01 — INTERACTIVE MOLECULAR CHEMISTRY
// ========================================

// Couleurs et dimensions des atomes

const atomStyles = {

  C: {
    color: "#c084fc",
    radius: 38
  },

  H: {
    color: "#67e8f9",
    radius: 22
  },

  O: {
    color: "#fb7185",
    radius: 35
  },

  N: {
    color: "#818cf8",
    radius: 36
  }

};

// Durée de chaque molécule

const moleculeDuration = 3000;

// Conversion degrés vers radians

const rad = degrees => degrees * Math.PI / 180;

// Géométrie du méthane

const methaneScale = 125 / Math.sqrt(3);

// Géométrie de l'eau — 104.5°

const waterAngle = rad(104.5 / 2);

// Géométrie de l'ammoniac — environ 107°

const ammoniaAngle = rad(107);

const ammoniaHeight = Math.sqrt(
  (1 + 2 * Math.cos(ammoniaAngle)) / 3
);

const ammoniaRadius = Math.sqrt(
  1 - ammoniaHeight ** 2
);

// ========================================
// MOLECULAR DATABASE
// ========================================

const molecules = [

  // 01 — METHANE

  {
    name: "CH₄ — Methane",

    atoms: [

      { element: "C", x: 0, y: 0, z: 0 },

      {
        element: "H",
        x: methaneScale,
        y: methaneScale,
        z: methaneScale
      },

      {
        element: "H",
        x: methaneScale,
        y: -methaneScale,
        z: -methaneScale
      },

      {
        element: "H",
        x: -methaneScale,
        y: methaneScale,
        z: -methaneScale
      },

      {
        element: "H",
        x: -methaneScale,
        y: -methaneScale,
        z: methaneScale
      }

    ],

    bonds: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
      [0, 4, 1]
    ]

  },

  // 02 — WATER

  {
    name: "H₂O — Water",

    atoms: [

      {
        element: "O",
        x: 0,
        y: -32,
        z: 0
      },

      {
        element: "H",
        x: -135 * Math.sin(waterAngle),
        y: 135 * Math.cos(waterAngle) - 32,
        z: 0
      },

      {
        element: "H",
        x: 135 * Math.sin(waterAngle),
        y: 135 * Math.cos(waterAngle) - 32,
        z: 0
      }

    ],

    bonds: [
      [0, 1, 1],
      [0, 2, 1]
    ]

  },

  // 03 — CARBON DIOXIDE

  {
    name: "CO₂ — Carbon Dioxide",

    atoms: [

      {
        element: "C",
        x: 0,
        y: 0,
        z: 0
      },

      {
        element: "O",
        x: -135,
        y: 0,
        z: 0
      },

      {
        element: "O",
        x: 135,
        y: 0,
        z: 0
      }

    ],

    // Double liaisons C=O

    bonds: [
      [0, 1, 2],
      [0, 2, 2]
    ]

  },

  // 04 — AMMONIA

  {
    name: "NH₃ — Ammonia",

    atoms: [

      {
        element: "N",
        x: 0,
        y: -25,
        z: 0
      },

      ...[0, 120, 240].map(angle => ({

        element: "H",

        x: 125 * ammoniaRadius *
           Math.cos(rad(angle)),

        y: 125 * ammoniaHeight - 25,

        z: 125 * ammoniaRadius *
           Math.sin(rad(angle))

      }))

    ],

    bonds: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1]
    ]

  }

];

// ========================================
// DRAW CHEMICAL BONDS
// ========================================

function drawChemicalBond(a, b, order) {

  const dx = b.x - a.x;
  const dy = b.y - a.y;

  const length = Math.hypot(dx, dy);

  if (length < 0.01) return;

  const offsetX = -dy / length;
  const offsetY = dx / length;

  const offsets = order === 2
    ? [-7, 7]
    : [0];

  offsets.forEach(offset => {

    ctx.save();

    const gradient = ctx.createLinearGradient(
      a.x, a.y, b.x, b.y
    );

    gradient.addColorStop(
      0,
      isDark() ? "#a78bca" : "#8460ad"
    );

    gradient.addColorStop(
      0.5,
      isDark() ? "#e6d1ff" : "#c2a4e4"
    );

    gradient.addColorStop(
      1,
      isDark() ? "#b697db" : "#8460ad"
    );

    ctx.beginPath();

    ctx.moveTo(
      a.x + offsetX * offset,
      a.y + offsetY * offset
    );

    ctx.lineTo(
      b.x + offsetX * offset,
      b.y + offsetY * offset
    );

    ctx.strokeStyle = gradient;

    ctx.lineWidth = order === 2 ? 5 : 9;

    ctx.lineCap = "round";

    ctx.shadowColor = "#c084fc";
    ctx.shadowBlur = 5;

    ctx.stroke();

    ctx.restore();

  });

}

// ========================================
// 3D MOLECULAR ROTATION
// ========================================

function drawMolecule(t) {

  // Sélection automatique de la molécule

  const moleculeIndex =
    Math.floor(elapsed / moleculeDuration)
    % molecules.length;

  const molecule = molecules[moleculeIndex];

  // Mise à jour du nom

  if (caption.textContent !== molecule.name) {

    caption.textContent = molecule.name;

    canvas.setAttribute(
      "aria-label",
      molecule.name + " — rotating molecular model"
    );

  }

  const cx = W / 2;
  const cy = H / 2;

  // Rotation sur les trois axes

  const angleY = moleculeIndex === 2
    ? Math.sin(t * 0.001) * 0.85
    : t * 0.0008;

  const angleX =
    0.35 + Math.sin(t * 0.0007) * 0.4;

  const angleZ =
    Math.sin(t * 0.0005) * 0.22;

  // Projection 3D vers 2D

  const projected = molecule.atoms.map(atom => {

    const { x, y, z } = atom;

    // Rotation Y

    const x1 =
      x * Math.cos(angleY)
      - z * Math.sin(angleY);

    const z1 =
      x * Math.sin(angleY)
      + z * Math.cos(angleY);

    // Rotation X

    const y2 =
      y * Math.cos(angleX)
      - z1 * Math.sin(angleX);

    const z2 =
      y * Math.sin(angleX)
      + z1 * Math.cos(angleX);

    // Rotation Z

    const x3 =
      x1 * Math.cos(angleZ)
      - y2 * Math.sin(angleZ);

    const y3 =
      x1 * Math.sin(angleZ)
      + y2 * Math.cos(angleZ);

    // Perspective

    const perspective = 750 / (750 - z2);

    return {

      x: cx + x3 * perspective,

      y: cy + y3 * perspective,

      z: z2,

      scale: perspective,

      element: atom.element

    };

  });

  // Apparition et disparition progressives

  const localTime = elapsed % moleculeDuration;

  const fadeDuration = 300;

  const fadeIn = Math.min(
    localTime / fadeDuration,
    1
  );

  const fadeOut = Math.min(
    (moleculeDuration - localTime)
    / fadeDuration,
    1
  );

  ctx.save();

  const firstMolecule = moleculeIndex === 0;

const lastMolecule =
  moleculeIndex === molecules.length - 1;

ctx.globalAlpha = paused
  ? 1
  : Math.min(
      firstMolecule ? 1 : fadeIn,
      lastMolecule ? 1 : fadeOut
    );

  // Dessiner les liaisons

  molecule.bonds.forEach(([a, b, order]) => {

    drawChemicalBond(
      projected[a],
      projected[b],
      order
    );

  });

  // Trier les atomes selon la profondeur

  const sortedAtoms = [...projected].sort(
    (a, b) => a.z - b.z
  );

  // Dessiner les atomes

  sortedAtoms.forEach(atom => {

    const style = atomStyles[atom.element];

    sphere(

      atom.x,
      atom.y,

      style.radius * atom.scale,

      style.color,

      atom.element

    );

  });

  ctx.restore();

}

  // ========================================
  // 02 — NIR SPECTROSCOPY
  // ========================================

  function drawSpectra(t) {

    function peak(x, center, width) {

      return Math.exp(
        -Math.pow((x - center) / width, 2)
      );

    }

    for (let i = 0; i < 28; i++) {

      ctx.beginPath();

      for (let x = 25; x <= 575; x++) {

        const wavelength =
          1100 + ((x - 25) / 550) * 1400;

        const shift =
          Math.sin(t * 0.001 + i * 0.13) * 5;

        const intensity =

          25 * peak(wavelength, 1200, 65) +

          90 * peak(wavelength, 1450 + shift, 90) +

          48 * peak(wavelength, 1730, 100) +

          145 * peak(wavelength, 1940 + shift, 75) +

          65 * peak(wavelength, 2150, 100) +

          95 * peak(wavelength, 2300 + shift, 95) +

          0.035 * (wavelength - 1100);

        const y = 292 - intensity - i * 2.8;

        if (x === 25) {

          ctx.moveTo(x, y);

        } else {

          ctx.lineTo(x, y);

        }

      }

      ctx.strokeStyle =
        `hsla(${270 + i * 3.8}, 85%, ${isDark() ? 73 : 48}%, 0.8)`;

      ctx.lineWidth = 1.5;

      ctx.stroke();

    }

    ctx.fillStyle = isDark() ? "#d7c5ed" : "#604278";

    ctx.font = "15px Arial";
    ctx.textAlign = "center";

    ctx.fillText("Wavelength (nm)", 300, 330);

    ctx.fillText("1100", 40, 310);
    ctx.fillText("2500", 560, 310);

  }

  // ========================================
  // 03 — PCA
  // ========================================

  const points = [];

  const groups = [

    { x: 175, y: 120, color: "#c084fc" },
    { x: 385, y: 105, color: "#f472b6" },
    { x: 340, y: 245, color: "#44bdcc" }

  ];

  groups.forEach(group => {

    for (let i = 0; i < 25; i++) {

      const angle = Math.random() * Math.PI * 2;

      const radius = Math.sqrt(Math.random());

      points.push({

        x: group.x + Math.cos(angle) * radius * 85,

        y: group.y + Math.sin(angle) * radius * 50,

        color: group.color,

        phase: Math.random() * Math.PI * 2

      });

    }

  });

  function drawPCA(t) {

    ctx.save();

    const axisColor = isDark()
      ? "rgba(220,200,255,0.5)"
      : "rgba(80,45,115,0.5)";

    // Axes

    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.5;

    ctx.setLineDash([5, 5]);

    ctx.beginPath();

    ctx.moveTo(35, 175);
    ctx.lineTo(565, 175);

    ctx.moveTo(300, 25);
    ctx.lineTo(300, 320);

    ctx.stroke();

    ctx.setLineDash([]);

    // Groups

    groups.forEach(group => {

      ctx.beginPath();

      ctx.ellipse(
        group.x,
        group.y,
        100,
        63,
        0,
        0,
        Math.PI * 2
      );

      ctx.globalAlpha = 0.08;
      ctx.fillStyle = group.color;
      ctx.fill();

      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = group.color;
      ctx.stroke();

    });

    ctx.globalAlpha = 1;

    // Observations

    points.forEach(point => {

      const pulse =
        4.5 + Math.sin(t * 0.002 + point.phase) * 1.1;

      ctx.beginPath();

      ctx.arc(
        point.x,
        point.y,
        pulse,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = point.color;

      ctx.shadowColor = point.color;
      ctx.shadowBlur = 7;

      ctx.fill();

    });

    ctx.shadowBlur = 0;

    ctx.fillStyle = isDark() ? "#eadbff" : "#523478";

    ctx.font = "16px Arial";
    ctx.textAlign = "center";

    ctx.fillText("PC1", 555, 160);
    ctx.fillText("PC2", 325, 30);

    ctx.restore();

  }

  // ========================================
  // 04 — MACHINE LEARNING
  // ========================================

  function drawNetwork(t) {

    const architecture = [4, 6, 5, 3, 1];

    const colors = [

      "#67ddea",
      "#a78bfa",
      "#c084fc",
      "#f472b6",
      "#ffad99"

    ];

    const layers = architecture.map((count, index) => {

      const layer = [];

      for (let i = 0; i < count; i++) {

        layer.push({

          x: 70 + index * 115,

          y: 175 + (i - (count - 1) / 2) * 49

        });

      }

      return layer;

    });

    // Connections

    for (let l = 0; l < layers.length - 1; l++) {

      layers[l].forEach((a, i) => {

        layers[l + 1].forEach((b, j) => {

          ctx.beginPath();

          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);

          ctx.strokeStyle = isDark()
            ? "rgba(192,132,252,0.25)"
            : "rgba(125,67,177,0.25)";

          ctx.lineWidth = 1.2;

          ctx.stroke();

          // Animated signal

          const progress =
            (t * 0.00055 + i * 0.15 + j * 0.1) % 1;

          const x = a.x + (b.x - a.x) * progress;
          const y = a.y + (b.y - a.y) * progress;

          ctx.beginPath();

          ctx.arc(x, y, 2, 0, Math.PI * 2);

          ctx.fillStyle = colors[l];

          ctx.fill();

        });

      });

    }

    // Neurons

    layers.forEach((layer, l) => {

      layer.forEach((node, i) => {

        const radius =
          10 + Math.sin(t * 0.003 + i + l) * 1.7;

        ctx.beginPath();

        ctx.arc(
          node.x,
          node.y,
          radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = colors[l];

        ctx.shadowColor = colors[l];
        ctx.shadowBlur = 14;

        ctx.fill();

        ctx.shadowBlur = 0;

      });

    });

  }

  // ========================================
  // DASHBOARD CONTROLS
  // ========================================

  // ========================================
// SMOOTH DASHBOARD TRANSITIONS
// ========================================

let scienceTransitionTimer = null;

let scienceTransitioning = false;

let scienceInitialized = false;

const scienceFadeDuration = 450;


// Fonction de changement de visualisation

function setMode(index) {

  // Éviter de relancer le même onglet

  if (
    scienceInitialized &&
    index === mode &&
    !scienceTransitioning
  ) {
    return;
  }

  // Annuler une transition précédente

  clearTimeout(scienceTransitionTimer);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Actualiser les onglets

  tabs.forEach((tab, i) => {

    tab.classList.toggle(
      "active",
      i === index
    );

    tab.setAttribute(
      "aria-pressed",
      String(i === index)
    );

  });

  // Déplacement de l'indicateur lumineux

  requestAnimationFrame(updateScienceIndicator);


  // Afficher la nouvelle visualisation

  function displayVisualization() {

    mode = index;

    elapsed = 0;

    title.textContent = titles[index];

    caption.textContent = captions[index];

    canvas.setAttribute(
      "aria-label",
      captions[index]
    );

    render();

    // Apparition progressive

    canvas.classList.remove("science-fade");

    title.classList.remove("science-fade");

    caption.classList.remove("science-fade");

    scienceTransitioning = false;

    scienceInitialized = true;

  }


  // Premier affichage immédiat

  if (!scienceInitialized || reduceMotion) {

    displayVisualization();

    return;

  }


  // FADE OUT

  scienceTransitioning = true;

  canvas.classList.add("science-fade");

  title.classList.add("science-fade");

  caption.classList.add("science-fade");


  // FADE IN

  scienceTransitionTimer = setTimeout(

    displayVisualization,

    scienceFadeDuration

  );

}

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      setMode(Number(tab.dataset.mode));

    });

  });

  function updatePauseButton() {

    pauseButton.textContent = paused ? "▶" : "Ⅱ";

    pauseButton.setAttribute(
      "aria-label",
      paused ? "Play animations" : "Pause animations"
    );

  }

pauseButton.addEventListener("click", () => {

  paused = !paused;

  updatePauseButton();

  render();

});

  // ========================================
  // RENDER
  // ========================================

  function render() {

    ctx.clearRect(0, 0, W, H);

    ctx.save();

    switch (mode) {

      case 0:
        drawMolecule(time);
        break;

      case 1:
        drawSpectra(time);
        break;

      case 2:
        drawPCA(time);
        break;

      case 3:
        drawNetwork(time);
        break;

    }

    ctx.restore();

  }

  // ========================================
  // ANIMATION LOOP
  // ========================================

  function animate(now) {

    const delta = previous
      ? Math.min(now - previous, 50)
      : 0;

    previous = now;

   if (!paused && visible && !scienceTransitioning) {

      time += delta;

      elapsed += delta;

    // Durée adaptée à chaque visualisation

const currentDuration = mode === 0
  ? moleculeDuration * molecules.length
  : duration;

if (elapsed >= currentDuration) {

  setMode((mode + 1) % 4);

}

      render();

    }

    requestAnimationFrame(animate);

  }

  // Stop rendering outside the visible area

  const observer = new IntersectionObserver(entries => {

    visible = entries[0].isIntersecting;

  });

  observer.observe(canvas);

  // Update colors when theme changes

  const themeObserver = new MutationObserver(render);

  themeObserver.observe(document.body, {

    attributes: true,
    attributeFilter: ["class"]

  });

  updatePauseButton();

  setMode(0);

  requestAnimationFrame(animate);

})();
    });

  }

  function setupProjects() {
    const work = document.querySelector('#work');
    if (!work) return;
    const buttons = [...work.querySelectorAll('button[data-filter]')];
    const projects = [...work.querySelectorAll('details[data-cats], details.project-item')];
    const count = work.querySelector('#projects-count, output');
    const categories = ['12','14','2','124','14','13','34'];

    function select(key) {
      let visible = 0;
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.filter === key));
      }
      projects.forEach((project, index) => {
        const tags = project.dataset.cats || categories[index] || '';
        const show = key === '0' || tags.includes(key);
        project.hidden = !show;
        project.style.setProperty('display', show ? 'block' : 'none', 'important');
        if (!show) project.open = false;
        else visible++;
      });
      if (count) count.textContent = visible + (visible === 1 ? ' project' : ' projects');
    }

    for (const button of buttons) {
      button.type = 'button';
      button.addEventListener('click', event => {
        event.preventDefault();
        select(button.dataset.filter);
      });
    }
    if (buttons.length && projects.length) select('0');
    else console.warn('[Portfolio] Vérifier les boutons data-filter et les projets data-cats dans #work.');

    // Tracés SVG fixes de la maquette validée, sans dépendance externe.
    const drawings = [
    "<path d=\"M40 30H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 80H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 130H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 180H462\" stroke=\"var(--pr-line)\"/><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" points=\"42.0,173.1 42.6,173.2 43.2,173.2 43.8,173.2 44.4,173.2 45.0,173.2 45.6,173.2 46.2,173.2 46.8,173.1 47.4,173.1 48.0,173.0 48.5,172.9 49.1,172.7 49.7,172.6 50.3,172.3 50.9,172.1 51.5,171.8 52.1,171.4 52.7,171.0 53.3,170.5 53.9,170.1 54.5,169.6 55.1,169.0 55.7,168.5 56.3,168.0 56.9,167.4 57.5,166.9 58.1,166.3 58.7,165.8 59.3,165.3 59.9,164.8 60.4,164.4 61.0,163.9 61.6,163.5 62.2,163.1 62.8,162.8 63.4,162.4 64.0,162.0 64.6,161.7 65.2,161.3 65.8,161.0 66.4,160.6 67.0,160.3 67.6,160.0 68.2,159.7 68.8,159.4 69.4,159.2 70.0,159.0 70.6,158.9 71.2,158.8 71.8,158.7 72.4,158.7 72.9,158.8 73.5,158.8 74.1,159.0 74.7,159.1 75.3,159.3 75.9,159.6 76.5,159.8 77.1,160.1 77.7,160.5 78.3,160.8 78.9,161.1 79.5,161.4 80.1,161.7 80.7,162.0 81.3,162.3 81.9,162.5 82.5,162.8 83.1,163.0 83.7,163.2 84.3,163.3 84.8,163.5 85.4,163.6 86.0,163.7 86.6,163.8 87.2,163.9 87.8,164.0 88.4,164.1 89.0,164.1 89.6,164.2 90.2,164.3 90.8,164.3 91.4,164.4 92.0,164.4 92.6,164.5 93.2,164.6 93.8,164.6 94.4,164.7 95.0,164.8 95.6,164.9 96.2,165.0 96.8,165.1 97.3,165.1 97.9,165.2 98.5,165.3 99.1,165.3 99.7,165.4 100.3,165.4 100.9,165.5 101.5,165.5 102.1,165.5 102.7,165.4 103.3,165.4 103.9,165.3 104.5,165.2 105.1,165.1 105.7,165.0 106.3,164.9 106.9,164.7 107.5,164.5 108.1,164.3 108.7,164.0 109.3,163.7 109.8,163.4 110.4,163.1 111.0,162.7 111.6,162.4 112.2,161.9 112.8,161.5 113.4,161.1 114.0,160.6 114.6,160.2 115.2,159.7 115.8,159.2 116.4,158.8 117.0,158.3 117.6,157.8 118.2,157.4 118.8,156.9 119.4,156.5 120.0,156.1 120.6,155.7 121.2,155.3 121.7,154.9 122.3,154.6 122.9,154.2 123.5,153.8 124.1,153.5 124.7,153.0 125.3,152.6 125.9,152.1 126.5,151.5 127.1,150.9 127.7,150.2 128.3,149.5 128.9,148.7 129.5,147.7 130.1,146.8 130.7,145.7 131.3,144.6 131.9,143.4 132.5,142.1 133.1,140.8 133.7,139.4 134.2,138.0 134.8,136.7 135.4,135.2 136.0,133.9 136.6,132.5 137.2,131.2 137.8,129.9 138.4,128.7 139.0,127.6 139.6,126.6 140.2,125.6 140.8,124.8 141.4,124.0 142.0,123.3 142.6,122.8 143.2,122.3 143.8,121.8 144.4,121.5 145.0,121.2 145.6,120.9 146.1,120.7 146.7,120.5 147.3,120.4 147.9,120.3 148.5,120.2 149.1,120.1 149.7,120.0 150.3,120.0 150.9,120.0 151.5,120.0 152.1,120.0 152.7,120.1 153.3,120.2 153.9,120.3 154.5,120.4 155.1,120.5 155.7,120.7 156.3,120.8 156.9,121.0 157.5,121.2 158.1,121.4 158.6,121.6 159.2,121.7 159.8,121.9 160.4,122.2 161.0,122.4 161.6,122.6 162.2,122.8 162.8,123.0 163.4,123.2 164.0,123.5 164.6,123.7 165.2,123.9 165.8,124.1 166.4,124.3 167.0,124.5 167.6,124.7 168.2,124.8 168.8,125.0 169.4,125.1 170.0,125.2 170.5,125.4 171.1,125.5 171.7,125.6 172.3,125.6 172.9,125.7 173.5,125.8 174.1,125.8 174.7,125.9 175.3,126.0 175.9,126.0 176.5,126.1 177.1,126.1 177.7,126.2 178.3,126.2 178.9,126.2 179.5,126.3 180.1,126.4 180.7,126.4 181.3,126.5 181.9,126.6 182.5,126.7 183.0,126.8 183.6,126.9 184.2,127.0 184.8,127.2 185.4,127.3 186.0,127.5 186.6,127.7 187.2,127.9 187.8,128.1 188.4,128.4 189.0,128.7 189.6,128.9 190.2,129.2 190.8,129.5 191.4,129.8 192.0,130.1 192.6,130.4 193.2,130.8 193.8,131.1 194.4,131.4 194.9,131.7 195.5,132.0 196.1,132.3 196.7,132.6 197.3,132.9 197.9,133.2 198.5,133.5 199.1,133.8 199.7,134.0 200.3,134.3 200.9,134.5 201.5,134.8 202.1,135.0 202.7,135.3 203.3,135.5 203.9,135.7 204.5,135.9 205.1,136.1 205.7,136.3 206.3,136.4 206.9,136.6 207.4,136.7 208.0,136.8 208.6,136.8 209.2,136.9 209.8,136.9 210.4,137.0 211.0,136.9 211.6,136.9 212.2,136.8 212.8,136.7 213.4,136.5 214.0,136.2 214.6,135.9 215.2,135.6 215.8,135.1 216.4,134.7 217.0,134.2 217.6,133.7 218.2,133.2 218.8,132.7 219.4,132.3 219.9,131.9 220.5,131.6 221.1,131.4 221.7,131.2 222.3,131.0 222.9,130.9 223.5,130.8 224.1,130.8 224.7,130.7 225.3,130.6 225.9,130.6 226.5,130.5 227.1,130.4 227.7,130.3 228.3,130.3 228.9,130.2 229.5,130.2 230.1,130.2 230.7,130.1 231.3,130.1 231.8,130.0 232.4,129.9 233.0,129.8 233.6,129.6 234.2,129.5 234.8,129.4 235.4,129.3 236.0,129.2 236.6,129.1 237.2,129.0 237.8,129.0 238.4,128.9 239.0,128.9 239.6,128.9 240.2,128.9 240.8,128.8 241.4,128.8 242.0,128.8 242.6,128.8 243.2,128.9 243.8,128.9 244.3,129.0 244.9,129.1 245.5,129.3 246.1,129.5 246.7,129.7 247.3,129.9 247.9,130.1 248.5,130.3 249.1,130.6 249.7,130.8 250.3,131.0 250.9,131.3 251.5,131.5 252.1,131.7 252.7,131.9 253.3,132.1 253.9,132.2 254.5,132.4 255.1,132.5 255.7,132.7 256.2,132.8 256.8,133.0 257.4,133.1 258.0,133.3 258.6,133.5 259.2,133.7 259.8,133.9 260.4,134.1 261.0,134.3 261.6,134.6 262.2,134.8 262.8,135.0 263.4,135.2 264.0,135.3 264.6,135.5 265.2,135.6 265.8,135.6 266.4,135.6 267.0,135.6 267.6,135.5 268.2,135.3 268.7,135.1 269.3,134.9 269.9,134.5 270.5,134.1 271.1,133.7 271.7,133.1 272.3,132.4 272.9,131.7 273.5,130.8 274.1,129.8 274.7,128.7 275.3,127.4 275.9,125.9 276.5,124.3 277.1,122.5 277.7,120.6 278.3,118.5 278.9,116.4 279.5,114.2 280.1,111.9 280.6,109.6 281.2,107.4 281.8,105.3 282.4,103.3 283.0,101.5 283.6,99.7 284.2,98.2 284.8,96.7 285.4,95.5 286.0,94.3 286.6,93.3 287.2,92.5 287.8,91.8 288.4,91.3 289.0,91.0 289.6,90.8 290.2,90.8 290.8,91.0 291.4,91.2 292.0,91.6 292.6,92.1 293.1,92.6 293.7,93.2 294.3,93.8 294.9,94.5 295.5,95.1 296.1,95.8 296.7,96.4 297.3,97.1 297.9,97.7 298.5,98.4 299.1,99.0 299.7,99.6 300.3,100.2 300.9,100.9 301.5,101.5 302.1,102.1 302.7,102.7 303.3,103.3 303.9,103.9 304.5,104.5 305.1,105.1 305.6,105.6 306.2,106.2 306.8,106.7 307.4,107.2 308.0,107.7 308.6,108.1 309.2,108.5 309.8,108.8 310.4,109.1 311.0,109.3 311.6,109.5 312.2,109.6 312.8,109.7 313.4,109.7 314.0,109.7 314.6,109.6 315.2,109.4 315.8,109.2 316.4,108.9 317.0,108.6 317.5,108.2 318.1,107.8 318.7,107.3 319.3,106.8 319.9,106.2 320.5,105.7 321.1,105.1 321.7,104.5 322.3,103.9 322.9,103.3 323.5,102.7 324.1,102.1 324.7,101.5 325.3,101.0 325.9,100.4 326.5,99.9 327.1,99.4 327.7,99.0 328.3,98.5 328.9,98.1 329.5,97.7 330.0,97.4 330.6,97.0 331.2,96.6 331.8,96.3 332.4,96.0 333.0,95.7 333.6,95.5 334.2,95.2 334.8,95.0 335.4,94.8 336.0,94.6 336.6,94.4 337.2,94.3 337.8,94.1 338.4,94.0 339.0,93.9 339.6,93.9 340.2,93.8 340.8,93.8 341.4,93.8 341.9,93.8 342.5,93.8 343.1,93.9 343.7,94.0 344.3,94.0 344.9,94.2 345.5,94.3 346.1,94.4 346.7,94.6 347.3,94.8 347.9,95.0 348.5,95.2 349.1,95.5 349.7,95.7 350.3,96.0 350.9,96.2 351.5,96.5 352.1,96.8 352.7,97.1 353.3,97.5 353.9,97.8 354.4,98.1 355.0,98.5 355.6,98.8 356.2,99.2 356.8,99.5 357.4,99.8 358.0,100.1 358.6,100.5 359.2,100.8 359.8,101.1 360.4,101.5 361.0,101.8 361.6,102.1 362.2,102.5 362.8,102.8 363.4,103.1 364.0,103.5 364.6,103.8 365.2,104.2 365.8,104.5 366.3,104.9 366.9,105.2 367.5,105.5 368.1,105.9 368.7,106.2 369.3,106.5 369.9,106.8 370.5,107.1 371.1,107.3 371.7,107.6 372.3,107.9 372.9,108.1 373.5,108.3 374.1,108.5 374.7,108.7 375.3,108.9 375.9,109.0 376.5,109.1 377.1,109.1 377.7,109.1 378.3,109.1 378.8,108.9 379.4,108.7 380.0,108.5 380.6,108.1 381.2,107.7 381.8,107.2 382.4,106.6 383.0,105.9 383.6,105.2 384.2,104.4 384.8,103.5 385.4,102.6 386.0,101.7 386.6,100.8 387.2,99.9 387.8,98.9 388.4,98.1 389.0,97.2 389.6,96.3 390.2,95.4 390.7,94.6 391.3,93.7 391.9,92.8 392.5,92.1 393.1,91.4 393.7,90.9 394.3,90.6 394.9,90.5 395.5,90.5 396.1,90.6 396.7,90.6 397.3,90.6 397.9,90.5 398.5,90.3 399.1,90.1 399.7,89.7 400.3,89.3 400.9,89.0 401.5,88.7 402.1,88.5 402.7,88.4 403.2,88.4 403.8,88.4 404.4,88.4 405.0,88.5 405.6,88.5 406.2,88.6 406.8,88.8 407.4,88.9 408.0,89.0 408.6,89.2 409.2,89.3 409.8,89.4 410.4,89.5 411.0,89.5 411.6,89.6 412.2,89.6 412.8,89.7 413.4,89.9 414.0,90.1 414.6,90.3 415.2,90.5 415.7,90.6 416.3,90.7 416.9,90.8 417.5,90.8 418.1,90.8 418.7,90.8 419.3,90.8 419.9,90.8 420.5,90.8 421.1,90.8 421.7,90.8 422.3,90.8 422.9,90.9 423.5,90.9 424.1,90.8 424.7,90.8 425.3,90.7 425.9,90.6 426.5,90.4 427.1,90.2 427.6,89.9 428.2,89.6 428.8,89.3 429.4,88.9 430.0,88.4 430.6,88.0 431.2,87.5 431.8,87.0 432.4,86.4 433.0,85.9 433.6,85.3 434.2,84.8 434.8,84.2 435.4,83.7 436.0,83.1 436.6,82.6 437.2,82.0 437.8,81.4 438.4,80.8 439.0,80.2 439.6,79.6 440.1,79.0 440.7,78.3 441.3,77.7 441.9,77.1 442.5,76.5 443.1,75.9 443.7,75.3 444.3,74.7 444.9,74.2 445.5,73.6 446.1,73.1 446.7,72.5 447.3,72.0 447.9,71.5 448.5,71.0 449.1,70.5 449.7,70.1 450.3,69.7 450.9,69.3 451.5,69.0 452.0,68.7 452.6,68.4 453.2,68.2 453.8,68.1 454.4,67.9 455.0,67.8 455.6,67.8 456.2,67.8 456.8,67.8 457.4,67.8 458.0,67.9\"/><text x=\"60\" y=\"205\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">1100</text><text x=\"250\" y=\"205\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Wavelength (nm)</text><text x=\"440\" y=\"205\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">2498</text><text x=\"20\" y=\"184\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">0</text><text x=\"20\" y=\"34\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">1</text>",
    "<path d=\"M40 30H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 80H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 130H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 180H462\" stroke=\"var(--pr-line)\"/><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" points=\"40.0,155.8 41.0,155.9 42.0,155.9 43.0,156.0 44.0,156.0 45.0,156.0 46.0,155.9 47.0,155.9 48.0,155.8 49.0,155.6 50.0,155.5 51.0,155.3 52.0,155.1 53.0,154.9 54.0,154.6 55.0,154.3 56.0,154.0 57.0,153.7 58.0,153.3 59.0,152.9 60.0,152.5 61.0,152.1 62.0,151.6 63.0,151.1 64.0,150.6 65.0,150.1 66.0,149.5 67.0,148.9 68.0,148.3 69.0,147.7 70.0,147.1 71.0,146.4 72.0,145.8 73.0,145.1 74.0,144.4 75.0,143.6 76.0,142.9 77.0,142.1 78.0,141.3 79.0,140.4 80.0,139.6 81.0,138.7 82.0,137.8 83.0,136.9 84.0,135.9 85.0,134.9 86.0,133.9 87.0,132.8 88.0,131.6 89.0,130.5 90.0,129.2 91.0,128.0 92.0,126.6 93.0,125.2 94.0,123.7 95.0,122.2 96.0,120.6 97.0,118.9 98.0,117.2 99.0,115.4 100.0,113.5 101.0,111.5 102.0,109.4 103.0,107.3 104.0,105.2 105.0,102.9 106.0,100.7 107.0,98.4 108.0,96.0 109.0,93.7 110.0,91.3 111.0,89.0 112.0,86.7 113.0,84.4 114.0,82.2 115.0,80.1 116.0,78.1 117.0,76.1 118.0,74.4 119.0,72.7 120.0,71.3 121.0,70.0 122.0,68.9 123.0,68.0 124.0,67.3 125.0,66.8 126.0,66.5 127.0,66.4 128.0,66.6 129.0,67.0 130.0,67.5 131.0,68.3 132.0,69.3 133.0,70.4 134.0,71.8 135.0,73.2 136.0,74.8 137.0,76.5 138.0,78.3 139.0,80.3 140.0,82.2 141.0,84.2 142.0,86.3 143.0,88.4 144.0,90.5 145.0,92.5 146.0,94.6 147.0,96.6 148.0,98.6 149.0,100.5 150.0,102.4 151.0,104.3 152.0,106.0 153.0,107.7 154.0,109.4 155.0,111.0 156.0,112.5 157.0,113.9 158.0,115.3 159.0,116.6 160.0,117.9 161.0,119.2 162.0,120.3 163.0,121.5 164.0,122.6 165.0,123.6 166.0,124.7 167.0,125.7 168.0,126.7 169.0,127.6 170.0,128.5 171.0,129.4 172.0,130.3 173.0,131.2 174.0,132.1 175.0,132.9 176.0,133.8 177.0,134.6 178.0,135.5 179.0,136.3 180.0,137.1 181.0,137.9 182.0,138.7 183.0,139.4 184.0,140.2 185.0,141.0 186.0,141.7 187.0,142.5 188.0,143.2 189.0,143.9 190.0,144.6 191.0,145.3 192.0,145.9 193.0,146.6 194.0,147.2 195.0,147.8 196.0,148.4 197.0,149.0 198.0,149.6 199.0,150.1 200.0,150.7 201.0,151.2 202.0,151.6 203.0,152.1 204.0,152.5 205.0,152.9 206.0,153.3 207.0,153.7 208.0,154.0 209.0,154.3 210.0,154.6 211.0,154.8 212.0,155.0 213.0,155.2 214.0,155.4 215.0,155.5 216.0,155.6 217.0,155.7 218.0,155.7 219.0,155.7 220.0,155.7 221.0,155.6 222.0,155.6 223.0,155.4 224.0,155.3 225.0,155.1 226.0,154.8 227.0,154.6 228.0,154.2 229.0,153.9 230.0,153.5 231.0,153.1 232.0,152.6 233.0,152.1 234.0,151.5 235.0,150.9 236.0,150.3 237.0,149.6 238.0,148.9 239.0,148.1 240.0,147.2 241.0,146.4 242.0,145.4 243.0,144.4 244.0,143.4 245.0,142.3 246.0,141.1 247.0,139.9 248.0,138.6 249.0,137.3 250.0,135.8 251.0,134.4 252.0,132.8 253.0,131.2 254.0,129.6 255.0,127.9 256.0,126.1 257.0,124.2 258.0,122.3 259.0,120.3 260.0,118.3 261.0,116.1 262.0,114.0 263.0,111.8 264.0,109.5 265.0,107.1 266.0,104.8 267.0,102.3 268.0,99.9 269.0,97.3 270.0,94.8 271.0,92.2 272.0,89.7 273.0,87.1 274.0,84.4 275.0,81.8 276.0,79.2 277.0,76.6 278.0,74.0 279.0,71.5 280.0,69.0 281.0,66.5 282.0,64.1 283.0,61.7 284.0,59.4 285.0,57.2 286.0,55.1 287.0,53.0 288.0,51.1 289.0,49.3 290.0,47.5 291.0,46.0 292.0,44.5 293.0,43.1 294.0,41.9 295.0,40.9 296.0,40.0 297.0,39.2 298.0,38.6 299.0,38.2 300.0,37.9 301.0,37.7 302.0,37.7 303.0,37.9 304.0,38.2 305.0,38.7 306.0,39.3 307.0,40.1 308.0,41.0 309.0,42.1 310.0,43.3 311.0,44.6 312.0,46.0 313.0,47.6 314.0,49.2 315.0,51.0 316.0,52.8 317.0,54.7 318.0,56.8 319.0,58.8 320.0,61.0 321.0,63.2 322.0,65.4 323.0,67.7 324.0,70.0 325.0,72.3 326.0,74.7 327.0,77.0 328.0,79.4 329.0,81.7 330.0,84.1 331.0,86.4 332.0,88.7 333.0,91.0 334.0,93.3 335.0,95.5 336.0,97.8 337.0,99.9 338.0,102.0 339.0,104.1 340.0,106.2 341.0,108.2 342.0,110.1 343.0,112.0 344.0,113.9 345.0,115.7 346.0,117.4 347.0,119.1 348.0,120.8 349.0,122.4 350.0,123.9 351.0,125.4 352.0,126.9 353.0,128.3 354.0,129.7 355.0,131.0 356.0,132.3 357.0,133.5 358.0,134.7 359.0,135.9 360.0,137.0 361.0,138.1 362.0,139.1 363.0,140.1 364.0,141.1 365.0,142.0 366.0,142.9 367.0,143.8 368.0,144.6 369.0,145.4 370.0,146.2 371.0,146.9 372.0,147.6 373.0,148.3 374.0,149.0 375.0,149.6 376.0,150.2 377.0,150.8 378.0,151.3 379.0,151.8 380.0,152.3 381.0,152.7 382.0,153.1 383.0,153.5 384.0,153.9 385.0,154.2 386.0,154.5 387.0,154.8 388.0,155.1 389.0,155.3 390.0,155.5 391.0,155.6 392.0,155.7 393.0,155.8 394.0,155.9 395.0,156.0 396.0,156.0 397.0,156.0 398.0,155.9 399.0,155.8 400.0,155.7 401.0,155.6 402.0,155.5 403.0,155.3 404.0,155.1 405.0,154.8 406.0,154.6 407.0,154.3 408.0,154.0 409.0,153.6 410.0,153.2 411.0,152.9 412.0,152.4 413.0,152.0 414.0,151.5 415.0,151.0 416.0,150.5 417.0,150.0 418.0,149.5 419.0,148.9 420.0,148.3 421.0,147.7 422.0,147.1 423.0,146.4 424.0,145.8 425.0,145.1 426.0,144.4 427.0,143.7 428.0,143.0 429.0,142.3 430.0,141.6 431.0,140.8 432.0,140.1 433.0,139.3 434.0,138.5 435.0,137.8 436.0,137.0 437.0,136.2 438.0,135.4 439.0,134.6 440.0,133.9 441.0,133.1 442.0,132.3 443.0,131.5 444.0,130.7 445.0,130.0 446.0,129.2 447.0,128.4 448.0,127.7 449.0,126.9 450.0,126.2 451.0,125.4 452.0,124.7 453.0,124.0 454.0,123.3 455.0,122.7 456.0,122.0 457.0,121.3 458.0,120.7 459.0,120.1 460.0,119.5 461.0,118.9\"/><polyline fill=\"none\" stroke=\"var(--pr-rose)\" stroke-width=\"2\" points=\"40.0,168.8 41.0,168.7 42.0,168.5 43.0,168.3 44.0,168.1 45.0,167.9 46.0,167.7 47.0,167.4 48.0,167.1 49.0,166.7 50.0,166.4 51.0,166.0 52.0,165.6 53.0,165.1 54.0,164.7 55.0,164.2 56.0,163.7 57.0,163.2 58.0,162.6 59.0,162.1 60.0,161.5 61.0,160.9 62.0,160.3 63.0,159.6 64.0,159.0 65.0,158.3 66.0,157.6 67.0,156.9 68.0,156.2 69.0,155.5 70.0,154.7 71.0,154.0 72.0,153.2 73.0,152.4 74.0,151.6 75.0,150.8 76.0,150.0 77.0,149.1 78.0,148.3 79.0,147.4 80.0,146.5 81.0,145.6 82.0,144.7 83.0,143.7 84.0,142.8 85.0,141.8 86.0,140.7 87.0,139.7 88.0,138.6 89.0,137.4 90.0,136.2 91.0,135.0 92.0,133.7 93.0,132.4 94.0,131.0 95.0,129.5 96.0,128.0 97.0,126.4 98.0,124.8 99.0,123.1 100.0,121.3 101.0,119.4 102.0,117.5 103.0,115.5 104.0,113.5 105.0,111.4 106.0,109.3 107.0,107.2 108.0,105.0 109.0,102.8 110.0,100.6 111.0,98.5 112.0,96.3 113.0,94.3 114.0,92.3 115.0,90.3 116.0,88.5 117.0,86.8 118.0,85.2 119.0,83.8 120.0,82.5 121.0,81.5 122.0,80.6 123.0,79.9 124.0,79.4 125.0,79.1 126.0,79.1 127.0,79.2 128.0,79.6 129.0,80.2 130.0,81.0 131.0,82.0 132.0,83.2 133.0,84.5 134.0,86.1 135.0,87.7 136.0,89.5 137.0,91.5 138.0,93.5 139.0,95.6 140.0,97.8 141.0,100.0 142.0,102.2 143.0,104.5 144.0,106.8 145.0,109.0 146.0,111.3 147.0,113.5 148.0,115.6 149.0,117.7 150.0,119.8 151.0,121.7 152.0,123.7 153.0,125.5 154.0,127.3 155.0,129.0 156.0,130.6 157.0,132.2 158.0,133.7 159.0,135.1 160.0,136.5 161.0,137.8 162.0,139.1 163.0,140.3 164.0,141.5 165.0,142.6 166.0,143.7 167.0,144.7 168.0,145.7 169.0,146.7 170.0,147.7 171.0,148.6 172.0,149.5 173.0,150.4 174.0,151.2 175.0,152.1 176.0,152.9 177.0,153.7 178.0,154.5 179.0,155.2 180.0,156.0 181.0,156.7 182.0,157.4 183.0,158.1 184.0,158.8 185.0,159.5 186.0,160.1 187.0,160.7 188.0,161.3 189.0,161.9 190.0,162.5 191.0,163.1 192.0,163.6 193.0,164.1 194.0,164.6 195.0,165.0 196.0,165.5 197.0,165.9 198.0,166.3 199.0,166.6 200.0,167.0 201.0,167.3 202.0,167.6 203.0,167.9 204.0,168.1 205.0,168.3 206.0,168.5 207.0,168.6 208.0,168.8 209.0,168.9 210.0,168.9 211.0,169.0 212.0,169.0 213.0,169.0 214.0,168.9 215.0,168.8 216.0,168.7 217.0,168.6 218.0,168.5 219.0,168.3 220.0,168.0 221.0,167.8 222.0,167.5 223.0,167.2 224.0,166.9 225.0,166.5 226.0,166.1 227.0,165.7 228.0,165.3 229.0,164.8 230.0,164.3 231.0,163.8 232.0,163.2 233.0,162.6 234.0,162.0 235.0,161.4 236.0,160.7 237.0,160.0 238.0,159.3 239.0,158.5 240.0,157.7 241.0,156.9 242.0,156.0 243.0,155.2 244.0,154.2 245.0,153.3 246.0,152.3 247.0,151.3 248.0,150.2 249.0,149.2 250.0,148.0 251.0,146.9 252.0,145.7 253.0,144.4 254.0,143.1 255.0,141.8 256.0,140.4 257.0,139.0 258.0,137.6 259.0,136.1 260.0,134.5 261.0,132.9 262.0,131.3 263.0,129.6 264.0,127.8 265.0,126.0 266.0,124.2 267.0,122.3 268.0,120.4 269.0,118.4 270.0,116.4 271.0,114.3 272.0,112.2 273.0,110.0 274.0,107.9 275.0,105.6 276.0,103.4 277.0,101.1 278.0,98.8 279.0,96.5 280.0,94.2 281.0,91.8 282.0,89.5 283.0,87.2 284.0,84.8 285.0,82.5 286.0,80.2 287.0,78.0 288.0,75.8 289.0,73.6 290.0,71.5 291.0,69.5 292.0,67.5 293.0,65.6 294.0,63.8 295.0,62.1 296.0,60.4 297.0,58.9 298.0,57.5 299.0,56.2 300.0,55.1 301.0,54.1 302.0,53.2 303.0,52.4 304.0,51.8 305.0,51.4 306.0,51.1 307.0,50.9 308.0,50.9 309.0,51.1 310.0,51.4 311.0,51.9 312.0,52.6 313.0,53.3 314.0,54.3 315.0,55.4 316.0,56.6 317.0,58.0 318.0,59.4 319.0,61.1 320.0,62.8 321.0,64.7 322.0,66.6 323.0,68.7 324.0,70.8 325.0,73.1 326.0,75.4 327.0,77.8 328.0,80.2 329.0,82.7 330.0,85.2 331.0,87.8 332.0,90.4 333.0,93.0 334.0,95.6 335.0,98.2 336.0,100.9 337.0,103.5 338.0,106.1 339.0,108.6 340.0,111.2 341.0,113.7 342.0,116.2 343.0,118.6 344.0,121.0 345.0,123.3 346.0,125.6 347.0,127.8 348.0,130.0 349.0,132.1 350.0,134.1 351.0,136.1 352.0,138.0 353.0,139.9 354.0,141.7 355.0,143.4 356.0,145.0 357.0,146.6 358.0,148.1 359.0,149.6 360.0,151.0 361.0,152.3 362.0,153.6 363.0,154.8 364.0,155.9 365.0,157.0 366.0,158.0 367.0,159.0 368.0,159.9 369.0,160.8 370.0,161.6 371.0,162.4 372.0,163.1 373.0,163.7 374.0,164.4 375.0,164.9 376.0,165.5 377.0,166.0 378.0,166.4 379.0,166.8 380.0,167.2 381.0,167.5 382.0,167.8 383.0,168.0 384.0,168.2 385.0,168.4 386.0,168.5 387.0,168.6 388.0,168.7 389.0,168.7 390.0,168.7 391.0,168.7 392.0,168.6 393.0,168.5 394.0,168.4 395.0,168.2 396.0,168.0 397.0,167.8 398.0,167.5 399.0,167.3 400.0,167.0 401.0,166.6 402.0,166.3 403.0,165.9 404.0,165.5 405.0,165.0 406.0,164.6 407.0,164.1 408.0,163.6 409.0,163.1 410.0,162.5 411.0,162.0 412.0,161.4 413.0,160.8 414.0,160.2 415.0,159.5 416.0,158.9 417.0,158.2 418.0,157.5 419.0,156.8 420.0,156.1 421.0,155.4 422.0,154.7 423.0,153.9 424.0,153.2 425.0,152.4 426.0,151.7 427.0,150.9 428.0,150.1 429.0,149.3 430.0,148.6 431.0,147.8 432.0,147.0 433.0,146.2 434.0,145.4 435.0,144.6 436.0,143.9 437.0,143.1 438.0,142.3 439.0,141.5 440.0,140.8 441.0,140.0 442.0,139.3 443.0,138.6 444.0,137.8 445.0,137.1 446.0,136.4 447.0,135.8 448.0,135.1 449.0,134.4 450.0,133.8 451.0,133.2 452.0,132.6 453.0,132.0 454.0,131.4 455.0,130.9 456.0,130.4 457.0,129.9 458.0,129.4 459.0,128.9 460.0,128.5 461.0,128.1\"/><rect x=\"93\" y=\"25\" width=\"48\" height=\"160\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"278\" y=\"25\" width=\"48\" height=\"160\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"374\" y=\"25\" width=\"48\" height=\"160\" fill=\"currentColor\" opacity=\".16\"/>",
    "<rect x=\"130\" y=\"25\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Original images</text><rect x=\"130\" y=\"88\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Augmented images</text><rect x=\"130\" y=\"151\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"177\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Compare F1 scores</text><path d=\"M250 67v21m0 42v21\" stroke=\"currentColor\"/>",
    "<path d=\"M40 30H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 80H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 130H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 180H462\" stroke=\"var(--pr-line)\"/><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" points=\"40.0,155.8 41.0,155.9 42.0,155.9 43.0,156.0 44.0,156.0 45.0,156.0 46.0,155.9 47.0,155.9 48.0,155.8 49.0,155.6 50.0,155.5 51.0,155.3 52.0,155.1 53.0,154.9 54.0,154.6 55.0,154.3 56.0,154.0 57.0,153.7 58.0,153.3 59.0,152.9 60.0,152.5 61.0,152.1 62.0,151.6 63.0,151.1 64.0,150.6 65.0,150.1 66.0,149.5 67.0,148.9 68.0,148.3 69.0,147.7 70.0,147.1 71.0,146.4 72.0,145.8 73.0,145.1 74.0,144.4 75.0,143.6 76.0,142.9 77.0,142.1 78.0,141.3 79.0,140.4 80.0,139.6 81.0,138.7 82.0,137.8 83.0,136.9 84.0,135.9 85.0,134.9 86.0,133.9 87.0,132.8 88.0,131.6 89.0,130.5 90.0,129.2 91.0,128.0 92.0,126.6 93.0,125.2 94.0,123.7 95.0,122.2 96.0,120.6 97.0,118.9 98.0,117.2 99.0,115.4 100.0,113.5 101.0,111.5 102.0,109.4 103.0,107.3 104.0,105.2 105.0,102.9 106.0,100.7 107.0,98.4 108.0,96.0 109.0,93.7 110.0,91.3 111.0,89.0 112.0,86.7 113.0,84.4 114.0,82.2 115.0,80.1 116.0,78.1 117.0,76.1 118.0,74.4 119.0,72.7 120.0,71.3 121.0,70.0 122.0,68.9 123.0,68.0 124.0,67.3 125.0,66.8 126.0,66.5 127.0,66.4 128.0,66.6 129.0,67.0 130.0,67.5 131.0,68.3 132.0,69.3 133.0,70.4 134.0,71.8 135.0,73.2 136.0,74.8 137.0,76.5 138.0,78.3 139.0,80.3 140.0,82.2 141.0,84.2 142.0,86.3 143.0,88.4 144.0,90.5 145.0,92.5 146.0,94.6 147.0,96.6 148.0,98.6 149.0,100.5 150.0,102.4 151.0,104.3 152.0,106.0 153.0,107.7 154.0,109.4 155.0,111.0 156.0,112.5 157.0,113.9 158.0,115.3 159.0,116.6 160.0,117.9 161.0,119.2 162.0,120.3 163.0,121.5 164.0,122.6 165.0,123.6 166.0,124.7 167.0,125.7 168.0,126.7 169.0,127.6 170.0,128.5 171.0,129.4 172.0,130.3 173.0,131.2 174.0,132.1 175.0,132.9 176.0,133.8 177.0,134.6 178.0,135.5 179.0,136.3 180.0,137.1 181.0,137.9 182.0,138.7 183.0,139.4 184.0,140.2 185.0,141.0 186.0,141.7 187.0,142.5 188.0,143.2 189.0,143.9 190.0,144.6 191.0,145.3 192.0,145.9 193.0,146.6 194.0,147.2 195.0,147.8 196.0,148.4 197.0,149.0 198.0,149.6 199.0,150.1 200.0,150.7 201.0,151.2 202.0,151.6 203.0,152.1 204.0,152.5 205.0,152.9 206.0,153.3 207.0,153.7 208.0,154.0 209.0,154.3 210.0,154.6 211.0,154.8 212.0,155.0 213.0,155.2 214.0,155.4 215.0,155.5 216.0,155.6 217.0,155.7 218.0,155.7 219.0,155.7 220.0,155.7 221.0,155.6 222.0,155.6 223.0,155.4 224.0,155.3 225.0,155.1 226.0,154.8 227.0,154.6 228.0,154.2 229.0,153.9 230.0,153.5 231.0,153.1 232.0,152.6 233.0,152.1 234.0,151.5 235.0,150.9 236.0,150.3 237.0,149.6 238.0,148.9 239.0,148.1 240.0,147.2 241.0,146.4 242.0,145.4 243.0,144.4 244.0,143.4 245.0,142.3 246.0,141.1 247.0,139.9 248.0,138.6 249.0,137.3 250.0,135.8 251.0,134.4 252.0,132.8 253.0,131.2 254.0,129.6 255.0,127.9 256.0,126.1 257.0,124.2 258.0,122.3 259.0,120.3 260.0,118.3 261.0,116.1 262.0,114.0 263.0,111.8 264.0,109.5 265.0,107.1 266.0,104.8 267.0,102.3 268.0,99.9 269.0,97.3 270.0,94.8 271.0,92.2 272.0,89.7 273.0,87.1 274.0,84.4 275.0,81.8 276.0,79.2 277.0,76.6 278.0,74.0 279.0,71.5 280.0,69.0 281.0,66.5 282.0,64.1 283.0,61.7 284.0,59.4 285.0,57.2 286.0,55.1 287.0,53.0 288.0,51.1 289.0,49.3 290.0,47.5 291.0,46.0 292.0,44.5 293.0,43.1 294.0,41.9 295.0,40.9 296.0,40.0 297.0,39.2 298.0,38.6 299.0,38.2 300.0,37.9 301.0,37.7 302.0,37.7 303.0,37.9 304.0,38.2 305.0,38.7 306.0,39.3 307.0,40.1 308.0,41.0 309.0,42.1 310.0,43.3 311.0,44.6 312.0,46.0 313.0,47.6 314.0,49.2 315.0,51.0 316.0,52.8 317.0,54.7 318.0,56.8 319.0,58.8 320.0,61.0 321.0,63.2 322.0,65.4 323.0,67.7 324.0,70.0 325.0,72.3 326.0,74.7 327.0,77.0 328.0,79.4 329.0,81.7 330.0,84.1 331.0,86.4 332.0,88.7 333.0,91.0 334.0,93.3 335.0,95.5 336.0,97.8 337.0,99.9 338.0,102.0 339.0,104.1 340.0,106.2 341.0,108.2 342.0,110.1 343.0,112.0 344.0,113.9 345.0,115.7 346.0,117.4 347.0,119.1 348.0,120.8 349.0,122.4 350.0,123.9 351.0,125.4 352.0,126.9 353.0,128.3 354.0,129.7 355.0,131.0 356.0,132.3 357.0,133.5 358.0,134.7 359.0,135.9 360.0,137.0 361.0,138.1 362.0,139.1 363.0,140.1 364.0,141.1 365.0,142.0 366.0,142.9 367.0,143.8 368.0,144.6 369.0,145.4 370.0,146.2 371.0,146.9 372.0,147.6 373.0,148.3 374.0,149.0 375.0,149.6 376.0,150.2 377.0,150.8 378.0,151.3 379.0,151.8 380.0,152.3 381.0,152.7 382.0,153.1 383.0,153.5 384.0,153.9 385.0,154.2 386.0,154.5 387.0,154.8 388.0,155.1 389.0,155.3 390.0,155.5 391.0,155.6 392.0,155.7 393.0,155.8 394.0,155.9 395.0,156.0 396.0,156.0 397.0,156.0 398.0,155.9 399.0,155.8 400.0,155.7 401.0,155.6 402.0,155.5 403.0,155.3 404.0,155.1 405.0,154.8 406.0,154.6 407.0,154.3 408.0,154.0 409.0,153.6 410.0,153.2 411.0,152.9 412.0,152.4 413.0,152.0 414.0,151.5 415.0,151.0 416.0,150.5 417.0,150.0 418.0,149.5 419.0,148.9 420.0,148.3 421.0,147.7 422.0,147.1 423.0,146.4 424.0,145.8 425.0,145.1 426.0,144.4 427.0,143.7 428.0,143.0 429.0,142.3 430.0,141.6 431.0,140.8 432.0,140.1 433.0,139.3 434.0,138.5 435.0,137.8 436.0,137.0 437.0,136.2 438.0,135.4 439.0,134.6 440.0,133.9 441.0,133.1 442.0,132.3 443.0,131.5 444.0,130.7 445.0,130.0 446.0,129.2 447.0,128.4 448.0,127.7 449.0,126.9 450.0,126.2 451.0,125.4 452.0,124.7 453.0,124.0 454.0,123.3 455.0,122.7 456.0,122.0 457.0,121.3 458.0,120.7 459.0,120.1 460.0,119.5 461.0,118.9\"/><polyline fill=\"none\" stroke=\"var(--pr-rose)\" stroke-width=\"2\" points=\"40.0,168.8 41.0,168.7 42.0,168.5 43.0,168.3 44.0,168.1 45.0,167.9 46.0,167.7 47.0,167.4 48.0,167.1 49.0,166.7 50.0,166.4 51.0,166.0 52.0,165.6 53.0,165.1 54.0,164.7 55.0,164.2 56.0,163.7 57.0,163.2 58.0,162.6 59.0,162.1 60.0,161.5 61.0,160.9 62.0,160.3 63.0,159.6 64.0,159.0 65.0,158.3 66.0,157.6 67.0,156.9 68.0,156.2 69.0,155.5 70.0,154.7 71.0,154.0 72.0,153.2 73.0,152.4 74.0,151.6 75.0,150.8 76.0,150.0 77.0,149.1 78.0,148.3 79.0,147.4 80.0,146.5 81.0,145.6 82.0,144.7 83.0,143.7 84.0,142.8 85.0,141.8 86.0,140.7 87.0,139.7 88.0,138.6 89.0,137.4 90.0,136.2 91.0,135.0 92.0,133.7 93.0,132.4 94.0,131.0 95.0,129.5 96.0,128.0 97.0,126.4 98.0,124.8 99.0,123.1 100.0,121.3 101.0,119.4 102.0,117.5 103.0,115.5 104.0,113.5 105.0,111.4 106.0,109.3 107.0,107.2 108.0,105.0 109.0,102.8 110.0,100.6 111.0,98.5 112.0,96.3 113.0,94.3 114.0,92.3 115.0,90.3 116.0,88.5 117.0,86.8 118.0,85.2 119.0,83.8 120.0,82.5 121.0,81.5 122.0,80.6 123.0,79.9 124.0,79.4 125.0,79.1 126.0,79.1 127.0,79.2 128.0,79.6 129.0,80.2 130.0,81.0 131.0,82.0 132.0,83.2 133.0,84.5 134.0,86.1 135.0,87.7 136.0,89.5 137.0,91.5 138.0,93.5 139.0,95.6 140.0,97.8 141.0,100.0 142.0,102.2 143.0,104.5 144.0,106.8 145.0,109.0 146.0,111.3 147.0,113.5 148.0,115.6 149.0,117.7 150.0,119.8 151.0,121.7 152.0,123.7 153.0,125.5 154.0,127.3 155.0,129.0 156.0,130.6 157.0,132.2 158.0,133.7 159.0,135.1 160.0,136.5 161.0,137.8 162.0,139.1 163.0,140.3 164.0,141.5 165.0,142.6 166.0,143.7 167.0,144.7 168.0,145.7 169.0,146.7 170.0,147.7 171.0,148.6 172.0,149.5 173.0,150.4 174.0,151.2 175.0,152.1 176.0,152.9 177.0,153.7 178.0,154.5 179.0,155.2 180.0,156.0 181.0,156.7 182.0,157.4 183.0,158.1 184.0,158.8 185.0,159.5 186.0,160.1 187.0,160.7 188.0,161.3 189.0,161.9 190.0,162.5 191.0,163.1 192.0,163.6 193.0,164.1 194.0,164.6 195.0,165.0 196.0,165.5 197.0,165.9 198.0,166.3 199.0,166.6 200.0,167.0 201.0,167.3 202.0,167.6 203.0,167.9 204.0,168.1 205.0,168.3 206.0,168.5 207.0,168.6 208.0,168.8 209.0,168.9 210.0,168.9 211.0,169.0 212.0,169.0 213.0,169.0 214.0,168.9 215.0,168.8 216.0,168.7 217.0,168.6 218.0,168.5 219.0,168.3 220.0,168.0 221.0,167.8 222.0,167.5 223.0,167.2 224.0,166.9 225.0,166.5 226.0,166.1 227.0,165.7 228.0,165.3 229.0,164.8 230.0,164.3 231.0,163.8 232.0,163.2 233.0,162.6 234.0,162.0 235.0,161.4 236.0,160.7 237.0,160.0 238.0,159.3 239.0,158.5 240.0,157.7 241.0,156.9 242.0,156.0 243.0,155.2 244.0,154.2 245.0,153.3 246.0,152.3 247.0,151.3 248.0,150.2 249.0,149.2 250.0,148.0 251.0,146.9 252.0,145.7 253.0,144.4 254.0,143.1 255.0,141.8 256.0,140.4 257.0,139.0 258.0,137.6 259.0,136.1 260.0,134.5 261.0,132.9 262.0,131.3 263.0,129.6 264.0,127.8 265.0,126.0 266.0,124.2 267.0,122.3 268.0,120.4 269.0,118.4 270.0,116.4 271.0,114.3 272.0,112.2 273.0,110.0 274.0,107.9 275.0,105.6 276.0,103.4 277.0,101.1 278.0,98.8 279.0,96.5 280.0,94.2 281.0,91.8 282.0,89.5 283.0,87.2 284.0,84.8 285.0,82.5 286.0,80.2 287.0,78.0 288.0,75.8 289.0,73.6 290.0,71.5 291.0,69.5 292.0,67.5 293.0,65.6 294.0,63.8 295.0,62.1 296.0,60.4 297.0,58.9 298.0,57.5 299.0,56.2 300.0,55.1 301.0,54.1 302.0,53.2 303.0,52.4 304.0,51.8 305.0,51.4 306.0,51.1 307.0,50.9 308.0,50.9 309.0,51.1 310.0,51.4 311.0,51.9 312.0,52.6 313.0,53.3 314.0,54.3 315.0,55.4 316.0,56.6 317.0,58.0 318.0,59.4 319.0,61.1 320.0,62.8 321.0,64.7 322.0,66.6 323.0,68.7 324.0,70.8 325.0,73.1 326.0,75.4 327.0,77.8 328.0,80.2 329.0,82.7 330.0,85.2 331.0,87.8 332.0,90.4 333.0,93.0 334.0,95.6 335.0,98.2 336.0,100.9 337.0,103.5 338.0,106.1 339.0,108.6 340.0,111.2 341.0,113.7 342.0,116.2 343.0,118.6 344.0,121.0 345.0,123.3 346.0,125.6 347.0,127.8 348.0,130.0 349.0,132.1 350.0,134.1 351.0,136.1 352.0,138.0 353.0,139.9 354.0,141.7 355.0,143.4 356.0,145.0 357.0,146.6 358.0,148.1 359.0,149.6 360.0,151.0 361.0,152.3 362.0,153.6 363.0,154.8 364.0,155.9 365.0,157.0 366.0,158.0 367.0,159.0 368.0,159.9 369.0,160.8 370.0,161.6 371.0,162.4 372.0,163.1 373.0,163.7 374.0,164.4 375.0,164.9 376.0,165.5 377.0,166.0 378.0,166.4 379.0,166.8 380.0,167.2 381.0,167.5 382.0,167.8 383.0,168.0 384.0,168.2 385.0,168.4 386.0,168.5 387.0,168.6 388.0,168.7 389.0,168.7 390.0,168.7 391.0,168.7 392.0,168.6 393.0,168.5 394.0,168.4 395.0,168.2 396.0,168.0 397.0,167.8 398.0,167.5 399.0,167.3 400.0,167.0 401.0,166.6 402.0,166.3 403.0,165.9 404.0,165.5 405.0,165.0 406.0,164.6 407.0,164.1 408.0,163.6 409.0,163.1 410.0,162.5 411.0,162.0 412.0,161.4 413.0,160.8 414.0,160.2 415.0,159.5 416.0,158.9 417.0,158.2 418.0,157.5 419.0,156.8 420.0,156.1 421.0,155.4 422.0,154.7 423.0,153.9 424.0,153.2 425.0,152.4 426.0,151.7 427.0,150.9 428.0,150.1 429.0,149.3 430.0,148.6 431.0,147.8 432.0,147.0 433.0,146.2 434.0,145.4 435.0,144.6 436.0,143.9 437.0,143.1 438.0,142.3 439.0,141.5 440.0,140.8 441.0,140.0 442.0,139.3 443.0,138.6 444.0,137.8 445.0,137.1 446.0,136.4 447.0,135.8 448.0,135.1 449.0,134.4 450.0,133.8 451.0,133.2 452.0,132.6 453.0,132.0 454.0,131.4 455.0,130.9 456.0,130.4 457.0,129.9 458.0,129.4 459.0,128.9 460.0,128.5 461.0,128.1\"/>",
    "<path d=\"M40 30H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 80H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 130H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 180H462\" stroke=\"var(--pr-line)\"/><ellipse cx=\"130\" cy=\"95\" rx=\"70\" ry=\"43\" stroke=\"currentColor\" fill=\"none\"/><circle cx=\"130.0\" cy=\"95.0\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"132.86100134834686\" cy=\"96.08060461173628\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"136.18322250241462\" cy=\"93.33541265381143\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"131.43942408221065\" cy=\"89.06004502039733\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"119.70748606381218\" cy=\"89.7708510330911\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"113.69828733072664\" cy=\"97.83662185463226\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"124.29992383674191\" cy=\"106.52204343980439\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"145.63628104950718\" cy=\"105.55463156080626\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"156.91054430815598\" cy=\"92.67199945906218\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"142.61082564839776\" cy=\"78.59965528607582\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"111.50328222976142\" cy=\"78.21856941847095\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"92.6003662750037\" cy=\"95.09736535573711\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"108.10782494558225\" cy=\"115.2524950095798\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"148.5713830277375\" cy=\"118.5936163177051\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"177.15291013107583\" cy=\"98.82864210981934\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"163.16467984801295\" cy=\"72.20936261423536\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"114.33805957342045\" cy=\"64.35489662965169\" r=\"3\" fill=\"var(--pr-rose)\"/><ellipse cx=\"255\" cy=\"135\" rx=\"70\" ry=\"43\" stroke=\"currentColor\" fill=\"none\"/><circle cx=\"255.0\" cy=\"135.0\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"257.86100134834686\" cy=\"136.08060461173628\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"261.18322250241465\" cy=\"133.33541265381143\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"256.4394240822106\" cy=\"129.06004502039733\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"244.70748606381218\" cy=\"129.7708510330911\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"238.69828733072666\" cy=\"137.83662185463226\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"249.29992383674193\" cy=\"146.5220434398044\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"270.6362810495072\" cy=\"145.55463156080626\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"281.910544308156\" cy=\"132.6719994590622\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"267.61082564839774\" cy=\"118.59965528607582\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"236.50328222976142\" cy=\"118.21856941847095\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"217.6003662750037\" cy=\"135.0973653557371\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"233.10782494558225\" cy=\"155.2524950095798\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"273.5713830277375\" cy=\"158.5936163177051\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"302.1529101310758\" cy=\"138.82864210981933\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"288.16467984801295\" cy=\"112.20936261423536\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"239.33805957342045\" cy=\"104.35489662965169\" r=\"3\" fill=\"var(--pr-rose)\"/><ellipse cx=\"370\" cy=\"68\" rx=\"70\" ry=\"43\" stroke=\"currentColor\" fill=\"none\"/><circle cx=\"370.0\" cy=\"68.0\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"372.86100134834686\" cy=\"69.08060461173628\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"376.18322250241465\" cy=\"66.33541265381143\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"371.4394240822106\" cy=\"62.060045020397325\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"359.70748606381215\" cy=\"62.770851033091105\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"353.69828733072666\" cy=\"70.83662185463226\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"364.2999238367419\" cy=\"79.52204343980439\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"385.6362810495072\" cy=\"78.55463156080626\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"396.910544308156\" cy=\"65.67199945906218\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"382.61082564839774\" cy=\"51.599655286075816\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"351.50328222976145\" cy=\"51.21856941847095\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"332.6003662750037\" cy=\"68.09736535573711\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"348.10782494558225\" cy=\"88.2524950095798\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"388.5713830277375\" cy=\"91.5936163177051\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"417.1529101310758\" cy=\"71.82864210981934\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"403.16467984801295\" cy=\"45.20936261423536\" r=\"3\" fill=\"var(--pr-rose)\"/><circle cx=\"354.3380595734204\" cy=\"37.35489662965169\" r=\"3\" fill=\"var(--pr-rose)\"/>",
    "<path d=\"M40 30H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 80H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 130H462\" stroke=\"var(--pr-line)\"/><path d=\"M40 180H462\" stroke=\"var(--pr-line)\"/><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" points=\"45.0,174.0 49.0,173.3 53.0,172.7 57.0,172.0 61.0,171.3 65.0,170.6 69.0,169.8 73.0,169.1 77.0,168.4 81.0,167.6 85.0,166.8 89.0,166.0 93.0,165.2 97.0,164.4 101.0,163.5 105.0,162.7 109.0,161.8 113.0,160.9 117.0,160.0 121.0,159.1 125.0,158.2 129.0,157.3 133.0,156.3 137.0,155.3 141.0,154.4 145.0,153.4 149.0,152.4 153.0,151.3 157.0,150.3 161.0,149.3 165.0,148.2 169.0,147.1 173.0,146.0 177.0,144.9 181.0,143.8 185.0,142.7 189.0,141.5 193.0,140.4 197.0,139.2 201.0,138.0 205.0,136.8 209.0,135.6 213.0,134.4 217.0,133.1 221.0,131.8 225.0,130.6 229.0,129.3 233.0,128.0 237.0,126.7 241.0,125.3 245.0,124.0 249.0,122.6 253.0,121.3 257.0,119.9 261.0,118.5 265.0,117.1 269.0,115.6 273.0,114.2 277.0,112.8 281.0,111.3 285.0,109.8 289.0,108.3 293.0,106.8 297.0,105.3 301.0,103.7 305.0,102.2 309.0,100.6 313.0,99.0 317.0,97.4 321.0,95.8 325.0,94.2 329.0,92.6 333.0,90.9 337.0,89.2 341.0,87.6 345.0,85.9 349.0,84.2 353.0,82.4 357.0,80.7 361.0,79.0 365.0,77.2 369.0,75.4 373.0,73.6 377.0,71.8 381.0,70.0 385.0,68.2 389.0,66.3 393.0,64.5 397.0,62.6 401.0,60.7 405.0,58.8 409.0,56.9 413.0,55.0 417.0,53.0 421.0,51.0 425.0,49.1 429.0,47.1 433.0,45.1 437.0,43.1 441.0,41.0 445.0,39.0\"/><circle cx=\"45\" cy=\"174.0\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"65\" cy=\"162.90360580269487\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"85\" cy=\"162.44783111288504\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"105\" cy=\"167.87730272125694\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"125\" cy=\"165.503562005821\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"145\" cy=\"152.31618599921782\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"165\" cy=\"140.2957470072571\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"185\" cy=\"139.2495386440308\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"205\" cy=\"142.7609052838348\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"225\" cy=\"137.38222819627293\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"245\" cy=\"121.90100117036857\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"265\" cy=\"109.07695861313104\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"285\" cy=\"107.36151503118226\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"305\" cy=\"108.78962943592083\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"325\" cy=\"100.39112545246311\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"345\" cy=\"82.77274691672456\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"365\" cy=\"69.24889076861298\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"385\" cy=\"66.76639504041131\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"405\" cy=\"65.95197330880445\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"425\" cy=\"54.54109371788896\" r=\"4\" fill=\"var(--pr-rose)\"/><circle cx=\"445\" cy=\"34.94907487112193\" r=\"4\" fill=\"var(--pr-rose)\"/>",
    "<rect x=\"130\" y=\"25\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Factor settings</text><rect x=\"130\" y=\"88\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Experimental runs</text><rect x=\"130\" y=\"151\" width=\"240\" height=\"42\" rx=\"8\" stroke=\"currentColor\" fill=\"none\"/><text x=\"250\" y=\"177\" text-anchor=\"middle\" font-size=\"16\" fill=\"var(--pr-ink)\">Measured response</text><path d=\"M250 67v21m0 42v21\" stroke=\"currentColor\"/>"
];
    projects.forEach((item, index) => {
      item.style.setProperty('--arrow-delay', (-0.23 * (index + 1)) + 's');
      const svg = item.querySelector('svg[data-chart]');
      if (!svg) return;
      const drawing = drawings[Number(svg.dataset.chart)-1];
      if (drawing) {
        svg.setAttribute('viewBox','0 0 500 220');
        svg.innerHTML = drawing;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPortfolio, {once:true});
  } else startPortfolio();
})();

// TECHNICAL SKILLS — SCIENTIFIC ORBITS
;(() => {
function initSkillsOrbit(){
 const root=document.getElementById('skills');
 if(!root)return;
 const orbit=root.querySelector('.skills-orbit');
 if(!orbit) return console.warn('Skills : élément .skills-orbit introuvable');
 if(orbit.dataset.skillsReady) return;
 orbit.dataset.skillsReady='true';
 let layout=root.querySelector('#skills-layout, .skills-layout');
 if(!layout){
   layout=document.createElement('div');
   orbit.before(layout);
 }
 layout.id='skills-layout';
 layout.classList.add('skills-layout');
 if(orbit.parentElement!==layout)layout.appendChild(orbit);
 const center=orbit.querySelector('#skills-center, .skills-center')||document.createElement('div');
 center.id='skills-center';
 center.classList.add('skills-center');
 if(!center.parentElement)orbit.appendChild(center);
 const story=root.querySelector('#skills-story, .skills-story')||document.createElement('div');
 story.id='skills-story';
 story.classList.add('skills-story');
 story.setAttribute('aria-live','polite');
 if(story.parentElement!==layout)layout.appendChild(story);
 const style=document.createElement('style');
 style.textContent=`
 #skills #skills-layout {display:grid;grid-template-columns:minmax(0,1fr);align-items:center;width:100%}
 #skills #skills-layout .skills-orbit {grid-area:1/1;position:relative;left:0;margin:auto;width:min(650px,100%);transition:left .7s ease,width .7s ease}
 #skills #skills-layout #skills-story {grid-area:1/1;justify-self:end;box-sizing:border-box;width:46%;visibility:hidden;opacity:0;pointer-events:none;transform:translateX(16px);min-height:0;transition:opacity .25s,transform .35s}
 #skills #skills-layout.is-open .skills-orbit {left:-26%;width:48%}
 #skills #skills-layout.is-open #skills-story {display:block;visibility:visible;opacity:1;pointer-events:auto;transform:none;max-height:none;transition-delay:.28s}
 @media(min-width:951px){
 #skills #skills-layout #skills-story {text-align:left;padding:20px 0 20px 28px;margin:0;border-left:1px solid var(--sk-line,#8885)}
 #skills #skills-layout #skills-story .skills-chips {justify-content:flex-start}
 }
 @media(max-width:950px){
 #skills #skills-layout {display:flex;flex-direction:column;min-height:0}
 #skills #skills-layout.is-open .skills-orbit {left:0;width:min(650px,100%)}
 #skills #skills-layout #skills-story {width:100%;display:none}
 #skills #skills-layout.is-open #skills-story {display:block;padding:20px 0}
 }
 @media(prefers-reduced-motion:reduce){
 #skills #skills-layout .skills-orbit,#skills #skills-layout #skills-story {transition:none!important}
 }`;
 document.head.appendChild(style);
 orbit.querySelectorAll('button').forEach(b=>b.remove());
const skills=[
['Chemometrics',['PCA','PLS','iPLS','MFA','Data fusion'],'I use multivariate analysis to explore spectral and sensory data, identify patterns and build predictive models.','In my soil study, I compared wavelength intervals to predict total nitrogen.','M3 3v18h18M5 15l5-7 4 4 6-8M6 6h.1M15 17h.1'],
['Analytical techniques',['NIR','FTIR','Raman','UV–Vis','NMR','XRD'],'I work with NIR spectra and have studied the principles of spectroscopy and X-ray diffraction. I am also familiar with chromatography and mass spectrometry.','I compared five preprocessing methods for maize spectra, including smoothing and first derivatives.','M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10'],
['Statistics & quality',['Design of experiments','Response surfaces','Control charts','Method validation'],'I use statistical methods to assess calibration models, monitor measurements and study the effect of experimental conditions.','At Société Régionale Multiservices, I used R to monitor pH, conductivity and turbidity.','M3 5h18M3 19h18M3 13l4-4 5 6 4-5 5 2'],
['Programming & modelling',['Python','R','MATLAB','Excel / VBA','JMP','Minitab','CNNs'],'I use Python and R for data analysis and predictive modelling, and Excel with VBA to automate reporting. I also work in Jupyter Notebook and Google Colab.','At OCP Group, I automated experimental data processing and reporting in Excel and VBA.','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'],
['Spectral preprocessing',['NIR spectra','Smoothing','First derivatives'],'I compare preprocessing methods to see how they affect spectral features before building a prediction model.','In my maize moisture project, I compared smoothing and first derivatives on near-infrared spectra.','M2 18h20M2 14C6 14 5 5 8 5S10 15 13 15S16 8 18 8S20 14 22 14'],
['Scientific communication',['Technical reports','Data visualisation','Presentations'],'I translate experimental findings into figures, technical reports and presentations.','I documented trends in water quality indicators and potential measurement drift in a technical report.','M5 2h10l4 4v16H5zM14 2v6h5M8 12h8M8 16h6']];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+skills[i][4]+'"/></svg>';
const names=['Chemometrics','Analysis','Statistics','Coding','Spectra','Writing'];
 let current=-1;
 const buttons=names.map((name,i)=>{
   const button=document.createElement('button');
   button.type='button';
   button.textContent=name;
   button.className='skill-orbit-button';
   const angle=i*Math.PI/3;
   button.style.left=(50+36*Math.sin(angle))+'%';
   button.style.top=(50-37*Math.cos(angle))+'%';
   button.setAttribute('aria-controls','skills-story');
   button.addEventListener('click',()=>selectSkill(current===i?-1:i));
   orbit.appendChild(button);
   return button;
 });
 function selectSkill(index){
   const open=index>=0;
   const changing=current>=0 && open;
   current=index;
   buttons.forEach((button,i)=>{
     button.classList.toggle('active',i===index);
     button.setAttribute('aria-pressed',String(i===index));
     button.setAttribute('aria-expanded',String(i===index));
   });
   story.classList.remove('refresh');
   story.setAttribute('aria-hidden',String(!open));
   if(!open){
     layout.classList.remove('is-open');
     center.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1.6" fill="currentColor"/>'+[0,60,120].map(a=>'<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate('+a+' 12 12)"/>').join('')+'</svg><small>EXPLORE</small>';
     return;
   }
   const [title,tools,description,example]=skills[index];
   center.innerHTML=icon(index)+'<small>0'+(index+1)+' / 06</small>';
   story.hidden=false;
   story.innerHTML='<h3>'+title+'</h3><div class="skills-chips">'+tools.map(t=>'<span>'+t+'</span>').join('')+'</div><p class="skills-description">'+description+'</p><p class="skills-example">'+example+'</p>';
   layout.classList.add("is-open");
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
     if(changing){void story.offsetWidth; story.classList.add('refresh');}
     center.animate?.([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1)'}],350);
   }
 }
 root.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&current>=0){
     const button=buttons[current];
     selectSkill(-1);
     button.focus();
   }
 });
 selectSkill(-1);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initSkillsOrbit,{once:true});
else initSkillsOrbit();
})();


// ============================================
// CONTACT — GET IN TOUCH
// ============================================

;(() => {

  function initContactSection() {

    const contact = document.getElementById("contact");

    if (!contact) return;

    // ========================================
    // DOWNLOAD CV
    // ========================================

    const contactCV = document.getElementById(
      "contact-download-cv"
    );

    const existingCV = document.querySelector(
      '#home a[download][href], #about a[download][href]'
    );

    if (contactCV && existingCV) {

      contactCV.href = existingCV.href;

      contactCV.download =
        existingCV.getAttribute("download") ||
        "Hiba-Es-Sbai-CV.pdf";

    } else if (contactCV) {

      contactCV.style.display = "none";

      console.warn(
        "Contact: existing CV link not found."
      );

    }

    // ========================================
    // CONTACT ENTRANCE ANIMATION
    // ========================================

    const content = contact.querySelector(
      ".contact-content"
    );

    const links = contact.querySelectorAll(
      ".contact-row"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window) ||
      typeof contact.animate !== "function"
    ) {
      return;
    }

    const observer = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          // Left side animation

          if (content) {

            content.animate(

              [
                {
                  opacity: 0,
                  transform: "translateY(25px)"
                },

                {
                  opacity: 1,
                  transform: "translateY(0)"
                }
              ],

              {
                duration: 750,
                easing: "ease-out",
                fill: "backwards"
              }

            );

          }

          // Right side animation

          links.forEach((link, index) => {

            link.animate(

              [
                {
                  opacity: 0,
                  transform: "translateY(20px)"
                },

                {
                  opacity: 1,
                  transform: "translateY(0)"
                }
              ],

              {
                duration: 600,
                delay: 120 + index * 120,
                easing: "ease-out",
                fill: "backwards"
              }

            );

          });

          observer.unobserve(contact);

        });

      },

      {
        threshold: 0.12
      }

    );

    observer.observe(contact);

  }

  // ========================================
  // INITIALIZATION
  // ========================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initContactSection,
      { once: true }
    );

  } else {

    initContactSection();

  }

})();

// ============================================
// FOOTER — MINIMAL DESIGN
// ============================================

;(() => {

  function initPortfolioFooter() {

    // ========================================
    // SELECT FOOTER
    // ========================================

    const footer = document.getElementById(
      "portfolio-footer"
    );

    if (!footer) return;

    // Prevent duplicate initialization

    if (footer.dataset.initialized === "true") {

      return;

    }

    footer.dataset.initialized = "true";

    // ========================================
    // AUTOMATIC COPYRIGHT YEAR
    // ========================================

    const year = footer.querySelector(
      "#footer-year"
    );

    if (year) {

      year.textContent = new Date().getFullYear();

    }

    // ========================================
    // BACK TO TOP
    // ========================================

    const backToTop = footer.querySelector(
      "#footer-back-top"
    );

    const footerLogo = footer.querySelector(
      ".footer-brand"
    );

    // ========================================
    // SMOOTH SCROLL FUNCTION
    // ========================================

    function scrollToTop(event) {

      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.scrollTo({

        top: 0,

        left: 0,

        behavior: reducedMotion
          ? "instant"
          : "smooth"

      });

      // Return keyboard focus to Home

      const home = document.getElementById("home");

      if (home) {

        if (!home.hasAttribute("tabindex")) {

          home.setAttribute("tabindex", "-1");

          home.addEventListener("blur", () => {

            home.removeAttribute("tabindex");

          }, { once: true });

        }

        home.focus({
          preventScroll: true
        });

      }

    }

    // ========================================
    // BUTTON CLICK
    // ========================================

    if (backToTop) {

      backToTop.addEventListener(
        "click",
        scrollToTop
      );

    }

    // ========================================
    // LOGO CLICK
    // ========================================

    if (footerLogo) {

      footerLogo.addEventListener(
        "click",
        scrollToTop
      );

    }

  }

  // ==========================================
  // INITIALIZATION
  // ==========================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initPortfolioFooter,
      { once: true }
    );

  } else {

    initPortfolioFooter();

  }

})();