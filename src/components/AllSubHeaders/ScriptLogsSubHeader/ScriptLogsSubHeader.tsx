"use client";

import { ArrowLeftIcon } from "@/public/icons/ArrowLeft.icon";
import { PauseIcon } from "@/public/icons/Puse.icon";
import { StopIcon } from "@/public/icons/Stop.icon";
import { formatedDate, formatedTime } from "@/src/helpers/formatedDate";
import { useWebSocketStatus } from "@/src/hooks/useGetStatusScriptsWS";
import { pauseScriptOne } from "@/src/store/actions/pauseScriptOne";
import { startScriptOne } from "@/src/store/actions/startScriptOne";
import { stopScriptOne } from "@/src/store/actions/stopScriptOne";
import { Instance } from "@/src/store/counter/instancesSlise";
import { ScriptOne } from "@/src/store/counter/scriptOneSlice";
import { store } from "@/src/store/store";

import {
  BigLightBlueButton,
  GreenButton,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/material";
import { useState } from "react";
import { EditableSelect } from "../../UI/EditableSelect/EditableSelect";
import { createScriptInstanceAction } from "@/src/store/actions/Script/createScriptInstanceAction";

const ActionButton = ({
  scriptData,
  selectedItem,
}: {
  scriptData: ScriptOne;
  selectedItem: { value: string; label: string } | undefined;
}) => {
  if (!selectedItem) {
    return null;
  }
  return (
    <>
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
              store.dispatch(
                pauseScriptOne(scriptData.id, selectedItem?.value || null),
              );
            }}
          >
            <PauseIcon />
          </GreenButton>
          <GreenButton
            disableTouchRipple={true}
            onClick={() => {
              store.dispatch(
                stopScriptOne(scriptData.id, selectedItem?.value || null),
              );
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
              store.dispatch(
                stopScriptOne(scriptData.id, selectedItem?.value || null),
              );
            }}
          >
            <StopIcon />
          </GreenButton>
        </Stack>
      ) : null}
    </>
  );
};

const ScriptLogsSubHeader = ({
  pageName,
  scriptData,
  scriptId,
  departmentId,
  instances,
  setSelectedInstance,
  apiKey,
  onEdit,
  showActionButton,
}: {
  pageName: string;
  scriptData: ScriptOne;
  scriptId: string | null;
  departmentId: string;
  instances: Instance[] | null;
  setSelectedInstance: React.Dispatch<React.SetStateAction<string>>;
  apiKey: string | null;
  onEdit: () => void;
  showActionButton?: boolean;
}) => {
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

  const handleInstanceChange = (option: { value: string; label: string }) => {
    if (!option) return;
    setSelectedInstance(option.value);
    setSelectedItem(option);
  };

  const handleInstanceDelete = (option: { value: string; label: string }) => {
    if (!option) return;
  };

  const handleInstanceAdd = () => {
    if (!scriptId) return;
    const body = {
      executionType: "ONCE",
      schedulerEnabled: true,
      fixedMinutes: 5,
      cron: "* * * * *",
    };

    store.dispatch(createScriptInstanceAction(scriptId, body));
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
          <BigLightBlueButton
            disableTouchRipple={true}
            onClick={() => {
              onEdit();
            }}
          >
            Edit
          </BigLightBlueButton>
        </Stack>
      </Stack>

      <Stack
        direction={"row"}
        sx={{
          alignItems: "center",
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
            {scriptData.containerStatus && (
              <TypographyMontserrat500
                sx={{
                  fontSize: "14px",
                  marginRight: "24px",
                }}
              >
                {scriptData.containerStatus}
              </TypographyMontserrat500>
            )}

            {showActionButton && (
              <ActionButton
                scriptData={scriptData}
                selectedItem={selectedItem}
              />
            )}
          </Stack>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              marginTop: "5px",
            }}
          >
            <TypographyMontserrat500
              suppressHydrationWarning={true}
              sx={{
                fontSize: "14px",
                color: "#FFFFFF80",
              }}
            >
              {`Created at ${created} by ${scriptData.createdByName}.`}
            </TypographyMontserrat500>

            <TypographyMontserrat500
              suppressHydrationWarning={true}
              sx={{
                fontSize: "14px",
                color: "#FFFFFF80",
              }}
            >
              {`Last updated at ${updated} by ${scriptData.lastModifiedByName}.`}
            </TypographyMontserrat500>
          </Box>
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
                onAddInstance={handleInstanceAdd}
                onRemove={() => {}}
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
