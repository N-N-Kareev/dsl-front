"use client";

import React, { useEffect, useState } from "react";
import { DetailedIcon } from "@/assets/icons";
import { Select } from "@/src/components/UI/Select/Select";
import { Button } from "@/src/components/UI/Button/Button";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { store } from "@/src/store/store";
import { createWidgetTemplateDraft } from "@/src/store/actions/createWidgetTemplateDraft";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { useSearchParams } from "next/navigation";
import { Popover, Stack } from "@mui/material";
import { ModalItemWorking } from "@/src/components/AllModals/ProfileModal/style";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import CreateComponentDraftModal from "@/src/components/AllModals/CreateComponentDraftModal/CreateComponentDraftModal";
import ComponentsForm from "../components/ComponentsForm";
import { updateComponentDraft } from "@/src/store/actions/updateComponentDraft";
import { getComponents } from "@/src/store/actions/Component/getComponents";

export const ComponentsSection: React.FC<{
  setComponentId: React.Dispatch<React.SetStateAction<string | null>>;
  setIsScriptListOpen: (value: boolean) => void;
}> = ({ setComponentId, setIsScriptListOpen }) => {
  const { settings } = useAppSelector((state) => state.common.toolbar);
  const [departmentId, setDepartmentId] = useState<string>("");
  const [openCreateComponetModal, setOpenCreateComponetModal] = useState(false);

  console.log("settings", settings?.widgetTemplateId);

  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (typeof settings?.widgetTemplateId === "string") {
      store.dispatch(
        createWidgetTemplateDraft(departmentId, settings?.widgetTemplateId),
      );
    }
  }, [settings?.widgetTemplateId]);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft,
  );

  useEffect(() => {
    store.dispatch(getComponents(widgetTemplateDraft.draftId));
  }, [widgetTemplateDraft.draftId]);

  const components = useSelector((state: State) => state.componentList);

  const [disabledSelect, setDisabledSelect] = useState<boolean>(
    components.length > 0 ? false : true,
  );

  const formattedComponents = components.map((component) => ({
    value: component?.draftId,
    label: component?.name,
  }));

  const [activeOption, setActiveOption] = React.useState(
    formattedComponents[0] || null,
  );

  useEffect(() => {
    if (components.length > 0) {
      setDisabledSelect(false);
    } else {
      setDisabledSelect(true);
    }
    setActiveOption(
      components.map((component) => ({
        value: component?.draftId,
        label: component?.name,
      }))[0],
    );
  }, [components]);

  const onOptionChange = (option: any) => setActiveOption(option);

  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleCloseModal = () => {
    setOpenModal(false);
    setAnchorEl(null);
  };

  const handleCloseCreateComponentModal = () => {
    setOpenCreateComponetModal(false);
  };

  const modalButtons = [
    {
      title: "Create component",
      method: () => {
        handleCloseModal();
        setOpenCreateComponetModal(true);
      },
    },
  ];

  const [name, setName] = useState<string>(
    components.find((component) => component.draftId === activeOption?.value)
      ?.name || "",
  );

  const [data, setData] = useState<string>(
    components.find((component) => component.draftId === activeOption?.value)
      ?.data || "",
  );

  const [selector, setSelector] = useState<string>(
    components.find((component) => component.draftId === activeOption?.value)
      ?.selector || "",
  );

  const handleChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleChangeData = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(event.target.value);
  };

  const handleChangeSelector = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelector(event.target.value);
  };

  const onSaveSetting = () => {
    store.dispatch(
      updateComponentDraft(activeOption.value, name, data, selector),
    );
  };

  useEffect(() => {
    setName(
      components.find((component) => component.draftId === activeOption?.value)
        ?.name || "",
    );
    setData(
      components.find((component) => component.draftId === activeOption?.value)
        ?.data || "",
    );
    setSelector(
      components.find((component) => component.draftId === activeOption?.value)
        ?.selector || "",
    );
    if (activeOption) {
      setComponentId(
        components.find(
          (component) => component.draftId === activeOption?.value,
        )?.sourceId || "",
      );
    }
  }, [activeOption]);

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
        <div>
          <Button icon={DetailedIcon} size="sm" />
        </div>
      </div>
      <ComponentsForm
        onSaveSetting={onSaveSetting}
        name={name}
        handleChangeName={handleChangeName}
        data={data}
        handleChangeData={handleChangeData}
        selector={selector}
        handleChangeSelector={handleChangeSelector}
        setIsScriptListOpen={setIsScriptListOpen}
      />
      <Popover
        open={openModal}
        anchorEl={anchorEl}
        onClose={handleCloseModal}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          marginTop: "25px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "286px",
            padding: "12px 6px",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {modalButtons.map((item, index) => (
            <ModalItemWorking
              selected={false}
              key={index}
              onClick={item.method}
              sx={{
                cursor: "pointer",
                p: "10px 0px 10px 24px",
                textTransform: "capitalize",
              }}
            >
              <TypographyMontserrat500
                noWrap
                sx={{ fontSize: "14px", lineHeight: 1 }}
              >
                {item.title}
              </TypographyMontserrat500>
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </div>
  );
};
