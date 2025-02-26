"use client";

import {
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
} from "@mui/material";

import {
  BigGreyButton,
  BigLightBlueButton,
  GreenButton,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { PauseIcon } from "@/public/icons/Puse.icon";
import { StopIcon } from "@/public/icons/Stop.icon";
import { ArrowLeftIcon } from "@/public/icons/ArrowLeft.icon";
import { ScriptOne } from "@/src/store/counter/scriptOneSlice";
import { startScriptOne } from "@/src/store/actions/startScriptOne";
import { RooteState, store } from "@/src/store/store";
import { pauseScriptOne } from "@/src/store/actions/pauseScriptOne";
import { stopScriptOne } from "@/src/store/actions/stopScriptOne";
import { formatedDate, formatedTime } from "@/src/helpers/formatedDate";
import { useRouter } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { useState } from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { Instance } from "@/src/store/counter/instancesSlise";
import ExpandMore from "@mui/icons-material/ExpandMore";
const ScriptLogsSubHeader = ({
  pageName,
  scriptData,
  scriptId,
  departmentId,
  instances,
}: {
  pageName: string;
  scriptData: ScriptOne;
  scriptId: string | null;
  departmentId: string;
  instances: Instance[] | null;
}) => {
  const router = useRouter();

  const [selectedInstance, setSelectedInstance] = useState<string>("");

  const handleInstanceChange = (
    event: React.ChangeEvent<{ value: unknown }>,
  ) => {
    setSelectedInstance(event.target.value as string);
  };

  const created = `${formatedDate(scriptData.createdTimestamp)} ${formatedTime(
    scriptData.createdTimestamp,
  )}`;
  const updated = `${formatedDate(
    scriptData.lastModifiedTimestamp,
  )} ${formatedTime(scriptData.lastModifiedTimestamp)}`;

  return (
    <Stack
      direction={"column"}
      sx={{
        justifyContent: "start",
        marginTop: "50px",
      }}
    >
      <Stack
        direction={"row"}
        sx={{
          width: "100%",
          height: "10vh",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TypographyMontserrat500
          sx={{
            fontSize: "32px",
          }}
        >
          {`${pageName} "${scriptData.name}"`}
        </TypographyMontserrat500>
        <Stack
          direction={"row"}
          sx={{
            gap: "14px",
          }}
        >
          {/* <BigGreyButton
            disableTouchRipple={true}
            onClick={() => {
              router.push(
                sanitizePath(`/scripts?departmentId=${departmentId}`)
              );
            }}
          >
            Back
          </BigGreyButton> */}
          <BigLightBlueButton
            disableTouchRipple={true}
            onClick={() => {
              router.push(
                sanitizePath(
                  `/edit_script?scriptId=${scriptId}&departmentId=${departmentId}`,
                ),
              );
            }}
          >
            Edit
          </BigLightBlueButton>
        </Stack>
      </Stack>

      <Stack
        direction={"row"}
        sx={{
          height: "10vh",
          paddingLeft: "30px",
          paddingRight: "30px",
          background: "rgba(16, 22, 28, 0.50)",
          borderRadius: "6px",
          justifyContent: "space-between",
        }}
      >
        <Stack
          direction={"column"}
          sx={{
            height: "10vh",
            paddingLeft: "30px",
            borderRadius: "6px",
            justifyContent: "center",
          }}
        >
          <Stack direction={"row"}>
            <TypographyMontserrat500
              sx={{
                fontSize: "14px",
                marginRight: "24px",
              }}
            >
              {scriptData.containerStatus}
            </TypographyMontserrat500>
            {scriptData.containerStatus === "STOPPING" ||
            scriptData.containerStatus === "COMPLETE" ||
            !scriptData.containerStatus ? (
              <Stack
                flexDirection={"row"}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    store.dispatch(startScriptOne(scriptData.id));
                  }}
                >
                  <ArrowLeftIcon />
                </GreenButton>
              </Stack>
            ) : scriptData.containerStatus === "STARTING" ? (
              <Stack
                flexDirection={"row"}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    store.dispatch(pauseScriptOne(scriptData.id));
                  }}
                >
                  <PauseIcon />
                </GreenButton>
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    store.dispatch(stopScriptOne(scriptData.id));
                  }}
                >
                  <StopIcon />
                </GreenButton>
              </Stack>
            ) : scriptData.containerStatus === "PAUSING" ||
              scriptData.containerStatus === "START_ERROR" ||
              scriptData.containerStatus === "UNPAUSE_ERROR" ||
              scriptData.containerStatus === "STOP_ERROR" ||
              scriptData.containerStatus === "PAUSE_ERROR" ? (
              <Stack
                flexDirection={"row"}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    store.dispatch(startScriptOne(scriptData.id));
                  }}
                >
                  <ArrowLeftIcon />
                </GreenButton>
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    store.dispatch(stopScriptOne(scriptData.id));
                  }}
                >
                  <StopIcon />
                </GreenButton>
              </Stack>
            ) : null}
          </Stack>

          <TypographyMontserrat500
            suppressHydrationWarning={true}
            sx={{
              marginTop: "14px",
              fontSize: "14px",
              color: "#FFFFFF80",
            }}
          >
            {`Created at ${created} by ${scriptData.createdByName}. Last updated at ${updated} by
          ${scriptData.lastModifiedByName}.`}
          </TypographyMontserrat500>
        </Stack>

        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
          }}
        >
          <Stack
            direction="column"
            sx={{
              alignItems: "left",
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: "14px",
                marginBottom: "8px",
                color: "#D3D6E7",
              }}
            >
              Select Instances
            </TypographyMontserrat500>

            <Stack className="relative z-40 mb-3 flex">
              <FormControl
                sx={{
                  width: "30vh",
                  minWidth: "150px",
                  maxWidth: "353px",
                }}
              >
                <Select
                  value={selectedInstance}
                  // onChange={handleInstanceChange}
                  displayEmpty
                  renderValue={(selected) => {
                    if (!selected) {
                      return (
                        <span style={{ color: "#ffffff80" }}>
                          Instance_name
                        </span>
                      );
                    }
                    return selected;
                  }}
                  IconComponent={(props) => (
                    <ExpandMore {...props} sx={{ color: "#000000" }} />
                  )}
                  sx={{
                    backgroundColor: "#373B44",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                  }}
                  input={
                    <OutlinedInput
                      sx={{
                        backgroundColor: "#373B44",
                        borderColor: "rgba(16, 22, 28, 0.50)",
                      }}
                    />
                  }
                  MenuProps={{
                    PaperProps: {
                      style: {
                        backgroundColor: "#373B44",
                      },
                    },
                  }}
                >
                  {instances && instances.length > 0 ? (
                    instances.map((instance) => (
                      <MenuItem
                        key={instance.id}
                        value={instance.id}
                        sx={{
                          backgroundColor: "#373B44",
                          color: "#ffffff",
                          "&:hover": {
                            backgroundColor: "#4a4f58",
                          },
                          "&.Mui-selected": {
                            backgroundColor: "rgba(16, 22, 28, 0.50)",
                          },
                        }}
                      >
                        {instance.id}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem
                      sx={{
                        backgroundColor: "#373B44",
                        color: "#ffffff",
                        "&:hover": {
                          backgroundColor: "#4a4f58",
                        },
                        "&.Mui-selected": {
                          backgroundColor: "rgba(16, 22, 28, 0.50)",
                        },
                      }}
                      disabled
                    >
                      No instances available
                    </MenuItem>
                  )}
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ScriptLogsSubHeader;
