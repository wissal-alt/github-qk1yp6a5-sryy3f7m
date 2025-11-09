export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-stone-50 overflow-hidden">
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
          <div className="relative pointer-events-none">
            <div className="absolute inset-0 blur-2xl opacity-30 bg-gray-900 rounded-full scale-110 pointer-events-none"></div>
            <img
              src="/src/components/sections/assets/1762197267902.png"
              alt="Source Jaya Logo"
              className="relative w-48 h-48 sm:w-56 sm:h-56 object-contain pointer-events-none"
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
    </section>
  );
}
