import React, { useEffect, useRef, useState } from "react";
import { useDrop } from "react-dnd";
import { DropElement, ElementType } from "../types/types";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlayArrowOutlinedIcon from "@mui/icons-material/PlayArrowOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

import {
  TypographyMontserrat400,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import {
  ScriptBlockDraft,
  TabElement,
} from "@/src/store/counter/scriptBlockDraftSlice";
import { Stack } from "@mui/material";
import { Box, fontSize } from "@mui/system";
import { getIconById } from "@/src/helpers/getIconsHelper";
import { BlockEditorCanvas } from "../BlockEditorCanvas/BlockEditorCanvas";

interface BlockProps {
  scriptBlockDraft: ScriptBlockDraft;
  onDropElement: (el: DropElement) => void;
  onUpdateElements: (els: TabElement[]) => void;
  toggleSettingSidebar: () => void;
  onOpenModal: () => void;
  openConfiguration: () => void;
}

export const Block = ({
  scriptBlockDraft,
  onDropElement,
  onUpdateElements,
  toggleSettingSidebar,
  onOpenModal,
  openConfiguration,
}: BlockProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    elementId: string;
  } | null>(null);

  const elements =
    scriptBlockDraft?.blockSections?.[0]?.tabs?.[0]?.elements || [];

  const initialWidth = Math.max(...elements.map((e) => e.x + e.width), 400);
  const initialHeight = Math.max(...elements.map((e) => e.y + e.height), 300);
  const [containerSize, setContainerSize] = useState({
    width: initialWidth,
    height: initialHeight,
  });

  const [showTooltip, setShowTooltip] = useState(false);

  const { io } = scriptBlockDraft;
  const inputs = io ? io.filter((item) => item.type === "INPUT") : [];
  const outputs = io ? io.filter((item) => item.type === "OUTPUT") : [];

  const [, drop] = useDrop(
    () => ({
      accept: "ELEMENT",
      drop(item: Omit<ElementType, "x" | "y">, monitor) {
        const clientOffset = monitor.getClientOffset();
        const containerOffset = containerRef.current?.getBoundingClientRect();

        if (clientOffset && containerOffset) {
          const x = clientOffset.x - containerOffset.left;
          const y = clientOffset.y - containerOffset.top;

          if (
            x + item.width <= containerSize.width &&
            y + item.height <= containerSize.height
          ) {
            onDropElement({
              type: item.type,
              // text: "",
              name: item.name,
              x: x,
              y: y,
              width: item.width,
              height: item.height,
            });
          }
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

  const handleResize = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = containerSize.width;
    const startHeight = containerSize.height;

    const minWidth = Math.max(300, ...elements.map((el) => el.x + el.width));
    const minHeight = Math.max(300, ...elements.map((el) => el.y + el.height));

    const maxWidth = window.innerWidth - 100;
    const maxHeight = window.innerHeight - 200;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = Math.min(
        maxWidth,
        Math.max(minWidth, startWidth + (moveEvent.clientX - startX)),
      );
      const newHeight = Math.min(
        maxHeight,
        Math.max(minHeight, startHeight + (moveEvent.clientY - startY)),
      );

      setContainerSize({ width: newWidth, height: newHeight });
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  useEffect(() => {
    const handleClickOutside = () => {
      setContextMenu(null);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const maxX = Math.max(...elements.map((e) => e.x + e.width), 400);
    const maxY = Math.max(...elements.map((e) => e.y + e.height), 300);

    if (maxX > containerSize.width || maxY > containerSize.height) {
      setContainerSize({
        width: Math.min(window.innerWidth - 100, maxX),
        height: Math.min(window.innerHeight - 200, maxY),
      });
    }
  }, [elements]);

  const IconComponent = scriptBlockDraft?.content?.icon
    ? getIconById(scriptBlockDraft.content.icon)
    : null;

  const isRhombus = scriptBlockDraft.type === "RHOMBUS";

  const OnDoubleClickHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    toggleSettingSidebar();
  };

  return (
    <div
      onDoubleClick={(e) => OnDoubleClickHandler(e)}
      className="flex justify-center items-center w-full h-full p-6"
    >
      {isRhombus ? (
        <div
          className="flex justify-center items-center mx-auto mt-4"
          style={{
            width: 80,
            height: 80,
            backgroundColor: "#4170FF",
            transform: "rotate(45deg)",
            position: "relative",
            borderRadius: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              transform: "rotate(-45deg)",
              gap: "17px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {inputs.map((input, index) => (
                <Box
                  key={index}
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: input.color,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: 35,
                height: 35,
              }}
            >
              {IconComponent ? <IconComponent /> : "📦"}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {outputs.map((output, index) => (
                <Box
                  key={index}
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: output.color,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-[#3D3AB8] text-white flex items-center px-4 py-4 gap-2 rounded-t-lg relative">
            <div className="w-2 h-2 rounded-full bg-white" />
            <div
              className="w-35 h-35 flex items-center justify-center text-[#3D3AB8] text-s font-bold"
              style={{ marginLeft: 15, width: 35, height: 35 }}
            >
              {IconComponent ? <IconComponent /> : "📦"}
            </div>
            <Stack
              direction="column"
              alignItems="start"
              sx={{ marginLeft: "18px" }}
            >
              <TypographyMontserrat500
                sx={{ fontSize: "18px" }}
                className="text-sm font-medium"
              >
                {scriptBlockDraft.content
                  ? scriptBlockDraft.content.title
                  : "Без названия"}
              </TypographyMontserrat500>
              <TypographyMontserrat600
                sx={{ fontSize: "18px" }}
                className="text-sm font-medium"
              >
                {scriptBlockDraft.content
                  ? scriptBlockDraft.content.subTitle
                  : "Без подзаголовка"}
              </TypographyMontserrat600>
            </Stack>

            {/* Info icon */}
            <div
              className="relative"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            ></div>

            <div className="ml-auto flex gap-2 items-center">
              <div
                className="relative"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <div className="w-5 h-5 flex items-center justify-center cursor-pointer ml-1">
                  <InfoOutlinedIcon sx={{ fontSize: 26, color: "darkgray" }} />
                </div>
                {showTooltip && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-1 text-black text-xs rounded shadow whitespace-nowrap z-50">
                    <TypographyMontserrat400>
                      {scriptBlockDraft.content
                        ? scriptBlockDraft.content.text
                        : "Описание отсутствует"}
                    </TypographyMontserrat400>
                  </div>
                )}
              </div>
              <div
                className="w-6 h-6 flex items-center justify-center cursor-pointer"
                // onClick={toggleSettingSidebar}
              >
                <PlayArrowOutlinedIcon sx={{ fontSize: 26 }} />
              </div>
              {scriptBlockDraft.content?.configuration && (
                <div
                  className="w-6 h-6 flex items-center justify-center cursor-pointer"
                  onClick={onOpenModal}
                  //onClick={openConfiguration}
                >
                  <SettingsOutlinedIcon sx={{ fontSize: 26 }} />
                </div>
              )}
              <div className="w-2 h-2 rounded-full border border-white justify-center" />
            </div>
          </div>
          <div style={{ height: 3 }} />
          <div
            className=" flex flex-row p-4 overflow-auto relative"
            style={{
              backgroundColor: "#3D3AB85E",
            }}
          >
            <div
              className="flex m-2 flex-col gap-4 items-start"
              style={{ marginRight: 20, marginTop: 20 }}
            >
              {inputs.map((input) => (
                <div
                  key={input.draftId}
                  className="flex items-center gap-4 mb-8"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: input.color }}
                  />
                  <div
                    style={{
                      color: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: 25,
                      height: 25,
                    }}
                  >
                    {input.icon ? (
                      (() => {
                        try {
                          const IconComponent =
                            require("@/src/helpers/getIconsHelper").getIconById(
                              input.icon,
                            );
                          return IconComponent ? (
                            <IconComponent />
                          ) : (
                            <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                          );
                        } catch {
                          return <InfoOutlinedIcon sx={{ fontSize: 16 }} />;
                        }
                      })()
                    ) : (
                      <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                    )}
                  </div>
                  <span className="text-l font-bold">{input.label}</span>
                </div>
              ))}
            </div>
            <div
              ref={containerRef}
              className="relative border"
              style={{
                width: containerSize.width,
                height: containerSize.height,
                maxWidth: "50vw",
                maxHeight: "50vh",
                backgroundColor: "#3D3AB85E",
                borderColor: "#3D3AB85E",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {scriptBlockDraft.blockSections?.length > 0 ? (
                <BlockEditorCanvas
                  sectionId={scriptBlockDraft.blockSections?.[0]?.draftId || ""}
                  scriptBlockDraftId={scriptBlockDraft.draftId}
                  tabId={
                    scriptBlockDraft.blockSections?.[0]?.tabs?.[0]?.draftId ||
                    ""
                  }
                  targetSection="BLOCK"
                />
              ) : null}
              <div
                onMouseDown={(e) => handleResize(e)}
                className="absolute cursor-nwse-resize z-50 resize-handle"
                style={{
                  right: 0,
                  bottom: 0,
                }}
              />
            </div>
            <div
              className="flex flex-col m-2 gap-4 items-end"
              style={{ marginLeft: 20, marginTop: 20 }}
            >
              {outputs.map((output) => (
                <div
                  key={output.draftId}
                  className="flex items-center gap-4 mb-8"
                >
                  <span className="text-l font-bold">{output.label}</span>
                  <div
                    style={{
                      color: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: 25,
                      height: 25,
                    }}
                  >
                    {output.icon ? (
                      (() => {
                        try {
                          const IconComponent =
                            require("@/src/helpers/getIconsHelper").getIconById(
                              output.icon,
                            );
                          return IconComponent ? (
                            <IconComponent style={{ fontSize: 16 }} />
                          ) : (
                            <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                          );
                        } catch {
                          return <InfoOutlinedIcon sx={{ fontSize: 16 }} />;
                        }
                      })()
                    ) : (
                      <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                    )}
                  </div>
                  <div
                    className="w-2.5 h-2.5 rounded"
                    style={{ backgroundColor: output.color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const getIframeUrl = (el: TabElement) =>
  `https://widgets.example.com/render/${el.type.toLowerCase()}/${el.draftId}`;
