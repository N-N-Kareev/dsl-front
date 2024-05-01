import dayjs from 'dayjs';

export const formatedDate = (text: string, format = 'DD.MM.YYYY') => {
  const date = dayjs(text).format(format);

  return date;
};

export const formatedTime = (text: string) => {
  const date = dayjs(text).format('HH:mm:ss');

  return date;
};
