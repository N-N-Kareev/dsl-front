import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";

const EditStrategyColumns = () => {
  const inputs = [
    "parametr_name",
    "parametr_name",
    "parametr_name",
    "parametr_name",
  ];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        gap: "14px",
        width: "100%",
        padding: "38px 0 38px 24px",
      }}
    >
      <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
        Configuration
      </TypographyMontserrat500>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "start",
          gap: "14px",
        }}
      >
        {inputs.map((input, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "4px",
                paddingLeft: "28px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 47px 9px 18px",
                  background: "rgba(255, 255, 255, 0.15)",
                  borderRadius: "4px",
                  height: "34px",
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  {input}
                </TypographyMontserrat500>
              </Box>
              <TextFieldConfCustom
                placeholder="Enter parameter key"
                InputLabelProps={{
                  shrink: false,
                  style: { height: "34px" },
                }}
                variant="outlined"
                inputProps={{
                  style: { height: "34px", padding: "0 14px" },
                }}
                onChange={(e) => {}}
                value="default value"
                sx={{ width: "300px", height: "34px" }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default EditStrategyColumns;
