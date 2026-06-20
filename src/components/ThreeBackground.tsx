import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Procedural nebula + star field background.
 */
export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ---- scene & camera ----
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.set(0, 0, 50);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const rng = mulberry32((Math.random() * 2 ** 32) >>> 0);

    // ============================================================
    //  STARS
    // ============================================================
    const starCount = 2500 + Math.floor(rng() * 1500);
    const starPos = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starOpacities = new Float32Array(starCount);
    const starParallax = new Float32Array(starCount);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const radius = 25 + rng() * 120;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      starPos[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = radius * Math.cos(phi);
      starSizes[i]     = 0.15 + rng() * 0.85;
      starOpacities[i] = 0.3 + rng() * 0.7;
      starParallax[i]  = Math.max(0, 1 - (radius - 25) / 120) * 0.5;
      const roll = rng();
      if (roll < 0.70) {
        starColors[i * 3] = 1; starColors[i * 3 + 1] = 1; starColors[i * 3 + 2] = 1;
      } else if (roll < 0.80) {
        starColors[i * 3] = 0.75 + rng() * 0.25;
        starColors[i * 3 + 1] = 0.80 + rng() * 0.20; starColors[i * 3 + 2] = 1;
      } else if (roll < 0.90) {
        starColors[i * 3] = 1;
        starColors[i * 3 + 1] = 0.90 + rng() * 0.10; starColors[i * 3 + 2] = 0.65 + rng() * 0.20;
      } else {
        starColors[i * 3] = 1;
        starColors[i * 3 + 1] = 0.50 + rng() * 0.35; starColors[i * 3 + 2] = 0.30 + rng() * 0.30;
      }
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("size",     new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute("opacity",  new THREE.BufferAttribute(starOpacities, 1));
    starGeo.setAttribute("parallax", new THREE.BufferAttribute(starParallax, 1));
    starGeo.setAttribute("color",    new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uScrollY: { value: 0 } },
      vertexShader: `
        attribute float size, opacity, parallax;
        attribute vec3  color;
        uniform float uTime, uScrollY;
        varying float vOpacity, vTwinkleSeed;
        varying vec3  vColor;
        void main() {
          vOpacity = opacity; vColor = color;
          vec3 pos = position;
          float cosA = cos(uTime * 0.008), sinA = sin(uTime * 0.008);
          vec3 r; r.x = pos.x * cosA - pos.z * sinA; r.y = pos.y; r.z = pos.x * sinA + pos.z * cosA;
          r.y += uScrollY * parallax;
          r.x += sin(uTime * 0.02 + pos.x * 0.1) * 0.1;
          r.y += cos(uTime * 0.015 + pos.y * 0.1) * 0.1;
          vTwinkleSeed = pos.x * 7.0 + pos.y * 3.0;
          vec4 mv = modelViewMatrix * vec4(r, 1.0);
          gl_PointSize = size * (350.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vOpacity, vTwinkleSeed;
        varying vec3 vColor;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float tw = 0.65 + 0.35 * sin(uTime * 2.3 + vTwinkleSeed);
          float glow = 1.0 - smoothstep(0.0, 0.5, d);
          float core = smoothstep(0.4, 0.0, d);
          gl_FragColor = vec4(vColor, (glow * 0.25 + core * 0.75) * vOpacity * tw);
        }
      `,
    });

    const starPoints = new THREE.Points(starGeo, starMat);
    starPoints.position.copy(camera.position);
    scene.add(starPoints);

    // ============================================================
    //  NEBULA
    // ============================================================
    const nebulaGeo = new THREE.SphereGeometry(100, 64, 64);
    const noiseSeed = rng() * 1000;

    const nebulaMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      uniforms: { uTime: { value: 0 }, uScrollY: { value: 0 }, uSeed: { value: noiseSeed } },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform float uTime, uScrollY, uSeed;
        varying vec3 vWorldPos;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1); p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float noise3D(vec3 p) {
          vec3 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i), b = hash(i + vec3(1,0,0)), c = hash(i + vec3(0,1,0)), d = hash(i + vec3(1,1,0));
          float e = hash(i + vec3(0,0,1)), f_= hash(i + vec3(1,0,1)), g = hash(i + vec3(0,1,1)), h = hash(i + vec3(1,1,1));
          return mix(mix(mix(a,b,f.x), mix(c,d,f.x), f.y), mix(mix(e,f_,f.x), mix(g,h,f.x), f.y), f.z);
        }
        float fbm(vec3 p) {
          float v = 0.0, a = 0.5, f = 1.0;
          for (int i = 0; i < 5; i++) { v += a * noise3D(p * f); f *= 2.0; a *= 0.5; }
          return v;
        }

        void main() {
          vec3 pos = vWorldPos;

          // Slow rotation
          float cr = cos(uTime * 0.0018), sr = sin(uTime * 0.0018);
          vec3 rot;
          rot.x = pos.x * cr - pos.z * sr;
          rot.y = pos.y;
          rot.z = pos.x * sr + pos.z * cr;

          // ---- Slow temporal edge drift ----
          rot.x += sin(uTime * 0.03 + rot.y * 0.02) * 1.2;
          rot.y += cos(uTime * 0.025 + rot.z * 0.02) * 1.2;
          rot.z += sin(uTime * 0.035 + rot.x * 0.02) * 1.2;

          // Parallax
          rot.y -= uScrollY * 0.0003;

          // ---- Noise channels ----
          float noiseR = fbm(rot * 0.018 + uSeed);
          float noiseG = fbm(rot * 0.018 + uSeed + 100.0);
          float noiseB = fbm(rot * 0.018 + uSeed + 200.0);
          float temp   = fbm(rot * 0.010 + uSeed + 50.0);
          float detail = fbm(rot * 0.035 + uSeed + 300.0);

          // ---- Density (with slow randomisation over time) ----
          float densityTime = sin(uTime * 0.015) * 0.08;
          float envelope = fbm(rot * 0.008 + uSeed + 400.0 + densityTime);
          float density = smoothstep(0.08, 0.55, envelope + detail * 0.3);

          // ---- Colour ----
          vec3 cool = mix(vec3(0.45,0.20,0.70), vec3(0.25,0.50,0.90), fbm(rot * 0.012 + uSeed + 500.0));
          vec3 warm = mix(vec3(0.85,0.25,0.55), vec3(0.80,0.15,0.50), fbm(rot * 0.012 + uSeed + 600.0));
          float wm = smoothstep(0.30, 0.75, temp);
          vec3 base = mix(cool, warm, wm);
          float rw = mix(0.6, 1.4, wm), gw = mix(0.8, 1.2, wm), bw = mix(1.4, 0.6, wm);
          vec3 ch = vec3(noiseR * 1.2 * rw, noiseG * 1.2 * gw, noiseB * 1.2 * bw);
          vec3 color = base * (0.5 + 0.5 * ch);

          float rarity = fbm(rot * 0.006 + uSeed + 700.0);
          float lm = smoothstep(0.45, 0.70, rarity);
          color = mix(color, vec3(1.0,0.95,0.90), lm * 0.45);

          float alpha = density * 0.55;
          alpha *= 1.0 + 0.03 * sin(uTime * 0.3 + rot.x * 0.02 + rot.y * 0.03);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    const nebulaSphere = new THREE.Mesh(nebulaGeo, nebulaMat);
    nebulaSphere.position.copy(camera.position);
    scene.add(nebulaSphere);

    // ============================================================
    //  DUST
    // ============================================================
    const dustCount = 500;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustInitY = new Float32Array(dustCount);
    const dustParallax = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const dy = (rng() - 0.5) * 100;
      dustPos[i * 3] = (rng() - 0.5) * 200; dustPos[i * 3 + 1] = dy; dustPos[i * 3 + 2] = (rng() - 0.5) * 120;
      dustInitY[i] = dy;
      dustParallax[i] = 0.03 + rng() * 0.12;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.08, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    dustPoints.position.copy(camera.position);
    scene.add(dustPoints);

    // ---- init state ref ----
    // ============================================================
    //  SCROLL + ANIMATION
    // ============================================================
    let rawScrollY = 0;
    let smoothScrollY = 0;
    let time = 0;
    let animationId: number;

    function onScroll() { rawScrollY = window.scrollY; }
    window.addEventListener("scroll", onScroll, { passive: true });

    function animate() {
      time += 0.01;
      animationId = requestAnimationFrame(animate);
      smoothScrollY += (rawScrollY - smoothScrollY) * 0.08;

      starMat.uniforms.uTime.value = time;
      starMat.uniforms.uScrollY.value = smoothScrollY * 0.008;
      nebulaMat.uniforms.uTime.value = time;
      nebulaMat.uniforms.uScrollY.value = smoothScrollY;

      const dp = dustGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < dustCount; i++) dp[i * 3 + 1] = dustInitY[i] + smoothScrollY * dustParallax[i] * 0.003;
      dustGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
      starGeo.dispose(); starMat.dispose();
      dustGeo.dispose(); dustMat.dispose();
      nebulaGeo.dispose(); nebulaMat.dispose();
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-0" style={{ pointerEvents: "none" }} />;
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
