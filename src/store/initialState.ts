import { ActivitieData } from './counter/activitiesSlice';
import { Company } from './counter/companySlice';
import { DashboardsData } from './counter/dashboardsSlice';
import { Department } from './counter/departmentsSlice';
import { ScriptLog } from './counter/scriptLogsSlice';
import { ScriptsData } from './counter/scriptsSlice';
import { User } from './counter/userSlice';
import { WidgetTemplateOne } from './counter/widgetTemlateOneSlice';
import { WidgetTemplatesData } from './counter/widgetTemplatesSlice';

export interface State {
  company: Company;
  user: User;
  departments: Department[];
  dashboards: DashboardsData;
  widgetTemplates: WidgetTemplatesData;
  scripts: ScriptsData;
  scriptLogs: ScriptLog;
  widgetTemlateOne: WidgetTemplateOne;
  actions: ActivitieData;
}

export const initialState: State = {
  company: {} as Company,
  user: {} as User,
  departments: [],
  dashboards: {} as DashboardsData,
  widgetTemplates: {} as WidgetTemplatesData,
  scripts: {} as ScriptsData,
  scriptLogs: {} as ScriptLog,
  widgetTemlateOne: {} as WidgetTemplateOne,
  actions: {} as ActivitieData
};
