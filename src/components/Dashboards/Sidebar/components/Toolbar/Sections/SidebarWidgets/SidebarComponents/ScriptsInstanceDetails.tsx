import React, { useEffect, useState } from "react";
import { Stack, IconButton, Typography } from "@mui/material";
import { Button } from "@/src/components/UI/Button/Button";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { OptionType } from "../UIComponents/Select";
import { SetEvent } from "./ScriptEvent";
import { store } from "@/src/store/store";
import { getScriptInstanceAction } from "@/src/store/actions/Script/getScriptInstanceAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { getIOScriptAction } from "@/src/store/actions/Script/getIOScriptAction";
import { Select } from "@/src/components/UI/Select/Select";

interface ScriptInstanceDetailsProps {
  scriptId: string;
  widgetDraftId: string;
  componentId: string | null;
  onClose: () => void;
  onBack: () => void;
}

export const ScriptInstanceDetails: React.FC<ScriptInstanceDetailsProps> = ({
  scriptId,
  widgetDraftId,
  componentId,
  onClose,
  onBack,
}) => {
  const [expandedInstance, setExpandedInstance] = useState<string | null>(null);
  const [selectedInput, setSelectedInput] = useState<OptionType | undefined>(
    undefined,
  );
  const [selectedOutput, setSelectedOutput] = useState<OptionType | undefined>(
    undefined,
  );

  const [isEventOpen, setEventOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedInstance(expandedInstance === id ? null : id);
  };

  useEffect(() => {
    store.dispatch(getScriptInstanceAction(scriptId));
    store.dispatch(getIOScriptAction(scriptId));
  }, [scriptId]);

  const scriptInstances = useSelector((state: State) => state.scriptInstances);

  const ioScript = useSelector((state: State) => state.ioScript);

  const inputs: OptionType[] =
    ioScript?.io
      ?.filter((io) => io.type === "INPUT")
      .map((io) => ({
        value: io.id,
        label: io.label || `Input ${io.id?.slice(0, 10)}`,
      })) ?? [];

  const outputs: OptionType[] =
    ioScript?.io
      ?.filter((io) => io.type === "OUTPUT")
      .map((io) => ({
        value: io.id,
        label: io.label || `Output ${io.id?.slice(0, 10)}`,
      })) ?? [];

  return (
    scriptInstances.content && (
      <Stack
        className=" bg-black bg-opacity-50 h-full"
        sx={{
          position: "relative",
          top: -15,
          left: -15,
          width: "110%",
          minHheight: "100%",
          backgroundColor: "#1a1d24",
          color: "#ffffff",
          // padding: 3,
          zIndex: 10,
        }}
      >
        {isEventOpen && selectedOutput && selectedInput && expandedInstance ? (
          <SetEvent
            widgetDraftId={widgetDraftId}
            componentId={componentId}
            scriptInstanceId={expandedInstance}
            outputScriptBlockIoId={selectedOutput.value}
            inputScriptBlockIoId={selectedInput?.value}
            onClose={() => onClose()}
            onBack={() => setEventOpen(false)}
          />
        ) : (
          <>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ padding: 3 }}
            >
              <TypographyMontserrat400 sx={{ fontSize: "15px" }}>
                Scripts
              </TypographyMontserrat400>
              <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
                <CloseIcon />
              </IconButton>
            </Stack>

            {/* Контент (инстансы) */}
            <Stack
              sx={{
                flex: 1,
                overflowY: "auto",
                marginTop: 2,
                flexDirection: "column",
                maxHeight: "85vh",
                margin: 3,
                scrollbarWidth: "none", // Firefox
                "&::-webkit-scrollbar": {
                  display: "none", // Chrome, Safari
                },
              }}
            >
              <Stack>
                {scriptInstances.content.map((instance, index) => (
                  <Stack key={index} sx={{ paddingY: 1 }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent={"space-between"}
                    >
                      <Typography
                        sx={{
                          fontSize: "16px",
                          color: "#FFFFFF",
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          console.log("Open instance details", instance.id)
                        }
                      >
                        Instance {instance.id.slice(0, 22)}
                      </Typography>
                      <IconButton
                        onClick={() => toggleExpand(instance.id)}
                        sx={{ color: "#ffffff" }}
                      >
                        {expandedInstance === instance.id ? (
                          <ExpandLessIcon />
                        ) : (
                          <ExpandMoreIcon />
                        )}
                      </IconButton>
                    </Stack>

                    {expandedInstance === instance.id && (
                      <Stack
                        sx={{
                          backgroundColor: "#2F3033",
                          padding: 2,
                          borderRadius: "8px",
                          marginTop: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "#cccccc",
                            marginBottom: 2,
                          }}
                        >
                          Choice Parameters Inputs
                        </Typography>
                        <Select
                          options={inputs}
                          activeOption={selectedInput}
                          placeholder="Select input..."
                          onChange={(option) => {
                            console.log("Выбранный input:", option);
                            setSelectedInput(option);
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "#cccccc",
                            marginTop: 2,
                            marginBottom: 2,
                          }}
                        >
                          Choice Parameters Outputs
                        </Typography>
                        <Select
                          options={outputs}
                          activeOption={selectedOutput}
                          placeholder="Select output..."
                          onChange={(option) => {
                            console.log("Выбранный output:", option);
                            setSelectedOutput(option);
                          }}
                        />
                      </Stack>
                    )}
                  </Stack>
                ))}
              </Stack>
              <Stack
                sx={{
                  paddingTop: 2,
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  marginTop: "5vh",
                  marginBottom: "5vh",
                }}
              >
                <Stack
                  direction="row"
                  sx={{ paddingTop: 2, justifyContent: "space-around" }}
                >
                  <Button
                    style={{
                      backgroundColor: "#6C757D",
                      width: "48%",
                    }}
                    onClick={() => {
                      onBack();
                    }}
                  >
                    <TypographyMontserrat400>Back</TypographyMontserrat400>
                  </Button>
                  <Button
                    style={{
                      backgroundColor: "#3D8BFF",
                      width: "48%",
                    }}
                    onClick={() => {
                      if (selectedOutput && selectedInput && expandedInstance) {
                        setEventOpen(true);
                      }
                    }}
                  >
                    <TypographyMontserrat400>Next</TypographyMontserrat400>
                  </Button>
                </Stack>
              </Stack>
            </Stack>
          </>
        )}
      </Stack>
    )
  );
};
