import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Button } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useRef, useState } from "react";
import KeyContextModal from "../KeyContextModal";
import { v4 as uuidv4 } from "uuid";

const FilterByParameter = ({
  onFilterParameterChange,
}: {
  onFilterParameterChange: (
    dashboardParameterDraftId: string,
    draftId: string,
  ) => void;
}) => {
  const [openKeyModal, setOpenKeyModal] = useState(false);
  const [anchorElKey, setAnchorElKey] = useState<null | HTMLElement>(null);
  const [activeParameterName, setActiveParameterName] = useState<string>();

  const idRef = useRef(uuidv4());

  return (
    <Stack gap="23px" direction="column">
      <Stack
        justifyContent="space-between"
        direction="row"
        alignItems="center"
        gap="23px"
      >
        <TypographyMontserrat600 fontSize={14}>
          Key Context
        </TypographyMontserrat600>
        <Button
          sx={{
            width: "194px",
            height: "34px",
            borderRadius: "6px",
            border: "none",
            background: "rgba(255, 255, 255, 0.15)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            textTransform: "initial",
            padding: "5px 13px 5px 16px",
          }}
          onClick={(event) => {
            setAnchorElKey(event.currentTarget);
            setOpenKeyModal(true);
          }}
        >
          <TypographyMontserrat500 fontSize={14} color="rgba(211, 214, 231, 1)">
            {activeParameterName}
          </TypographyMontserrat500>
          <ArrowUpIcon />
        </Button>
        <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
          <CrossIcon />
        </LightBlueIconButton>
      </Stack>
      <KeyContextModal
        openModal={openKeyModal}
        generateId={idRef.current}
        anchorEl={anchorElKey}
        setOpenModal={setOpenKeyModal}
        onFilterParameterChange={onFilterParameterChange}
        activeParameterName={activeParameterName}
        setActiveParameterName={setActiveParameterName}
      />
    </Stack>
  );
};

export default FilterByParameter;
