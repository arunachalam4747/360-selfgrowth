import { useLanguage } from '../../../context/LanguageContext';

export const bi = (en, te) => ({ en, te });

export function useCommunicationLanguage() {
  const { language } = useLanguage();
  const te = language === 'te';
  return {
    te,
    tr: (en, telugu) => te ? telugu : en,
    local: value => value?.[te ? 'te' : 'en'],
  };
}
