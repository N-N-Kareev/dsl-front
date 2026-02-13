export type ActionScope = "SESSION" | "GLOBAL";

export interface InitiatorActionEnum {
  value: string;
  label: string;
}

export interface ConnectScriptConfig {
  // Mode
  actionScope: ActionScope | null;

  // Script
  scriptId: string | null;
  scriptInstanceId: string | null;

  // Data Binding
  inputBindings: Record<string, string>; // inputIoId -> htmlAttribute
  outputBindings: Record<string, string>; // outputIoId -> htmlAttribute

  // Event
  initiatorAction: string | null;
  initiatorWidgetDraftId: string | null;
  initiatorComponentId: string | null;
}
