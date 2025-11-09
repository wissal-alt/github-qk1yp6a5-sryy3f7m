import { Mail, Phone, MessageCircle, Instagram } from 'lucide-react';
import ColorBends from '../ColorBends';

const contactMethods = [
  {
    icon: Instagram,
    title: 'Instagram',
    content: '@source_jaya',
    subtitle: 'Follow our journey and DM us for inquiries.',
    link: 'https://www.instagram.com/source_jaya/',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    content: '+62 895 177 50454',
    subtitle: 'Chat with us for fast support.',
    link: 'https://wa.me/6289517750454',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '+62 895 177 50454',
    subtitle: 'Call or text · Reliable daily support.',
    link: 'tel:+6289517750454',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'hello@sourcejaya.com',
    subtitle: 'We reply within 24 hours.',
    link: 'mailto:hello@sourcejaya.com',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen flex flex-col justify-center overflow-hidden py-20 pt-32">
      <ColorBends
        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
        rotation={30}
        speed={0.3}
        scale={1.2}
        frequency={1.4}
        warpStrength={1.2}
        mouseInfluence={0.8}
        parallax={0.6}
        noise={0.08}
        transparent
      />
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 section-fade-top-amber"
        style={{
          height: '100px'
        }}
      />
      <div className="max-w-6xl mx-auto px-6 flex-grow flex flex-col justify-center relative z-20">
        <div className="text-center mb-12">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : '_self'}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center hover:-translate-y-1 cursor-pointer block"
              >
                <div className="inline-flex items-center justify-center bg-gray-900 w-16 h-16 rounded-full mb-4">
                  <Icon size={28} className="text-white" />
                </div>

                <h3
                  className="text-xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {method.title}
                </h3>

                <p
                  className="text-base text-gray-800 font-semibold mb-1"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  {method.content}
                </p>

                <p
                  className="text-sm text-gray-600"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  {method.subtitle}
                </p>
              </a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3
                className="text-2xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                Work Hours
              </h3>
              <div className="space-y-2">
                <p
                  className="text-lg text-gray-700"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  Monday - Saturday
                </p>
                <p
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  08:00 AM – 05:00 PM
                </p>
                <p
                  className="text-base text-gray-600 mt-3"
                  style={{ fontFamily: 'Tinos, serif' }}
                >
                  Closed Sundays
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-white p-4 rounded-2xl shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6666.2872516636!2d110.69687989904153!3d-6.547156733591783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e71190036a8efa5%3A0x8fac93d1dcc36a50!2sSource_Jaya%20Furniture!5e0!3m2!1sen!2sdz!4v1762599421609!5m2!1sen!2sdz"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: '0.75rem' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <footer className="w-full py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-t border-gray-300 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Volkhov, serif' }}>
                  Source Jaya
                </h4>
                <p className="text-sm text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
                  Crafting timeless furniture in Jepara since decades. Every piece tells a story of human touch and devotion.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Volkhov, serif' }}>
                  Quick Links
                </h4>
                <ul className="space-y-2 text-sm text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
                  <li>
                    <button
                      onClick={() => {
                        const element = document.getElementById('home');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="hover:text-gray-900 transition-colors cursor-pointer text-left"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        const element = document.getElementById('collections');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="hover:text-gray-900 transition-colors cursor-pointer text-left"
                    >
                      Collections
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        const element = document.getElementById('products');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="hover:text-gray-900 transition-colors cursor-pointer text-left"
                    >
                      Products
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        const element = document.getElementById('about');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="hover:text-gray-900 transition-colors cursor-pointer text-left"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        const element = document.getElementById('contact');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="hover:text-gray-900 transition-colors cursor-pointer text-left"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Volkhov, serif' }}>
                  Connect
                </h4>
                <ul className="space-y-2 text-sm text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
                  <li>
                    <a href="https://www.instagram.com/source_jaya/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/6289517750454" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a href="tel:+6289517750454" className="hover:text-gray-900 transition-colors">
                      Phone
                    </a>
                  </li>
                  <li>
                    <a href="mailto:hello@sourcejaya.com" className="hover:text-gray-900 transition-colors">
                      Email
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Tinos, serif' }}>
                &copy; {new Date().getFullYear()} Source Jaya. All rights reserved.
              </p>
              <p className="text-base" style={{ fontFamily: 'Tinos, serif' }}>
                Powered by{' '}
                <a
                  href="https://wissi.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold relative inline-block wissi-link"
                  style={{
                    color: '#8b5cf6',
                    textShadow: '0 0 10px rgba(139, 92, 246, 0.5)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Wissi
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
