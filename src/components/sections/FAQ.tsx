import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What materials do you use in your furniture?',
    answer: 'We use premium solid hardwoods including teak, mahogany, and oak, sourced from sustainable forests. Our upholstery features top-grain leather and high-grade fabrics. All materials are carefully selected for durability and beauty.',
  },
  {
    question: 'How long does custom furniture take?',
    answer: 'Custom pieces typically take 8-12 weeks from design approval to delivery. This timeline allows our craftsmen to give your furniture the attention and care it deserves. Rush orders may be available for an additional fee.',
  },
  {
    question: 'Do you offer delivery and installation?',
    answer: 'Yes, we provide white-glove delivery and professional installation services. Our team ensures your furniture arrives safely and is perfectly positioned in your space. Delivery is available nationwide.',
  },
  {
    question: 'What is your warranty policy?',
    answer: 'All Source Jaya furniture comes with a lifetime craftsmanship warranty. We stand behind the quality of our work. Normal wear and tear is expected, but structural issues due to craftsmanship will be repaired or replaced at no cost.',
  },
  {
    question: 'Can I request custom modifications?',
    answer: 'Absolutely! We specialize in custom work. Whether you need specific dimensions, wood types, finishes, or design elements, our team will work with you to create furniture that perfectly matches your vision and space.',
  },
  {
    question: 'How do I care for my furniture?',
    answer: 'Each piece comes with detailed care instructions. Generally, regular dusting and occasional conditioning for wood or leather is sufficient. Avoid direct sunlight and extreme temperature changes. We also offer professional maintenance services.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-stone-50 py-20 pt-32">
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 section-fade-top-amber"
        style={{
          height: '100px'
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 section-fade-bottom-stone"
        style={{
          height: '100px'
        }}
      />
      <div className="max-w-4xl mx-auto px-6 relative z-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <HelpCircle size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Answers You Can Trust
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Everything you need to know before bringing our art home.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <h3
                  className="text-xl font-bold text-gray-900 pr-4"
                  style={{ fontFamily: 'Volkhov, serif' }}
                >
                  {faq.question}
                </h3>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-gray-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6">
                  <p
                    className="text-xl text-gray-700 leading-relaxed"
                    style={{ fontFamily: 'Tinos, serif' }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
