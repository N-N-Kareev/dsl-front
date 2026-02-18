import React, { useEffect, useState } from "react";
import { useConnectScriptConfig } from "./models/useConnectScriptConfig";
import { ActionScopeSection } from "./sections/ActionScopeSection";
import { ScriptList } from "./sections/ScriptListSection";
import { SessionInstanceSection } from "./sections/SessionInstanceSection";
import { ActionScope } from "./models/types";
import { DataBindingSection } from "./sections/DataBindingSection";
import { Stack } from "@mui/system";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { IconButton } from "@mui/material";
import { CloseIcon } from "@/assets/icons";
import { SetEventSection } from "./sections/SetEventSection";
import { store } from "@/src/store/store";
import { getScriptInstanceAction } from "@/src/store/actions/Script/getScriptInstanceAction";

type Step =
  | "SCOPE"
  | "SESSION"
  | "SESSION_INSTANCE"
  | "SESSION_BINDING"
  | "SESSION_EVENT"
  | "GLOBAL"
  | "GLOBAL_BINDING"
  | "GLOBAL_EVENT";

export const ConnectScriptEditor: React.FC<{
  onClose: () => void;
  widgetDraftId: string;
  componentId: string | null;
}> = ({ onClose, widgetDraftId, componentId }) => {
  const { config, updateConfig } = useConnectScriptConfig();
  const [step, setStep] = useState<Step>("SCOPE");

  useEffect(() => {
    if (!config.scriptId) return console.log("No script selected");
    store.dispatch(getScriptInstanceAction(config?.scriptId));
  }, [config.scriptId]);

  const onScopeSelected = (scope: ActionScope) => {
    updateConfig({
      actionScope: scope,
      scriptInstanceId: null,
      scriptId: null,
    });
    setStep(scope === "SESSION" ? "SESSION" : "GLOBAL");
  };

  return (
    <div
      style={{
        padding: 10,
        height: "100%",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={5}
      >
        <TypographyMontserrat500 sx={{ fontSize: "18px" }}>
          Scripts
        </TypographyMontserrat500>
        <IconButton
          onClick={onClose}
          sx={{
            color: "#ffffff",
            border: "1px solid #ffffff",
            borderRadius: "4px",
          }}
        >
          <CloseIcon height={8} width={8} />
        </IconButton>
      </Stack>
      {/* Выбор режима привязки */}
      {step === "SCOPE" && <ActionScopeSection onSelect={onScopeSelected} />}
      {/* Выбор скрипта для сессии */}
      {step === "SESSION" && !config.scriptId && (
        <ScriptList
          mode="SESSION"
          config={config}
          updateConfig={updateConfig}
          onNext={() => setStep("SESSION_INSTANCE")}
          onBack={() => setStep("SCOPE")}
        />
      )}
      {/* выбор инстанса и привязка к виджету */}
      {step === "SESSION_INSTANCE" && (
        <SessionInstanceSection
          widgetDraftId={widgetDraftId}
          config={config}
          updateConfig={updateConfig}
          onNext={() => setStep("SESSION_EVENT")}
          onBack={() => {
            setStep("SESSION");
            updateConfig({
              scriptId: null,
              scriptInstanceId: null,
              inputBindings: {},
              outputBindings: {},
            });
          }}
        />
      )}
      {step === "SESSION_EVENT" && (
        <SetEventSection
          widgetDraftId={widgetDraftId}
          componentId={componentId}
          config={config}
          updateConfig={updateConfig}
          onBack={() => setStep("SESSION_INSTANCE")}
        />
      )}
      {step === "GLOBAL" && (
        <ScriptList
          mode="GLOBAL"
          config={config}
          updateConfig={updateConfig}
          onNext={() => {
            setStep("GLOBAL_BINDING");
            console.log("setStep GLOBAL_BINDING");
          }}
          onBack={() => setStep("SCOPE")}
        />
      )}
      {step === "GLOBAL_BINDING" && (
        <DataBindingSection
          widgetDraftId={widgetDraftId}
          config={config}
          updateConfig={updateConfig}
          onNext={() => setStep("GLOBAL_EVENT")}
          onBack={() => {
            setStep("GLOBAL");
            updateConfig({
              inputBindings: {},
              outputBindings: {},
              scriptId: null,
            });
          }}
        />
      )}
      {step === "GLOBAL_EVENT" && (
        <SetEventSection
          widgetDraftId={widgetDraftId}
          componentId={componentId}
          config={config}
          updateConfig={updateConfig}
          onBack={() => setStep("GLOBAL_BINDING")}
        />
      )}
      {/* инфо для дебага */}
      {/* <pre
        style={{
          color: "rgba(35, 79, 136, 1)",
          background: "#111",
          padding: 12,
          marginTop: 24,
          maxWidth: "100%",
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
          fontSize: 12,
        }}
      >
        {step}
      </pre> */}
      {/* инфо для дебага */}
      {/* <pre
        style={{
          color: "#0f0",
          background: "#111",
          padding: 12,
          marginTop: 24,
          maxWidth: "100%",
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
          fontSize: 12,
        }}
      >
        {JSON.stringify(config, null, 2)}
      </pre> */}
    </div>
  );
};
