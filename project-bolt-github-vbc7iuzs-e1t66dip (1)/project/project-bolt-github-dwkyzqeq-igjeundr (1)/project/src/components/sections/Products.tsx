import { Package, Award, Shield, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Only the finest materials sourced from trusted suppliers worldwide.',
  },
  {
    icon: Shield,
    title: 'Built to Last',
    description: 'Every piece comes with our lifetime craftsmanship guarantee.',
  },
  {
    icon: Sparkles,
    title: 'Unique Design',
    description: 'Limited editions and custom options for the discerning eye.',
  },
];

export default function Products() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-stone-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <Package size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            The Signature Line
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Handcrafted creations built to last and made to inspire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center bg-gray-900 w-20 h-20 rounded-full mb-6">
                  <Icon size={36} className="text-white" />
                </div>

                <h3
                  className="text-2xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {feature.title}
                </h3>

                <p
                  className="text-xl text-gray-600"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="prose max-w-none">
            <p
              className="text-xl text-gray-700 leading-relaxed mb-6"
              style={{ fontFamily: 'Tinos, serif' }}
            >
              Each piece in our signature line represents countless hours of dedicated craftsmanship.
              From the initial sketch to the final polish, our artisans pour their expertise and passion
              into creating furniture that doesn't just fill a space—it transforms it.
            </p>

            <p
              className="text-xl text-gray-700 leading-relaxed"
              style={{ fontFamily: 'Tinos, serif' }}
            >
              Our collection ranges from contemporary minimalist designs to classic statement pieces,
              all unified by our commitment to exceptional quality and timeless beauty. Whether you're
              furnishing a single room or an entire home, Source Jaya brings sophistication and soul to
              every corner.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
