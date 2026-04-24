import { useCallback, useRef, useState } from 'react';
import { Camera, ImagePlus, X } from 'lucide-react';

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
}

export default function UploadZone({ onFileSelected, isProcessing }: UploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;
      setFileName(file.name);
      const url = URL.createObjectURL(file);
      setPreview(url);
      onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clearPreview = useCallback(() => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileName(null);
    if (inputRef.current) inputRef.current.value = '';
  }, [preview]);

  return (
    <section id="upload" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-3">
          Upload your photo
        </h2>
        <p className="text-navy-600 text-center mb-8">
          Use a well-lit photo with a plain background for best results
        </p>

        {preview ? (
          <div className="relative bg-white rounded-2xl shadow-lg p-4">
            <button
              onClick={clearPreview}
              disabled={isProcessing}
              className="absolute top-3 right-3 z-10 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              <X className="w-4 h-4 text-navy-700" />
            </button>
            <img
              src={preview}
              alt="Uploaded preview"
              className="w-full max-h-80 object-contain rounded-xl"
            />
            {fileName && (
              <p className="text-sm text-navy-500 mt-2 text-center truncate">{fileName}</p>
            )}
          </div>
        ) : (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`relative flex flex-col items-center justify-center gap-4 py-16 px-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200 ${
              isDragOver
                ? 'border-teal-500 bg-teal-50'
                : 'border-navy-200 bg-white hover:border-teal-400 hover:bg-teal-50/50'
            }`}
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-50 text-navy-400">
              <ImagePlus className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="text-navy-800 font-semibold text-lg">
                Drag & drop your photo here
              </p>
              <p className="text-navy-500 text-sm mt-1">or click to browse files</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-navy-400">
              <Camera className="w-4 h-4" />
              <span>On mobile, this opens your camera</span>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              capture="user"
              onChange={handleChange}
              className="hidden"
            />
          </div>
        )}
      </div>
    </section>
  );
}
