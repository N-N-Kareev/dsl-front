import DashboardIcon from "@/public/icons/Dashboard.icon";
import { InfoIcon } from "@/public/icons/Info.icon";
import { SettingsIcon } from "@/public/icons/Settings.icon";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";

const EditStrategyBlocks = () => {
  const inputs = [
    "rgba(255, 0, 199, 1)",
    "rgba(255, 204, 77, 1)",
    "rgba(131, 203, 255, 1)",
    "rgba(0, 243, 151, 1)",
    "rgba(248, 49, 47, 1)",
    "rgba(250, 191, 82, 1)",
  ];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            gap: "14px",
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Block UI
          </TypographyMontserrat500>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              width: "400px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 20px 11px 56px",
                background: "rgba(61, 58, 184, 1)",
                borderTopLeftRadius: "20px",
                borderTopRightRadius: "20px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "12px" }}>
                  demo
                </TypographyMontserrat500>
                <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                  Demo chto-to tam
                </TypographyMontserrat500>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <IconButtonWithoutBackground>
                  <InfoIcon />
                </IconButtonWithoutBackground>
                <IconButtonWithoutBackground>
                  <SettingsIcon color="rgba(255, 255, 255, 0.15)" />
                </IconButtonWithoutBackground>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                background: "black",
                borderBottomLeftRadius: "20px",
                borderBottomRightRadius: "20px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0 14px",
                  height: "44px",
                }}
              >
                <Box
                  sx={{
                    width: "10px",
                    height: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "10px",
                  }}
                />
                <Box
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "10px",
                    background: "white",
                  }}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0 14px",
                  height: "44px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <Box
                    sx={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "10px",
                      background: inputs[0],
                    }}
                  />
                  <DashboardIcon />
                  <TypographyMontserrat500 fontSize="14px">
                    A
                  </TypographyMontserrat500>
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <TextFieldConfCustom
                      placeholder="Enter..."
                      InputLabelProps={{
                        shrink: false,
                        style: { height: "34px" },
                      }}
                      variant="outlined"
                      inputProps={{
                        style: { height: "34px", padding: "0 14px" },
                      }}
                      onChange={(e) => {}}
                      value=""
                      sx={{ width: "150px", height: "34px" }}
                    />
                    <Box
                      sx={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "14px",
                        background: inputs[1],
                        position: "absolute",
                        top: "-18px",
                        right: "0",
                      }}
                    />
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    Result
                  </TypographyMontserrat500>
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <DashboardIcon />
                    <Box
                      sx={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "14px",
                        background: inputs[2],
                        position: "absolute",
                        top: "-18px",
                        right: "0",
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "10px",
                      background: inputs[3],
                    }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0 14px",
                  height: "44px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <Box
                    sx={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "10px",
                      background: inputs[4],
                    }}
                  />
                  <DashboardIcon />
                  <TypographyMontserrat500 fontSize="14px">
                    B
                  </TypographyMontserrat500>
                </Box>
                <Box
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "10px",
                    background: inputs[5],
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "start",
          gap: "14px",
          width: "100%",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          Configuration
        </TypographyMontserrat500>
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "start",
            rowGap: "14px",
            columnGap: "40px",
            flexWrap: "wrap",
            width: "100%",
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
                  width: "14px",
                  height: "14px",
                  borderRadius: "10px",
                  background: input,
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "4px",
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
                    parametr_name
                  </TypographyMontserrat500>
                </Box>
                <TextFieldConfCustom
                  placeholder="Enter parameter key"
                  InputLabelProps={{ shrink: false, style: { height: "34px" } }}
                  variant="outlined"
                  inputProps={{ style: { height: "34px", padding: "0 14px" } }}
                  onChange={(e) => {}}
                  value="default value"
                  sx={{ width: "300px", height: "34px" }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default EditStrategyBlocks;
