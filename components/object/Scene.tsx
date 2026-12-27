"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { pieces, screens, stances, tones, type Vec3 } from "./poses";

/** Shared, mutable link between the scroll timeline and the scene. Nothing here re-renders React. */
export type Drive = {
  /** 0 idea, 1 interface, 2 system, 3 product. Fractions are the moves between. */
  pose: number;
  /** For each pose, the part of the canvas to fill: centre x, centre y, width, height (0–1). */
  focus: [number, number, number, number][];
  tilt: [number, number];
  invalidate?: () => void;
};

const rooms = ["#6d5c96", "#6d5c96", "#2b1a31", "#171019"].map((c) => new THREE.Color(c));
/** Rough size of the object in each pose, used to fit it to its frame. */
const bounds = [
  [3.2, 3.2],
  [7, 4.8],
  [9.6, 6.8],
  [9.4, 6.4],
];
const lerp = THREE.MathUtils.lerp;
const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** One rounded block, resized in the vertex shader so its corners never stretch. All pieces are one draw call. */
function useBlocks() {
  return useMemo(() => {
    const g = new RoundedBoxGeometry(2, 2, 2, 3, 0.5);
    const p = g.attributes.position;
    const corner = new Float32Array(p.count * 3).map((_, i) => Math.sign(p.array[i]));
    g.setAttribute("corner", new THREE.BufferAttribute(corner, 3));
    const size = new THREE.InstancedBufferAttribute(new Float32Array(pieces.length * 3), 3);
    size.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aSize", size);
    const m = new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0 });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 corner;\nattribute vec3 aSize;")
        .replace(
          "#include <begin_vertex>",
          "float r = min(0.04, min(aSize.x, min(aSize.y, aSize.z)) * 0.3);\nvec3 transformed = corner * (aSize * 0.5 - r) + normal * r;",
        );
    };
    const mesh = new THREE.InstancedMesh(g, m, pieces.length);
    mesh.frustumCulled = false;
    pieces.forEach((q, i) => mesh.setColorAt(i, new THREE.Color(tones[q.tone])));
    return { mesh, size };
  }, []);
}

/** A flat screen that lights up from the top once the product has come together. */
function useScreen(src: string, w: number, h: number, invalidate: () => void) {
  const made = useMemo(() => {
    const map = new THREE.TextureLoader().load(src, (t) => {
      const ratio = (t.image as HTMLImageElement).width / (t.image as HTMLImageElement).height / (w / h);
      if (ratio < 1) {
        t.repeat.y = ratio;
        t.offset.y = 1 - ratio;
      } else {
        t.repeat.x = 1 / ratio;
        t.offset.x = (1 - 1 / ratio) / 2;
      }
      t.needsUpdate = true;
      invalidate();
    });
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, color: "#d8d4dc", clippingPlanes: [] }));
    mesh.visible = false;
    return mesh;
  }, [src, w, h, invalidate]);
  useEffect(
    () => () => {
      made.geometry.dispose();
      made.material.map?.dispose();
      made.material.dispose();
    },
    [made],
  );
  return made;
}

const shot = (path: string, w: number) => `/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=75`;

function Object3({ drive }: { drive: Drive }) {
  const { invalidate, gl, viewport } = useThree();
  const { mesh, size } = useBlocks();
  const laptop = useScreen(shot("/work/clikit/home.jpg", 1200), ...screens.laptop.s, invalidate);
  const phone = useScreen(shot("/work/clikit/mobile.jpg", 640), ...screens.phone.s, invalidate);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const tilt = useRef<[number, number]>([0, 0]);

  useEffect(() => {
    drive.invalidate = invalidate;
    invalidate();
    return () => {
      drive.invalidate = undefined;
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      mesh.dispose();
    };
  }, [drive, invalidate, mesh]);

  useFrame(() => {
    if (!outer.current || !inner.current) return;
    const k = Math.min(2, Math.floor(drive.pose));
    const t = THREE.MathUtils.clamp(drive.pose - k, 0, 1);
    const m = new THREE.Matrix4();

    pieces.forEach((q, i) => {
      // Pieces leave one after another, front to back, and all have arrived by the end.
      const wait = (i / pieces.length) * 0.4;
      const u = smooth(THREE.MathUtils.clamp((t - wait) / 0.6, 0, 1));
      const p = mix(q.at[k].p, q.at[k + 1].p, u);
      const s = mix(q.at[k].s, q.at[k + 1].s, u);
      mesh.setMatrixAt(i, m.makeTranslation(...p));
      size.setXYZ(i, ...s);
    });
    mesh.instanceMatrix.needsUpdate = true;
    size.needsUpdate = true;

    const e = smooth(t);
    const a = stances[k];
    const b = stances[k + 1];
    const f = drive.focus[k].map((v, i) => lerp(v, drive.focus[k + 1][i], e));
    const fit = (i: number) => Math.min((f[2] * viewport.width) / bounds[i][0], (f[3] * viewport.height) / bounds[i][1]) * 0.92;
    outer.current.position.set((f[0] - 0.5) * viewport.width, (0.5 - f[1]) * viewport.height, 0);
    outer.current.scale.setScalar(lerp(fit(k), fit(k + 1), e));

    // The pointer turns it a few degrees; it settles, then rendering stops.
    const [tx, ty] = drive.tilt;
    tilt.current = [lerp(tilt.current[0], tx, 0.09), lerp(tilt.current[1], ty, 0.09)];
    if (Math.abs(tilt.current[0] - tx) + Math.abs(tilt.current[1] - ty) > 0.002) invalidate();
    const r = mix(a.r, b.r, e);
    outer.current.rotation.set(r[0] + tilt.current[1] * 0.1, r[1] + tilt.current[0] * 0.18, r[2]);
    inner.current.position.set(...mix(a.c, b.c, e));

    const lit = k === 2 ? THREE.MathUtils.clamp((t - 0.72) / 0.28, 0, 1) : 0;
    [
      [laptop, screens.laptop],
      [phone, screens.phone],
    ].forEach(([mesh3, g]) => {
      const o = mesh3 as THREE.Mesh;
      const { p, s } = g as { p: Vec3; s: [number, number] };
      o.visible = lit > 0.001;
      o.scale.y = Math.max(lit, 0.001);
      o.position.set(p[0], p[1] + (s[1] * (1 - lit)) / 2, p[2]);
    });
    gl.setClearColor(rooms[k].clone().lerp(rooms[k + 1], e));
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        <primitive object={mesh} />
        <primitive object={laptop} />
        <primitive object={phone} />
      </group>
    </group>
  );
}

export default function Scene({ drive, onReady }: { drive: Drive; onReady: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      flat
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 24, position: [0, 0, 30], near: 5, far: 60 }}
      onCreated={() => requestAnimationFrame(onReady)}
      aria-hidden
      tabIndex={-1}
      style={{ pointerEvents: "none" }}
    >
      <hemisphereLight args={["#e6dcff", "#2a1a30", 1.5]} />
      <directionalLight position={[-6, 8, 9]} intensity={2.3} color="#fff0e0" />
      <directionalLight position={[9, 1, 2]} intensity={1.1} color="#b9a5dc" />
      <Object3 drive={drive} />
    </Canvas>
  );
}
