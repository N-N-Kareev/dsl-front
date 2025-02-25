import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Instance {
  id: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
  containerStatus: string;
}

interface InstancesState {
  instances: Instance[];
}

const initialState: InstancesState = {
  instances: [],
};

const instancesSlice = createSlice({
  name: "instances",
  initialState,
  reducers: {
    setInstances: (state, action: PayloadAction<Instance[]>) => {
      state.instances = action.payload;
    },
    addInstance: (state, action: PayloadAction<Instance>) => {
      state.instances.push(action.payload);
    },
    updateInstance: (state, action: PayloadAction<Instance>) => {
      const index = state.instances.findIndex(
        (inst) => inst.createdById === action.payload.createdById,
      );
      if (index !== -1) {
        state.instances[index] = action.payload;
      }
    },
    removeInstance: (state, action: PayloadAction<string>) => {
      state.instances = state.instances.filter(
        (inst) => inst.createdById !== action.payload,
      );
    },
  },
});

export const { setInstances, addInstance, updateInstance, removeInstance } =
  instancesSlice.actions;
export default instancesSlice.reducer;
