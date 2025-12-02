import { getScriptBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { Tooltip } from "@mui/material";

const EditStrategyBlocks = ({
  scriptBlockDraftId,
}: {
  scriptBlockDraftId: string;
}) => {
  useEffect(() => {
    store.dispatch(getScriptBlockDraftAction(scriptBlockDraftId));
  }, [scriptBlockDraftId]);

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const io = scriptBlockDraft?.io ?? [];
  const inputs = io ? io.filter((item) => item.type === "INPUT") : [];
  const outputs = io ? io.filter((item) => item.type === "OUTPUT") : [];

  const [showTooltip, setShowTooltip] = useState(false);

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
          <div className="flex justify-center items-center w-full h-full p-6">
            {scriptBlockDraft && scriptBlockDraft.type === "RHOMBUS" ? (
              <div
                className="flex justify-center items-center mx-auto mt-4"
                style={{
                  width: 80,
                  height: 80,
                  backgroundColor: "#4170FF",
                  transform: "rotate(45deg)",
                  position: "relative",
                  borderRadius: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    transform: "rotate(-45deg)",
                    gap: "17px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {inputs.map((input, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: input.color,
                        }}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      color: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: 35,
                      height: 35,
                    }}
                  >
                    {scriptBlockDraft?.content?.icon
                      ? (() => {
                          try {
                            const IconComponent =
                              require("@/src/helpers/getIconsHelper").getIconById(
                                scriptBlockDraft?.content?.icon,
                              );
                            return IconComponent ? <IconComponent /> : "📦";
                          } catch {
                            return "📦";
                          }
                        })()
                      : "📦"}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {outputs.map((output, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: output.color,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="rounded-2xl shadow-lg overflow-hidden"
                style={{ minWidth: "400px" }}
              >
                <div className="bg-[#3D3AB8] text-white flex items-center px-4 py-4 gap-2 rounded-t-lg relative">
                  {/* <div className="w-2 h-2 rounded-full bg-white" /> */}
                  <div
                    className="w-5 h-5 flex items-center justify-center text-[#3D3AB8] text-s font-bold"
                    style={{ marginLeft: 15 }}
                  >
                    {scriptBlockDraft?.content?.icon
                      ? (() => {
                          try {
                            const IconComponent =
                              require("@/src/helpers/getIconsHelper").getIconById(
                                scriptBlockDraft?.content?.icon,
                              );
                            return IconComponent ? <IconComponent /> : "📦";
                          } catch {
                            return "📦";
                          }
                        })()
                      : "📦"}
                  </div>
                  <Stack direction="column" alignItems="start">
                    <TypographyMontserrat600
                      sx={{ fontSize: "14px" }}
                      className="text-sm font-medium"
                    >
                      {scriptBlockDraft?.content &&
                      scriptBlockDraft?.content.title
                        ? scriptBlockDraft.content.title
                        : "Без названия"}
                    </TypographyMontserrat600>
                    <TypographyMontserrat600
                      sx={{ fontSize: "12px" }}
                      className="text-sm font-medium"
                    >
                      {scriptBlockDraft?.content &&
                      scriptBlockDraft?.content.subTitle
                        ? scriptBlockDraft.content.subTitle
                        : "Без подзаголовка"}
                    </TypographyMontserrat600>
                  </Stack>
                  <div className="ml-auto flex gap-2 items-center">
                    {/* <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
                      <PlayArrowOutlinedIcon sx={{ fontSize: 24 }} />
                    </div> */}
                    <div
                      className="relative"
                      onMouseEnter={() => setShowTooltip(true)}
                      onMouseLeave={() => setShowTooltip(false)}
                    >
                      <Tooltip
                        title={
                          scriptBlockDraft?.content &&
                          scriptBlockDraft?.content.text
                            ? scriptBlockDraft.content.text
                            : "Описание отсутствует"
                        }
                      >
                        <div className="w-5 h-5 flex items-center justify-center cursor-pointer ml-1">
                          <InfoOutlinedIcon
                            sx={{
                              fontSize: 24,
                              color: "rgba(255, 255, 255, 0.15)",
                            }}
                          />
                        </div>
                      </Tooltip>
                    </div>
                    <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
                      <SettingsOutlinedIcon
                        sx={{
                          fontSize: 24,
                          color: "rgba(255, 255, 255, 0.15)",
                        }}
                      />
                    </div>
                    {/* <div className="w-2 h-2 rounded-full border border-white justify-center" /> */}
                  </div>
                </div>
                <div style={{ height: 3 }} />
                <div
                  className=" flex flex-row p-4 overflow-auto relative"
                  style={{
                    backgroundColor: "#3D3AB85E",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    className="flex m-2 flex-col gap-4 items-start justify-around"
                    style={{ marginRight: 20 }}
                  >
                    {inputs.map((input) => (
                      <div
                        key={input.draftId}
                        className="flex items-center gap-4"
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: input.color }}
                        />
                        <div
                          style={{
                            color: "white",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: 20,
                            height: 20,
                          }}
                        >
                          {input.icon ? (
                            (() => {
                              try {
                                const IconComponent =
                                  require("@/src/helpers/getIconsHelper").getIconById(
                                    input.icon,
                                  );
                                return IconComponent ? (
                                  <IconComponent style={{ fontSize: 16 }} />
                                ) : (
                                  <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                                );
                              } catch {
                                return (
                                  <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                                );
                              }
                            })()
                          ) : (
                            <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                          )}
                        </div>{" "}
                        <span className="text-xs font-medium">
                          {input.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div
                    className="flex flex-col m-2 gap-4 items-end justify-around"
                    style={{ marginLeft: 20 }}
                  >
                    {outputs.map((output) => (
                      <div
                        key={output.draftId}
                        className="flex items-center gap-4"
                      >
                        <span className="text-xs font-medium">
                          {output.label}
                        </span>
                        <div
                          style={{
                            color: "white",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: 20,
                            height: 20,
                          }}
                        >
                          {output.icon ? (
                            (() => {
                              try {
                                const IconComponent =
                                  require("@/src/helpers/getIconsHelper").getIconById(
                                    output.icon,
                                  );
                                return IconComponent ? (
                                  <IconComponent style={{ fontSize: 16 }} />
                                ) : (
                                  <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                                );
                              } catch {
                                return (
                                  <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                                );
                              }
                            })()
                          ) : (
                            <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                          )}
                        </div>
                        <div
                          className="w-2.5 h-2.5 rounded"
                          style={{ backgroundColor: output.color }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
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
          {io &&
            io.map((ioItem, index) => (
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
                    background: ioItem.color,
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
                      {ioItem.label}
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
  );
};

export default EditStrategyBlocks;
