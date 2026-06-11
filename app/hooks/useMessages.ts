'use client'

import { useContext } from 'react';
import { LanguageContext } from '../components/LanguageProvider';
import { messages } from '../lib/i18n';

export function useMessages() {
  const { locale } = useContext(LanguageContext);
  return messages[locale];
}
