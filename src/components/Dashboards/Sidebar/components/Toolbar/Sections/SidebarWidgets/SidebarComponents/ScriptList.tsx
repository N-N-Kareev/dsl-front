import React, { useEffect, useState } from "react";
import { Stack, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { ScriptInstanceDetails } from "./ScriptsInstanceDetails";
import { useSearchParams } from "next/navigation";
import { store } from "@/src/store/store";
import { getScripts } from "@/src/store/actions/getScripts";
import { ScriptsData } from "@/src/store/counter/scriptsSlice";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";

interface Script {
  id: string;
  name: string;
  description: string;
}

interface ScriptListProps {
  widgetDraftId: string;
  onClose: () => void;
  componentId: string | null;
}

export const ScriptList: React.FC<ScriptListProps> = ({
  widgetDraftId,
  onClose,
  componentId,
}) => {
  const [expandedScript, setExpandedScript] = useState<string | null>(null);
  const [selectedScript, setSelectedScript] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string>("");

  const searchParams = useSearchParams();

  const closwAll = () => {
    setSelectedScript(null);
    onClose();
  };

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

  const scripts: ScriptsData = useSelector((state: State) => state.scripts);

  if (selectedScript) {
    return (
      <ScriptInstanceDetails
        scriptId={selectedScript}
        widgetDraftId={widgetDraftId}
        componentId={componentId}
        onClose={() => closwAll()}
        onBack={() => {
          setSelectedScript(null);
        }}
      />
    );
  }

  return (
    scripts.content && (
      <Stack
        className="p-4 bg-black bg-opacity-50 h-full"
        sx={{
          position: "relative",
          top: -15,
          left: -15,
          width: "110%",
          minHheight: "100%",
          backgroundColor: "#1a1d24",
          color: "#ffffff",
          padding: 3,
          zIndex: 10,
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <TypographyMontserrat400 sx={{ fontSize: "15px" }}>
            Scripts
          </TypographyMontserrat400>
          <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
            <CloseIcon />
          </IconButton>
        </Stack>

        {/* Scripts List */}
        <Stack mt={2} spacing={1}>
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
                    sx={{ color: "#3D3AB8", cursor: "pointer" }}
                    onClick={() => setSelectedScript(script.id)}
                  >
                    {script.name}
                  </TypographyMontserrat400>

                  <IconButton
                    sx={{ color: "#ffffff" }}
                    onClick={() =>
                      setExpandedScript(isExpanded ? null : script.id)
                    }
                  >
                    {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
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
        </Stack>
      </Stack>
    )
  );
};
