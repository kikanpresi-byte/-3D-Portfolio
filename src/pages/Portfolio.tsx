import React, { useEffect, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Text, Image as DreiImage, ContactShadows, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../types';

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  // Position in a circular layout
  const radius = 6;
  const angle = (index / total) * Math.PI * 2;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  // Face outward or inward? Let's face outward from center
  const rotationY = angle;

  useFrame((state) => {
    if (!meshRef.current) return;
    // Animate scale on hover
    const targetScale = hovered ? 1.05 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    
    // Float effect
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2 + index) * 0.15;
  });

  return (
    <group 
      ref={meshRef} 
      position={[x, 0, z]} 
      rotation={[0, rotationY, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => window.open(project.link, '_blank')}
    >
      {/* Frame / Background */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[3.4, 2.4]} />
        <meshStandardMaterial color={hovered ? "#6366f1" : "#1e293b"} roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Image */}
      <DreiImage url={project.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop'} scale={[3.2, 2.2]} position={[0, 0.1, 0]} transparent opacity={1} />

      {/* Title Overlay */}
      <Text
        position={[-1.5, -1.3, 0.05]}
        fontSize={0.25}
        color="#f8fafc"
        anchorX="left"
        anchorY="top"
        maxWidth={3}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"
      >
        {project.title}
      </Text>

      {/* Description Overlay */}
      <Text
        position={[-1.5, -1.6, 0.05]}
        fontSize={0.12}
        color="#94a3b8"
        anchorX="left"
        anchorY="top"
        maxWidth={3}
        lineHeight={1.4}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"
      >
        {project.description.length > 90 ? project.description.substring(0, 90) + '...' : project.description}
      </Text>
    </group>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load projects", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-950">Memuat Pengalaman 3D...</div>;
  }

  return (
    <div className="w-full h-full bg-slate-950 relative overflow-hidden flex flex-col">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      {/* Decorative Glow */}
      <div className="w-[400px] h-[400px] bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-full blur-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="flex-1 cursor-grab active:cursor-grabbing relative z-10">
        <Canvas camera={{ position: [0, 1, 10], fov: 60 }} dpr={[1, 2]}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <Environment preset="city" />
          
          {/* Center object */}
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 0.1, 64]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          </mesh>

          <group position={[0, 0, 0]}>
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} total={projects.length} />
            ))}
          </group>

          <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={30} blur={2.5} far={4} color="#020617" />
          <OrbitControls 
            enableZoom={true} 
            enablePan={false} 
            minPolarAngle={Math.PI / 3} 
            maxPolarAngle={Math.PI / 2 + 0.1} 
            minDistance={4}
            maxDistance={15}
            autoRotate
            autoRotateSpeed={0.8}
          />
        </Canvas>
      </div>
      
      {/* Absolute Overlays */}
      <div className="absolute bottom-8 left-8 bg-slate-900/80 backdrop-blur border border-white/10 p-4 rounded-xl space-y-2 pointer-events-none z-20 hidden md:block">
         <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Scene Statistics</p>
         <div className="flex gap-6">
           <div><p className="text-xs text-slate-400">Projects</p><p className="text-lg font-mono text-indigo-300">{projects.length}</p></div>
           <div><p className="text-xs text-slate-400">Render</p><p className="text-lg font-mono text-green-400">WebGL</p></div>
           <div><p className="text-xs text-slate-400">Status</p><p className="text-lg font-mono text-indigo-300">Live</p></div>
         </div>
      </div>

      <div className="absolute bottom-8 right-8 text-right pointer-events-none text-slate-500 text-sm tracking-wide z-20">
        Geser untuk memutar.<br/>Scroll untuk zoom.<br/>Klik kartu untuk mengunjungi.
      </div>
    </div>
  );
}
