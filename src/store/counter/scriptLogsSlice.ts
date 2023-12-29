import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

// import {
//   getScriptLogsThunk,
//   scriptLogsInitialState
// } from '../asyncThunks/getScriptLogsThunk';
// import { postScriptLogsStopThunk } from '../asyncThunks/postScriptLogsStopThunk';

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: initialState,
  reducers: {}
  // extraReducers: (builder) => {
  //   builder
  //     //get script logs
  //     .addCase(getScriptLogsThunk.pending, (state) => {
  //       state.loading = true;
  //       state.error = null;
  //     })
  //     .addCase(getScriptLogsThunk.fulfilled, (state, action) => {
  //       state.scriptObject = action.payload;
  //       state.loading = false;
  //     })
  //     .addCase(getScriptLogsThunk.rejected, (state, action) => {
  //       console.log(action.payload);
  //       if (action.payload) {
  //         state.error = action.payload;
  //       }
  //       state.loading = false;
  //     })

  //     //post script stop
  //     .addCase(postScriptLogsStopThunk.pending, (state) => {
  //       state.loading = true;
  //       state.error = null;
  //     })
  //     .addCase(postScriptLogsStopThunk.fulfilled, (state, action) => {
  //       state.scriptObject.containerStatus = 'COMPLETE';
  //     })
  //     .addCase(postScriptLogsStopThunk.rejected, (state, action) => {
  //       console.log(action.payload);
  //       if (action.payload) {
  //         state.error = action.payload;
  //       }
  //       state.loading = false;
  //     });
  // }
});

export const {} = scriptLogsSlice.actions;

export default scriptLogsSlice.reducer;
