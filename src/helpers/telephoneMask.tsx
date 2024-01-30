import { ChangeEvent } from 'react';

export const telephoneMask = (event: ChangeEvent<HTMLInputElement>) => {
  const { value } = event.target;

  const cleanedValue = value.replace(/\D/g, '');
  const cleanedSeven = cleanedValue.replace(/^7/g, '');

  const maxLength = 10;
  const formattedValue = cleanedSeven.substring(0, maxLength);

  let formattedPhoneNumber = '+7';
  if (formattedValue.length > 0) {
    formattedPhoneNumber += ` (${formattedValue.substring(0, 1)}`;
  }
  if (formattedValue.length > 1) {
    formattedPhoneNumber += formattedValue.substring(1, 3);
  }
  if (formattedValue.length > 3) {
    formattedPhoneNumber += `) ${formattedValue.substring(3, 6)}`;
  }
  if (formattedValue.length > 6) {
    formattedPhoneNumber += `-${formattedValue.substring(6, 8)}`;
  }
  if (formattedValue.length > 8) {
    formattedPhoneNumber += `-${formattedValue.substring(8)}`;
  }
  console.log(formattedPhoneNumber);
  return formattedPhoneNumber;
};
