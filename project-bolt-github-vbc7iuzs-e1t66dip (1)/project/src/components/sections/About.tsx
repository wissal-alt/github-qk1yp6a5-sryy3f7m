import { Info, Heart, Users, Target } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'Every piece we create is infused with love for the craft and respect for tradition.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We work with local artisans, supporting families and preserving ancient techniques.',
  },
  {
    icon: Target,
    title: 'Excellence',
    description: 'We never compromise on quality, ensuring every detail meets our exacting standards.',
  },
];

export default function About() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
      <div className="max-w-6xl mx-auto px-6">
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

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <p
            className="text-2xl text-gray-700 leading-relaxed mb-6"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Source Jaya was born from a simple belief: furniture should be more than functional.
            It should inspire, comfort, and endure. For over two decades, we've dedicated ourselves
            to this vision, creating pieces that become cherished parts of our customers' lives.
          </p>

          <p
            className="text-2xl text-gray-700 leading-relaxed"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Our workshop is where tradition meets innovation. Master craftsmen work alongside young
            apprentices, passing down techniques perfected over generations while embracing modern
            design sensibilities. Every piece of wood is carefully selected, every joint meticulously
            fitted, every finish lovingly applied.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="bg-gray-900 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon size={32} className="text-white" />
                </div>

                <h3
                  className="text-2xl font-bold text-gray-900 mb-4"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {value.title}
                </h3>

                <p
                  className="text-xl text-gray-600 leading-relaxed"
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
