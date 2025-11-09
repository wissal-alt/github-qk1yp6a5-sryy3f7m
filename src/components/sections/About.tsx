import { Info, Heart, Users, Handshake, Mountain, Sparkles } from 'lucide-react';
import { GlowingEffect } from '../ui/glowing-effect';

const values = [
  {
    icon: Handshake,
    title: 'Trust in Every Detail',
    description: 'Our promise is simple: honesty in process, integrity in every delivery, and care in every interaction. We build relationships that last by staying true to our word and letting our work speak for itself.',
  },
  {
    icon: Heart,
    title: 'Driven by Passion',
    description: 'Passion fuels every sketch, every join, and every finish. It\'s what turns ordinary materials into extraordinary designs and gives each creation the warmth and authenticity that define our craft.',
  },
  {
    icon: Users,
    title: 'A Community of Makers',
    description: 'We believe furniture connects people in more ways than one. From the artisans who shape each piece to the homes they enter, our work is built on collaboration, pride, and shared purpose.',
  },
  {
    icon: Info,
    title: 'Crafted with Intention',
    description: 'Each creation begins with purpose and patience. Our craftsmen shape every line and curve with thought and precision, ensuring each piece holds meaning beyond its function.',
  },
  {
    icon: Mountain,
    title: 'Materials that Matter',
    description: 'We choose our materials for their story, strength, and spirit. From solid woods to fine textures, every element is selected to age gracefully and carry the mark of enduring quality.',
  },
  {
    icon: Sparkles,
    title: 'The Vision Behind the Form',
    description: 'Our design philosophy bridges timeless elegance with modern innovation. Each piece blends artistry with practicality, creating furniture that feels familiar yet endlessly inspiring.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 section-fade-top-stone"
        style={{
          height: '100px'
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 section-fade-bottom-amber"
        style={{
          height: '100px'
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Info size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Our Essence
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Rooted in craftsmanship, driven by passion for timeless furniture.
          </p>
        </div>

        <div className="mb-12 max-w-5xl mx-auto">
          <div className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={4}
            />
            <p
              className="text-2xl text-gray-700 leading-relaxed text-center"
              style={{ fontFamily: 'Tinos, serif' }}
            >
              Source Jaya was born from a simple belief: furniture should be more than functional, it should inspire, comfort, and endure. Our workshop is where tradition meets innovation, where craftsmanship and creativity shape pieces that speak to the soul and stand the test of time.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 flex flex-col h-full opacity-0 animate-fadeInUp"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: 'forwards',
                }}
              >
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={4}
                />
                <div className="bg-stone-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <Icon size={26} className="text-gray-800" />
                </div>

                <h3
                  className="text-xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {value.title}
                </h3>

                <p
                  className="text-base text-gray-600 leading-relaxed flex-grow"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
