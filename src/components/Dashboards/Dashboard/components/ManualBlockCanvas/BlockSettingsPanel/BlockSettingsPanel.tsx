import React from "react";
import { Block, BlockSettings, SideSettings } from "../ManualBlockCanvas";

interface Props {
  block: Block;
  onChange: (updatedBlock: Block) => void;
  onRemove: () => void;
  onClose: () => void;
}

const directionsMap = {
  top: ["up", "down"],
  left: ["right", "left"],
  bottom: ["up", "down"],
  right: ["right", "left"],
};

const sideLabels = {
  top: "Line 1X (Верхняя Линия)",
  left: "Line 1Y (Левая Линия)",
  bottom: "Line 1X (Нижняя Линия)",
  right: "Line 1Y (Правая Линия)",
};

const BlockSettingsPanel: React.FC<Props> = ({
  block,
  onChange,
  onRemove,
  onClose,
}) => {
  const settings = block.settings ?? {};

  const update = <T extends keyof BlockSettings, K extends keyof SideSettings>(
    side: T,
    field: K,
    value: SideSettings[K],
  ) => {
    const currentSideSettings = settings[side] ?? {};
    onChange({
      ...block,
      settings: {
        ...settings,
        [side]: {
          ...currentSideSettings,
          [field]: value,
        },
      },
    });
  };

  const renderSideBlock = (side: keyof BlockSettings) => {
    const sideSettings = settings[side] ?? {};
    const directions = directionsMap[side];

    return (
      <div className="bg-gray-800 p-6 rounded shadow w-full">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-sm text-white">
            {sideLabels[side]}
          </h3>
          <input
            type="checkbox"
            checked={!!sideSettings.enabled}
            onChange={(e) => update(side, "enabled", e.target.checked)}
            className="text-blue-500"
          />
        </div>

        <div className="space-y-2 text-sm text-white">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={!!sideSettings.scale}
              onChange={(e) => update(side, "scale", e.target.checked)}
              className="text-blue-500"
            />
            <span>Scale</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={!!sideSettings.shift}
              onChange={(e) => update(side, "shift", e.target.checked)}
              className="text-blue-500"
            />
            <span>Shift</span>
          </label>

          {directions.map((dir) => (
            <label key={dir} className="flex items-center space-x-2">
              <input
                type="radio"
                name={`direction-${side}`}
                value={dir}
                checked={sideSettings.direction === dir}
                onChange={() =>
                  update(
                    side,
                    "direction",
                    dir as any as "left" | "right" | "up" | "down" | undefined,
                  )
                }
                className="text-blue-500"
              />
              <span>{dir.charAt(0).toUpperCase() + dir.slice(1)}</span>{" "}
              {/* Capitalize */}
            </label>
          ))}

          <label className="block mt-2">
            <span>Percent</span>
            <input
              type="number"
              className="w-full mt-1 p-1 border border-gray-600 rounded bg-gray-700 text-white"
              value={sideSettings.percent || 100}
              onChange={(e) =>
                update(side, "percent", parseInt(e.target.value))
              }
              min={0}
              max={100}
            />
          </label>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 bg-gray-900 rounded text-sm w-full max-w-6xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b pb-2 border-gray-600">
        <h2 className="font-bold text-lg text-white">
          Scale Configuration #{block.id}
        </h2>
        <div className="space-x-2">
          <button
            onClick={() => onChange(block)}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            Save
          </button>
          <button
            onClick={onRemove}
            className="text-red-500 hover:text-red-700"
          >
            Delete ✕
          </button>
        </div>
      </div>

      {/* Cross layout: grid 2x2 with wider blocks */}
      <div className="grid grid-cols-2 grid-rows-2 gap-4">
        {renderSideBlock("top")}
        {renderSideBlock("left")}
        {renderSideBlock("bottom")}
        {renderSideBlock("right")}
      </div>
      <button onClick={onClose} className="mt-4">
        Закрыть
      </button>
    </div>
  );
};

export default BlockSettingsPanel;
