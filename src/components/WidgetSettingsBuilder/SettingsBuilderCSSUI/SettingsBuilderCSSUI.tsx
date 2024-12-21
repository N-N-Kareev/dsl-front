"use client";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import ItalicIcon from "@/public/icons/Italic.icon";
import UnderlineIcon from "@/public/icons/Underline.icon";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Box, Button, IconButton, SelectChangeEvent } from "@mui/material";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import React, { useState } from "react";
import { NumberInput } from "../../UI/NumberInput/NumberInput";
import NumberCircle from "./NumberCircle/NumberCircle";
import Configuration from "./Configuration/Configuration";
import CustomSelect from "./CustomSelect/CustomSelect";
import { ColorPicker } from "../../UI/ColorPicker/ColorPicker";

const SettingsBuilderCSSUI = ({ isCSSUI }: { isCSSUI: boolean }) => {
  const [fontActiveButton, setFontActiveButton] = useState(false);
  const [backgroundActiveButton, setBackgroundActiveButton] = useState(false);
  const [style, setStyle] = useState("normal");
  const [fontSize, setFontSize] = useState(14);
  const [color, setColor] = useState("#000000");
  const [backgound, setBackground] = useState("#000000");
  const [fillType, setFillType] = useState("solid");
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);

  const styleItems = ["normal", "italic", "oblique"];
  const fillTypeItems = ["solid", "dashed", "dotted"];

  const handleChangeBackground = (value: string) => {
    setBackground(value);
  };

  const handleChangeColor = (value: string) => {
    setColor(value);
  };

  const handleIncrease = () => {
    setFontSize(fontSize + 1);
  };

  const handleDecrease = () => {
    setFontSize(fontSize - 1);
  };

  const handleChangeStyle = (event: SelectChangeEvent<string>) => {
    setStyle(event.target.value);
  };

  const handleChangeFillType = (event: SelectChangeEvent<string>) => {
    setFillType(event.target.value);
  };

  const inputs = [
    {
      name: "1",
      color: "rgba(255, 204, 77, 1)",
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        setStyle(e.target.value);
      },
      value: style,
    },
    {
      name: "2",
      color: "rgba(138, 10, 244, 1)",
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value === "italic" || e.target.value === "Italic") {
          setItalic(true);
        } else {
          setItalic(false);
        }
      },
      value: italic,
    },
    {
      name: "3",
      color: "rgba(255, 0, 199, 1)",
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value === "underline" || e.target.value === "Underline") {
          setUnderline(true);
        } else {
          setUnderline(false);
        }
      },
      value: underline,
    },
    {
      name: "4",
      color: "rgba(131, 203, 255, 1)",
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        setFontSize(Number(e.target.value));
      },
      value: fontSize,
    },
    {
      name: "5",
      color: "rgba(0, 243, 151, 1)",
      value: color,
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        setColor(e.target.value);
      },
    },
    {
      name: "6",
      color: "rgba(244, 144, 12, 1)",
      value: fillType,
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        setFillType(e.target.value);
      },
    },
    {
      name: "7",
      color: "rgba(255, 113, 121, 1)",
      value: backgound,
      method: (e: React.ChangeEvent<HTMLInputElement>) => {
        setBackground(e.target.value);
      },
    },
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
          width: "350px",
          display: "flex",
          flexDirection: "column",
          borderBottomLeftRadius: "6px",
          borderBottomRightRadius: "6px",
          backgroundColor: "rgba(16, 22, 28, 0.5)",
          padding: "10px 20px",
          gap: "30px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
            alignItems: "center",
          }}
        >
          <TypographyMontserrat600 sx={{ color: "white", fontSize: "16px" }}>
            Font
          </TypographyMontserrat600>
          <IconButton onClick={() => setFontActiveButton(!fontActiveButton)}>
            {fontActiveButton ? (
              <ArrowUpIcon />
            ) : (
              <ArrowRightIcon sx={{ color: "white" }} />
            )}
          </IconButton>
        </Box>
        {fontActiveButton && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                gap: "11px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "start",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Font:
                </TypographyMontserrat600>
                <TypographyMontserrat600
                  sx={{ color: "rgba(61, 58, 184, 1)", fontSize: "14px" }}
                >
                  SourceSansPro
                </TypographyMontserrat600>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "start",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Style:
                </TypographyMontserrat600>
                <Box
                  sx={{
                    display: "flex",
                    gap: "4px",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <CustomSelect
                      value={style}
                      onChange={handleChangeStyle}
                      items={styleItems}
                    />
                    <NumberCircle
                      name={inputs[0].name}
                      color={inputs[0].color}
                      isPosition
                      top="-16px"
                      right="0"
                      isCSSUI={isCSSUI}
                    />
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <IconButton
                      onClick={() => {
                        setItalic(!italic);
                      }}
                      sx={{
                        width: "36px",
                        height: "34px",
                        backgroundColor: italic
                          ? "rgba(65, 112, 255, 1)"
                          : "rgba(255, 255, 255, 0.15)",
                        borderRadius: "4px",
                        "&:hover": {
                          backgroundColor: italic
                            ? "rgba(65, 112, 255, 1)"
                            : "rgba(255, 255, 255, 0.15)",
                        },
                      }}
                    >
                      <ItalicIcon />
                    </IconButton>
                    <NumberCircle
                      name={inputs[1].name}
                      color={inputs[1].color}
                      isPosition
                      top="-16px"
                      right="0"
                      isCSSUI={isCSSUI}
                    />
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <IconButton
                      onClick={() => {
                        setUnderline(!underline);
                      }}
                      sx={{
                        width: "36px",
                        height: "34px",
                        backgroundColor: underline
                          ? "rgba(65, 112, 255, 1)"
                          : "rgba(255, 255, 255, 0.15)",
                        borderRadius: "4px",
                        "&:hover": {
                          backgroundColor: underline
                            ? "rgba(65, 112, 255, 1)"
                            : "rgba(255, 255, 255, 0.15)",
                        },
                      }}
                    >
                      <UnderlineIcon />
                    </IconButton>
                    <NumberCircle
                      name={inputs[2].name}
                      color={inputs[2].color}
                      isPosition
                      top="-16px"
                      right="0"
                      isCSSUI={isCSSUI}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "20px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Font Size:
                </TypographyMontserrat600>
                <Box
                  sx={{
                    position: "relative",
                  }}
                >
                  <NumberInput
                    value={fontSize}
                    onIncreaseClick={handleIncrease}
                    onDecreaseClick={handleDecrease}
                  />
                  <NumberCircle
                    name={inputs[3].name}
                    color={inputs[3].color}
                    isPosition
                    top="-16px"
                    right="0"
                    isCSSUI={isCSSUI}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Font Color:
                </TypographyMontserrat600>
                <Box
                  sx={{
                    display: "flex",
                    gap: "25px",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                    }}
                  >
                    <ColorPicker
                      position="bottom-right"
                      value={color}
                      onChange={handleChangeColor}
                    />
                    <NumberCircle
                      name={inputs[4].name}
                      color={inputs[4].color}
                      isPosition
                      top="0"
                      right="-18px"
                      isCSSUI={isCSSUI}
                    />
                  </Box>
                  <Box sx={{ width: "79px", height: "34px" }}>
                    <Button
                      sx={{
                        width: "79px",
                        height: "34px",
                        textTransform: "initial",
                        backgroundColor: "rgba(65, 112, 255, 1)",
                        "&.MuiButton-root": {
                          "&:hover": {
                            backgroundColor: "rgba(65, 112, 255, 1)",
                          },
                          "&:active": {
                            backgroundColor: "rgba(65, 112, 255, 1)",
                          },
                        },
                      }}
                    >
                      <TypographyMontserrat500>
                        Enter...
                      </TypographyMontserrat500>
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        )}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
            alignItems: "center",
          }}
        >
          <TypographyMontserrat600 sx={{ color: "white", fontSize: "16px" }}>
            Background
          </TypographyMontserrat600>
          <IconButton
            onClick={() => setBackgroundActiveButton(!backgroundActiveButton)}
          >
            {backgroundActiveButton ? (
              <ArrowUpIcon />
            ) : (
              <ArrowRightIcon sx={{ color: "white" }} />
            )}
          </IconButton>
        </Box>
        {backgroundActiveButton && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                gap: "11px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "start",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Fill Type:
                </TypographyMontserrat600>
                <Box
                  sx={{
                    position: "relative",
                  }}
                >
                  <CustomSelect
                    value={fillType}
                    onChange={handleChangeFillType}
                    items={fillTypeItems}
                  />
                  <NumberCircle
                    name={inputs[5].name}
                    color={inputs[5].color}
                    isPosition
                    top="-16px"
                    right="0"
                    isCSSUI={isCSSUI}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "start",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <TypographyMontserrat600
                  sx={{ color: "white", fontSize: "14px" }}
                >
                  Fill Type Color:
                </TypographyMontserrat600>
                <Box
                  sx={{
                    position: "relative",
                  }}
                >
                  <ColorPicker
                    position="bottom-right"
                    value={backgound}
                    onChange={handleChangeBackground}
                  />
                  <NumberCircle
                    name={inputs[6].name}
                    color={inputs[6].color}
                    isPosition
                    top="0"
                    right="-18px"
                    isCSSUI={isCSSUI}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      {isCSSUI && <Configuration inputs={inputs} />}
    </Box>
  );
};

export default SettingsBuilderCSSUI;
