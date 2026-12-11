import { useLanguage } from '../../../context/LanguageContext';

export default function useHealthLanguage() {
  const { language } = useLanguage();
  return {
    language,
    say: (en, te) => (language === 'te' ? te : en),
    copy: value => (value && typeof value === 'object' ? (value[language] ?? value.en ?? '') : (value ?? '')),
  };
}
