import { Layers, Sofa, Bed, Lamp, Home } from 'lucide-react';

const collections = [
  {
    icon: Sofa,
    title: 'Living Room',
    description: 'Elegant sofas, coffee tables, and entertainment units that define modern comfort.',
  },
  {
    icon: Bed,
    title: 'Bedroom',
    description: 'Restful sanctuaries with beds, wardrobes, and nightstands crafted for serenity.',
  },
  {
    icon: Home,
    title: 'Dining',
    description: 'Tables and chairs where families gather and memories are created.',
  },
  {
    icon: Lamp,
    title: 'Accent Pieces',
    description: 'Decorative items and statement pieces that complete your space.',
  },
];

export default function Collections() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Layers size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Curated Selections
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Discover pieces that tell stories of beauty, comfort, and class.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, index) => {
            const Icon = collection.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="bg-gray-900 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon size={32} className="text-white" />
                </div>

                <h3
                  className="text-3xl font-bold text-gray-900 mb-4"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {collection.title}
                </h3>

                <p
                  className="text-xl text-gray-600 leading-relaxed"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  {collection.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
