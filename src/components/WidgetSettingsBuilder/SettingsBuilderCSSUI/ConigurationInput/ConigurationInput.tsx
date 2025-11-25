import { RenderField } from "@/src/components/SideBarUPD/helpers/renderMetadataValueField";
import { updateConfigurationValueWidgetTemplateConfigurationsAction } from "@/src/store/actions/WidgetTemplateConfigurations/updateConfigurationValueWidgetTemplateConfigurationsAction";
import { store } from "@/src/store/store";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";

const ConigurationInput = ({
  color,
  name,
  method,
  value,
  index,
  el,
  widgetTemplateId,
  widgetTemplateMappingId,
}: {
  color: string;
  name: string;
  method: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: {};
  index: number;
  el: any | null;
  widgetTemplateId: string;
  widgetTemplateMappingId?: string;
}) => {
  const handleBlur = (key: string, value: any, el: any | null) => {
    if (!el) return;
    if (widgetTemplateMappingId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateConfigurationsAction(
          widgetTemplateId,
          el.id,
          { ...el.value, [key]: value },
          widgetTemplateMappingId,
        ),
      );
    } else {
      store.dispatch(
        updateConfigurationValueWidgetTemplateConfigurationsAction(
          widgetTemplateId,
          el.id,
          { ...el.value, [key]: value },
        ),
      );
    }
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        alignItems: "center",
        gap: "14px",
      }}
    >
      <Box
        sx={{
          backgroundColor: color,
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "12px", color: "black" }}>
          {index + 1}
        </TypographyMontserrat500>
      </Box>
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          padding: "6px 43px 6px 18px",
          borderRadius: "4px",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          {name}
        </TypographyMontserrat500>
      </Box>
      {Object.entries(value).map(([key, val]) => (
        <div
          key={key}
          className="p-2 rounded hover:bg-gray-600 flex flex-col gap-2"
        >
          <RenderField
            type={el.type}
            keyProp={key}
            value={val}
            onChange={handleBlur}
            elem={el}
            inline={true}
          />
        </div>
      ))}
    </Box>
  );
};

export default ConigurationInput;
