"use client";
import React, { useState } from "react";
import { ComponentType } from "../../ScriptWizard/config/componentTypes";

const baseInputClass =
  "bg-[#4b4f57] text-white rounded border border-gray-600 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500";

function safelyParseJSON(value: string, fallback: any) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export const RenderField: React.FC<{
  type: ComponentType;
  keyProp: string;
  value: any;
  onChange: (key: string, value: any, elem?: any | null) => void;
  elem?: any | null;
  inline?: boolean;
}> = ({ type, keyProp, value, onChange, elem, inline }) => {
  const [localValue, setLocalValue] = useState(value);

  //  Boolean
  if (typeof value === "boolean") {
    return (
      <input
        type="checkbox"
        placeholder={keyProp}
        checked={!!localValue}
        onChange={(e) => {
          setLocalValue(e.target.checked);
          onChange(keyProp, e.target.checked, elem);
        }}
        className="w-4 h-4 accent-blue-500"
      />
    );
  }

  //  Number
  if (typeof value === "number") {
    return (
      <input
        type="number"
        placeholder={keyProp}
        value={localValue}
        onChange={(e) => setLocalValue(Number(e.target.value))}
        onBlur={() => onChange(keyProp, Number(localValue), elem)}
        className={baseInputClass}
      />
    );
  }

  //  Array of objects
  if (Array.isArray(value) && value.every((v) => typeof v === "object")) {
    return (
      <div className="flex flex-col gap-2 bg-[#3a3f46] p-2 rounded">
        {localValue.map((item: any, idx: number) => (
          <div
            key={idx}
            className="flex flex-col gap-1 p-2 bg-[#2b2f35] rounded border border-gray-700"
          >
            {Object.entries(item).map(([fieldKey, fieldVal]) => (
              <div key={fieldKey} className="flex flex-col gap-1">
                {inline ? null : (
                  <label className="text-xs text-gray-300">{fieldKey}</label>
                )}
                <input
                  placeholder={fieldKey}
                  type="text"
                  value={
                    typeof fieldVal === "object"
                      ? JSON.stringify(fieldVal)
                      : String(fieldVal ?? "")
                  }
                  onChange={(e) => {
                    const newVal = e.target.value;
                    const parsed =
                      typeof fieldVal === "object"
                        ? safelyParseJSON(newVal, fieldVal)
                        : newVal;

                    const updated = [...localValue];
                    updated[idx] = { ...updated[idx], [fieldKey]: parsed };
                    setLocalValue(updated);
                  }}
                  onBlur={() => onChange(keyProp, localValue, elem)}
                  className={baseInputClass}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  //  Simple array (e.g. ["a", "b"])
  if (Array.isArray(value)) {
    return (
      <textarea
        placeholder={keyProp}
        value={localValue.join(",")}
        onChange={(e) => setLocalValue(e.target.value.split(","))}
        onBlur={() =>
          onChange(
            keyProp,
            localValue.map((s: string) => s.trim()),
            elem,
          )
        }
        className={`${baseInputClass} resize-none`}
      />
    );
  }

  //  Default string input
  return (
    <input
      type="text"
      placeholder={keyProp}
      value={String(localValue ?? "")}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={() => onChange(keyProp, localValue, elem)}
      className={baseInputClass}
    />
  );
};
