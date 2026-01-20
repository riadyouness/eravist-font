"use client";

import { usePathname } from 'next/navigation';

export function SystemLang() {
  const pathname = usePathname();

  // التحقق مما إذا كان الرابط يبدأ بـ /ar
  if (pathname?.startsWith('/ar')) {
    return 'ar';
  }
  if (pathname?.startsWith('/fr')) {
    return 'fr';
  }
  // الافتراضي (مثلاً الإنجليزية)
  return 'en';
}