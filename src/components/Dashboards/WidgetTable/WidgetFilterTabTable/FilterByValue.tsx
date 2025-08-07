import { CrossIcon } from "@/public/icons/Cross.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Button } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";
import FilterModal from "../FilterModal";

const FilterByValue = ({
  id,
  onFilterValueChange,
  handleRemoveFilter,
  filterCompareType,
  filterValue,
}: {
  onFilterValueChange: (
    compareType: string,
    value: string,
    draftId: string,
  ) => void;
  id: string;
  filterCompareType: string;
  filterValue: string;
  handleRemoveFilter: (draftId: string) => void;
}) => {
  const [openFilterModal, setOpenFilterModal] = useState(false);
  const [anchorElFilter, setAnchorElFilter] = useState<null | HTMLElement>(
    null,
  );

  console.log(
    "filterCompareType",
    "filterValue",
    filterCompareType,
    filterValue,
  );

  const items = [
    { name: "EQUAL", value: "EQUAL" },
    { name: "GREATER THAN", value: "GREATER_THAN" },
    { name: "LESS THAN", value: "LESS_THAN" },
  ];

  const [compareType, setCompareType] = useState(
    filterCompareType ?? items[0].value,
  );
  return (
    <Stack
      justifyContent="space-between"
      direction="row"
      alignItems="center"
      gap="23px"
    >
      <TypographyMontserrat600 fontSize={14}>
        Filter by Value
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
          setAnchorElFilter(event.currentTarget);
          setOpenFilterModal(true);
        }}
      >
        <TypographyMontserrat500 fontSize={14} color="rgba(211, 214, 231, 1)">
          {compareType}
        </TypographyMontserrat500>
        <ArrowUpIcon />
      </Button>
      <LightBlueIconButton
        sx={{ width: "30px", height: "30px" }}
        onClick={() => handleRemoveFilter(id)}
      >
        <CrossIcon />
      </LightBlueIconButton>
      <FilterModal
        openModal={openFilterModal}
        anchorEl={anchorElFilter}
        setOpenModal={setOpenFilterModal}
        setCompareType={setCompareType}
        onChange={onFilterValueChange}
        compareType={compareType}
        items={items}
        id={id}
        filterValue={filterValue}
        filterCompareType={filterCompareType}
      />
    </Stack>
  );
};

export default FilterByValue;
