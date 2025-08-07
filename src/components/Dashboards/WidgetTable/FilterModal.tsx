import { Button, Popover, Box, Stack, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { CustomInput } from "../../common/CustomInput/CustomInput";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";

interface FilterModalProps {
  openModal: boolean;
  anchorEl: HTMLElement | null;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setCompareType: React.Dispatch<React.SetStateAction<string>>;
  onChange: (compareType: string, value: string, draftId: string) => void;
  compareType: string;
  items: {
    name: string;
    value: string;
  }[];
  id: string;
  filterValue: string;
  filterCompareType: string;
}

const FilterModal: React.FC<FilterModalProps> = ({
  openModal,
  anchorEl,
  setOpenModal,
  setCompareType,
  onChange,
  compareType,
  items,
  id,
  filterCompareType,
  filterValue,
}) => {
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>({});

  // useEffect(() => {
  //   setInputValues((prevValues) => ({
  //     ...prevValues,
  //     [filterCompareType]: value,
  //   }));
  // }, [compareType, filterValue]);

  const handleInputChange = (
    key: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setInputValues((prevValues) => ({
      ...prevValues,
      [key]: e.target.value,
    }));
  };

  const handleSave = () => {
    if (compareType && inputValues[compareType]) {
      onChange(compareType, inputValues[compareType], id);
      setOpenModal(false);
    }
  };

  return (
    <Popover
      open={openModal}
      anchorEl={anchorEl}
      onClose={() => setOpenModal(false)}
      anchorOrigin={{
        vertical: "top",
        horizontal: "center",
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
        marginTop: "40px",
      }}
    >
      <Stack
        flexDirection="column"
        sx={{
          width: "400px",
          padding: "12px 36px",
          borderRadius: "10px",
          backgroundColor: "rgba(16, 22, 28, 1)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
        gap="6px"
      >
        {items.map((item) => (
          <Stack
            key={item.value}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Button
              sx={{
                background: compareType === item.value ? "#4170FF" : "",
                color: "#fff",
              }}
              onClick={() => setCompareType(item.value)}
            >
              <TypographyMontserrat500 fontSize={14}>
                {item.name}
              </TypographyMontserrat500>
            </Button>

            {/* {item.value === compareType && ( */}
            <Box
              sx={{
                width: "84px",
                height: "34px",
              }}
            >
              <CustomInput
                title=""
                placeholder="Value"
                value={inputValues[item.value] || ""}
                error={false}
                disabled={compareType !== item.value}
                handleChange={(e) => handleInputChange(item.value, e)}
              />
            </Box>
            {/* )} */}
          </Stack>
        ))}
        <BigLightBlueButton
          disabled={!compareType || !inputValues[compareType]}
          onClick={handleSave}
        >
          <TypographyMontserrat500>Save</TypographyMontserrat500>
        </BigLightBlueButton>
      </Stack>
    </Popover>
  );
};

export default FilterModal;
