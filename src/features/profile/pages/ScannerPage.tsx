import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ActionGroup,
  GuestPageFrame,
  KeepsakeCard,
  StoryIntro,
  TrustPanel,
} from '@/components/story';
import { Button } from '@/components/primitives/Button';
import styles from './ScannerPage.module.css';

type ScanOutcome = 'idle' | 'scanning' | 'decoded' | 'invalid';

type BarcodeDetectorLike = {
  detect: (video: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
};

type BarcodeDetectorConstructor = new () => BarcodeDetectorLike;

function getNativeBarcodeDetector(): BarcodeDetectorConstructor | null {
  const browserWindow = window as Window & {
    BarcodeDetector?: BarcodeDetectorConstructor;
  };
  return browserWindow.BarcodeDetector ?? null;
}

function extractToken(raw: string): string | null {
  const match = raw.match(/\/g\/([A-Za-z0-9_-]{16,128})/);
  return match ? match[1] : null;
}

/**
 * Scanner route. Camera work starts only after an explicit button press;
 * manual code entry remains the equal, no-permission path for every device.
 */
export default function ScannerPage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const scanSessionRef = useRef(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [outcome, setOutcome] = useState<ScanOutcome>('idle');
  const [manualCode, setManualCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const releaseCamera = useCallback(() => {
    scanSessionRef.current += 1;
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  useEffect(() => releaseCamera, [releaseCamera]);

  const handleDecoded = useCallback(
    (raw: string) => {
      const token = extractToken(raw);
      releaseCamera();
      setCameraActive(false);
      if (token) {
        setOutcome('decoded');
        navigate(`/g/${token}`);
      } else {
        setOutcome('invalid');
        setError('We could not read a private profile link from that QR code.');
      }
    },
    [navigate, releaseCamera],
  );

  const startCamera = useCallback(async () => {
    releaseCamera();
    setError(null);
    setOutcome('scanning');
    setCameraActive(true);
    const session = ++scanSessionRef.current;

    try {
      const mediaDevices = navigator.mediaDevices;
      if (!mediaDevices?.getUserMedia) throw new Error('Camera API unavailable');
      const stream = await mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: 'environment' },
      });

      if (scanSessionRef.current !== session || !videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();

      if (scanSessionRef.current !== session) return;

      const nativeDetector = getNativeBarcodeDetector();
      if (nativeDetector) {
        const detector = new nativeDetector();
        const detectFrame = async () => {
          if (scanSessionRef.current !== session || !videoRef.current) return;
          const codes = await detector.detect(videoRef.current);
          if (codes.length && codes[0].rawValue) {
            handleDecoded(codes[0].rawValue);
            return;
          }
          animationRef.current = requestAnimationFrame(() => void detectFrame());
        };
        animationRef.current = requestAnimationFrame(() => void detectFrame());
        return;
      }

      // Load the fallback decoder only after the visitor chooses the camera.
      const { default: jsQR } = await import('jsqr');
      if (scanSessionRef.current !== session) return;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d', { willReadFrequently: true });
      const decodeFrame = () => {
        if (scanSessionRef.current !== session) return;
        const activeVideo = videoRef.current;
        if (activeVideo && context && activeVideo.readyState === activeVideo.HAVE_ENOUGH_DATA) {
          canvas.width = activeVideo.videoWidth;
          canvas.height = activeVideo.videoHeight;
          context.drawImage(activeVideo, 0, 0);
          const image = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(image.data, image.width, image.height, {
            inversionAttempts: 'dontInvert',
          });
          if (code?.data) {
            handleDecoded(code.data);
            return;
          }
        }
        animationRef.current = requestAnimationFrame(decodeFrame);
      };
      animationRef.current = requestAnimationFrame(decodeFrame);
    } catch {
      if (scanSessionRef.current !== session) return;
      releaseCamera();
      setCameraActive(false);
      setOutcome('invalid');
      setError('Camera access is unavailable. You can still enter the code manually.');
    }
  }, [handleDecoded, releaseCamera]);

  function stopCamera() {
    releaseCamera();
    setCameraActive(false);
    setOutcome('idle');
    setError(null);
  }

  function submitManual() {
    const token = manualCode.trim();
    if (/^[A-Za-z0-9_-]{16,128}$/.test(token)) {
      releaseCamera();
      setOutcome('decoded');
      navigate(`/g/${token}`);
    } else {
      setOutcome('invalid');
      setError('That code does not look valid. Please check it and try again.');
    }
  }

  return (
    <GuestPageFrame
      theme="trust"
      className={styles.page}
      ariaLabelledBy="scanner-title"
      routeCode="PROFILE / 00"
      routeLabel="QR scanner"
      nextStep={
        <Button asChild variant="secondary">
          <a href="#manual-title">Enter the code manually</a>
        </Button>
      }
    >
      <StoryIntro
        eyebrow="Private QR access"
        title={<span id="scanner-title">Open a graduate&apos;s story</span>}
        lead="Scan a private QR code, or enter its access code below. Either path works without camera permission."
      />

      <KeepsakeCard tone="ink">
        <section className={styles.cameraCard} aria-labelledby="camera-title">
          <div className={styles.cameraCopy}>
            <p className="eyebrow">Optional camera path</p>
            <h2 id="camera-title">Use your camera</h2>
            <p>
              The camera stays on this device. We look only for a QR code; we do not record, upload,
              or identify anyone.
            </p>
          </div>

          <div className={styles.scanner} data-scan-state={cameraActive ? 'active' : 'idle'}>
            {cameraActive ? (
              <>
                <video
                  ref={videoRef}
                  className={styles.video}
                  playsInline
                  muted
                  aria-label="QR camera preview"
                />
                <span className={styles.scanFrame} aria-hidden="true">
                  <span />
                </span>
              </>
            ) : (
              <div className={styles.previewPlaceholder}>
                <span className={styles.previewIcon} aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M9 18v-3a6 6 0 0 1 6-6h3M30 9h3a6 6 0 0 1 6 6v3M39 30v3a6 6 0 0 1-6 6h-3M18 39h-3a6 6 0 0 1-6-6v-3" />
                    <path d="M17 17h5v5h-5zM26 17h5v5h-5zM17 26h5v5h-5zM28 28h3v3h-3z" />
                  </svg>
                </span>
                <p>Camera is off until you choose to turn it on.</p>
              </div>
            )}
          </div>

          {outcome === 'scanning' ? (
            <p className={styles.status} role="status">
              Looking for a QR code…
            </p>
          ) : null}
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}
          {outcome === 'invalid' && !error ? (
            <p className={styles.error} role="alert">
              We couldn&apos;t read that code. Try again or enter it manually.
            </p>
          ) : null}

          <ActionGroup ariaLabel="Camera actions" align="center">
            {cameraActive ? (
              <Button onClick={stopCamera} variant="secondary">
                Continue without camera
              </Button>
            ) : (
              <Button onClick={() => void startCamera()} size="lg">
                {error ? 'Try camera again' : 'Use camera'}
              </Button>
            )}
          </ActionGroup>
        </section>
      </KeepsakeCard>

      <KeepsakeCard tone="cream">
        <section className={styles.manual} aria-labelledby="manual-title">
          <p className="eyebrow">Always available</p>
          <h2 id="manual-title">Enter the code manually</h2>
          <p>Type the letters and numbers printed below the QR code.</p>
          <form
            className={styles.manualForm}
            onSubmit={(event) => {
              event.preventDefault();
              submitManual();
            }}
          >
            <label htmlFor="profile-code">Profile code</label>
            <div className={styles.manualRow}>
              <input
                id="profile-code"
                type="text"
                value={manualCode}
                onChange={(event) => setManualCode(event.target.value)}
                placeholder="e.g. Ab12_cdefGhij_klmn"
                autoComplete="off"
                spellCheck={false}
                inputMode="text"
              />
              <Button type="submit">Open story</Button>
            </div>
          </form>
        </section>
      </KeepsakeCard>

      <TrustPanel title="No camera? No problem.">
        <p>
          A valid private code is all you need. If a link has expired or been revoked, no graduate
          details are shown and you can ask the school for a fresh one.
        </p>
      </TrustPanel>

      <ActionGroup ariaLabel="Scanner navigation" align="center">
        <Button asChild variant="ghost">
          <Link to="/privacy">Read the privacy promise</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/">Back to the event</Link>
        </Button>
      </ActionGroup>
    </GuestPageFrame>
  );
}
