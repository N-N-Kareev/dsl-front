import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface ActivityMetadata {
  actions: string[];
  entityTypes: string[];
}

export const activityMetadataSlice = createSlice({
  name: 'activityMetadata',
  initialState: initialState.activityMetadata,
  reducers: {
    getActivityMetatdataReducer: (
      state,
      action: PayloadAction<ActivityMetadata>
    ): ActivityMetadata => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { getActivityMetatdataReducer } = activityMetadataSlice.actions;
