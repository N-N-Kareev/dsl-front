import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Company, addCompany } from '../counter/companySlice';
import { createCompanyRequest } from '@/src/requests/createCompanyRequest';

export const createCompany =
  (
    name: string,
    email: string,
    phone: string,
    address: string,
    website: string,
    sinlePage: boolean,
    handleClose?: () => void
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Company>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createCompanyRequest(
        name,
        email,
        phone,
        address,
        website,
        sinlePage,
        handleClose
      );
      if (data !== null) {
        dispatch(addCompany(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
