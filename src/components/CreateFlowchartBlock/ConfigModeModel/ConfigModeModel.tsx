import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import React from "react";

interface ConfigModeModalProps {
  isOpen: boolean;
  mode: "RIGHT" | "CENTER";
  onChangeMode: (mode: "RIGHT" | "CENTER") => void;
  onClose: () => void;
  onOk: () => void;
}

export const ConfigModeModal: React.FC<ConfigModeModalProps> = ({
  isOpen,
  mode,
  onChangeMode,
  onClose,
  onOk,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
      onClick={onClose}
    >
      <div
        className="rounded-xl shadow-xl p-6 w-[400px] text-white"
        style={{
          background: "linear-gradient(135deg, #0A0F18 0%, #373B44 100%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-6">
          Choose configuration position
        </h2>

        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              checked={mode === "RIGHT"}
              onChange={() => onChangeMode("RIGHT")}
              style={{
                width: "20px",
                height: "20px",
                accentColor: "#4170FF",
              }}
            />
            <TypographyMontserrat400>Right Sidebar</TypographyMontserrat400>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              checked={mode === "CENTER"}
              onChange={() => onChangeMode("CENTER")}
              style={{
                width: "20px",
                height: "20px",
                accentColor: "#4170FF",
              }}
            />
            <TypographyMontserrat400>Centre Modal</TypographyMontserrat400>
          </label>
        </div>

        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 rounded border" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded bg-blue-600 text-white"
            onClick={onOk}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};
