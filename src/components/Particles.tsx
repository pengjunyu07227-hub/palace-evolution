import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
}

// 金色系粒子颜色
const COLORS = [
  new THREE.Color('#FFD700'), // 纯金
  new THREE.Color('#D4AF37'), // 暗金
  new THREE.Color('#F0E68C'), // 卡其金
  new THREE.Color('#FFE4B5'), // 淡金/鹿皮色
  new THREE.Color('#FFF8DC'),  // 花白/玉米丝
  new THREE.Color('#B8860B'),  // 暗菊黄
];

export default function Particles({ count = 500 }: ParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);

  // 预计算：位置 + 颜色 + 尺寸 + 速度
  const { positions, colors, sizes, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // 位置：球形分布 + 向上偏移
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 5) * 24;

      // 颜色：随机从金色系选取
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      // 尺寸：大小不一，营造层次感
      siz[i] = Math.random() * 4 + 1;

      // 速度：缓慢飘动
      vel[i * 3] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.006 - 0.002;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }

    return { positions: pos, colors: col, sizes: siz, velocities: vel };
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const geometry = meshRef.current.geometry;
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3];
      arr[i * 3 + 1] += velocities[i * 3 + 1];
      arr[i * 3 + 2] += velocities[i * 3 + 2];

      // 边界循环：飘出范围后从顶部重生
      if (arr[i * 3 + 1] < -0.5) {
        arr[i * 3] = (Math.random() - 0.5) * 24;
        arr[i * 3 + 1] = 12 + Math.random() * 4;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 24;
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
