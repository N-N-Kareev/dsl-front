import React from "react";
import { WidgetConfigurationSection } from "../Sidebar/components/Settings/Sections/WidgetConfigurationSection";

const WidgetTabTable = ({
  widgetDraftId,
  widgetMappingDraftId,
}: {
  widgetDraftId: string;
  widgetMappingDraftId: string;
}) => {
  return (
    <div className="flex flex-col bg-dsl-dark pl-[7px] py-[20px] pr-[15px]">
      <WidgetConfigurationSection
        widgetDraftId={widgetDraftId}
        widgetMappingDraftId={widgetMappingDraftId}
      />
    </div>
  );
};

export default WidgetTabTable;
