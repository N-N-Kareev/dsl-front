const baserPrefix = '/lowcode';
export const sanitizePath = (path: string) => {
  if (process.env.NODE_ENV !== 'production')  return path;
  if (!path) return baserPrefix;

  return `${baserPrefix}${path}`;
 
};
