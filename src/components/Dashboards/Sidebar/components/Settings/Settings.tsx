import React, { useEffect, useState } from "react";
import { MenuOpenIcon } from "@/assets/icons";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { WidgetIcon } from "@/assets/icons";
import {
  nameToSectionMap,
  sectionOptions,
} from "@/src/components/Dashboards/Sidebar/components/Settings/const";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { Select } from "@/src/components/UI/Select/Select";
import { IconButton } from "@mui/material";
import { ScriptList } from "../Toolbar/Sections/SidebarWidgets/SidebarComponents/ScriptList";
import { useSearchParams } from "next/navigation";
import { departmentsAPI } from "@/src/store/api/departmentsAPI";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { Button } from "@/src/components/UI/Button/Button";
import classNames from "classnames";
import { IStorage } from "@/src/models/IStorage";
import { ConnectScriptEditor } from "../../../ConnectScriptEditor/ConnectScriptEditor";

export const Settings: React.FC = () => {
  const dispatch = useDispatch();
  const { settings } = useAppSelector((state) => state.common.toolbar);
  const [isElementOpen, setElementOpen] = useState(false);
  const [componentId, setComponentId] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const department = searchParams.get("departmentId");
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  if (!settings) return null;

  const { data: departments } = departmentsAPI?.useGetAllQuery();
  const { data: widgetTemplates } = widgetsAPI.useGetWidgetTemplatesQuery(
    { departmentId: department as string },
    { skip: !departments },
  );

  const onCloseClick = () => {
    dispatch(appActions.closeToolbarSettings());
    dispatch(appActions.setToolbarIsOpen(true));
  };

  const onClose = () => {
    setElementOpen(false);
  };

  const onOptionChange = (option: any) => {
    dispatch(appActions.setToolbarSettingsSection(option.value));
  };

  const handleTemplateClick = (template: IStorage) => {
    dispatch(
      appActions.openToolbarSettings({
        widgetTemplateId: null,
        widgetId: template.id,
      }),
    );
  };

  const Section = nameToSectionMap[settings.section];

  const activeWidgetTemplate = settings.widgetId;

  return (
    <div className="relative">
      {widgetTemplates?.content && widgetTemplates.content.length > 0 && (
        <div className="absolute top-2 -left-[40px] z-30">
          <div className="relative">
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="w-[30px] h-[30px] flex items-center justify-center bg-gray-800 rounded"
            >
              <svg
                className={classNames(
                  "w-4 h-4 text-white transition-transform duration-300",
                  {
                    "rotate-180": isDropdownOpen,
                    "rotate-0": !isDropdownOpen,
                  },
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isDropdownOpen && (
              <div className="absolute mt-2 flex flex-col gap-2 z-50">
                {widgetTemplates.content.map((template) => {
                  const isActive = template.id === activeWidgetTemplate;

                  return (
                    <div
                      key={template.id}
                      className={classNames("rounded", {
                        " shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]": isActive,
                      })}
                    >
                      <Button
                        active={isActive}
                        color="dark"
                        icon={!template.logoUrl ? WidgetIcon : undefined}
                        url={template.logoUrl}
                        size="md"
                        tooltip={template.name}
                        onClick={() => handleTemplateClick(template)}
                        className="rounded"
                        noPadding={true}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
      <div
        className="p-4 bg-black bg-opacity-50 h-full"
        style={{ backgroundColor: "rgb(35, 40, 49)" }}
      >
        {isElementOpen ? (
          // <ScriptList
          //  componentId={componentId}
          //  widgetDraftId={settings.widgetId}
          //  onClose={() => setElementOpen(false)}
          // />
          <div
            style={{
              width: 400,
              maxWidth: 400,
              minWidth: 400,
              height: "100%",
              overflow: "hidden",
            }}
          >
            <ConnectScriptEditor
              onClose={() => setElementOpen(false)}
              componentId={componentId}
              widgetDraftId={settings.widgetId}
            />
          </div>
        ) : (
          <>
            <div className="flex gap-2 mb-6 items-center">
              <button className="flex-shrink" onClick={onCloseClick}>
                <MenuOpenIcon />
              </button>
              <div className="flex-grow text-center pr-8">Widgets</div>
              {isElementOpen && (
                <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
                  <CloseIcon />
                </IconButton>
              )}
            </div>
            <div className="relative z-40 mb-3">
              <Select
                onChange={onOptionChange}
                options={sectionOptions}
                activeOption={sectionOptions.find(
                  (s) => s.value === settings.section,
                )}
              />
            </div>
            <Section
              widgetDraftId={settings.widgetId}
              setComponentId={setComponentId}
              setIsScriptListOpen={setElementOpen}
            />
          </>
        )}
      </div>
    </div>
  );
};
