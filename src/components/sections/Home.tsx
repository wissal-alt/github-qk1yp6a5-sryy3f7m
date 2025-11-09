export default function Home() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-stone-50 overflow-hidden">
      <spline-viewer
        url="https://prod.spline.design/QwyUSWWEVlfikVN7/scene.splinecode"
        camera-controls
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 1,
          pointerEvents: 'auto'
        }}
      ></spline-viewer>

      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center pointer-events-none">
        <div className="mb-10 flex justify-center pointer-events-none">
          <div className="relative inline-block pointer-events-none">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                filter: 'blur(8px)',
                opacity: 0.25,
                background: 'radial-gradient(ellipse, rgba(255, 251, 235, 0.8) 0%, rgba(254, 243, 199, 0.4) 40%, transparent 70%)',
                transform: 'scale(1.05)',
                zIndex: -1
              }}
            ></div>
            <img
              src="/1762197267902.png"
              alt="Source Jaya Logo"
              className="relative w-40 h-auto sm:w-48 sm:h-auto md:w-56 md:h-auto object-contain pointer-events-none select-none"
              style={{
                filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5))',
                zIndex: 10
              }}
            />
          </div>
        </div>

        <p
          className="text-2xl sm:text-3xl text-black leading-relaxed pointer-events-none select-none"
          style={{ fontFamily: 'DM Serif Text, serif' }}
        >
          Crafted in Jepara, where every curve and grain carries<br />
          the story of human touch and timeless devotion
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 section-fade-top-home"
        style={{
          height: '120px'
        }}
      />
    </section>
  );
}
