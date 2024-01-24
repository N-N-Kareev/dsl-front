import dayjs from 'dayjs';

export const formatedDate = (text: string) => {
  const date = dayjs(text).format('DD.MM.YYYY');

  return date;
};

export const formatedTime = (text: string) => {
  const date = dayjs(text).format('HH:mm:ss');

  return date;
};
