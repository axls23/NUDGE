import { useState, useEffect, useRef } from 'react';
import { loadState } from '../lib/storage';
import { triggerStormIncrement, completeRecovery } from '../lib/cityEngine';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Sparkles, Box, Cylinder, Cone } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Building Components ---
function Market({ position, isStormy }) {
  const group = useRef();
  
  useFrame((state) => {
    if (isStormy && group.current) {
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 20) * 0.05;
      group.current.position.y = Math.abs(Math.sin(state.clock.elapsedTime * 15) * 0.05);
    } else if (group.current) {
      group.current.rotation.z = 0;
      group.current.position.y = 0;
    }
  });

  return (
    <group position={position} ref={group}>
      {/* Base / Stall */}
      <Box args={[1.2, 0.8, 1]} position={[0, 0.4, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#D4956A" roughness={0.8} />
      </Box>
      {/* Counter */}
      <Box args={[1.3, 0.1, 0.4]} position={[0, 0.6, 0.6]} castShadow receiveShadow>
        <meshStandardMaterial color="#8B5A2B" roughness={0.7} />
      </Box>
      {/* Roof Awning */}
      <Box args={[1.4, 0.1, 1.2]} position={[0, 1.2, 0.2]} rotation={[-0.2, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#c25b3f" roughness={0.9} />
      </Box>
      {/* Support Poles */}
      <Cylinder args={[0.05, 0.05, 0.8]} position={[-0.6, 0.8, 0.7]} castShadow>
        <meshStandardMaterial color="#5C4033" />
      </Cylinder>
      <Cylinder args={[0.05, 0.05, 0.8]} position={[0.6, 0.8, 0.7]} castShadow>
        <meshStandardMaterial color="#5C4033" />
      </Cylinder>
    </group>
  );
}

function Tower({ position, isStormy }) {
  const group = useRef();
  
  useFrame((state) => {
    if (isStormy && group.current) {
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 18) * 0.03;
    } else if (group.current) {
      group.current.rotation.z = 0;
    }
  });

  return (
    <group position={position} ref={group}>
      {/* Base */}
      <Cylinder args={[0.6, 0.8, 2.5]} position={[0, 1.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8B9E6E" roughness={0.9} />
      </Cylinder>
      {/* Middle Ring */}
      <Cylinder args={[0.7, 0.7, 0.2]} position={[0, 2.5, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#5A7A4A" roughness={0.8} />
      </Cylinder>
      {/* Roof */}
      <Cone args={[0.8, 1.2, 8]} position={[0, 3.2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3d7a5f" roughness={0.7} />
      </Cone>
    </group>
  );
}

function Lightning({ isActive }) {
  const lightRef = useRef();
  
  useFrame((state) => {
    if (!isActive) return;
    // Random erratic flashing
    if (lightRef.current) {
      const time = state.clock.elapsedTime;
      const intensity = (Math.sin(time * 50) > 0.8 && Math.random() > 0.5) ? 15 : 0;
      lightRef.current.intensity = intensity;
    }
  });

  return isActive ? (
    <directionalLight 
      ref={lightRef} 
      position={[5, 10, -5]} 
      color="#e0f0ff" 
      castShadow 
    />
  ) : null;
}

// --- Main View Component ---
export default function CityView() {
  const [cityState, setCityState] = useState(null);

  useEffect(() => {
    setCityState(loadState().city);
    const interval = setInterval(() => {
      setCityState(loadState().city);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!cityState) return null;

  const isStormy = cityState.stormLevel >= 3;
  const isRainy = cityState.stormLevel >= 2;
  
  // Weather to environment mapping
  const weatherSettings = {
    'golden': { bg: '#FFD580', ambient: 0.8, dirColor: '#FF8C42', dirInt: 1.5, preset: 'sunset' },
    'sunny': { bg: '#87CEEB', ambient: 0.6, dirColor: '#ffffff', dirInt: 1.2, preset: 'city' },
    'cloudy': { bg: '#8B9DAF', ambient: 0.4, dirColor: '#B0BEC5', dirInt: 0.8, preset: 'park' },
    'rainy': { bg: '#4A5568', ambient: 0.2, dirColor: '#718096', dirInt: 0.5, preset: 'dawn' },
    'stormy': { bg: '#1A202C', ambient: 0.05, dirColor: '#2D3748', dirInt: 0.1, preset: 'night' },
    'storm-eye': { bg: '#2D1810', ambient: 0.1, dirColor: '#E8A838', dirInt: 0.8, preset: 'night' },
    'rainbow': { bg: '#87CEEB', ambient: 0.8, dirColor: '#FFF5E0', dirInt: 1.5, preset: 'city' }
  };

  const ws = weatherSettings[cityState.weatherState] || weatherSettings['sunny'];

  // Procedural positioning for buildings along an arc
  const getPosition = (index, total) => {
    const spacing = 1.8;
    const offset = (total - 1) * spacing / 2;
    const x = (index * spacing) - offset;
    const z = Math.sin(x * 0.5) * 1.5; // slight curve
    return [x, 0, z];
  };

  return (
    <div className="space-y-6">
      {/* 3D Canvas */}
      <div 
        className="relative w-full aspect-square rounded-[var(--radius-card)] overflow-hidden shadow-inner border-4 border-white transition-colors duration-1000"
        style={{ backgroundColor: ws.bg }}
      >
        <Canvas shadows camera={{ position: [0, 5, 8], fov: 45, near: 0.1, far: 50 }}>
          <fog attach="fog" args={[ws.bg, 5, 20]} />
          
          <ambientLight intensity={ws.ambient} />
          <directionalLight 
            position={[5, 10, 5]} 
            color={ws.dirColor} 
            intensity={ws.dirInt} 
            castShadow 
            shadow-mapSize={[1024, 1024]}
          />
          
          <Lightning isActive={isStormy} />

          {/* Environment Map for realistic reflections */}
          <Environment preset={ws.preset} blur={0.8} />

          {/* Buildings */}
          <group position={[0, -0.5, 0]}>
            {/* Ground Plate */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <circleGeometry args={[10, 64]} />
              <meshStandardMaterial color="#8B9E6E" roughness={1} />
            </mesh>

            {cityState.buildings.map((b, i) => {
              const pos = getPosition(i, cityState.buildings.length);
              if (b.type === 'market') return <Market key={b.id} position={pos} isStormy={isStormy} />;
              if (b.type === 'tower') return <Tower key={b.id} position={pos} isStormy={isStormy} />;
              return null;
            })}
          </group>

          {/* Weather Effects */}
          {isRainy && (
            <Sparkles 
              count={500} 
              scale={10} 
              size={2} 
              speed={10} 
              opacity={0.5} 
              color="#A0C0E0" 
              position={[0, 5, 0]} 
            />
          )}

          {/* Contact Shadows for realism */}
          <ContactShadows position={[0, -0.49, 0]} opacity={0.4} scale={10} blur={2} far={4} />

          <OrbitControls 
            enableZoom={true} 
            minPolarAngle={Math.PI / 6} 
            maxPolarAngle={Math.PI / 2 - 0.1}
            enablePan={false}
            autoRotate={!isStormy}
            autoRotateSpeed={0.5}
          />
        </Canvas>

        {cityState.buildings.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full text-[var(--color-brand-text)] text-sm font-label">
              Decode a craving to place your first building.
            </div>
          </div>
        )}
        
        {/* Weather Status Label */}
        <div className="absolute top-4 left-4 bg-white/40 backdrop-blur-md px-3 py-1 rounded-full text-[var(--color-brand-text)] text-xs font-bold shadow-sm border border-white/50 uppercase tracking-wider">
          {cityState.weatherState}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-[var(--radius-card)] shadow-sm border border-gray-100">
          <div className="text-[var(--color-brand-outline)] text-xs font-label uppercase">Buildings</div>
          <div className="text-2xl font-bold text-[var(--color-brand-primary-dark)] mt-1">{cityState.buildings.length}</div>
        </div>
        <div className="bg-white p-4 rounded-[var(--radius-card)] shadow-sm border border-gray-100">
          <div className="text-[var(--color-brand-outline)] text-xs font-label uppercase">Storm Level</div>
          <div className="text-2xl font-bold text-[var(--color-brand-cta)] mt-1">{cityState.stormLevel}/4</div>
        </div>
      </div>

      {/* Developer Demo Controls */}
      <div className="p-4 bg-red-50 rounded-xl border border-red-100">
        <h4 className="text-xs font-bold text-red-800 uppercase mb-2">Demo Controls</h4>
        <div className="flex gap-2">
          <button 
            onClick={() => triggerStormIncrement()}
            className="flex-1 bg-red-200 text-red-900 py-2 rounded-md text-sm font-bold active:scale-95 transition-transform"
          >
            Simulate Bad Day (+Storm)
          </button>
          {cityState.recoveryQuestActive && (
            <button 
              onClick={() => completeRecovery()}
              className="flex-1 bg-green-200 text-green-900 py-2 rounded-md text-sm font-bold active:scale-95 transition-transform"
            >
              Complete Recovery
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
