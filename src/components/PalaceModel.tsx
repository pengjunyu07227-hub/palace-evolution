import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DynastyData } from '../data';

interface PalaceModelProps {
  dynasty: DynastyData;
  isActive: boolean;
  onReady?: () => void;
}

// ============================================================
//  材料工厂 — 高亮材质，确保深色背景下清晰可见
// ============================================================
function Mat({
  color,
  roughness = 0.4,
  metalness = 0.15,
  opacity = 1,
  emissive,
  emissiveIntensity = 0.4,
}: {
  color: string;
  roughness?: number;
  metalness?: number;
  opacity?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      transparent={opacity < 1}
      opacity={opacity}
      emissive={emissive ?? color}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

// ============================================================
//  秦朝宫殿 — 高台夯土建筑
// ============================================================
function QinPalace() {
  return (
    <group>
      {/* 双层夯土基座 */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[4, 0.8, 5]} />
        <Mat color="#8B4513" roughness={0.7} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[3.5, 0.5, 4.2]} />
        <Mat color="#A0522D" emissiveIntensity={0.3} />
      </mesh>

      {/* 殿身 */}
      <mesh position={[0, 2.0, 0]} castShadow>
        <boxGeometry args={[2.8, 1.9, 3.5]} />
        <Mat color="#CD853F" emissiveIntensity={0.35} />
      </mesh>

      {/* 秦式四坡顶（陡峭） */}
      <mesh position={[0, 3.25, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.6, 1.6, 4]} />
        <Mat color="#B22222" emissiveIntensity={0.5} />
      </mesh>

      {/* 左望楼 */}
      <mesh position={[-2.5, 1.2, 0]} castShadow>
        <boxGeometry args={[1, 2.4, 1]} />
        <Mat color="#A0522D" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[-2.5, 2.65, 0]}>
        <coneGeometry args={[0.85, 1.2, 4]} />
        <Mat color="#B22222" emissiveIntensity={0.45} />
      </mesh>

      {/* 右望楼 */}
      <mesh position={[2.5, 1.2, 0]} castShadow>
        <boxGeometry args={[1, 2.4, 1]} />
        <Mat color="#A0522D" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[2.5, 2.65, 0]}>
        <coneGeometry args={[0.85, 1.2, 4]} />
        <Mat color="#B22222" emissiveIntensity={0.45} />
      </mesh>

      {/* 连接复道 */}
      <mesh position={[0, 1.0, 2.2]} castShadow>
        <boxGeometry args={[5.5, 0.35, 0.8]} />
        <Mat color="#8B4513" emissiveIntensity={0.2} />
      </mesh>

      {/* 门柱 */}
      {[[-1.2, 0, 1.75], [0, 0, 1.75], [1.2, 0, 1.75]].map((pos, i) => (
        <mesh key={`q-pillar-${i}`} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.12, 0.16, 2.0, 6]} />
          <Mat color="#6B3826" emissiveIntensity={0.18} />
        </mesh>
      ))}
    </group>
  );
}

// ============================================================
//  唐朝宫殿 — 宏大斗拱，重檐庑殿
// ============================================================
function TangPalace() {
  return (
    <group>
      {/* 三层须弥座台基 */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[5.5, 0.5, 6.5]} />
        <Mat color="#DEB887" emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[5, 0.3, 6]} />
        <Mat color="#EED9C4" emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[4.5, 0.26, 5.5]} />
        <Mat color="#F5DEB3" emissiveIntensity={0.2} />
      </mesh>

      {/* 主殿身 */}
      <mesh position={[0, 2.0, 0]} castShadow>
        <boxGeometry args={[3.8, 2.4, 4.8]} />
        <Mat color="#CD853F" emissiveIntensity={0.35} />
      </mesh>

      {/* 下檐 — 庑殿顶 */}
      <mesh position={[0, 3.42, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[3.4, 1.0, 4]} />
        <Mat color="#DAA520" emissiveIntensity={0.5} />
      </mesh>

      {/* 上檐 — 重檐 */}
      <mesh position={[0, 4.28, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.4, 1.2, 4]} />
        <Mat color="#FFD700" emissiveIntensity={0.6} />
      </mesh>

      {/* 翔鸾阁 — 左 */}
      <group position={[-3.5, 0, -0.5]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <boxGeometry args={[1.4, 1.2, 1.4]} />
          <Mat color="#CD853F" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 1.45, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.1, 0.9, 4]} />
          <Mat color="#DAA520" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* 栖凤阁 — 右 */}
      <group position={[3.5, 0, -0.5]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <boxGeometry args={[1.4, 1.2, 1.4]} />
          <Mat color="#CD853F" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 1.45, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.1, 0.9, 4]} />
          <Mat color="#DAA520" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* 廊柱 — 前排 */}
      {[-1.8, -0.9, 0, 0.9, 1.8].map((x, i) => (
        <mesh key={`t-front-${i}`} position={[x, 1.5, 2.4]}>
          <cylinderGeometry args={[0.1, 0.13, 3.0, 8]} />
          <Mat color="#B8860B" emissiveIntensity={0.4} />
        </mesh>
      ))}

      {/* 廊柱 — 后排 */}
      {[-1.8, -0.9, 0, 0.9, 1.8].map((x, i) => (
        <mesh key={`t-back-${i}`} position={[x, 1.5, -2.4]}>
          <cylinderGeometry args={[0.1, 0.13, 3.0, 8]} />
          <Mat color="#B8860B" emissiveIntensity={0.4} />
        </mesh>
      ))}

      {/* 正门 */}
      <mesh position={[0, 1.0, 2.41]}>
        <boxGeometry args={[1.4, 1.8, 0.05]} />
        <Mat color="#4A3000" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

