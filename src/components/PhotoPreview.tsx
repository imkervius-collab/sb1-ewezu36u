import { Loader2, AlertCircle, RotateCcw } from 'lucide-react';

interface PhotoPreviewProps {
  originalUrl: string | null;
  processedUrl: string | null;
  isProcessing: boolean;
  error: string | null;
  onRetake: () => void;
}

export default function PhotoPreview({
  originalUrl,
  processedUrl,
  isProcessing,
  error,
  onRetake,
}: PhotoPreviewProps) {
  if (isProcessing) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-50 mb-4">
            <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-navy-900 mb-2">Processing your photo</h3>
          <p className="text-navy-500">
            Removing background and adjusting to UK passport specifications...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-xl font-semibold text-navy-900 mb-2">Photo rejected</h3>
          <p className="text-navy-500 mb-6">{error}</p>
          <button
            onClick={onRetake}
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-medium px-6 py-3 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!originalUrl || !processedUrl) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-serif text-3xl font-bold text-navy-900 text-center mb-3">
          Your processed photo
        </h2>
        <p className="text-navy-600 text-center mb-8">
          Verify the result before purchasing
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-sm font-medium text-navy-500 mb-2 text-center">Original</p>
            <img
              src={originalUrl}
              alt="Original photo"
              className="w-full rounded-xl object-contain max-h-80"
            />
          </div>
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-sm font-medium text-navy-500 mb-2 text-center">Passport ready</p>
            <img
              src={processedUrl}
              alt="Processed passport photo"
              className="w-full rounded-xl object-contain max-h-80 bg-white"
            />
          </div>
        </div>
        <div className="text-center mt-6">
          <button
            onClick={onRetake}
            className="inline-flex items-center gap-2 text-navy-600 hover:text-navy-800 font-medium text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Retake photo
          </button>
        </div>
      </div>
    </section>
  );
}
