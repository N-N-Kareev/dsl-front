import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { IInput } from "@/src/components/EditStrategyComponentsSecond/EditStrategyScriptWizard/EditStrategyScriptWizard";
import NumberCircle from "@/src/components/WidgetSettingsBuilder/SettingsBuilderCSSUI/NumberCircle/NumberCircle";
import { TabMUIButton } from "@/src/styles/muiButtonStyles";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { IconButton } from "@mui/material";
import { Box } from "@mui/system";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import React, { useState } from "react";

export const ScriptWizardInner = ({ inputs }: { inputs: IInput[] }) => {
  const [getAnEntry, setGetAnEntry] = useState(true);
  const [getAnEntryActive, setGetAnEntryActive] = useState("From the list");
  const [receive, setReceive] = useState(true);
  const [receiveActive, setReceiveActive] = useState("All fields");

  const getAnEntryButtons = ["From the list", "Through a variable"];
  const receiveButtons = ["All fields", "Given"];

  return (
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
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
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
        <Box
          sx={{
            display: "flex",
            gap: "24px",
          }}
        >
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
        <Box
          sx={{
            display: "flex",
            gap: "24px",
          }}
        >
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
            <Box
              sx={{
                display: "flex",
                gap: "4px",
              }}
            >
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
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
                style: {
                  height: "34px",
                  padding: "0 14px",
                },
              }}
              onChange={(e) => {}}
              value=""
              sx={{
                width: "324px",
                height: "34px",
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
