"use client";

import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import { Stack, Box, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { store } from "@/src/store/store";
import { getIOScriptAction } from "@/src/store/actions/Script/getIOScriptAction";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { ConfigurationInnerButton } from "@/src/styles/muiEditorStyles";
import { createIODraftAction } from "@/src/store/actions/ScriptBlockDraft/createIODraftAction";
import { updateIODraftAction } from "@/src/store/actions/ScriptBlockDraft/updateIODraftAction";
import { deleteIODraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteIODraftAction";
import { createBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/createBlockDraftAction";

interface IField {
  IOId: string;
  label: string;
  value: string;
  type: "INPUT" | "OUTPUT";
}

// interface IOScript {
//   id: string;
//   index: number;
//   type: "OUTPUT" | "INPUT";
//   color: string;
//   label: string;
// }

const ConfigurationInputsMode = () => {
  const [fields, setFields] = useState<IField[]>([]);
  const [scriptId, setScriptId] = useState<string>("");
  const [selectedTab, setSelectedTab] = useState<"INPUT" | "OUTPUT">("INPUT");
  const [localDraftId, setLocalDraftId] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const ioScript = useSelector((state: State) => state.ioScript);
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const valueInput = useSelector((state: State) => state.valueInputScript);
  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );
  const blockDraftId = scriptBlockDraft?.draftId;

  console.log("scriptDraft", scriptDraft);
  console.log("scriptBlockDraft", scriptBlockDraft);
  console.log("ioScript", ioScript);

  useEffect(() => {
    const initDraft = () => {
      const current = scriptDraft.scriptBlockDraftId;
      console.log("current draftId:", current);

      if (current) {
        setLocalDraftId(current);
        return;
      }

      const scriptDraftId = store.getState().scriptDraft?.draftId;
      if (!scriptDraftId) return;

      store.dispatch(createBlockDraftAction(scriptDraftId, "INPUT"));

      const checkInterval = setInterval(() => {
        const newDraftId = scriptBlockDraft.draftId;
        if (newDraftId) {
          clearInterval(checkInterval);
          setLocalDraftId(newDraftId);
        }
      }, 100);
    };

    initDraft();
  }, [scriptDraft]);

  // useEffect(() => {
  //   const initDraft = async () => {
  //     const current = store.getState().scriptBlockDraft?.draftId;
  //     console.log("current draftId:", current);

  //     if (current) {
  //       setLocalDraftId(current);
  //       return;
  //     }

  //     const parentDraftId = store.getState().scriptDraft?.draftId;
  //     if (!parentDraftId) return;

  //     await store.dispatch(createBlockDraftAction(parentDraftId, "INPUT"));

  //     const checkInterval = setInterval(() => {
  //       const newDraftId = store.getState().scriptBlockDraft?.draftId;
  //       if (newDraftId) {
  //         clearInterval(checkInterval);
  //         setLocalDraftId(newDraftId);
  //       }
  //     }, 100);
  //   };

  //   initDraft();
  // }, [scriptDraft]);

  useEffect(() => {
    if (scriptBlockDraft?.io) {
      const allFields = scriptBlockDraft.io.map((io) => {
        const savedValue =
          valueInput?.find((v) => v.id === io.draftId)?.value || "";
        return {
          value: savedValue,
          label: io.label,
          IOId: io.draftId || "",
          type: io.type as "INPUT" | "OUTPUT",
        };
      });
      setFields(allFields);
    }
  }, [scriptBlockDraft, valueInput]);

  useEffect(() => {
    const id = searchParams.get("scriptId");
    if (id) setScriptId(id);
  }, [searchParams]);

  useEffect(() => {
    if (scriptId) store.dispatch(getIOScriptAction(scriptId));
  }, [scriptId]);

  useEffect(() => {
    if (scriptBlockDraft?.io) {
      const allFields = scriptBlockDraft.io.map((io) => ({
        value: "",
        label: io.label,
        IOId: io.draftId || "",
        type: io.type as "INPUT" | "OUTPUT",
      }));
      setFields(allFields);
    }
  }, [scriptBlockDraft]);

  const handleRemoveField = (index: number) => {
    const field = fields[index];

    if (scriptId && field.IOId && localDraftId) {
      store.dispatch(deleteIODraftAction(localDraftId, field.IOId));
    }

    setFields(fields.filter((_, i) => i !== index));
  };

  const handleAddField = () => {
    const newLabel = `New ${selectedTab.toLowerCase()} ${fields.length + 1}`;
    const color = "#ffffff";
    const index = fields.length;

    if (!localDraftId) return;

    store.dispatch(
      createIODraftAction(localDraftId, index, color, newLabel, selectedTab),
    );
  };

  const handleLabelChange = (index: number, newLabel: string) => {
    const field = fields[index];
    const updatedFields = [...fields];
    updatedFields[index].label = newLabel;
    setFields(updatedFields);

    if (scriptId && field.IOId && localDraftId) {
      store.dispatch(
        updateIODraftAction(
          localDraftId,
          field.IOId,
          index,
          "#ffffff",
          newLabel,
        ),
      );
    }
  };

  const renderFields = () =>
    fields
      .filter((field) => field.type === selectedTab)
      .map((field, index) => (
        <Stack
          key={field.IOId}
          direction="row"
          gap="8px"
          alignItems="center"
          sx={{ width: "100%" }}
        >
          <input
            type="text"
            placeholder="Name"
            value={field.label}
            onChange={(e) => handleLabelChange(index, e.target.value)}
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "6px",
              background: "#1e1e1e",
              color: "#fff",
            }}
          />

          <input
            type="text"
            placeholder="Value"
            value={field.value}
            onChange={(e) => {
              const updated = fields.map((f) =>
                f.IOId === field.IOId ? { ...f, value: e.target.value } : f,
              );
              setFields(updated);
            }}
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "6px",
              // border: "1px solid #ccc",
              background: "#1e1e1e",
              color: "#fff",
            }}
          />
          <SimpleMUIButton
            sx={{ width: "34px", height: "34px" }}
            onClick={() => handleRemoveField(index)}
          >
            <CrossIcon />
          </SimpleMUIButton>
        </Stack>
      ));

  return (
    <Stack sx={{ width: "100%" }}>
      {/* Вкладки */}
      <Box
        sx={{
          width: "100%",
          padding: "5px",
          borderRadius: "6px",
          backgroundColor: "#10161C80",
          marginBottom: "14px",
        }}
      >
        <Grid
          gridTemplateColumns="1fr 1fr"
          sx={{
            display: "inline-grid",
            width: "100%",
            gap: "5px",
          }}
        >
          <ConfigurationInnerButton
            selected={selectedTab === "INPUT"}
            onClick={() => setSelectedTab("INPUT")}
            disableTouchRipple
          >
            <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
              Inputs
            </TypographyMontserrat600>
          </ConfigurationInnerButton>
          <ConfigurationInnerButton
            selected={selectedTab === "OUTPUT"}
            onClick={() => setSelectedTab("OUTPUT")}
            disableTouchRipple
          >
            <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
              Outputs
            </TypographyMontserrat600>
          </ConfigurationInnerButton>
        </Grid>
      </Box>

      {/* Заголовок */}
      <TypographyMontserrat500 fontSize={"14px"} mb={1}>
        {selectedTab === "INPUT"
          ? "Define input parameters"
          : "Define output parameters"}
      </TypographyMontserrat500>

      {/* Список полей */}
      <Stack gap={"8px"}>{renderFields()}</Stack>
      <SimpleMUIButton
        sx={{ mt: 2, alignSelf: "flex-start" }}
        onClick={handleAddField}
      >
        Add {selectedTab === "INPUT" ? "Input" : "Output"}
      </SimpleMUIButton>
    </Stack>
  );
};

export default ConfigurationInputsMode;
