import { ComponentType } from "../../ScriptWizard/config/componentTypes";

const baseInputClass =
  "bg-[#4b4f57] text-white rounded border border-gray-600 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500";

export function renderField(
  type: ComponentType,
  key: string,
  value: any,
  onChange: (v: any) => void,
) {
  if (typeof value === "boolean") {
    return (
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-blue-500"
      />
    );
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={baseInputClass}
      />
    );
  }

  if (Array.isArray(value)) {
    return (
      <textarea
        value={value.join(",")}
        onChange={(e) =>
          onChange(e.target.value.split(",").map((s) => s.trim()))
        }
        className={`${baseInputClass} resize-none`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className={baseInputClass}
    />
  );
}
