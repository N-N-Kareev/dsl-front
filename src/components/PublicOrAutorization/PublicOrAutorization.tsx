import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Stack } from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import CustomRadioButton from "./CustomRadioButton/CustomRadioButton";

const PublicOrAutorization = ({
  title,
  publicOrAutorization,
  setPublicOrAutorization,
  isColumn,
}: {
  title: string;
  publicOrAutorization: boolean | undefined;
  setPublicOrAutorization: Dispatch<SetStateAction<boolean | undefined>>;
  isColumn: boolean;
}) => {
  return (
    <Stack direction="column" gap="14px" alignItems="start">
      <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
        {`${title} Access`}
      </TypographyMontserrat500>
      <Stack
        direction={isColumn ? "column" : "row"}
        gap={isColumn ? "14px" : "100px"}
        alignItems="start"
      >
        <Stack direction="row" gap="14px">
          <CustomRadioButton
            isActive={!publicOrAutorization}
            onClick={() => setPublicOrAutorization(false)}
          />
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
            Public
          </TypographyMontserrat500>
        </Stack>
        <Stack direction="row" gap="14px">
          <CustomRadioButton
            isActive={publicOrAutorization}
            onClick={() => setPublicOrAutorization(true)}
          />
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
            Authorization
          </TypographyMontserrat500>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PublicOrAutorization;
