import React, { useState } from "react";
import { MenuOpenIcon } from "@/assets/icons";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import {
  nameToSectionMap,
  sectionOptions,
} from "@/src/components/Dashboards/Sidebar/components/Settings/const";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { Select } from "@/src/components/UI/Select/Select";
import { IconButton } from "@mui/material";
import { ScriptList } from "../Toolbar/Sections/SidebarWidgets/SidebarComponents/ScriptList";

export const Settings: React.FC = () => {
  const dispatch = useDispatch();
  const { settings } = useAppSelector((state) => state.common.toolbar);
  const [isElementOpen, setElementOpen] = useState(false);
  const [componentId, setComponentId] = useState<string | null>(null);

  if (!settings) return null;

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

  const Section = nameToSectionMap[settings.section];

  return (
    <div
      className="p-4 bg-black bg-opacity-50 h-full"
      style={{ backgroundColor: "rgb(35, 40, 49)" }}
    >
      {isElementOpen ? (
        <ScriptList
          componentId={componentId}
          widgetDraftId={settings.widgetId}
          onClose={() => setElementOpen(false)}
        />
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
            setComponentId={setComponentId}
            setIsScriptListOpen={setElementOpen}
          />
        </>
      )}
    </div>
  );
};
