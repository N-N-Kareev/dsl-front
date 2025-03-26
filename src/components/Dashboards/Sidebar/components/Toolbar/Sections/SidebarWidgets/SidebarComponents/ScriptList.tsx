import React, { useState } from "react";
import { Stack, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { ScriptInstanceDetails } from "./ScriptsInstanceDetails";
// import { ScriptsInstanceDetails } from "./ScriptsInstanceDetails";

interface Script {
  id: string;
  name: string;
  description: string;
}

interface ScriptListProps {
  onClose: () => void;
}

const mockScripts: Script[] = [
  {
    id: "1",
    name: "Data Sync",
    description: "Synchronizes data between different sources.",
  },
  {
    id: "2",
    name: "Cleanup Job",
    description: "Removes outdated records and optimizes storage.",
  },
  {
    id: "3",
    name: "Analytics Report",
    description: "Generates a detailed analytics report for management.",
  },
  {
    id: "4",
    name: "User Notifications",
    description: "Sends scheduled notifications to users.",
  },
];

export const ScriptList: React.FC<ScriptListProps> = ({ onClose }) => {
  const [expandedScript, setExpandedScript] = useState<string | null>(null);
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);
  const closwAll = () => {
    setSelectedScript(null);
    onClose();
  };

  if (selectedScript) {
    return (
      <ScriptInstanceDetails
        onClose={() => closwAll()}
        onBack={() => {
          setSelectedScript(null);
        }}
      />
    );
  }

  return (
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
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <TypographyMontserrat400 sx={{ fontSize: "15px" }}>
          Scripts
        </TypographyMontserrat400>
        <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
          <CloseIcon />
        </IconButton>
      </Stack>

      {/* Scripts List */}
      <Stack mt={2} spacing={1}>
        {mockScripts.map((script) => {
          const isExpanded = expandedScript === script.id;
          return (
            <Stack key={script.id}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <TypographyMontserrat400
                  sx={{ color: "#3D3AB8", cursor: "pointer" }}
                  onClick={() => setSelectedScript(script)}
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
                  {script.description}
                </Typography>
              )}
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
};
