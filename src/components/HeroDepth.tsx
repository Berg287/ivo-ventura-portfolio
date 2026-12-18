import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dist = distance(uv, uMouse);
    float ripple = exp(-dist * 3.2) * (0.14 + uVelocity * 0.25);
    float breathe = sin(pos.x * 1.4 + uTime * 0.9) * cos(pos.y * 1.2 + uTime * 0.7) * 0.035;

    pos.z += ripple + breathe;
    vWave = ripple;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float shift = (0.002 + uVelocity * 0.014) * (0.4 + vWave * 3.0);
    float r = texture2D(uTexture, vUv + vec2(shift, 0.0)).r;
    float g = texture2D(uTexture, vUv).g;
    float b = texture2D(uTexture, vUv - vec2(shift, 0.0)).b;

    vec3 color = vec3(r, g, b);
    // Subtle dark edge vignette so the portrait melts into pure #000000
    float edgeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float edgeY = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
    color *= mix(0.45, 1.0, edgeX * edgeY);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Runway-inspired WebGL 3D Hero featuring Ivo Ventura's real portrait
 * displaced in real-time 3D space on GSAP's single ticker.
 */
export function HeroDepth() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.z = 5.2;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const texture = loader.load(SITE_CONFIG.heroMedia.portraitUrl, () => {
      setWebglReady(true);
    });
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const uniforms = {
      uTime: { value: 0 },
      uTexture: { value: texture },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2.6, 3.25, 36, 36);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const target = { x: 0, y: 0, uvX: 0.5, uvY: 0.5, vel: 0 };
    const current = { x: 0, y: 0, uvX: 0.5, uvY: 0.5, vel: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      const dx = nx - target.x;
      const dy = ny - target.y;
      target.x = nx;
      target.y = ny;
      target.vel = Math.min(1, Math.hypot(dx, dy) * 3.5);
      target.uvX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      target.uvY = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / Math.max(rect.height, 1)));
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      uniforms.uTime.value += dt;

      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      current.uvX += (target.uvX - current.uvX) * 0.08;
      current.uvY += (target.uvY - current.uvY) * 0.08;
      current.vel += (target.vel - current.vel) * 0.08;
      target.vel *= 0.9;

      uniforms.uMouse.value.set(current.uvX, current.uvY);
      uniforms.uVelocity.value = current.vel;

      // Real 3D rotation + gentle idle drift
      mesh.rotation.y = current.x * 0.28 + Math.sin(uniforms.uTime.value * 0.45) * 0.04;
      mesh.rotation.x = current.y * 0.18 + Math.cos(uniforms.uTime.value * 0.35) * 0.03;

      renderer.render(scene, camera);
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const { brandName, handle, whatsappPhone } = SITE_CONFIG;

  return (
    <section className="rw-hero">
      <div className="wrap">
        <header className="rw-nav">
          <a href="#" className="rw-brand">
            {brandName} <span className="rw-handle">{handle}</span>
          </a>
          <nav className="rw-links" aria-label="Navegação principal">
            <a href="#reel">Showreel</a>
            <a href="#servicos">Serviços</a>
            <a href="#sobre">Sobre</a>
            <a href="#portfolio">Portfólio</a>
          </nav>
          <a
            href={buildWhatsAppUrl(whatsappPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="rw-pill-btn"
          >
            Orçamento
          </a>
        </header>
      </div>

      <div className="wrap rw-hero-grid">
        <div className="rw-hero-copy">
          <h1>
            Ivo Ventura.
            <br />
            <span className="rw-muted-line">Videomaker, editor e fotógrafo.</span>
          </h1>
          <p className="rw-lead">
            Publicitário em Salvador, BA com 4 anos de mercado. Cobertura de festas e eventos
            corporativos, edição rítmica e fotografia profissional para marcas.
          </p>
          <div className="rw-hero-actions">
            <a
              href={buildWhatsAppUrl(whatsappPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-solid"
            >
              Pedir orçamento no WhatsApp →
            </a>
            <a href="#portfolio" className="rw-btn-outline">
              Ver trabalhos do {handle}
            </a>
          </div>
        </div>

        <div className="rw-hero-stage" aria-label="Retrato interativo em 3D de Ivo Ventura">
          <div ref={canvasWrapRef} className="rw-webgl-canvas" />
          <img
            src={SITE_CONFIG.heroMedia.portraitUrl}
            alt="Ivo Ventura, videomaker e editor de vídeo em Salvador"
            className={`rw-hero-fallback${webglReady ? ' is-hidden' : ''}`}
          />
          <div className="rw-stage-meta">
            <span>SALVADOR, BA</span>
            <span>4 ANOS · PUBLICIDADE · DRONE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
