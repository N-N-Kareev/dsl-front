import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  IconButton,
} from "@mui/material";
import { getAllIcons } from "@/src/helpers/getIconsHelper";
import classNames from "classnames";

type IconPickerModalProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  selectedId?: string;
};

export const IconPickerModal: React.FC<IconPickerModalProps> = ({
  open,
  onClose,
  onSelect,
  selectedId = null,
}) => {
  const icons = getAllIcons();
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(
    selectedId || null,
  );

  useEffect(() => {
    setLocalSelectedId(selectedId || null);
  }, [selectedId]);

  if (!open) return null;

  const handleSave = () => {
    if (localSelectedId) {
      onSelect(localSelectedId);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="relative w-[95vw] max-w-6xl h-[65vh] bg-gradient-to-br from-[#0A0F18] to-[#373B44] px-3 py-5 rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute m-3 top-4 right-4 w-8 h-8 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
        >
          ✕
        </button>

        <h2 className="text-white text-xl font-semibold mb-3 ml-1">Icons</h2>

        {/* Сетка иконок */}
        <div className="flex-1 items-center overflow-auto grid grid-cols-8 gap-1 px-1">
          {icons.map(({ id, IconComponent }) => (
            <button
              key={id}
              onClick={() => setLocalSelectedId(id)}
              className={classNames(
                "w-16 h-16 rounded-lg flex items-center justify-center transition border-2",
                localSelectedId === id
                  ? "border-blue-500 bg-white/10"
                  : "border-transparent hover:bg-white/5",
              )}
              style={{ marginLeft: 35 }}
            >
              <div className="flex items-center justify-center">
                {IconComponent ? <IconComponent /> : null}
              </div>
            </button>
          ))}
        </div>

        {/* Кнопка сохранения */}
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSave}
            disabled={!localSelectedId}
            className="px-6 py-2 m-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:bg-gray-600 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
