export const titles = [
  'State',
  'Started Date',
  'Completed Date',
  'Modified Date',
  'Modified by',
  'Enabled'
];

export interface ScriptTableRowInterface {
  name: string;
  state: string;
  startedDate: string;
  completedDate: string;
  modifiedDate: string;
  modifiedBy: string;
  started: boolean;
}
