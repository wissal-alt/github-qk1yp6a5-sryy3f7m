import { Palette, MessageSquare, Ruler, Home, Sparkles, X } from 'lucide-react';
import { GlowingEffect } from '../ui/glowing-effect';
import { useState } from 'react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Share Your Story',
    description: 'Your journey begins with conversation. Tell us about your lifestyle, the atmosphere you dream of, and how each space should feel. The more we understand your world, the more personal your design becomes.',
  },
  {
    icon: Ruler,
    title: 'Design That Fits',
    description: 'Our team visits your space, takes precise measurements, and crafts a layout that truly fits your flow. Every detail is considered — proportions, light, and the way you live each day.',
  },
  {
    icon: Sparkles,
    title: 'Choose the Details',
    description: 'From fine woods to soft fabrics and timeless finishes, you\'ll explore materials that define your space\'s character. Together, we curate elements that reflect your taste and comfort.',
  },
  {
    icon: Home,
    title: 'From Vision to Reality',
    description: 'Once approved, your design is handcrafted by our artisans and delivered with care. Every curve and finish reflects your individuality — a creation meant to last and inspire.',
  },
];

export default function Consultation() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setIsModalOpen(false);
    setShowSuccessModal(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOpenModal = () => {
    if (isSubmitted) {
      setShowSuccessModal(true);
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <section id="consultation" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-white to-amber-50 py-20 pt-32">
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
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="text-center mb-16">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500"
              >
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={4}
                />
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-br from-amber-100 to-stone-100 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon size={36} className="text-gray-900" />
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-2xl font-bold text-gray-900 mb-3"
                      style={{ fontFamily: 'Volkhov, serif' }}
                    >
                      {step.title}
                    </h3>

                    <p
                      className="text-base text-gray-700 leading-relaxed"
                      style={{ fontFamily: 'Tinos, serif' }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-white to-stone-50 rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 p-8 mb-8">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={4}
            />
            <h3
              className="text-2xl font-bold text-gray-900 mb-6 text-center"
              style={{ fontFamily: 'Volkhov, serif' }}
            >
              Why Choose a Consultation?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-base text-gray-700 leading-relaxed" style={{ fontFamily: 'Tinos, serif' }}>
                  Gain expert insight into layout, balance, and space harmony.
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-base text-gray-700 leading-relaxed" style={{ fontFamily: 'Tinos, serif' }}>
                  Feel textures, finishes, and colors in person at our studio.
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-base text-gray-700 leading-relaxed" style={{ fontFamily: 'Tinos, serif' }}>
                  Visualize your dream interior with detailed 3D renderings.
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-base text-gray-700 leading-relaxed" style={{ fontFamily: 'Tinos, serif' }}>
                  Get a clear timeline and honest cost estimate before production begins.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={handleOpenModal}
              className="bg-gradient-to-r from-amber-800 to-amber-600 text-white px-16 py-5 rounded-2xl text-xl font-bold hover:from-amber-900 hover:to-amber-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 transform"
              style={{ fontFamily: 'Volkhov, serif' }}
            >
              Share Your Vision
            </button>
          </div>
        </div>
      </div>

      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full p-8"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '500px' }}
          >
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 bg-gray-100 rounded-full p-2 hover:bg-gray-200 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} className="text-gray-900" />
            </button>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-800 to-amber-600 rounded-full mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3
                className="text-2xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                {isSubmitted ? 'Your message was successfully sent!' : 'You already submitted your vision.'}
              </h3>

              <p
                className="text-lg text-gray-700 mb-6"
                style={{ fontFamily: 'Tinos, serif' }}
              >
                {isSubmitted ? "Thank you for sharing your vision. We'll reply shortly." : "We'll get back to you soon!"}
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="bg-gradient-to-r from-amber-800 to-amber-600 text-white px-8 py-3 rounded-xl text-base font-bold hover:from-amber-900 hover:to-amber-700 transition-all duration-300 shadow-lg"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '600px', maxHeight: '95vh' }}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-gray-100 rounded-full p-2 hover:bg-gray-200 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} className="text-gray-900" />
            </button>

            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(95vh - 2rem)' }}>
              <div className="text-center mb-8">
                <p
                  className="text-lg text-gray-700 leading-relaxed"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  We're excited to hear your ideas. Share your vision and let us help turn it into something tangible and inspiring.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-bold text-gray-900 mb-2"
                      style={{ fontFamily: 'Volkhov, serif' }}
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all"
                      style={{ fontFamily: 'Tinos, serif' }}
                      placeholder="Your first name here"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-sm font-bold text-gray-900 mb-2"
                      style={{ fontFamily: 'Volkhov, serif' }}
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all"
                      style={{ fontFamily: 'Tinos, serif' }}
                      placeholder="Your last name (optional)"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-bold text-gray-900 mb-2"
                    style={{ fontFamily: 'Volkhov, serif' }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all"
                    style={{ fontFamily: 'Tinos, serif' }}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-bold text-gray-900 mb-2"
                    style={{ fontFamily: 'Volkhov, serif' }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all"
                    style={{ fontFamily: 'Tinos, serif' }}
                    placeholder="Optional: phone number"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-bold text-gray-900 mb-2"
                    style={{ fontFamily: 'Volkhov, serif' }}
                  >
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all resize-none"
                    style={{ fontFamily: 'Tinos, serif' }}
                    placeholder="Share your design ideas, style preferences, space details, or anything else that helps us understand your vision..."
                  />
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-amber-800 to-amber-600 text-white px-12 py-4 rounded-xl text-lg font-bold hover:from-amber-900 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                    style={{ fontFamily: 'Volkhov, serif' }}
                  >
                    Send Your Vision
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
