import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Button } from "@/src/components/UI/Button/Button";
import { Box } from "@mui/system";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { CustomCheckbox, SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import { InfoIcon } from "@/public/icons/Info.icon";
import TextLineIcon from "@/public/icons/TextLine.icon";
import { store } from "@/src/store/store";
import { updateWidgetTemplateDraft } from "@/src/store/actions/updateWidgetTemplateDraft";
import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";

export const WidgetConfigurationHeader = ({
  name,
  widgetTemplateDraft,
  widgetTemplateMappingDraftId,
}: {
  name: string;
  widgetTemplateMappingDraftId: string | undefined;
  widgetTemplateDraft: WidgetTemplateDraft;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");
  const headerTitle = useMemo(() => {
    return name ? (
      name
    ) : (
      <Skeleton
        width={200}
        height={40}
        baseColor="#161C23"
        highlightColor="#2e3033"
      />
    );
  }, [name]);

  return (
    <div className="flex justify-between items-center w-full p-10">
      <div className="flex gap-10 items-center">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "32px" }}>
            {headerTitle}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
            {widgetTemplateMappingDraftId
              ? "Widget Mapping Configuration"
              : "Widget Configuration"}
          </TypographyMontserrat500>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <SimpleMUIButton isicon verysmall={false}>
            <TextLineIcon />
          </SimpleMUIButton>
          <CustomCheckbox />
          <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
            Collaboration
          </TypographyMontserrat600>
          <IconButtonWithoutBackground>
            <InfoIcon />
          </IconButtonWithoutBackground>
        </Box>
      </div>
      <div className="flex gap-3">
        <Button onClick={() => router.back()} color="secondary">
          Back
        </Button>
        <Button
          onClick={() => {
            store.dispatch(
              updateWidgetTemplateDraft(
                widgetTemplateDraft.draftId,
                String(widgetTemplateDraft.name),
                widgetTemplateDraft.description,
                departmentId,
                String(widgetTemplateDraft.groupId),
                widgetTemplateDraft.publicAccess,
              ),
            );
            router.back();
          }}
        >
          Save Data
        </Button>
      </div>
    </div>
  );
};
