import { useEffect, useRef } from "react";
import * as THREE from "three";

const icons = [
  { label: "JS", color: "#f7df1e" },
  { label: "</>", color: "#ff7185" },
  { label: "Py", color: "#75a9e8" },
  { label: "DB", color: "#70d7c5" },
  { label: "N", color: "#a7e28b" },
  { label: "git", color: "#f28a66" },
];

function createIconTexture(label, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 144;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create a canvas for the technology icons.");

  context.beginPath();
  context.moveTo(15, 2);
  context.lineTo(129, 2);
  context.quadraticCurveTo(142, 2, 142, 15);
  context.lineTo(142, 81);
  context.quadraticCurveTo(142, 94, 129, 94);
  context.lineTo(15, 94);
  context.quadraticCurveTo(2, 94, 2, 81);
  context.lineTo(2, 15);
  context.quadraticCurveTo(2, 2, 15, 2);
  context.closePath();
  context.fillStyle = "rgba(22, 23, 31, 0.9)";
  context.fill();
  context.strokeStyle = `${color}99`;
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = color;
  context.font = "700 36px monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, 72, 49);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function FloatingTechIcons() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 10;

    const sprites = icons.map((icon, index) => {
      const texture = createIconTexture(icon.label, icon.color);
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
      }));
      sprite.scale.set(58, 39, 1);
      sprite.userData = {
        texture,
        x: [0.14, 0.84, 0.86, 0.78, 0.17, 0.14][index],
        y: [0.27, 0.18, 0.52, 0.82, 0.76, 0.52][index],
        phase: index * 1.07,
      };
      scene.add(sprite);
      return sprite;
    });

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      sprites.forEach((sprite) => {
        sprite.position.x = (sprite.userData.x - 0.5) * width;
        sprite.position.y = (0.5 - sprite.userData.y) * height;
      });
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId;
    const animate = (time) => {
      sprites.forEach((sprite) => {
        const { x, y, phase } = sprite.userData;
        const { width, height } = container.getBoundingClientRect();
        sprite.position.x = (x - 0.5) * width + Math.cos(time * 0.00045 + phase) * 5;
        sprite.position.y = (0.5 - y) * height + Math.sin(time * 0.00065 + phase) * 9;
        sprite.material.rotation = Math.sin(time * 0.0005 + phase) * 0.045;
      });
      renderer.render(scene, camera);
      if (!reducedMotion.matches) frameId = window.requestAnimationFrame(animate);
    };
    if (!reducedMotion.matches) frameId = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
      sprites.forEach((sprite) => {
        sprite.material.map.dispose();
        sprite.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="floating-tech-icons" ref={containerRef} aria-hidden="true" />;
}
