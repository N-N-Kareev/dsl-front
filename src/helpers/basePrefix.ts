import { isProduction } from '@/src/helpers/isProduction';

const baserPrefix = '/lowcode';
export const sanitizePath = (path: string) => {
  if (!isProduction())  return path;
  if (!path) return baserPrefix;

  return `${baserPrefix}${path}`;

};
