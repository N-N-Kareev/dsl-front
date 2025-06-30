"use client";

import {
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  // Select,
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
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { Instance } from "@/src/store/counter/instancesSlise";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { Select } from "../../UI/Select/Select";
import { fetchApiKey } from "@/src/requests/getApiKey";
import { useWebSocketStatus } from "@/src/hooks/useGetStatusScriptsWS";
import { EditableSelect } from "../../UI/EditableSelect/EditableSelect";

const ScriptLogsSubHeader = ({
  pageName,
  scriptData,
  scriptId,
  departmentId,
  instances,
  setSelectedInstance,
  apiKey,
}: {
  pageName: string;
  scriptData: ScriptOne;
  scriptId: string | null;
  departmentId: string;
  instances: Instance[] | null;
  setSelectedInstance: React.Dispatch<React.SetStateAction<string>>;
  apiKey: string | null;
}) => {
  const router = useRouter();

  const instanceOptions = instances
    ? instances.map((instance) => ({
        value: instance.id,
        label: instance.id,
      }))
    : [];

  const [selectedItem, setSelectedItem] = useState<{
    value: string;
    label: string;
  }>();

  console.log("prop status header:", scriptData.containerStatus);

  const handleInstanceChange = (option: { value: string; label: string }) => {
    if (!option) return;
    setSelectedInstance(option.value);
    setSelectedItem(option);
  };

  const created = `${formatedDate(scriptData.createdTimestamp)} ${formatedTime(
    scriptData.createdTimestamp,
  )}`;
  const updated = `${formatedDate(
    scriptData.lastModifiedTimestamp,
  )} ${formatedTime(scriptData.lastModifiedTimestamp)}`;

  useWebSocketStatus(
    departmentId,
    apiKey,
    scriptId,
    selectedItem?.value || null,
  );

  return (
    <Stack
      direction={"column"}
      sx={{
        justifyContent: "start",
        marginTop: 0,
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
                {/* 
                раскомментировать, когда будет реализована логика add instance:
                {selectedItem ? (
                  <GreenButton
                    disableTouchRipple={true}
                    onClick={() => {
                      if (!selectedItem) return;
                      store.dispatch(
                        startScriptOne(
                          scriptData.id,
                          selectedItem ? selectedItem.value : null,
                        ),
                      );
                    }}
                  >
                    <ArrowLeftIcon />
                  </GreenButton>
                ) : null} */}

                {/* Закомментировать когда будет готова логика Add instance::: */}
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    if (!selectedItem) return;
                    store.dispatch(
                      startScriptOne(
                        scriptData.id,
                        selectedItem ? selectedItem.value : null,
                      ),
                    );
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
                    store.dispatch(
                      startScriptOne(
                        scriptData.id,
                        selectedItem ? selectedItem.value : null,
                      ),
                    );
                  }}
                >
                  <ArrowLeftIcon />
                </GreenButton>
                <GreenButton
                  disableTouchRipple={true}
                  onClick={() => {
                    // store.dispatch(stopScriptOne(scriptData.id, selectedItem?.value));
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
              width: "30vh",
              minWidth: "150px",
              maxWidth: "353px",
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
              <EditableSelect
                options={instanceOptions}
                onChange={(option) => handleInstanceChange(option)}
                activeOption={selectedItem}
                placeholder="Instance_name"
                color="secondary"
                className="bg-[#373B44] text-white rounded-md"
                sx={{
                  maxHeight: "300px",
                  overflowY: "auto",
                }}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ScriptLogsSubHeader;
