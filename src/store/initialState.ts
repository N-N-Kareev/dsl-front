import { ActivitieData } from './counter/activitiesSlice';
import { Company } from './counter/companySlice';
import { DashboardsData } from './counter/dashboardsSlice';
import { Department } from './counter/departmentsSlice';
import { ScriptInterface, ScriptsData } from './counter/scriptsSlice';
import { User } from './counter/userSlice';
import { WidgetTemplateOne } from './counter/widgetTemlateOneSlice';
import { WidgetTemplatesData } from './counter/widgetTemplatesSlice';

export interface ScriptLogsInitial {
  scriptObject: ScriptInterface;

  loading: boolean;
  error: string | null;
}

export interface State {
  company: Company;
  user: User;
  departments: Department[];
  dashboards: DashboardsData;
  widgetTemplates: WidgetTemplatesData;
  scripts: ScriptsData;
  scriptLogs: ScriptLogsInitial;
  widgetTemlateOne: WidgetTemplateOne;
  activities: ActivitieData;
}

export const initialState: State = {
  company: {} as Company,
  user: {} as User,
  departments: [],
  dashboards: {} as DashboardsData,
  widgetTemplates: {} as WidgetTemplatesData,
  scripts: {} as ScriptsData,
  scriptLogs: {} as ScriptLogsInitial,
  widgetTemlateOne: {} as WidgetTemplateOne,
  activities: {} as ActivitieData
};
