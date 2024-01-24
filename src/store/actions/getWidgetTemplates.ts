import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import {
  WidgetTemplatesData,
  widgetTemplatesGet
} from '../counter/widgetTemplatesSlice';
import { getWidgetTemplatesRequest } from '@/src/requests/getWidgetTemplatesRequest';

export const getWidgetTemplates =
  (
    page: number,
    departmentId: string,
    groupId: string,
    setLoading?: React.Dispatch<React.SetStateAction<boolean>>
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplatesData>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplatesRequest(
        page,
        departmentId,
        groupId,
        setLoading
      );
      if (data !== null) {
        dispatch(widgetTemplatesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
