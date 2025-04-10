import React, { useEffect, useRef, useState } from "react";
import { useDrop } from "react-dnd";
import { v4 as uuidv4 } from "uuid";
import { BlockData, ElementType } from "../types/types";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlayArrowOutlinedIcon from "@mui/icons-material/PlayArrowOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

import classNames from "classnames";
import {
  TypographyMontserrat400,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { getIconById } from "@/src/helpers/getIconsHelper";

interface BlockProps {
  block: BlockData;
  onDropElement: (el: ElementType) => void;
  onUpdateElements: (els: ElementType[]) => void;
}

export const Block = ({
  block,
  onDropElement,
  onUpdateElements,
}: BlockProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    elementId: string;
  } | null>(null);

  const [showTooltip, setShowTooltip] = useState(false);

  const elements = block.blockSections[0]?.tabs[0]?.elements || [];

  const [, drop] = useDrop(
    () => ({
      accept: "ELEMENT",
      drop(item: Omit<ElementType, "x" | "y">, monitor) {
        const clientOffset = monitor.getClientOffset();
        const containerOffset = containerRef.current?.getBoundingClientRect();

        if (clientOffset && containerOffset) {
          const x = clientOffset.x - containerOffset.left;
          const y = clientOffset.y - containerOffset.top;

          onDropElement({
            ...item,
            id: uuidv4(),
            x,
            y,
          });
        }
      },
    }),
    [onDropElement],
  );

  useEffect(() => {
    if (containerRef.current) {
      drop(containerRef.current);
    }
  }, [drop]);

  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const element = elements.find((el) => el.id === id);
    if (!element) return;

    const initialX = element.x;
    const initialY = element.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      const updated = elements.map((el) =>
        el.id === id
          ? {
              ...el,
              x: Math.max(0, initialX + deltaX),
              y: Math.max(0, initialY + deltaY),
            }
          : el,
      );

      onUpdateElements(updated);
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const handleDoubleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();

      setContextMenu({
        x: e.clientX - containerRect.left,
        y: e.clientY - containerRect.top,
        elementId: id,
      });
    }
  };

  const deleteElement = (id: string) => {
    const updated = elements.filter((el) => el.id !== id);
    onUpdateElements(updated);
    setContextMenu(null);
  };

  useEffect(() => {
    const handleClickOutside = () => {
      setContextMenu(null);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  const calculatedWidth = Math.max(...elements.map((e) => e.x + e.width), 400);
  const calculatedHeight = Math.max(
    ...elements.map((e) => e.y + e.height),
    300,
  );

  const IconComponent = block.icon ? getIconById(block.icon) : null;

  return (
    <div className="flex justify-center items-center w-full h-full p-6">
      <div className="rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#3D3AB8] text-white flex items-center px-4 py-4 gap-2 rounded-t-lg relative">
          {/* Start dot */}
          <div className="w-2 h-2 rounded-full bg-white" />

          {/* Icon */}
          <div className="w-5 h-5 flex items-center justify-center text-[#3D3AB8] text-s font-bold">
            {IconComponent ? <IconComponent /> : "📦"}
          </div>

          {/* Title */}
          <TypographyMontserrat600
            sx={{ fontSize: "18px" }}
            className="text-sm font-medium"
          >
            {block.title ?? "Без названия"}
          </TypographyMontserrat600>

          {/* Info icon */}
          <div
            className="relative"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <div className="w-5 h-5 flex items-center justify-center cursor-pointer ml-1">
              <InfoOutlinedIcon sx={{ fontSize: 18 }} />
            </div>
            {showTooltip && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-1 text-black text-xs rounded shadow whitespace-nowrap z-50">
                <TypographyMontserrat400>
                  {block.description ?? "Описание отсутствует"}
                </TypographyMontserrat400>
              </div>
            )}
          </div>

          <div className="ml-auto flex gap-2 items-center">
            {/* Play */}
            <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
              <PlayArrowOutlinedIcon sx={{ fontSize: 24 }} />
            </div>
            {/* Settings */}
            <div className="w-6 h-6 flex items-center justify-center cursor-pointer">
              <SettingsOutlinedIcon sx={{ fontSize: 24 }} />
            </div>
            {/* Transparent end dot */}
            <div className="w-2 h-2 rounded-full border border-white justify-center" />
          </div>
        </div>

        {/* Content Area */}
        <div style={{ height: 3 }} />
        <div
          className=" flex flex-row p-4 overflow-auto relative"
          style={{
            backgroundColor: "#3D3AB85E",
          }}
        >
          <div
            className="flex m-2 flex-col gap-4 items-end justify-around"
            style={{ marginRight: 20 }}
          >
            {/* Input A */}
            <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
              <InfoOutlinedIcon sx={{ fontSize: 16 }} />
              <span className="text-xs font-medium">A</span>
            </div>
            {/* Input B */}
            <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
              <InfoOutlinedIcon sx={{ fontSize: 16 }} />
              <span className="text-xs font-medium">B</span>
            </div>
          </div>
          <div
            ref={containerRef}
            className="relative border"
            style={{
              width: calculatedWidth,
              height: calculatedHeight,
              backgroundColor: "#3D3AB85E",
              borderColor: "#3D3AB85E",
            }}
          >
            {elements.map((el) => (
              <div
                key={el.id}
                style={{
                  position: "absolute",
                  top: el.y,
                  left: el.x,
                  width: el.width,
                  height: el.height,
                }}
              >
                <div
                  onMouseDown={(e) => handleMouseDown(e, el.id)}
                  onDoubleClick={(e) => handleDoubleClick(e, el.id)}
                  className="cursor-grab relative"
                  style={{ width: "100%", height: "100%" }}
                >
                  <iframe
                    src={getIframeUrl(el)}
                    title={el.type}
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                      pointerEvents: "none",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            ))}

            {contextMenu && (
              <div
                className="absolute border border-gray-300 rounded shadow z-50"
                style={{
                  top: contextMenu.y,
                  left: contextMenu.x,
                  backgroundColor: " #3D3AB8",
                }}
              >
                <button
                  onClick={() => deleteElement(contextMenu.elementId)}
                  className="p-2 hover:bg-blue-100 w-full text-left flex flex-row gap-2"
                >
                  🗑 <TypographyMontserrat400>Delete</TypographyMontserrat400>
                </button>
              </div>
            )}
          </div>
          <div
            className="flex flex-col m-2 gap-4 items-start justify-around"
            style={{ marginLeft: 20 }}
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium">A</span>
              <InfoOutlinedIcon sx={{ fontSize: 16 }} />
              <div className="w-2.5 h-2.5 bg-[#3D3AB8] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getIframeUrl = (el: ElementType) =>
  `https://widgets.example.com/render/${el.type.toLowerCase()}/${el.id}`;
