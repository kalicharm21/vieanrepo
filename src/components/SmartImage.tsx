import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Watch } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAssetKey } from '../data/stitchImages';

const failedPrimaryUrls = new Set<string>();
const failedFallbackUrls = new Set<string>();
let stitchHostUnavailable = false;
const listeners = new Set<() => void>();

function notifyStitchUnavailable() {
  if (stitchHostUnavailable) return;
  stitchHostUnavailable = true;
  listeners.forEach((fn) => fn());
}

interface SmartImageProps {
  asset: MediaAssetKey;
  alt: string;
  /** Applied to the inner wrapper so hover zoom classes compose cleanly with fallback crops */
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({ asset, alt, className = '', loading = 'eager' }: SmartImageProps) {
  const media = MEDIA_ASSETS[asset];
  const initialUseFallback = stitchHostUnavailable || failedPrimaryUrls.has(media.primary);

  const [useFallback, setUseFallback] = useState(initialUseFallback);
  const [exhausted, setExhausted] = useState(failedFallbackUrls.has(media.fallback));
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const nextFallback = stitchHostUnavailable || failedPrimaryUrls.has(media.primary);
    setUseFallback(nextFallback);
    setExhausted(failedFallbackUrls.has(media.fallback));
    setLoaded(false);
  }, [media.primary, media.fallback]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [useFallback, media.primary, media.fallback]);

  useEffect(() => {
    if (useFallback) return;
    const onUnavailable = () => setUseFallback(true);
    listeners.add(onUnavailable);
    return () => {
      listeners.delete(onUnavailable);
    };
  }, [useFallback]);

  if (exhausted) {
    return (
      <div className="w-full h-full bg-surface-container-low flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center">
        <ImageIcon className="w-7 h-7 text-on-surface-variant" strokeWidth={1.4} aria-hidden="true" />
        <span className="font-label text-label-sm uppercase text-on-surface-variant">{alt}</span>
      </div>
    );
  }

  const activeSrc = useFallback ? media.fallback : media.primary;
  const cropClass = useFallback && 'fallbackClassName' in media ? media.fallbackClassName : '';

  return (
    <div className={`w-full h-full overflow-hidden bg-surface-container-low ${className}`}>
      <img
        ref={imgRef}
        key={activeSrc}
        src={activeSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth === 0) {
            if (!useFallback) {
              failedPrimaryUrls.add(media.primary);
              if (failedPrimaryUrls.size >= 2) notifyStitchUnavailable();
              setUseFallback(true);
            } else {
              failedFallbackUrls.add(media.fallback);
              setExhausted(true);
            }
          } else {
            setLoaded(true);
          }
        }}
        onError={() => {
          if (!useFallback) {
            failedPrimaryUrls.add(media.primary);
            if (failedPrimaryUrls.size >= 2) notifyStitchUnavailable();
            setLoaded(false);
            setUseFallback(true);
          } else {
            failedFallbackUrls.add(media.fallback);
            setExhausted(true);
          }
        }}
        className={`w-full h-full object-cover transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${cropClass}`}
      />
    </div>
  );
}

interface PendingPhotoFrameProps {
  label?: string;
  icon?: 'image' | 'watch';
  className?: string;
}

export function PendingPhotoFrame({
  label = 'Product photography pending',
  icon = 'image',
  className = '',
}: PendingPhotoFrameProps) {
  const Icon = icon === 'watch' ? Watch : ImageIcon;
  return (
    <div
      className={`w-full h-full bg-surface-container-low flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center ${className}`}
    >
      <Icon className="w-9 h-9 text-on-surface-variant" strokeWidth={1.35} aria-hidden="true" />
      <span className="font-label text-label-md uppercase text-on-surface-variant">{label}</span>
    </div>
  );
}
