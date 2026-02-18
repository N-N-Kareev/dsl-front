import React, { useEffect, useState } from "react";
import { Button } from "@/src/components/UI/Button/Button";
import { ConnectScriptConfig } from "../models/types";
import { Stack } from "@mui/system";
import { ScriptsData } from "@/src/store/counter/scriptsSlice";
import { State } from "@/src/store/initialState";
import { useSelector } from "react-redux";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { IconButton, Typography } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { store } from "@/src/store/store";
import { getScripts } from "@/src/store/actions/getScripts";
import { getIOScriptAction } from "@/src/store/actions/Script/getIOScriptAction";

interface Props {
  mode: "SESSION" | "GLOBAL";
  config: ConnectScriptConfig;
  updateConfig: (patch: Partial<ConnectScriptConfig>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ScriptList: React.FC<Props> = ({
  mode,
  updateConfig,
  onNext,
  onBack,
}) => {
  const scripts: ScriptsData = useSelector((state: State) => state.scripts);
  const [expandedScript, setExpandedScript] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getScripts(1, departmentId, undefined, undefined, true));
    }
  }, [departmentId]);

  const onSelectScript = (scriptId: string) => {
    updateConfig({ scriptId, scriptInstanceId: null });
    store.dispatch(getIOScriptAction(scriptId));

    onNext();
  };

  return (
    <Stack
      mt={2}
      spacing={1}
      sx={{
        overflowY: "auto",
      }}
    >
      {scripts.content.map((script, index) => {
        const isExpanded = expandedScript === script.id;
        if (script.instances.length === 0) return null;
        return (
          <Stack key={index}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <TypographyMontserrat400
                sx={{
                  color: "#3D3AB8",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "170px",
                }}
                onClick={() => onSelectScript(script.id)}
              >
                {script.name}
              </TypographyMontserrat400>

              <Stack direction="row">
                <Button
                  style={{ flex: 1 }}
                  onClick={() => onSelectScript(script.id)}
                >
                  {mode === "SESSION" ? "Choose instance" : "Connect"}
                </Button>

                <IconButton
                  sx={{ color: "#ffffff" }}
                  onClick={() =>
                    setExpandedScript(isExpanded ? null : script.id)
                  }
                >
                  {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                </IconButton>
              </Stack>
            </Stack>

            {isExpanded && (
              <Typography
                sx={{ marginTop: 0.5, fontSize: "14px", color: "#cccccc" }}
              >
                Апи не возвращает description
              </Typography>
            )}
          </Stack>
        );
      })}
      <Stack direction="row" sx={{ justifyContent: "flex-end", pt: 8 }}>
        <Button style={{ backgroundColor: "#727170" }} onClick={onBack}>
          Back
        </Button>
      </Stack>
    </Stack>
  );
};
