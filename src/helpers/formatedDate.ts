import dayjs from 'dayjs';

export const formatedDate = (text: string) => {
  const date = dayjs(text).format('MM.DD.YYYY');

  return date;
};

export const formatedTime = (text: string) => {
  const date = dayjs(text).format('hh:mm:ss');

  return date;
};
