"use client";

import React, { useEffect, useMemo, useState } from "react";
import { DetailedIcon } from "@/assets/icons";
import { Select, OptionType } from "@/src/components/UI/Select/Select";
import { Button } from "@/src/components/UI/Button/Button";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import ComponentsForm from "../components/ComponentsForm";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";

export const ComponentsSection: React.FC<{
  setComponentId: React.Dispatch<React.SetStateAction<string | null>>;
  setIsScriptListOpen: (value: boolean) => void;
}> = ({ setComponentId, setIsScriptListOpen }) => {
  const { settings } = useAppSelector((state) => state.common.toolbar);

  const { data: widgetDraft } = dashboardsAPI.useGetWidgetDraftByIdQuery(
    { widgetDraftId: settings?.widgetId ?? "" },
    { skip: !settings?.widgetId },
  );
  const { data: componentsResponse } =
    dashboardsAPI.useGetWidgetDraftComponentsQuery(
      { widgetDraftId: widgetDraft?.draftId ?? "" },
      { skip: !widgetDraft?.draftId },
    );

  const widgetDraftComponents = componentsResponse?.content ?? [];

  const formattedComponents: OptionType[] = useMemo(
    () =>
      widgetDraftComponents.map((component) => ({
        value: component.componentId,
        label: component.name,
      })),
    [widgetDraftComponents],
  );

  const disabledSelect = formattedComponents.length === 0;

  const [activeOption, setActiveOption] = useState<OptionType | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!activeOption && formattedComponents.length > 0) {
      setActiveOption(formattedComponents[0]);
    }
  }, [formattedComponents, activeOption]);

  const activeComponent = useMemo(
    () =>
      widgetDraftComponents.find(
        (component) => component.componentId === activeOption?.value,
      ),
    [widgetDraftComponents, activeOption],
  );

  const [name, setName] = useState("");
  const [data, setData] = useState("");
  const [selector, setSelector] = useState("");

  useEffect(() => {
    if (!activeComponent) return;

    setName(activeComponent.name ?? "");
    setData(activeComponent.data ?? "");
    setSelector(activeComponent.selector ?? "");
    setComponentId(activeComponent.componentId ?? null);
  }, [activeComponent, setComponentId]);

  const onOptionChange = (option?: OptionType) => {
    setActiveOption(option);
  };

  const [updateComponent] =
    dashboardsAPI.useUpdateWidgetDraftComponentMutation();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <Select
          color="primary"
          size="sm"
          options={formattedComponents}
          activeOption={activeOption}
          onChange={onOptionChange}
          disabled={disabledSelect}
        />
        <Button icon={DetailedIcon} size="sm" />
      </div>
      <ComponentsForm
        onSaveSetting={() => {
          updateComponent({
            widgetDraftId: widgetDraft?.draftId || "",
            componentId: activeComponent?.componentId || "",
            body: {
              targetId: activeComponent?.targetId || "",
              action: activeComponent?.action || "NONE", //
              selector,
              cssClass: "",
              data,
              parameters: activeComponent?.parameters || [],
            },
          });
        }}
        name={name}
        handleChangeName={(e) => setName(e.target.value)}
        data={data}
        handleChangeData={(e) => setData(e.target.value)}
        selector={selector}
        handleChangeSelector={(e) => setSelector(e.target.value)}
        setIsScriptListOpen={setIsScriptListOpen}
      />
    </div>
  );
};
