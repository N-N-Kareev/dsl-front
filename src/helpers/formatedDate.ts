export const formatedDate = (text: string) => {
  const date = new Date(text);
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
};