// ============================================================
//  明清宫殿 — 紫禁城，黄琉璃瓦
// ============================================================
function MingPalace() {
  return (
    <group>
      {/* 汉白玉三层台基 */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[6, 0.4, 7]} />
        <Mat color="#F5F5F5" emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[5.5, 0.26, 6.5]} />
        <Mat color="#FAFAFA" emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0, 0.70, 0]} castShadow>
        <boxGeometry args={[5, 0.24, 6]} />
        <Mat color="#FFFFFF" emissiveIntensity={0.18} />
      </mesh>

      {/* 太和殿主殿 */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <boxGeometry args={[4.2, 2.8, 5.2]} />
        <Mat color="#DC143C" emissiveIntensity={0.4} />
      </mesh>

      {/* 下层檐 */}
      <mesh position={[0, 3.72, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[3.8, 1.1, 4]} />
        <Mat color="#FFD700" emissiveIntensity={0.65} />
      </mesh>

      {/* 中层檐 */}
      <mesh position={[0, 4.66, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[3.0, 1.0, 4]} />
        <Mat color="#FFC125" emissiveIntensity={0.6} />
      </mesh>

      {/* 上层檐 */}
      <mesh position={[0, 5.44, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.2, 1.1, 4]} />
        <Mat color="#FFE066" emissiveIntensity={0.7} />
      </mesh>

      {/* 屋脊正吻 */}
      <mesh position={[0, 6.1, 0]}>
        <boxGeometry args={[0.2, 0.4, 0.2]} />
        <Mat color="#FF4500" emissiveIntensity={0.8} />
      </mesh>

      {/* 中和殿 */}
      <mesh position={[0, 1.2, 4.2]} castShadow>
        <boxGeometry args={[2, 1.0, 2]} />
        <Mat color="#DC143C" emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[0, 1.85, 4.2]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.6, 0.7, 4]} />
        <Mat color="#FFD700" emissiveIntensity={0.55} />
      </mesh>

      {/* 保和殿 */}
      <mesh position={[0, 1.4, -4.0]} castShadow>
        <boxGeometry args={[3, 1.2, 2.2]} />
        <Mat color="#DC143C" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[0, 2.15, -4.0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.4, 0.8, 4]} />
        <Mat color="#FFD700" emissiveIntensity={0.5} />
      </mesh>

      {/* 前廊柱阵 */}
      {[-2.1, -1.05, 0, 1.05, 2.1].map((x, i) => (
        <mesh key={`m-pillar-${i}`} position={[x, 1.7, 2.6]}>
          <cylinderGeometry args={[0.11, 0.14, 3.4, 10]} />
          <Mat color="#FF4500" emissiveIntensity={0.45} />
        </mesh>
      ))}

      {/* 后廊柱阵 */}
      {[-2.1, -1.05, 0, 1.05, 2.1].map((x, i) => (
        <mesh key={`mr-pillar-${i}`} position={[x, 1.7, -2.6]}>
          <cylinderGeometry args={[0.11, 0.14, 3.4, 10]} />
          <Mat color="#FF4500" emissiveIntensity={0.45} />
        </mesh>
      ))}

      {/* 配殿 — 左 */}
      <group position={[-4.2, 0, 0]}>
        <mesh position={[0, 0.8, 0]} castShadow>
          <boxGeometry args={[1.2, 1.6, 3.5]} />
          <Mat color="#DC143C" emissiveIntensity={0.28} />
        </mesh>
        <mesh position={[0, 1.75, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.1, 0.8, 4]} />
          <Mat color="#228B22" emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* 配殿 — 右 */}
      <group position={[4.2, 0, 0]}>
        <mesh position={[0, 0.8, 0]} castShadow>
          <boxGeometry args={[1.2, 1.6, 3.5]} />
          <Mat color="#DC143C" emissiveIntensity={0.28} />
        </mesh>
        <mesh position={[0, 1.75, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.1, 0.8, 4]} />
          <Mat color="#228B22" emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* 金水桥 */}
      <mesh position={[0, 0.02, 5.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.06, 8, 20, Math.PI]} />
        <Mat color="#87CEEB" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

// ============================================================
//  主组件
// ============================================================

export default function PalaceModel({ dynasty, isActive, onReady }: PalaceModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [visible, setVisible] = useState(isActive);

  useEffect(() => {
    if (isActive) {
      // active 时立即可见
      setVisible(true);
      setTimeout(() => onReady?.(), 600);
    }
  }, [isActive]);

  // 缓慢自转 + 缩放过渡
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const targetScale = isActive ? 1 : 0.01;
    const g = groupRef.current;

    // 平滑缩放插值
    g.scale.x += (targetScale - g.scale.x) * delta * 4;
    g.scale.y += (targetScale - g.scale.y) * delta * 4;
    g.scale.z += (targetScale - g.scale.z) * delta * 4;

    // active 时缓慢自转
    if (isActive && g.scale.x > 0.5) {
      g.rotation.y += delta * 0.15;
    }
  });

  const renderPalace = () => {
    switch (dynasty.id) {
      case 'qin': return <QinPalace />;
      case 'tang': return <TangPalace />;
      case 'ming': return <MingPalace />;
      default: return <QinPalace />;
    }
  };

  if (!visible && !isActive) return null;

  return (
    <group ref={groupRef}>
      {/* 底部光晕圈 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[2.5, 4.5, 64]} />
        <meshBasicMaterial
          color={dynasty.color}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {renderPalace()}
    </group>
  );
}
