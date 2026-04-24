import { Link } from 'react-router-dom';
import { XCircle, ArrowRight, RotateCcw } from 'lucide-react';

export default function Cancel() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
            Payment cancelled
          </h1>
          <p className="text-navy-600 mb-6">
            Your payment was not completed. Your processed photo is still available if you&apos;d like to try again.
          </p>
          <div className="space-y-3">
            <Link
              to="/"
              className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Try again
            </Link>
            <Link
              to="/"
              className="w-full inline-flex items-center justify-center gap-2 text-navy-600 hover:text-navy-800 font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
