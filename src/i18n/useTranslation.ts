import { useCallback } from 'react';
import { I18nManager } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { LanguageCode, setLanguage, toggleLanguage } from '@/store/slices/languageSlice';
import { TranslationKey, translations } from './translations';

export function useTranslation() {
  const { code, isRTL } = useAppSelector(state => state.language);
  const dispatch = useAppDispatch();

  const t = useCallback(
    (key: TranslationKey): string => translations[code][key],
    [code],
  );

  const changeLanguage = useCallback(
    (next: LanguageCode) => {
      const nextRTL = next === 'ar';
      if (I18nManager.isRTL !== nextRTL) {
        I18nManager.allowRTL(true);
        I18nManager.forceRTL(nextRTL);
      }
      dispatch(setLanguage(next));
    },
    [dispatch],
  );

  const switchLanguage = useCallback(() => {
    const next: LanguageCode = code === 'en' ? 'ar' : 'en';
    const nextRTL = next === 'ar';
    if (I18nManager.isRTL !== nextRTL) {
      I18nManager.allowRTL(true);
      I18nManager.forceRTL(nextRTL);
    }
    dispatch(toggleLanguage());
  }, [code, dispatch]);

  return {
    t,
    language: code,
    isRTL,
    changeLanguage,
    switchLanguage,
  };
}
