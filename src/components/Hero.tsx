import { Upload, Shield } from 'lucide-react';

interface HeroProps {
  onUploadClick: () => void;
}

export default function Hero({ onUploadClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-5xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-teal-300 mb-6">
          <Shield className="w-4 h-4" />
          HMPO Compliant Digital Passport Photos
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
          UK Passport Photo
          <span className="block text-teal-400">&pound;4.99, Instant Digital Code</span>
        </h1>
        <p className="text-lg sm:text-xl text-navy-200 max-w-2xl mx-auto mb-8">
          Compliant with HMPO requirements. No photo booth needed. Upload, process, and receive your code in minutes.
        </p>
        <button
          onClick={onUploadClick}
          className="inline-flex items-center gap-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:-translate-y-0.5"
        >
          <Upload className="w-5 h-5" />
          Upload Your Photo
        </button>
        <p className="mt-4 text-sm text-navy-300">
          Free to try &mdash; pay only when you&apos;re happy with the result
        </p>
      </div>
    </section>
  );
}
