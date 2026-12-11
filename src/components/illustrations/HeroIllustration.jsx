import { useLanguage } from '../../context/LanguageContext';

export default function HeroIllustration() {
  const { t } = useLanguage();

  return (
    <div className="hero-artwork-stage">
      <div className="hero-artwork-glow" aria-hidden="true" />
      <div className="hero-artwork-float">
        <div className="hero-artwork-media">
          <img
            src="/images/home/self-growth-360-hero.webp"
            alt={t.a11y.heroIllustration}
            width={1152}
            height={864}
            loading="eager"
            decoding="async"
            className="hero-artwork-img"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
