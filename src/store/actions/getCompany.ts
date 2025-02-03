import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { Company, companyGet } from "../counter/companySlice";
import { getCompanyRequest } from "@/src/requests/getCompanyRequest";

export const getCompany =
  (
    redirect: boolean,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Company>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getCompanyRequest(redirect);
      if (data !== null) {
        dispatch(companyGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
