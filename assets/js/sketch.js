
// Galaxy Sketch: dispersed stars with slow rotation, white/pink/purple colors, frequent shooting stars
let dots = [];
let shootingStars = [];
let galaxyRotation = 0;
let time = 0;
let lastShootingStarTime = 0;
let appearanceStartTime = 0;

const STAR_APPEAR_DELAY = 2500;
const STAR_APPEAR_DURATION = 1200;

// Color palette: white, pink, purple
const STAR_COLORS = [
  [255, 255, 255],   // white
  [255, 180, 220],   // pink
  [220, 160, 255],   // light purple
  [200, 140, 255],   // purple
  [180, 120, 240],   // deep purple
];

class Star {
  constructor(options = {}) {
    this.reset(options);
  }

  reset(options = {}) {
    const maxRadius = min(width, height) * 0.75;
    this.appearDelay = random(STAR_APPEAR_DELAY);

    if (options.cluster) {
      // Sample a loose, tilted elliptical patch around the cluster center.
      const { cx, cy, spreadX, spreadY, cosTilt, sinTilt } = options.cluster;
      const lx = constrain(randomGaussian(0, spreadX), -spreadX * 2.5, spreadX * 2.5);
      const ly = constrain(randomGaussian(0, spreadY), -spreadY * 2.5, spreadY * 2.5);
      const x = cx + lx * cosTilt - ly * sinTilt;
      const y = cy + lx * sinTilt + ly * cosTilt;
      this.radius = sqrt(x * x + y * y);
      this.angle = atan2(y, x);
    } else if (options.isAnchor) {
      this.radius = sqrt(random(0.04, 1)) * maxRadius;
      this.angle = random(TWO_PI);
    } else {
      // Distribute remaining stars evenly across a wide disc.
      this.radius = sqrt(random()) * maxRadius;
      this.angle = random(TWO_PI);
    }

    this.angularSpeed = random(0.000005, 0.00002) * (random() > 0.5 ? 1 : -1);
    this.color = random(STAR_COLORS);

    if (options.isAnchor) {
      this.size = random(5.2, 7.2);
      this.isConstant = true;
      this.alpha = random(220, 255);
      this.maxAlpha = this.alpha;
      this.fadeSpeed = 0;
      this.fadingIn = false;
      this.hold = 0;
      this.brightness = 1;
    } else {
      this.size = random(1.8, 4);
      this.isConstant = random() < 0.3;
      if (this.isConstant) {
        this.alpha = random(120, 255);
        this.maxAlpha = this.alpha;
        this.fadeSpeed = 0;
        this.fadingIn = false;
        this.hold = 0;
      } else {
        this.maxAlpha = random(80, 255);
        this.alpha = 0;
        this.fadeSpeed = random(0.2, 1);
        this.fadingIn = random() > 0.5;
        this.hold = random(50, 400);
      }
      this.brightness = random(0.5, 1.4);
    }
  }

  update() {
    if (!this.isConstant) {
      if (this.hold > 0) {
        this.hold--;
      } else if (this.fadingIn) {
        this.alpha += this.fadeSpeed;
        if (this.alpha >= this.maxAlpha) {
          this.alpha = this.maxAlpha;
          this.fadingIn = false;
        }
      } else {
        this.alpha -= this.fadeSpeed;
        if (this.alpha <= 0) {
          this.alpha = 0;
          this.hold = random(100, 600);
          this.fadingIn = true;
        }
      }
    }

    this.angle += this.angularSpeed + 0.000008;
    const angle = this.angle + galaxyRotation;
    this.x = width / 2 + this.radius * cos(angle);
    this.y = height / 2 + this.radius * sin(angle);
  }

  show() {
    const [r, g, b] = this.color;
    const appearance = constrain(
      (time - appearanceStartTime - this.appearDelay) / STAR_APPEAR_DURATION,
      0,
      1
    );

    fill(r, g, b, this.alpha * this.brightness * appearance);
    ellipse(this.x, this.y, this.size, this.size);
  }
}

function setup() {
  const canvasContainer = select('#canvas-container');
  const cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent(canvasContainer);
  pixelDensity(1);
  frameRate(30);
  initializeGalaxy();
}

function draw() {
  background(5, 5, 20);
  noStroke();
  time = millis();
  galaxyRotation += 0.00008; // Very slow galaxy rotation

  // Draw stars
  for (const star of dots) {
    star.update();
    star.show();
  }

  // Guaranteed at least one shooting star every 3 seconds.
  if (time - lastShootingStarTime >= 3000 || random() < 0.005) {
    spawnShootingStar();
    lastShootingStarTime = time;
  }
  updateShootingStars();
}

