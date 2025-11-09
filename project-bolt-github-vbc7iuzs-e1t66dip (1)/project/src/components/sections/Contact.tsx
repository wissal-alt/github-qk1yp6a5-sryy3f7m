import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: ['+1 (555) 123-4567', 'Mon-Sat: 9AM - 6PM'],
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['hello@sourcejaya.com', 'We reply within 24 hours'],
  },
  {
    icon: MapPin,
    title: 'Showroom',
    details: ['123 Craftsman Avenue', 'Design District, NY 10001'],
  },
  {
    icon: Clock,
    title: 'Hours',
    details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 4PM'],
  },
];

export default function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-stone-50 py-20 pt-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Mail size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Let's Connect
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            We're here to listen, collaborate, and create with you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center bg-gray-900 w-16 h-16 rounded-full mb-4">
                  <Icon size={28} className="text-white" />
                </div>

                <h3
                  className="text-xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {info.title}
                </h3>

                {info.details.map((detail, idx) => (
                  <p
                    key={idx}
                    className="text-lg text-gray-600"
                    style={{ fontFamily: 'Tinos, serif' }}
                  >
                    {detail}
                  </p>
                ))}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <h3
            className="text-3xl font-bold text-gray-900 mb-8 text-center"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Send Us a Message
          </h3>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200"
                  style={{ fontFamily: 'Tinos, serif' }}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200"
                  style={{ fontFamily: 'Tinos, serif' }}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-sm font-bold text-gray-700 mb-2"
                style={{ fontFamily: 'Bigshot One, cursive' }}
              >
                Subject
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200"
                style={{ fontFamily: 'Tinos, serif' }}
                placeholder="What can we help you with?"
              />
            </div>

            <div>
              <label
                className="block text-sm font-bold text-gray-700 mb-2"
                style={{ fontFamily: 'Bigshot One, cursive' }}
              >
                Message
              </label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 resize-none"
                style={{ fontFamily: 'Tinos, serif' }}
                placeholder="Tell us about your project or ask us anything..."
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-gray-900 text-white px-12 py-4 rounded-xl text-lg font-bold hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-2xl"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
