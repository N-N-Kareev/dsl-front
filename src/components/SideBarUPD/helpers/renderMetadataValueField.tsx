"use client";
import React, { useState } from "react";
import { ComponentType } from "../../ScriptWizard/config/componentTypes";

const baseInputClass =
  "bg-[#4b4f57] text-white rounded border border-gray-600 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500";

export const RenderField: React.FC<{
  type: ComponentType;
  keyProp: string;
  value: any;
  onChange: (key: string, value: any) => void;
}> = ({ type, keyProp, value, onChange }) => {
  const [localValue, setLocalValue] = useState(value);

  if (typeof value === "boolean") {
    return (
      <input
        type="checkbox"
        checked={!!localValue}
        onChange={(e) => {
          setLocalValue(e.target.checked);
          onChange(keyProp, e.target.checked);
        }}
        className="w-4 h-4 accent-blue-500"
      />
    );
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => onChange(keyProp, Number(localValue))}
        className={baseInputClass}
      />
    );
  }

  if (Array.isArray(value)) {
    return (
      <textarea
        value={localValue.join(",")}
        onChange={(e) => setLocalValue(e.target.value.split(","))}
        onBlur={() =>
          onChange(
            keyProp,
            localValue.map((s: string) => s.trim()),
          )
        }
        className={`${baseInputClass} resize-none`}
      />
    );
  }

  return (
    <input
      type="text"
      value={localValue ?? ""}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={() => onChange(keyProp, localValue)}
      className={baseInputClass}
    />
  );
};
