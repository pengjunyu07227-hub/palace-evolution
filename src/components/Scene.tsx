import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { DynastyData } from '../data';
import PalaceModel from './PalaceModel';
import Particles from './Particles';

interface SceneProps {
  activeDynasty: DynastyData;
  prevDynasty: DynastyData | null;
  onTransitionComplete: () => void;
}

export default function Scene({ activeDynasty, prevDynasty }: SceneProps) {
  const controlsRef = useRef(null);

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        shadows
        camera={{
          position: activeDynasty.cameraPosition,
          fov: 50,
          near: 0.1,
          far: 100,
        }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor('#080c18', 1);
          // 确保渲染器尺寸正确
          gl.setSize(window.innerWidth, window.innerHeight);
        }}
      >
        {/* ======== 轻量雾气（不要太浓） ======= */}
        <fog attach="fog" args={['#0a1020', 15, 45]} />

        {/* ======== 光照系统 —— 大幅增强亮度 ======= */}
        {/* 环境光：提高基础亮度 */}
        <ambientLight intensity={0.6} color="#F5E6C3" />

        {/* 主光源：强方向光，确保模型可见 */}
        <directionalLight
          position={[8, 12, 8]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={50}
          shadow-camera-left={-15}
          shadow-camera-right={15}
          shadow-camera-top={15}
          shadow-camera-bottom={-15}
          color="#FFFAF0"
        />

        {/* 补光：左侧冷光 */}
        <directionalLight
          position={[-6, 8, -4]}
          intensity={0.8}
          color="#B0C4DE"
        />

        {/* 前方补光 */}
        <directionalLight
          position={[0, 5, 10]}
          intensity={0.6}
          color="#FFE4B5"
        />

        {/* 底部反射光 */}
        <pointLight position={[0, -0.5, 0]} intensity={0.5} color="#D4AF37" distance={20} decay={2} />

        {/* 朝代主题色点光 —— 增强强度 */}
        <pointLight
          position={[0, 5, 3]}
          intensity={1.0}
          color={activeDynasty.color}
          distance={25}
          decay={2}
        />

        {/* ======== 地面 ======= */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <circleGeometry args={[20, 64]} />
          <meshStandardMaterial
            color="#101520"
            metalness={0.5}
            roughness={0.8}
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* 地面中心光晕 —— 提高不透明度 */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <circleGeometry args={[7, 64]} />
          <meshBasicMaterial
            color={activeDynasty.color}
            transparent
            opacity={0.10}
            depthWrite={false}
          />
        </mesh>

        {/* 微弱网格辅助线 */}
        <gridHelper args={[30, 30, '#D4AF37', '#151a30']} position={[0, 0, 0]} />

        {/* ======== 粒子效果 ======= */}
        <Particles count={400} />

        {/* ======== 宫殿模型层 ======= */}
        <Suspense fallback={<LoadingFallback />}>
          {prevDynasty && (
            <PalaceModel dynasty={prevDynasty} isActive={false} />
          )}
          <PalaceModel
            dynasty={activeDynasty}
            isActive={true}
          />
        </Suspense>

        {/* ======== 轨道控制器（移除 autoRotate 避免冲突） ======= */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={true}
          minDistance={5}
          maxDistance={25}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 1.5, 0]}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}

/** 加载中占位组件 */
function LoadingFallback() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[2, 3, 2]} />
        <meshStandardMaterial color="#D4AF37" wireframe opacity={0.3} transparent />
      </mesh>
    </group>
  );
}
