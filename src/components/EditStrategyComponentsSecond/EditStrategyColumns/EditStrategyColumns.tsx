"use client";

import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { setValueInput } from "@/src/store/counter/valueInputScriptSlice";
import { store } from "@/src/store/store";
import { getIOScriptAction } from "@/src/store/actions/Script/getIOScriptAction";
import { createIODraftAction } from "@/src/store/actions/ScriptBlockDraft/createIODraftAction";
import { updateIODraftAction } from "@/src/store/actions/ScriptBlockDraft/updateIODraftAction";
import { deleteIODraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteIODraftAction";
import { useSearchParams } from "next/navigation";
import { SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import { CrossIcon } from "@/public/icons/Cross.icon";

interface IOItem {
  draftId: string;
  index: number;
  type: "INPUT" | "OUTPUT";
  color?: string;
  label?: string;
  value?: string;
}

interface EditStrategyColumnsProps {
  io: IOItem[];
  localDraftId: string | null;
}

const EditStrategyColumns: React.FC<EditStrategyColumnsProps> = ({
  io,
  localDraftId,
}) => {
  const dispatch = useDispatch();
  const [scriptId, setScriptId] = useState<string>("");
  const searchParams = useSearchParams();
  const valueInput = useSelector((state: State) => state.valueInputScript);
  const [fields, setFields] = useState<IOItem[]>([]);

  // Получаем scriptId
  useEffect(() => {
    const id = searchParams.get("scriptId");
    if (id) setScriptId(id);
  }, [searchParams]);

  useEffect(() => {
    if (scriptId) store.dispatch(getIOScriptAction(scriptId));
  }, [scriptId]);

  // Инициализация полей
  useEffect(() => {
    if (io) {
      const sorted = [...io].sort((a, b) => a.index - b.index);
      setFields(sorted);
    }
  }, [io]);

  // ======== Функции работы с полями ========
  const handleRemoveField = (fieldId: string) => {
    if (!localDraftId) return;
    store.dispatch(deleteIODraftAction(localDraftId, fieldId));
    if (scriptId) store.dispatch(getIOScriptAction(scriptId));
  };

  const handleAddField = () => {
    if (!localDraftId) return;
    const index = fields.length;
    const newLabel = `New output field`;
    const color = "#ffffff";

    store.dispatch(
      createIODraftAction(localDraftId, index, color, newLabel, "OUTPUT"),
    );
    if (scriptId) store.dispatch(getIOScriptAction(scriptId));
  };

  const handleLabelChange = (fieldId: string, newLabel: string) => {
    const updated = fields.map((f) =>
      f.draftId === fieldId ? { ...f, label: newLabel } : f,
    );
    setFields(updated);
  };

  const handleLabelBlur = (fieldId: string) => {
    const field = fields.find((f) => f.draftId === fieldId);
    if (!field || !localDraftId) return;

    store.dispatch(
      updateIODraftAction(
        localDraftId,
        field.draftId,
        field.index,
        field.color || "#ffffff",
        field.label || "",
      ),
    );
  };

  const handleColorChange = (fieldId: string, newColor: string) => {
    if (!localDraftId) return;

    setFields((prev) =>
      prev.map((f) => (f.draftId === fieldId ? { ...f, color: newColor } : f)),
    );

    const field = fields.find((f) => f.draftId === fieldId);
    if (!field) return;

    store.dispatch(
      updateIODraftAction(
        localDraftId,
        field.draftId,
        field.index,
        newColor,
        field.label || "",
      ),
    );
  };

  // ======== Фильтрация OUTPUT ========
  const outputs = fields.filter((f) => f.type === "OUTPUT");

  if (outputs.length === 0) {
    return (
      <Box
        sx={{
          padding: "38px 0 38px 24px",
          color: "rgba(255,255,255,0.5)",
          fontSize: "14px",
        }}
      >
        No output parameters found
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        width: "100%",
        padding: "38px 0 38px 24px",
      }}
    >
      <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
        Configuration
      </TypographyMontserrat500>

      <Stack gap="14px" width="100%">
        {outputs.map((input) => (
          <Stack
            key={input.draftId}
            direction="row"
            gap="10px"
            alignItems="center"
            width="100%"
          >
            {/* Кружок цвета */}
            <Box
              sx={{
                width: "15px",
                height: "15px",
                borderRadius: "50%",
                backgroundColor: input.color || "#888",
                position: "relative",
                cursor: "pointer",
              }}
            >
              <input
                type="color"
                value={input.color || "#ffffff"}
                onChange={(e) =>
                  handleColorChange(input.draftId, e.target.value)
                }
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  opacity: 0,
                  cursor: "pointer",
                }}
              />
            </Box>

            {/* Label редактируемый */}
            <input
              type="text"
              value={input.label || ""}
              onChange={(e) => handleLabelChange(input.draftId, e.target.value)}
              onBlur={() => handleLabelBlur(input.draftId)}
              style={{
                flex: 1,
                height: "34px",
                maxWidth: "300px",
                padding: "0 12px",
                borderRadius: "6px",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontFamily: "Montserrat",
                fontWeight: 500,
                fontSize: "13px",
                border: "2px solid transparent",
                outline: "none",
              }}
            />

            {/* Поле значения */}
            <TextFieldConfCustom
              placeholder="Enter value"
              variant="outlined"
              value={input.value || ""}
              onChange={(e) =>
                dispatch(
                  setValueInput({ id: input.draftId, value: e.target.value }),
                )
              }
              inputProps={{ style: { height: "34px", padding: "0 14px" } }}
              sx={{ width: "300px", height: "34px" }}
            />

            {/* Кнопка удалить */}
            <SimpleMUIButton
              sx={{ width: "34px", height: "34px" }}
              onClick={() => handleRemoveField(input.draftId)}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
        ))}
      </Stack>

      {/* Кнопка добавить новый */}
      <SimpleMUIButton
        sx={{
          width: "34px",
          height: "34px",
          marginTop: "8px",
          fontSize: "24px",
          color: "white",
          marginLeft: "310px",
        }}
        onClick={handleAddField}
      >
        +
      </SimpleMUIButton>
    </Box>
  );
};

export default EditStrategyColumns;
