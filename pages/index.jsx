import Model from '@/components/Model';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

const COLORS = [
  { name: 'White', value: '#fff' },
  { name: 'Red', value: '#C81D11' },
  { name: 'Blue', value: '#2D5FA7' },
  { name: 'Green', value: '#5abc3a' },
  { name: 'Purple', value: '#800080' },
  { name: 'Black', value: '#000000' },
];

export default function Home() {
  const [color, setColor] = useState('#fff');
  const panelRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      { x: 120, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    );
  }, []);

  return (
    <main className='relative bg-[#05070a] w-screen h-screen overflow-hidden'>
      {/* 🎬 3D Scene */}
      <Canvas camera={{ position: [0, 0, 4], fov: 40 }} shadows>
        <Model color={color} />
      </Canvas>

      {/* 🏷️ Title */}
      <div className='top-10 left-10 absolute text-white'>
        <h1 className='font-bold text-4xl'>Apple Watch</h1>
        <p className='mt-2 text-white/50 text-sm'>3D Product Showcase</p>
      </div>

      {/* 🎨 Color Picker Panel */}
      <div ref={panelRef} className='top-1/2 right-8 absolute -translate-y-1/2'>
        <div className='bg-white/5 shadow-2xl backdrop-blur-2xl p-4 border border-white/10 rounded-3xl w-[140px]'>
          <p className='mb-4 text-white/50 text-xs tracking-widest'>COLORS</p>

          <div className='flex flex-col gap-4'>
            {COLORS.map((c) => (
              <button
                key={c.value}
                onClick={() => setColor(c.value)}
                className='group relative flex items-center gap-3'
              >
                {/* DOT */}
                <span
                  className='border border-white/20 rounded-full w-6 h-6 transition'
                  style={{
                    background: c.value,
                    boxShadow:
                      color === c.value ? `0 0 18px ${c.value}` : 'none',
                    transform: color === c.value ? 'scale(1.2)' : 'scale(1)',
                  }}
                />

                {/* TEXT */}
                <span
                  className={`text-xs transition ${
                    color === c.value ? 'text-white' : 'text-white/40'
                  }`}
                >
                  {c.name}
                </span>

                {/* ACTIVE BAR */}
                {color === c.value && (
                  <span className='-left-3 absolute bg-white rounded-full w-1 h-6' />
                )}

                {/* HOVER */}
                <span className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 rounded-xl transition' />
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
