export default function Pizza3D() {
  const pepperoni = [
    { top: '28%', left: '38%' }, { top: '22%', left: '55%' },
    { top: '38%', left: '62%' }, { top: '52%', left: '55%' },
    { top: '55%', left: '38%' }, { top: '42%', left: '28%' },
    { top: '30%', left: '46%' }, { top: '46%', left: '44%' },
  ]
  const olives = [
    { top: '35%', left: '50%' }, { top: '48%', left: '33%' }, { top: '25%', left: '44%' },
  ]
  const orbitIngredients = [
    { emoji: '🍅', tilt: 65, duration: '6s', delay: '0s', radius: 145 },
    { emoji: '🧀', tilt: 75, duration: '7.5s', delay: '-2s', radius: 150 },
    { emoji: '🫑', tilt: 60, duration: '5.5s', delay: '-1s', radius: 140 },
    { emoji: '🥩', tilt: 70, duration: '8.5s', delay: '-3.5s', radius: 148 },
    { emoji: '🫒', tilt: 55, duration: '6.8s', delay: '-4s', radius: 142 },
    { emoji: '🍄', tilt: 80, duration: '7s', delay: '-1.5s', radius: 152 },
  ]
  const steamParticles = [
    { left: '44%', delay: '0s', dur: '2.2s', size: 7 },
    { left: '50%', delay: '0.5s', dur: '2.5s', size: 5 },
    { left: '56%', delay: '1s', dur: '2s', size: 8 },
    { left: '41%', delay: '1.4s', dur: '2.8s', size: 4 },
    { left: '60%', delay: '0.8s', dur: '2.3s', size: 6 },
    { left: '47%', delay: '1.8s', dur: '2.1s', size: 5 },
    { left: '53%', delay: '0.3s', dur: '2.6s', size: 7 },
  ]

  return (
    <>
      <style>{`
        @keyframes p3d-spin {
          from { transform: perspective(650px) rotateX(28deg) rotateY(0deg); }
          to   { transform: perspective(650px) rotateX(28deg) rotateY(360deg); }
        }
        @keyframes p3d-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-18px); }
        }
        @keyframes p3d-glow {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50%       { opacity: 0.85; transform: scale(1.12); }
        }
        @keyframes p3d-orbit {
          from { transform: var(--p3d-orbit-start); }
          to   { transform: var(--p3d-orbit-end); }
        }
        @keyframes p3d-steam {
          0%   { opacity: 0; transform: translateY(0) scale(1); }
          30%  { opacity: 0.6; }
          100% { opacity: 0; transform: translateY(-55px) scale(1.8); }
        }
      `}</style>

      {/* Outer float wrapper */}
      <div style={{ animation: 'p3d-float 4.5s ease-in-out infinite', position: 'relative', width: 320, height: 320 }}>

        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 260, height: 120,
          background: 'radial-gradient(ellipse, rgba(227,24,55,0.55) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(18px)',
          animation: 'p3d-glow 3s ease-in-out infinite',
          zIndex: 0,
        }} />

        {/* Steam particles */}
        {steamParticles.map((s, i) => (
          <div key={i} style={{
            position: 'absolute', top: '18%', left: s.left,
            width: s.size, height: s.size,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.75)',
            filter: 'blur(2px)',
            animation: `p3d-steam ${s.dur} ease-out ${s.delay} infinite`,
            zIndex: 10,
          }} />
        ))}

        {/* Orbiting ingredients */}
        {orbitIngredients.map((o, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            width: 0, height: 0,
            '--p3d-orbit-start': `rotateX(${o.tilt}deg) rotateY(0deg) translateX(${o.radius}px)`,
            '--p3d-orbit-end': `rotateX(${o.tilt}deg) rotateY(360deg) translateX(${o.radius}px)`,
            animation: `p3d-orbit ${o.duration} linear ${o.delay} infinite`,
            transformStyle: 'preserve-3d',
            zIndex: 5,
          }}>
            <span style={{
              position: 'absolute',
              transform: 'translate(-50%, -50%)',
              fontSize: 22,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
            }}>{o.emoji}</span>
          </div>
        ))}

        {/* Spinning pizza disc */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 220, height: 220,
          animation: 'p3d-spin 9s linear infinite',
          transformStyle: 'preserve-3d',
          zIndex: 6,
        }}>
          {/* Layer 0 — Crust */}
          <div style={{
            position: 'absolute', inset: 0,
            borderRadius: '50%',
            background: 'conic-gradient(#c97c3a 0deg, #a85e28 45deg, #c97c3a 90deg, #b56b30 135deg, #c97c3a 180deg, #a85e28 225deg, #c97c3a 270deg, #b56b30 315deg, #c97c3a 360deg)',
            transform: 'translateZ(0px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          }} />
          {/* Layer 1 — Sauce */}
          <div style={{
            position: 'absolute', inset: '9%',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 40% 40%, #e84040 0%, #c0392b 55%, #a93226 100%)',
            transform: 'translateZ(5px)',
          }} />
          {/* Layer 2 — Cheese */}
          <div style={{
            position: 'absolute', inset: '10%',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 35%, #ffe680 0%, #f5c518 45%, #e0a800 100%)',
            transform: 'translateZ(10px)',
          }} />
          {/* Layer 3 — Slice lines */}
          <div style={{
            position: 'absolute', inset: '10%',
            borderRadius: '50%',
            transform: 'translateZ(13px)',
            overflow: 'hidden',
          }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', opacity: 0.22 }}>
              {[0,22.5,45,67.5,90,112.5,135,157.5].map((deg, i) => (
                <line key={i}
                  x1="50" y1="50"
                  x2={50 + 50 * Math.cos((deg * Math.PI) / 180)}
                  y2={50 + 50 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#5a3000" strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>
          {/* Layer 4 — Pepperoni */}
          <div style={{ position: 'absolute', inset: '10%', borderRadius: '50%', transform: 'translateZ(16px)' }}>
            {pepperoni.map((p, i) => (
              <div key={i} style={{
                position: 'absolute', top: p.top, left: p.left,
                width: 18, height: 18,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #e05555 0%, #b52020 60%, #8b1010 100%)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
                transform: 'translate(-50%, -50%)',
              }} />
            ))}
          </div>
          {/* Layer 5 — Olives */}
          <div style={{ position: 'absolute', inset: '10%', borderRadius: '50%', transform: 'translateZ(17px)' }}>
            {olives.map((o, i) => (
              <div key={i} style={{
                position: 'absolute', top: o.top, left: o.left,
                width: 14, height: 14,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #555 0%, #222 70%)',
                border: '2.5px solid #888',
                transform: 'translate(-50%, -50%)',
              }} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
