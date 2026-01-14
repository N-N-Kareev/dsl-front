import { combineReducers } from "@reduxjs/toolkit";
import { companySlice } from "./counter/companySlice";
import { userSlice } from "./counter/userSlice";
import { departmentSlice } from "./counter/departmentsSlice";
import { dashboardsSlice } from "./counter/dashboardsSlice";
import { widgetTemplatesSlice } from "./counter/widgetTemplatesSlice";
import { scriptsSlice } from "./counter/scriptsSlice";
import { widgetTemlateOneSlice } from "./counter/widgetTemlateOneSlice";
import { activitiesSlice } from "./counter/activitiesSlice";
import { scriptLogsSlice } from "./counter/scriptLogsSlice";
import { usersSlice } from "./counter/usersSlice";
import { rolesSlice } from "./counter/rolesSlice";
import { storagesSlice } from "./counter/storagesSlice";
import { scriptOneSlice } from "./counter/scriptOneSlice";
import { userDraftSlice } from "./counter/userDraftSlice";
import { scriptDraftSlice } from "./counter/scriptDraft";
import { widgetTemplateDraftSlice } from "./counter/widgetTemplateDraftSlice";
import { widgetTemplateFilesSlice } from "./counter/widgetTemplateFilesSlice";
import { scriptListSlice } from "./counter/scriptListSlice";
import { snackBarSlice } from "./counter/snackBarSlice";
import { roleSlice } from "./counter/roleSlice";
import { activityMetadataSlice } from "./counter/activityMetadataSlice";
import { groupsSlice } from "./counter/groupSlice";
import { ComponentListSlice } from "./counter/componentListSlice";
import { ComponentSlice } from "./counter/componentSlice";
import { userRoleSlice } from "./counter/userRoleSlice";
import { baseAPI } from "@/src/store/api/baseAPI";
import { appSlice } from "@/src/store/slices/app.slice";
import { dashboardSlice } from "@/src/store/slices/dashboard.slice";
import { widgetTemplateDraftMappingsSlice } from "./counter/widgetTemplateDraftMappingsSlice";
import instancesReducer from "./counter/instancesSlise";
import { scriptBlockDraftSlice } from "./counter/scriptBlockDraftSlice";
import { scriptInstancesSlice } from "./counter/scriptInstancesSlice";
import { ioScriptSlice } from "./counter/ioScriptSlice";
import { valueInputScriptSlice } from "./counter/valueInputScriptSlice";
import { grapeComponentsSlice } from "./slices/grapeComponents.clice";
import { selectedElementSlice } from "./slices/selectedElementSlice";
import { scriptInstanceDraftSlice } from "./counter/scriptInstanceDraftSlice";
import { scriptInstanceBlockSlice } from "./counter/scriptInstanceBlockSlice";
import { widgetConfigurationsSlice } from "./counter/widgetConfigurationsSlice";
import { widgetDraftConfigurationsSlice } from "./counter/widgetDraftConfigurationsSlice";
import { widgetTemplateConfigurationsSlice } from "./counter/widgetTemplateConfigurationsSlice";
import { widgetTemplateDraftConfigurationsSlice } from "./counter/widgetTemplateDraftConfigurationSlice";
import { scriptInstanceBlockDraftSlice } from "./counter/scriptInstanceBlockDraftSlice";
import { widgetTemplateMappingConfigurationsSlice } from "./counter/widgetTemplateMappingConfigurationsSlice";
import { widgetMappingDraftConfigurationsSlice } from "./counter/widgetMappingDraftConfigurationsSlice";
import { widgetTemplateDraftMappingConfigurationsSlice } from "./counter/widgetTemplateDraftMappingConfigurationsSlice";

export const rootReducer = combineReducers({
  company: companySlice.reducer,
  user: userSlice.reducer,
  departments: departmentSlice.reducer,
  dashboards: dashboardsSlice.reducer,
  widgetTemplates: widgetTemplatesSlice.reducer,
  scripts: scriptsSlice.reducer,
  scriptLogs: scriptLogsSlice.reducer,
  widgetTemlateOne: widgetTemlateOneSlice.reducer,
  activities: activitiesSlice.reducer,
  users: usersSlice.reducer,
  roles: rolesSlice.reducer,
  storages: storagesSlice.reducer,
  scriptOne: scriptOneSlice.reducer,
  userDraft: userDraftSlice.reducer,
  scriptDraft: scriptDraftSlice.reducer,
  widgetTemplateDraft: widgetTemplateDraftSlice.reducer,
  widgetTemplateFiles: widgetTemplateFilesSlice.reducer,
  scriptList: scriptListSlice.reducer,
  snackBar: snackBarSlice.reducer,
  role: roleSlice.reducer,
  activityMetadata: activityMetadataSlice.reducer,
  groups: groupsSlice.reducer,
  componentList: ComponentListSlice.reducer,
  component: ComponentSlice.reducer,
  userRole: userRoleSlice.reducer,
  [baseAPI.reducerPath]: baseAPI.reducer,
  common: appSlice.reducer,
  dashboard: dashboardSlice.reducer,
  widgetTemplateDraftMappings: widgetTemplateDraftMappingsSlice.reducer,
  instances: instancesReducer,
  scriptBlockDraft: scriptBlockDraftSlice.reducer,
  scriptInstances: scriptInstancesSlice.reducer,
  scriptInstanceDraft: scriptInstanceDraftSlice.reducer,
  scriptInstanceBlock: scriptInstanceBlockSlice.reducer,
  scriptInstanceBlockDraft: scriptInstanceBlockDraftSlice.reducer,
  ioScript: ioScriptSlice.reducer,
  valueInputScript: valueInputScriptSlice.reducer,
  grapeComponents: grapeComponentsSlice.reducer,
  selectedElement: selectedElementSlice.reducer,
  widgetConfigurations: widgetConfigurationsSlice.reducer,
  widgetDraftConfigurations: widgetDraftConfigurationsSlice.reducer,
  widgetTemplateConfigurations: widgetTemplateConfigurationsSlice.reducer,
  widgetTemplateDraftConfigurations:
    widgetTemplateDraftConfigurationsSlice.reducer,
  widgetTemplateMappingConfigurations:
    widgetTemplateMappingConfigurationsSlice.reducer,
  widgetMappingDraftConfigurations:
    widgetMappingDraftConfigurationsSlice.reducer,
  widgetTemplateDraftMappingConfigurations:
    widgetTemplateDraftMappingConfigurationsSlice.reducer,
});
