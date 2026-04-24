import { Upload, Cpu, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload your photo',
    description: 'Take a selfie or upload an existing photo. We accept JPG and PNG files.',
  },
  {
    icon: Cpu,
    title: 'We process it',
    description: 'AI removes the background, replaces it with white, and crops to UK passport spec.',
  },
  {
    icon: Download,
    title: 'Download & apply',
    description: 'Get your 9-digit photo code and enter it directly in your HMPO application.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-12">
          How it works
        </h2>
        <div className="grid sm:grid-cols-3 gap-8 sm:gap-12">
          {steps.map((step, i) => (
            <div key={i} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-50 text-teal-500 mb-4 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <step.icon className="w-7 h-7" />
              </div>
              <div className="text-sm font-bold text-teal-600 mb-1">Step {i + 1}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{step.title}</h3>
              <p className="text-navy-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
