import { useLanguage } from '../../../context/LanguageContext';

export default function usePersonalityLanguage() {
  const { language } = useLanguage();
  return {
    language,
    say: (en, te) => language === 'te' ? te : en,
    copy: value => value[language],
  };
}
