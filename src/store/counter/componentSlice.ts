import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export enum eventType {
  CLICK
}
export enum action {
  SERVER_EVENT
}

export interface Component {
    draftId: string,
    id: string,
    sourceId: string,
    targetId?: string,
    widgetTemplateId: string,
    name: string,
    description: string,
    selector: string,
    action: string,
    handler: string,
    cssClass: string,
    data: string,
    generators:
      {
        eventType: eventType.CLICK | '',
        action: action.SERVER_EVENT | '',
        selector: string
      }[]

}

export const ComponentSlice = createSlice({
  name: 'component',
  initialState: initialState.component,
  reducers: {
    componentGet: (state, action: PayloadAction<Component>) => {
      const { payload } = action;
      return (state = payload);
    },
    resetComponent: (state)=> {
        return (state = {} as Component);
    }
    // addCompany: (state, action: PayloadAction<Company>): Company => {
    //   const { payload } = action;
    //   return (state = payload);
    // }
  }
});

export const { componentGet,resetComponent } = ComponentSlice.actions;
