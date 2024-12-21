"use client";

import { CrossIcon } from "@/public/icons/Cross.icon";
import {
  SmallIconButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { IconButton } from "@mui/material";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import { TabMUIButton } from "@/src/styles/muiButtonStyles";
import NumberCircle from "../../WidgetSettingsBuilder/SettingsBuilderCSSUI/NumberCircle/NumberCircle";
const EditStrategyScriptWizard = () => {
  const [getAnEntry, setGetAnEntry] = useState(true);
  const [getAnEntryActive, setGetAnEntryActive] = useState("From the list");
  const [receive, setReceive] = useState(true);
  const [receiveActive, setReceiveActive] = useState("All fields");

  const getAnEntryButtons = ["From the list", "Through a variable"];
  const receiveButtons = ["All fields", "Given"];

  const inputs = [
    { color: "rgba(255, 204, 77, 1)", name: "1" },
    { color: "rgba(138, 10, 244, 1)", name: "2" },
    { color: "rgba(255, 0, 199, 1)", name: "3" },
  ];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        gap: "24px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          gap: "13px",
          paddingTop: "46px",
        }}
      >
        <Box
          sx={{
            width: "760px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "12px",
            background: "linear-gradient(72.44deg, #0A0F18 0%, #373B44 100%)",
            padding: "24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TypographyMontserrat600 fontSize="16px">
              Parameters
            </TypographyMontserrat600>
            <SmallIconButton>
              <CrossIcon />
            </SmallIconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                margin: "0 -24px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                padding: "0 24px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <TypographyMontserrat600 fontSize="20px">
                  Get an entry
                </TypographyMontserrat600>
                <IconButton onClick={() => setGetAnEntry(!getAnEntry)}>
                  {getAnEntry ? (
                    <ArrowUpIcon />
                  ) : (
                    <ArrowRightIcon sx={{ color: "white" }} />
                  )}
                </IconButton>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat500 fontSize="14px">
                  Specify the directory
                </TypographyMontserrat500>
                <Box sx={{ display: "flex", gap: "4px" }}>
                  {getAnEntryButtons.map((button, index) => (
                    <TabMUIButton
                      key={index}
                      selected={getAnEntryActive === button}
                      onClick={() => {
                        setGetAnEntryActive(button);
                      }}
                      sx={{
                        padding: "0",
                        margin: "0",
                        minWidth: "180px",
                        p: "0 20px 0 20px",
                        height: "34px",
                        background:
                          getAnEntryActive === button
                            ? "rgba(61, 58, 184, 1)"
                            : "transparent",
                      }}
                    >
                      <TypographyMontserrat500
                        noWrap
                        sx={{
                          fontSize: "14px",
                          marginRight: "15px",
                          color: "white",
                        }}
                      >
                        {button}
                      </TypographyMontserrat500>
                    </TabMUIButton>
                  ))}
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                margin: "0 -24px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                padding: "15px 24px 0",
              }}
            >
              <Box sx={{ display: "flex", gap: "24px" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    gap: "6px",
                    position: "relative",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    Catalog
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder="Enter catalog"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                  <NumberCircle
                    name={inputs[0].name}
                    color={inputs[0].color}
                    isPosition
                    top="8px"
                    right="0"
                    isCSSUI={true}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    gap: "6px",
                    position: "relative",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    ID record
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                  <NumberCircle
                    name={inputs[1].name}
                    color={inputs[1].color}
                    isPosition
                    top="8px"
                    right="0"
                    isCSSUI={true}
                  />
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: "24px" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    gap: "6px",
                    position: "relative",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    Catalog
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder="Enter catalog"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                  <NumberCircle
                    name={inputs[2].name}
                    color={inputs[2].color}
                    isPosition
                    top="8px"
                    right="0"
                    isCSSUI={true}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    gap: "6px",
                    position: "relative",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    ID record
                  </TypographyMontserrat500>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <TypographyMontserrat600 fontSize="20px">
                    Receive
                  </TypographyMontserrat600>
                  <IconButton onClick={() => setReceive(!receive)}>
                    {receive ? (
                      <ArrowUpIcon />
                    ) : (
                      <ArrowRightIcon sx={{ color: "white" }} />
                    )}
                  </IconButton>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    alignItems: "start",
                  }}
                >
                  <TypographyMontserrat500 fontSize="14px">
                    Fields
                  </TypographyMontserrat500>
                  <Box sx={{ display: "flex", gap: "4px" }}>
                    {receiveButtons.map((button, index) => (
                      <TabMUIButton
                        key={index}
                        selected={receiveActive === button}
                        onClick={() => {
                          setReceiveActive(button);
                        }}
                        sx={{
                          padding: "0",
                          margin: "0",
                          minWidth: "180px",
                          p: "0 20px 0 20px",
                          height: "34px",
                          background:
                            receiveActive === button
                              ? "rgba(61, 58, 184, 1)"
                              : "transparent",
                        }}
                      >
                        <TypographyMontserrat500
                          noWrap
                          sx={{
                            fontSize: "14px",
                            marginRight: "15px",
                            color: "white",
                          }}
                        >
                          {button}
                        </TypographyMontserrat500>
                      </TabMUIButton>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                rowGap: "21px",
                columnGap: "54px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: "6px",
                  width: "auto",
                  paddingTop: "9px",
                }}
              >
                <TypographyMontserrat500 fontSize="14px">
                  ID record
                </TypographyMontserrat500>
                <Box sx={{ position: "relative" }}>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: "6px",
                  width: "auto",
                  paddingTop: "9px",
                }}
              >
                <TypographyMontserrat500 fontSize="14px">
                  ID record
                </TypographyMontserrat500>
                <Box sx={{ position: "relative" }}>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: "6px",
                  width: "auto",
                  paddingTop: "9px",
                }}
              >
                <TypographyMontserrat500 fontSize="14px">
                  ID record
                </TypographyMontserrat500>
                <Box sx={{ position: "relative" }}>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: "6px",
                  width: "auto",
                  paddingTop: "9px",
                }}
              >
                <TypographyMontserrat500 fontSize="14px">
                  ID record
                </TypographyMontserrat500>
                <Box sx={{ position: "relative" }}>
                  <TextFieldConfCustom
                    placeholder="Enter id record"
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
                    sx={{ width: "324px", height: "34px" }}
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
                <NumberCircle
                  name={input.name}
                  color={input.color}
                  isPosition={false}
                  isCSSUI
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
      </Box>
    </Box>
  );
};

export default EditStrategyScriptWizard;
