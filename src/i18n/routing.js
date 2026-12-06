import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'az', 'ru'],
  defaultLocale: 'en',
  localePrefix: 'always',
  alternateLinks: false
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);

