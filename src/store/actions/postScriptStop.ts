import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { postScriptStopRequest } from '@/src/requests/postScriptStopRequest';
import { useDispatch } from 'react-redux';
import { scriptPostStop } from '../counter/scriptLogsSlice';

export const postScriptStop = async (scriptId: string) => {
  try {
    const statusText = await postScriptStopRequest(scriptId);
    if (statusText === 'OK') {
    }
  } catch (error) {}
};
