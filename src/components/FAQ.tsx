import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Is this accepted by HMPO?',
    answer:
      'Yes. Our photos meet all HMPO digital passport photo requirements: white background, correct dimensions (900x1200px), and proper face positioning. We use AI to ensure compliance.',
  },
  {
    question: 'How do I use the photo code?',
    answer:
      'When you apply for a passport online through the HMPO website, you will be asked if you have a photo code. Enter your 9-digit code and your photo will be retrieved automatically.',
  },
  {
    question: 'What if my photo is rejected?',
    answer:
      'We offer a full money-back guarantee. If HMPO rejects your photo, contact us with proof of rejection and we will refund your payment in full.',
  },
  {
    question: 'Can I use a selfie?',
    answer:
      'Yes, but for best results use a selfie taken in good lighting with a plain background. Avoid strong shadows, sunglasses, or head coverings (unless worn for religious reasons).',
  },
  {
    question: 'How long is the code valid?',
    answer:
      'Your 9-digit photo code is valid for 30 days from the date of purchase. We recommend using it as soon as possible when starting your passport application.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-10">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-navy-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium text-navy-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-navy-400 shrink-0 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === i ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <p className="px-5 pb-4 text-sm text-navy-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