function initializeGalaxy() {
  dots = [];
  appearanceStartTime = millis();

  // Keep the star count proportional to the screen while limiting workload.
  const numStars = min(400, floor((width * height) / 8000));
  const anchorCount = min(numStars, floor(random(4, 7)));
  const clusterStarCount = min(numStars - anchorCount, round(numStars * 0.2));
  const dispersedCount = numStars - anchorCount - clusterStarCount;

  const maxRadius = min(width, height) * 0.75;
  const clusters = [];
  if (clusterStarCount > 0) {
    const clusterCount = floor(random(3, 6));
    const baseAngle = random(TWO_PI);
    for (let i = 0; i < clusterCount; i++) {
      const centerAngle = baseAngle + (i * TWO_PI) / clusterCount + random(-0.45, 0.45);
      const centerRadius = random(maxRadius * 0.2, maxRadius * 0.72);
      const tilt = random(TWO_PI);
      const spreadX = random(maxRadius * 0.08, maxRadius * 0.16);
      const spreadY = spreadX * random(0.45, 0.75);
      clusters.push({
        cx: centerRadius * cos(centerAngle),
        cy: centerRadius * sin(centerAngle),
        spreadX,
        spreadY,
        cosTilt: cos(tilt),
        sinTilt: sin(tilt),
      });
    }
  }

  for (let i = 0; i < anchorCount; i++) {
    dots.push(new Star({ isAnchor: true }));
  }
  for (let i = 0; i < clusterStarCount; i++) {
    dots.push(new Star({ cluster: random(clusters) }));
  }
  for (let i = 0; i < dispersedCount; i++) {
    dots.push(new Star());
  }
}

// Shooting stars
function spawnShootingStar() {
  const edge = floor(random(4));
  let x, y, vx, vy;
  const speed = random(10, 18);
  const angle = random(-PI/3, PI/3);

  if (edge === 0) { x = random(width); y = -30; vx = cos(angle); vy = sin(angle); }
  else if (edge === 1) { x = width + 30; y = random(height); vx = -cos(angle); vy = sin(angle); }
  else if (edge === 2) { x = random(width); y = height + 30; vx = cos(angle); vy = -sin(angle); }
  else { x = -30; y = random(height); vx = cos(angle); vy = -sin(angle); }

  // Shooting star colors from same palette
  const color = random(STAR_COLORS);

  shootingStars.push({
    x, y, vx: vx * speed, vy: vy * speed,
    life: 1, size: random(2.5, 5),
    color: color,
    trail: []
  });
}

function updateShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];
    s.trail.push({ x: s.x, y: s.y });
    if (s.trail.length > 25) s.trail.shift();

    s.x += s.vx;
    s.y += s.vy;
    s.life -= 0.012;

    // Draw trail
    for (let j = 0; j < s.trail.length; j++) {
      const t = s.trail[j];
      const alpha = (j / s.trail.length) * s.life * 255;
      fill(s.color[0], s.color[1], s.color[2], alpha);
      noStroke();
      ellipse(t.x, t.y, s.size * (j / s.trail.length), s.size * (j / s.trail.length));
    }

    // Draw head
    fill(s.color[0], s.color[1], s.color[2], s.life * 255);
    ellipse(s.x, s.y, s.size, s.size);

    if (s.life <= 0 || s.x < -50 || s.x > width + 50 || s.y < -50 || s.y > height + 50) {
      shootingStars.splice(i, 1);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  initializeGalaxy();
}

// Cursor spotlight tracking
(function () {
  function initializeSpotlight() {
    const spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight) return;

    let rafId = null;
    let lastX = 0;
    let lastY = 0;
    let targetX = 0;
    let targetY = 0;
    const smoothing = 0.15;

    function animate() {
      // Smooth follow
      lastX += (targetX - lastX) * smoothing;
      lastY += (targetY - lastY) * smoothing;

      spotlight.style.setProperty('--mx', lastX + 'px');
      spotlight.style.setProperty('--my', lastY + 'px');

      rafId = requestAnimationFrame(animate);
    }

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;

      if (prefersReducedMotion) {
        lastX = targetX;
        lastY = targetY;
        spotlight.style.setProperty('--mx', lastX + 'px');
        spotlight.style.setProperty('--my', lastY + 'px');
      }

      if (!spotlight.classList.contains('visible')) {
        spotlight.classList.add('visible');
      }
    }

    function onLeave() {
      spotlight.classList.remove('visible');
    }

    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isTouch) {
      document.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);
      if (!prefersReducedMotion) {
        animate();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSpotlight, { once: true });
  } else {
    initializeSpotlight();
  }
})();