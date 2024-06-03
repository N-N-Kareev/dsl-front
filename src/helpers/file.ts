const getUrlExtension = (url: any) => {
  return url
    .split(/[#?]/)[0]
    .split(".")
    .pop()
    .trim();
}


export const onImageEdit = async (imgUrl: string) => {
  const imgExt = getUrlExtension(imgUrl);

  const response = await fetch(imgUrl);
  const blob = await response.blob();
  return new File([blob], "profileImage." + imgExt, {
    type: blob.type,
  })
}
