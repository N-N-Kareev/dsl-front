import { ActivitieData } from "./counter/activitiesSlice";
import { ActivityMetadata } from "./counter/activityMetadataSlice";
import { Company } from "./counter/companySlice";
import { Component } from "./counter/componentSlice";
import { DashboardsData } from "./counter/dashboardsSlice";
import { Department } from "./counter/departmentsSlice";
import { GroupData } from "./counter/groupSlice";
import { Role } from "./counter/roleSlice";
import { RolesData } from "./counter/rolesSlice";
import { ScriptDraft } from "./counter/scriptDraft";
import { ScriptList } from "./counter/scriptListSlice";
import { LogsData } from "./counter/scriptLogsSlice";
import { ScriptOne } from "./counter/scriptOneSlice";
import { ScriptsData } from "./counter/scriptsSlice";
import { SnackBar } from "./counter/snackBarSlice";
import { StoragesData } from "./counter/storagesSlice";
import { UserDraft } from "./counter/userDraftSlice";
import { User } from "./counter/userSlice";
import { UsersData } from "./counter/usersSlice";
import { WidgetTemplateOne } from "./counter/widgetTemlateOneSlice";
import { WidgetTemplateDraft } from "./counter/widgetTemplateDraftSlice";
import { WidgetTemplateFile } from "./counter/widgetTemplateFilesSlice";
import { WidgetTemplateDraftMappings } from "./counter/widgetTemplateDraftMappingsSlice";
import { WidgetTemplatesData } from "./counter/widgetTemplatesSlice";
import { ScriptBlockDraft } from "./counter/scriptBlockDraftSlice";
import { ScriptInstances } from "./counter/scriptInstancesSlice";
import { IOScript } from "./counter/ioScriptSlice";
import { SelectedElementState } from "./slices/selectedElementSlice";
import { ScriptInstanceDraft } from "./counter/scriptInstanceDraftSlice";
import { ScriptInstanceBlock } from "./counter/scriptInstanceBlockSlice";
import { WidgetConfiguration } from "./counter/widgetConfigurationsSlice";
import { ScriptInstanceBlockDraft } from "./counter/scriptInstanceBlockDraftSlice";
import { WidgetConfigurationDraft } from "./counter/widgetDraftConfigurationsSlice";

export interface State {
  company: Company;
  user: User;
  departments: Department[];
  dashboards: DashboardsData;
  widgetTemplates: WidgetTemplatesData;
  scripts: ScriptsData;
  scriptLogs: LogsData;
  widgetTemlateOne: WidgetTemplateOne;
  activities: ActivitieData;
  users: UsersData;
  roles: RolesData;
  storages: StoragesData;
  scriptOne: ScriptOne;
  userDraft: UserDraft;
  scriptDraft: ScriptDraft;
  widgetTemplateDraft: WidgetTemplateDraft;
  widgetTemplateFiles: WidgetTemplateFile[];
  scriptList: ScriptList[];
  snackBar: SnackBar;
  role: Role;
  activityMetadata: ActivityMetadata;
  groups: GroupData;
  componentList: Component[];
  component: Component;
  userRole: Role;
  widgetTemplateDraftMappings: WidgetTemplateDraftMappings;
  contextMenuCoords: { x: number; y: number } | null;
  menuTargetEl: any | null; // Добавлено для целевого элемента контекстного меню
  scriptBlockDraft: ScriptBlockDraft | null;
  scriptInstances: ScriptInstances;
  scriptInstanceDraft: ScriptInstanceDraft | null;
  scriptInstanceBlock: ScriptInstanceBlock;
  scriptInstanceBlockDraft: ScriptInstanceBlockDraft;
  ioScript: IOScript;
  valueInputScript: { id: string; value: string }[]; // Добавлено для хранения значения ввода
  selectedElement: SelectedElementState;
  widgetConfigurations: WidgetConfiguration;
  widgetDraftConfigurations: WidgetConfiguration;
  widgetTemplateConfigurations: WidgetConfiguration;
  widgetTemplateDraftConfigurations: WidgetConfigurationDraft;
  widgetTemplateMappingConfigurations: WidgetConfiguration;
  widgetMappingDraftConfigurations: WidgetConfiguration;
}

export const initialState: State = {
  company: {} as Company,
  user: {} as User,
  departments: [],
  dashboards: {} as DashboardsData,
  widgetTemplates: {} as WidgetTemplatesData,
  scripts: {} as ScriptsData,
  scriptLogs: {} as LogsData,
  widgetTemlateOne: {} as WidgetTemplateOne,
  activities: {} as ActivitieData,
  users: {} as UsersData,
  roles: {} as RolesData,
  storages: {} as StoragesData,
  scriptOne: {} as ScriptOne,
  userDraft: {} as UserDraft,
  scriptDraft: {} as ScriptDraft,
  widgetTemplateDraft: {} as WidgetTemplateDraft,
  widgetTemplateFiles: [],
  scriptList: [],
  snackBar: {} as SnackBar,
  role: {} as Role,
  activityMetadata: {} as ActivityMetadata,
  groups: {} as GroupData,
  componentList: [],
  component: {} as Component,
  userRole: {} as Role,
  widgetTemplateDraftMappings: {} as WidgetTemplateDraftMappings,
  contextMenuCoords: null /* Добавлено для контекстного меню */,
  menuTargetEl: null, // Добавлено для целевого элемента контекстного меню
  scriptBlockDraft: {} as ScriptBlockDraft,
  scriptInstances: {} as ScriptInstances,
  scriptInstanceDraft: {} as ScriptInstanceDraft,
  scriptInstanceBlock: {} as ScriptInstanceBlock,
  scriptInstanceBlockDraft: {} as ScriptInstanceBlockDraft,
  ioScript: {} as IOScript,
  valueInputScript: [] as { id: string; value: string }[], // Добавлено для хранения значения ввода настроек Скрипта.
  selectedElement: {} as { elementId: string; elementType: string },
  widgetConfigurations: {} as WidgetConfiguration,
  widgetDraftConfigurations: {} as WidgetConfiguration,
  widgetTemplateConfigurations: {} as WidgetConfiguration,
  widgetTemplateDraftConfigurations: {} as WidgetConfigurationDraft,
  widgetTemplateMappingConfigurations: {} as WidgetConfiguration,
  widgetMappingDraftConfigurations: {} as WidgetConfiguration,
};
