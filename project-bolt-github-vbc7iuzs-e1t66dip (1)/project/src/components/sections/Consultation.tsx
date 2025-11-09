import { Palette, Calendar, MessageSquare, Ruler } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Share Your Vision',
    description: 'Tell us about your space, style preferences, and functional needs.',
  },
  {
    icon: Ruler,
    title: 'Design & Measure',
    description: 'We create detailed designs and take precise measurements of your space.',
  },
  {
    icon: Palette,
    title: 'Select Materials',
    description: 'Choose from our premium woods, fabrics, and finishes.',
  },
  {
    icon: Calendar,
    title: 'Craft & Deliver',
    description: 'Our artisans bring your vision to life and deliver it perfectly.',
  },
];

export default function Consultation() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Palette size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Craft Your Vision
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Turn your dream furniture into reality with our design experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="absolute -top-4 -left-4 bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold" style={{ fontFamily: 'Volkhov, serif' }}>
                    {index + 1}
                  </div>

                  <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mt-4">
                    <Icon size={32} className="text-gray-900" />
                  </div>

                  <h3
                    className="text-2xl font-bold text-gray-900 mb-3"
                    style={{ fontFamily: 'Volkhov, serif' }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="text-lg text-gray-600 leading-relaxed"
                    style={{ fontFamily: 'Tinos, serif' }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <h3
            className="text-3xl font-bold text-gray-900 mb-6 text-center"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Why Choose a Consultation?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
              <p className="text-xl text-gray-700" style={{ fontFamily: 'Tinos, serif' }}>
                Get expert advice on space planning and furniture placement
              </p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
              <p className="text-xl text-gray-700" style={{ fontFamily: 'Tinos, serif' }}>
                Explore materials and finishes in person at our showroom
              </p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
              <p className="text-xl text-gray-700" style={{ fontFamily: 'Tinos, serif' }}>
                Receive detailed 3D renderings of your custom design
              </p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
              <p className="text-xl text-gray-700" style={{ fontFamily: 'Tinos, serif' }}>
                Get accurate pricing and timeline estimates
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              className="bg-gray-900 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-2xl"
              style={{ fontFamily: 'Volkhov, serif' }}
            >
              Schedule Your Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
