import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Download, Copy, Check, Package, ArrowRight } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';
import { downloadBlob } from '../utils/processPhoto';

export default function Success() {
  const [searchParams] = useSearchParams();
  const photoCode = searchParams.get('code') || '';
  const [copied, setCopied] = useState(false);
  const [order, setOrder] = useState<{ product_type: string; paid: boolean } | null>(null);

  useEffect(() => {
    if (!photoCode) return;
    supabase
      .from('photo_orders')
      .select('product_type, paid')
      .eq('photo_code', photoCode)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setOrder(data);
      });
  }, [photoCode]);

  const formattedCode = photoCode
    ? `${photoCode.slice(0, 3)}-${photoCode.slice(3, 6)}-${photoCode.slice(6, 9)}`
    : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    // Create a placeholder download — in production this would fetch the stored processed photo
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 900, 1200);
      ctx.fillStyle = '#1a2744';
      ctx.font = '24px DM Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UK Passport Photo', 450, 580);
      ctx.font = '18px DM Sans, sans-serif';
      ctx.fillText(`Code: ${formattedCode}`, 450, 620);
    }
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, `passport-photo-${photoCode}.jpg`);
    }, 'image/jpeg', 0.95);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 mb-4">
            <Check className="w-8 h-8 text-teal-600" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
            Payment successful
          </h1>
          <p className="text-navy-600 mb-6">
            Your passport photo is ready. Use the code below in your HMPO application.
          </p>

          <div className="bg-navy-50 rounded-xl p-5 mb-6">
            <p className="text-xs font-medium text-navy-500 uppercase tracking-wider mb-2">
              Your photo code
            </p>
            <p className="text-3xl font-bold text-navy-900 tracking-widest font-mono">
              {formattedCode || 'N/A'}
            </p>
            <button
              onClick={handleCopy}
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy code'}
            </button>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleDownload}
              className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <Download className="w-5 h-5" />
              Download photo
            </button>

            {order?.product_type === 'digital' && (
              <Link
                to="/"
                className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <Package className="w-5 h-5" />
                Add printed copies (+&pound;3.99)
              </Link>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-navy-100">
            <h3 className="text-sm font-semibold text-navy-900 mb-2">How to use your code</h3>
            <ol className="text-sm text-navy-600 text-left space-y-2">
              <li className="flex gap-2">
                <span className="shrink-0 w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">1</span>
                Go to the HMPO online passport application
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">2</span>
                When asked, select &ldquo;I have a photo code&rdquo;
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">3</span>
                Enter your 9-digit code: <strong>{formattedCode}</strong>
              </li>
            </ol>
          </div>
        </div>

        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1 text-sm text-navy-500 hover:text-navy-700 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
