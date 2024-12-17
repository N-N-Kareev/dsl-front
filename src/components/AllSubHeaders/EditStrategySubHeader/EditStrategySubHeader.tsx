"use client";

import {
  BackMUIButton,
  LightBlueIconButton,
  MediumMUIButton,
} from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import { useRouter } from "next/navigation";
import React from "react";
import { CustomCheckbox } from "../../CustomChecbox/CustomCheckbox";

const EditStrategySubHeader = () => {
  const router = useRouter();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "42px 40px 43px 40px",
      }}
    >
      <Stack sx={{ flexDirection: "row", gap: "24px" }}>
        <TypographyMontserrat500
          sx={{
            fontSize: "32px",
          }}
        >
          Edit a strategy
        </TypographyMontserrat500>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <CustomCheckbox activeCheckbox />
          <TypographyMontserrat500 fontSize="14px">
            Show script
          </TypographyMontserrat500>
        </Box>
      </Stack>
      <Stack flexDirection={"row"} gap={"14px"}>
        <LightBlueIconButton sx={{ width: "44px", height: "44px" }}>
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
            ...
          </TypographyMontserrat500>
        </LightBlueIconButton>
        <BackMUIButton
          onClick={() => {
            router.back();
          }}
        >
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <MediumMUIButton>
          <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
            Save
          </TypographyMontserrat500>
        </MediumMUIButton>
      </Stack>
    </Box>
  );
};

export default EditStrategySubHeader;
