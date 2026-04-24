import { useCallback, useState } from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import UploadZone from '../components/UploadZone';
import PhotoPreview from '../components/PhotoPreview';
import OrderButtons from '../components/OrderButtons';
import TrustBadges from '../components/TrustBadges';
import FAQ from '../components/FAQ';
import { removeBackground, processToPassportSpec, generatePhotoCode } from '../utils/processPhoto';
import { supabase } from '../utils/supabaseClient';

type AppState = 'idle' | 'processing' | 'done' | 'error';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [photoCode, setPhotoCode] = useState<string>('');

  const scrollToUpload = () => {
    document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileSelected = useCallback(async (file: File) => {
    setAppState('processing');
    setError(null);
    setOriginalUrl(URL.createObjectURL(file));

    try {
      const noBgBlob = await removeBackground(file);
      const passportBlob = await processToPassportSpec(noBgBlob);
      const url = URL.createObjectURL(passportBlob);
      setProcessedUrl(url);

      const code = generatePhotoCode();
      setPhotoCode(code);

      // Store the order in Supabase
      const { error: dbError } = await supabase.from('photo_orders').insert({
        photo_code: code,
        product_type: 'digital',
        paid: false,
      });

      if (dbError) {
        // Non-fatal — the photo code still works locally
        console.error('Failed to save order:', dbError);
      }

      setAppState('done');
    } catch (err) {
      setAppState('error');
      setError(
        err instanceof Error
          ? err.message
          : 'We couldn\'t process this photo. Please try again with better lighting.'
      );
    }
  }, []);

  const handleRetake = useCallback(() => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setAppState('idle');
    setOriginalUrl(null);
    setProcessedUrl(null);
    setError(null);
    setPhotoCode('');
  }, [originalUrl, processedUrl]);

  return (
    <main>
      <Hero onUploadClick={scrollToUpload} />
      <HowItWorks />

      {(appState === 'idle' || appState === 'processing') && (
        <UploadZone onFileSelected={handleFileSelected} isProcessing={appState === 'processing'} />
      )}

      {(appState === 'processing' || appState === 'error') && (
        <PhotoPreview
          originalUrl={originalUrl}
          processedUrl={processedUrl}
          isProcessing={appState === 'processing'}
          error={error}
          onRetake={handleRetake}
        />
      )}

      {appState === 'done' && (
        <>
          <PhotoPreview
            originalUrl={originalUrl}
            processedUrl={processedUrl}
            isProcessing={false}
            error={null}
            onRetake={handleRetake}
          />
          <OrderButtons />
        </>
      )}

      <TrustBadges />
      <FAQ />
    </main>
  );
}
