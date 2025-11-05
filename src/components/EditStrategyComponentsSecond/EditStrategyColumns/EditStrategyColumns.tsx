import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { setValueInput } from "@/src/store/counter/valueInputScriptSlice";
import { useSearchParams } from "next/navigation";
import { store } from "@/src/store/store";
import { getIOScriptAction } from "@/src/store/actions/Script/getIOScriptAction";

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
}

const EditStrategyColumns: React.FC<EditStrategyColumnsProps> = ({ io }) => {
  const dispatch = useDispatch();
  const [scriptId, setScriptId] = useState<string>("");
  const searchParams = useSearchParams();
  useEffect(() => {
    const id = searchParams.get("scriptId");
    if (id) setScriptId(id);
  }, [searchParams]);
  useEffect(() => {
    if (scriptId) store.dispatch(getIOScriptAction(scriptId));
  }, [scriptId]);

  // фильтруем только INPUT
  const inputs = io?.filter((item) => item.type === "INPUT") || [];

  if (inputs.length === 0) {
    return (
      <Box
        sx={{
          padding: "38px 0 38px 24px",
          color: "rgba(255,255,255,0.5)",
          fontSize: "14px",
        }}
      >
        No input parameters found
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        gap: "14px",
        width: "100%",
        padding: "38px 0 38px 24px",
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
          width: "100%",
        }}
      >
        {inputs.map((input) => {
          return (
            <Box
              key={input.draftId}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "100%",
              }}
            >
              {/* Кружок цвета */}
              <Box
                sx={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: input.color || "#888",
                  marginRight: "8px",
                }}
              />

              {/* Название параметра */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  background: "rgba(255, 255, 255, 0.15)",
                  borderRadius: "4px",
                  height: "34px",
                  padding: "0 16px",
                  minWidth: "160px",
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  {input.label || "Unnamed input"}
                </TypographyMontserrat500>
              </Box>

              {/* Поле ввода значения */}
              <TextFieldConfCustom
                placeholder="Enter value"
                variant="outlined"
                inputProps={{
                  style: { height: "34px", padding: "0 14px" },
                }}
                value={input.value || ""}
                onChange={(e) => {
                  dispatch(
                    setValueInput({
                      id: input.draftId,
                      value: e.target.value,
                    }),
                  );
                }}
                sx={{ width: "300px", height: "34px" }}
              />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default EditStrategyColumns;
