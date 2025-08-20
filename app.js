document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector("#threeContainer");
  if (!container) return;

  const scene = new THREE.Scene();
  const width = container.clientWidth;
  const height = container.clientHeight;

  // Camera
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 0, 40);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.position = "absolute";
  container.appendChild(renderer.domElement);

  // Create Rings
  const rings = [];
  const ringCount = 15;
  const pointsPerRing = 240;
  const baseRadius = 6;
  const radiusStep = 1.6;

  for (let r = 0; r < ringCount; r++) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(pointsPerRing * 3);

    for (let i = 0; i < pointsPerRing; i++) {
      const angle = (i / pointsPerRing) * Math.PI * 2;
      const radius = baseRadius + r * radiusStep;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = 0;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const color = new THREE.Color().setHSL(
      0.55,
      0.8,
      THREE.MathUtils.lerp(0.45, 0.15, r / ringCount)
    );

    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: THREE.MathUtils.clamp(0.9 - r * 0.07, 0.08, 0.9),
      blending: THREE.AdditiveBlending,
    });

    const line = new THREE.LineLoop(geometry, material);
    line.position.x = 0; // We'll center later with CSS/flex
    line.position.z = -r * 0.05;
    scene.add(line);
    rings.push(line);
  }

  // Glow effect
  const spriteMaterial = new THREE.SpriteMaterial({
    map: makeRadialTexture(),
    color: 0x00e5ff,
    blending: THREE.AdditiveBlending,
    transparent: true,
    opacity: 0.14,
  });
  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.scale.set(30, 30, 1);
  sprite.position.set(0, 0, -2);
  scene.add(sprite);

  function makeRadialTexture() {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      2,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(0,229,255,1)");
    grad.addColorStop(0.25, "rgba(0,229,255,0.4)");
    grad.addColorStop(1, "rgba(0,229,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }

  // Animation
  const startTime = performance.now();
  function animate() {
    const t = (performance.now() - startTime) / 1000;

    rings.forEach((line, rIndex) => {
      const attr = line.geometry.getAttribute("position");
      const count = attr.count;
      const positions = attr.array;

      const ringPhase = rIndex * 0.6;
      const baseR = 6 + rIndex * 1.6;
      const amplitude = 0.5 + rIndex * 0.12;
      const freq = 2 + rIndex * 0.12;

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const wave = Math.sin(angle * freq + t * 1.2 + ringPhase) * amplitude;
        const radius = baseR + wave;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = Math.sin(angle) * radius;
        positions[i * 3 + 2] =
          Math.cos(angle * 2 + t * 0.8 + ringPhase) * 0.15 - rIndex * 0.02;
      }
      attr.needsUpdate = true;
      line.rotation.z = t * 0.03 * (rIndex % 2 === 0 ? 1 : -1);
    });

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  // Handle resizing
  window.addEventListener("resize", () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
});

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section, .section1");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          entry.target.classList.remove("exit");
        } else {
          entry.target.classList.remove("active");
          entry.target.classList.add("exit");
        }
      });
    },
    { threshold: 0.3 } // triggers when 30% visible
  );

  sections.forEach((sec) => observer.observe(sec));
});

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section, .section1");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    },
    { threshold: 0.4 } // adjust sensitivity (40% visible)
  );

  sections.forEach((sec) => observer.observe(sec));
});

document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".animate-row");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
          // remove this line if you want animation only once
        }
      });
    },
    { threshold: 0.3 }
  );

  rows.forEach((row) => observer.observe(row));
});

const cards = document.querySelectorAll(".animate-card .card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("flip");
      } else {
        entry.target.classList.remove("flip"); // remove if you want it to flip back on scroll up
      }
    });
  },
  { threshold: 0.3 }
);

cards.forEach((card) => observer.observe(card));
