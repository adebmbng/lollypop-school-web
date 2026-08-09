import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/primitives/Button';
import styles from './ScannerPage.module.css';

type ScanOutcome = 'idle' | 'scanning' | 'decoded' | 'invalid';

/**
 * Scanner route. Uses the native BarcodeDetector when present; otherwise lazy
 * imports jsQR as a fallback over a getUserMedia video feed. Manual code entry
 * is always available (works without camera, in low light, on old devices).
 */
export default function ScannerPage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [outcome, setOutcome] = useState<ScanOutcome>('idle');
  const [manualCode, setManualCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;
    let raf = 0;

    async function start() {
      try {
        const hasNative = 'BarcodeDetector' in window;
        if (!hasNative) {
          // Fallback: decode frames with jsQR.
          const { default: jsQR } = await import('jsqr');
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
          if (cancelled || !videoRef.current) return;
          videoRef.current.srcObject = stream;
          await videoRef.current.play();

          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          const loop = () => {
            if (cancelled) return;
            const video = videoRef.current;
            if (video && ctx && video.readyState === video.HAVE_ENOUGH_DATA) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              ctx.drawImage(video, 0, 0);
              const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const code = jsQR(image.data, image.width, image.height, {
                inversionAttempts: 'dontInvert',
              });
              if (code?.data) {
                handleDecoded(code.data);
                return;
              }
            }
            raf = requestAnimationFrame(loop);
          };
          raf = requestAnimationFrame(loop);
        } else {
          // Native BarcodeDetector path.
          setOutcome('scanning');
          const detector = new (
            window as unknown as {
              BarcodeDetector: new () => {
                detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
              };
            }
          ).BarcodeDetector();
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
          if (cancelled || !videoRef.current) return;
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          const loop = async () => {
            if (cancelled) return;
            if (videoRef.current) {
              const codes = await detector.detect(videoRef.current);
              if (codes.length && codes[0].rawValue) {
                handleDecoded(codes[0].rawValue);
                return;
              }
            }
            raf = requestAnimationFrame(loop);
          };
          raf = requestAnimationFrame(loop);
        }
      } catch (e) {
        if (!cancelled) {
          setError('Camera is unavailable. You can enter the code manually below.');
          setOutcome('invalid');
        }
      }
    }

    function handleDecoded(raw: string) {
      const token = extractToken(raw);
      if (token) {
        setOutcome('decoded');
        navigate(`/g/${token}`);
      } else {
        setOutcome('invalid');
      }
    }

    start();
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function extractToken(raw: string): string | null {
    const match = raw.match(/\/g\/([A-Za-z0-9_-]{16,128})/);
    return match ? match[1] : null;
  }

  function submitManual() {
    const token = manualCode.trim();
    if (/^[A-Za-z0-9_-]{16,128}$/.test(token)) {
      navigate(`/g/${token}`);
    } else {
      setError('That code does not look valid. Please check it and try again.');
    }
  }

  return (
    <div className={styles.page}>
      <p className="eyebrow">Scan</p>
      <h1>Open a graduate&apos;s story</h1>
      <p className={styles.deck}>Point your camera at the QR code on the invitation or keepsake.</p>

      <div className={styles.scanner}>
        <video ref={videoRef} className={styles.video} playsInline muted />
        {outcome === 'invalid' ? (
          <p className={styles.error} role="alert">
            We couldn&apos;t read that code. Try again or enter it manually.
          </p>
        ) : null}
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <section className={styles.manual} aria-labelledby="manual-title">
        <h2 id="manual-title">Enter the code manually</h2>
        <div className={styles.manualRow}>
          <input
            type="text"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            placeholder="e.g. Ab12_cdefGhij_klmn"
            aria-label="Profile code"
          />
          <Button onClick={submitManual}>Open</Button>
        </div>
      </section>
    </div>
  );
}
