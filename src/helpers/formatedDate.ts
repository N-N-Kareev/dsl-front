import dayjs from "dayjs";

export const formatedDate = (text: string) => {
  const date = dayjs(text).format('MM.DD.YYYY	hh:mm:ss')

  return date;
};
