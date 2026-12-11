import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './LearningImage.css';

const files = import.meta.glob('../../assets/images/**/*.webp', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

const sizes = {
  card: '(min-width: 1180px) 30vw, (min-width: 680px) 44vw, 94vw',
  hero: '(min-width: 1400px) 54vw, (min-width: 1120px) 65vw, 94vw',
  cover: '(min-width: 840px) 34vw, 90vw',
  story: '(min-width: 680px) 540px, 88vw',
  example: '(min-width: 640px) 38vw, 88vw',
  exercise: '(min-width: 680px) 540px, 88vw',
  challenge: '(min-width: 640px) 400px, 88vw',
};

const urlFor = (file, width) => files[`../../assets/images/${file}-${width}.webp`];

export function hasLearningImage(file) {
  return Boolean(urlFor(file, 480));
}

function ResponsiveImage({ file, alt, placement, focalPoint, priority }) {
  const [status, setStatus] = useState('loading');
  const widths = placement === 'hero' || placement === 'cover' ? [480, 800, 1280] : [480, 800];
  const sources = widths.flatMap((width) => {
    const url = urlFor(file, width);
    return url ? [`${url} ${width}w`] : [];
  });
  const base = urlFor(file, 480);
  const usingFallback = status === 'retry' || status === 'retried';
  const failed = !base || status === 'failed';

  return (
    <div className="learning-image__frame" data-image-state={failed ? 'failed' : status}>
      {failed ? (
        <div className="learning-image__unavailable" role="img" aria-label={alt}>
          <ImageOff size={24} strokeWidth={1.4} aria-hidden="true" />
        </div>
      ) : (
        <img
          key={usingFallback ? 'fallback' : 'responsive'}
          src={base}
          srcSet={usingFallback ? undefined : sources.join(', ')}
          sizes={usingFallback ? undefined : sizes[placement]}
          alt={alt}
          width={480}
          height={270}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          style={{ objectPosition: focalPoint }}
          onLoad={() => setStatus(usingFallback ? 'retried' : 'loaded')}
          onError={({ currentTarget }) => {
            setStatus(usingFallback || currentTarget.currentSrc === currentTarget.src ? 'failed' : 'retry');
          }}
        />
      )}
    </div>
  );
}

export default function LearningImage({ image, placement = 'card', priority = false }) {
  const { language } = useLanguage();
  if (!image) return null;

  const { file, alt, caption, focalPoint } = image;
  return (
    <figure className={`learning-image learning-image--${placement}`}>
      <ResponsiveImage
        key={file}
        file={file}
        alt={alt[language] || alt.en}
        placement={placement}
        focalPoint={focalPoint}
        priority={priority}
      />
      {caption && <figcaption>{caption[language] || caption.en}</figcaption>}
    </figure>
  );
}
