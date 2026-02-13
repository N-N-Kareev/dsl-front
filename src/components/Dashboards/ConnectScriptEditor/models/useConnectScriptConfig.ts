import { useState, useCallback } from "react";
import { ConnectScriptConfig } from "./types";

const initialConfig: ConnectScriptConfig = {
  actionScope: null,

  scriptId: null,
  scriptInstanceId: null,

  inputBindings: {},
  outputBindings: {},

  initiatorAction: null,
  initiatorWidgetDraftId: null,
  initiatorComponentId: null,
};

export const useConnectScriptConfig = () => {
  const [config, setConfig] = useState<ConnectScriptConfig>(initialConfig);

  const updateConfig = useCallback((patch: Partial<ConnectScriptConfig>) => {
    setConfig((prev) => ({
      ...prev,
      ...patch,
    }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(initialConfig);
  }, []);

  return {
    config,
    updateConfig,
    resetConfig,
  };
};
