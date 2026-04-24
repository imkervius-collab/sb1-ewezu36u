import { CreditCard, Package } from 'lucide-react';
import { openPaymentLink } from '../utils/stripe';

export default function OrderButtons() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl font-bold text-navy-900 mb-3">Choose your option</h2>
        <p className="text-navy-600 mb-8">Instant delivery after payment</p>
        <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          <button
            onClick={() => openPaymentLink('digital')}
            className="flex flex-col items-center gap-3 bg-white border-2 border-navy-200 hover:border-teal-500 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg group"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-navy-900">Digital Code</p>
              <p className="text-2xl font-bold text-teal-600">&pound;4.99</p>
              <p className="text-xs text-navy-500 mt-1">9-digit code + digital download</p>
            </div>
          </button>

          <button
            onClick={() => openPaymentLink('bundle')}
            className="relative flex flex-col items-center gap-3 bg-white border-2 border-navy-200 hover:border-teal-500 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg group"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-xs font-bold px-3 py-0.5 rounded-full">
              Best value
            </div>
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-navy-900">Digital + 4 Prints</p>
              <p className="text-2xl font-bold text-teal-600">&pound;8.98</p>
              <p className="text-xs text-navy-500 mt-1">Code + download + 4 printed copies posted</p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
