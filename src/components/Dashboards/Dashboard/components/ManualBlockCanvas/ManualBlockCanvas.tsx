import React, { useRef, useState, useEffect } from "react";
import BlockSettingsPanel from "./BlockSettingsPanel/BlockSettingsPanel";

// export type Side = "top" | "bottom" | "left" | "right";

// export interface SideSettings {
//   enabled: boolean;
//   scale: boolean;
//   shift: boolean;
//   direction: "left" | "right" | "up" | "down";
//   percent: number;
// }

// export type BlockSettings = {
//   [side in Side]?: SideSettings;
// };

// export interface BlockSettings {
//   triggerSide: "top" | "bottom" | "left" | "right";
//   action: "scale" | "collapse";
//   direction: "left" | "right" | "up" | "down";
//   percent: number;
// }
export type Side = "top" | "bottom" | "left" | "right";

export interface SideSettings {
  enabled?: boolean;
  scale?: boolean;
  shift?: boolean;
  direction?: "left" | "right" | "up" | "down";
  percent?: number;
}

export type BlockSettings = {
  [side in Side]?: SideSettings;
};

export interface Block {
  x: number;
  y: number;
  width: number;
  height: number;
  id: number;
  settings?: BlockSettings;
}

const GRID_SIZE = 1;

const ManualBlockCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);
  const [hoveredInvalid, setHoveredInvalid] = useState(false);
  const [blockIdCounter, setBlockIdCounter] = useState(1);
  const [drawing, setDrawing] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [activeBlockId, setActiveBlockId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const snapToGrid = (value: number) =>
    Math.floor(value / GRID_SIZE) * GRID_SIZE;

  const isOverlapping = (x: number, y: number, w: number, h: number) => {
    return blocks.some((b) => {
      return !(
        x + w <= b.x ||
        x >= b.x + b.width ||
        y + h <= b.y ||
        y >= b.y + b.height
      );
    });
  };

  const activeBlock = blocks.find((b) => b.id === activeBlockId);

  const handleBlockChange = (updated: Block) => {
    setBlocks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  };

  const handleBlockRemove = () => {
    if (activeBlockId !== null) {
      setBlocks((prev) => prev.filter((b) => b.id !== activeBlockId));
      setActiveBlockId(null);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = snapToGrid(e.clientX - rect.left);
    const y = snapToGrid(e.clientY - rect.top);

    // Проверка на клик по блоку
    const clickedBlock = blocks.find(
      (b) => x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height,
    );

    if (clickedBlock) {
      setActiveBlockId(clickedBlock.id);
      setIsModalOpen(true); // Открыть модальное окно
      return; // Не начинаем рисовать
    }

    setActiveBlockId(null); // снять выделение, если не попали по блоку
    setStart({ x, y });
    setDrawing(true);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!start || !drawing) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    const endX = snapToGrid(e.clientX - rect.left);
    const endY = snapToGrid(e.clientY - rect.top);

    const x = Math.min(start.x, endX);
    const y = Math.min(start.y, endY);
    const width = Math.abs(endX - start.x);
    const height = Math.abs(endY - start.y);

    if (!isOverlapping(x, y, width, height)) {
      setBlocks((prev) => [
        ...prev,
        { x, y, width, height, id: blockIdCounter },
      ]);
      setBlockIdCounter((id) => id + 1);
    } else {
      setHoveredInvalid(true);
      setTimeout(() => setHoveredInvalid(false), 1000);
    }

    setStart(null);
    setDrawing(false);
  };

  const draw = () => {
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // сетка
    ctx.strokeStyle = "rgba(255, 255, 255, 0)";
    for (let x = 0; x < ctx.canvas.width; x += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, ctx.canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < ctx.canvas.height; y += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(ctx.canvas.width, y);
      ctx.stroke();
    }

    // блоки
    blocks.forEach((b) => {
      ctx.fillStyle = "#000"; // чёрный фон
      ctx.fillRect(b.x, b.y, b.width, b.height);

      ctx.strokeStyle = b.id === activeBlockId ? "red" : "#fff";
      ctx.lineWidth = 1;
      ctx.strokeRect(b.x, b.y, b.width, b.height);

      ctx.fillStyle = "#fff"; // номер блока
      ctx.font = "10px sans-serif";
      ctx.fillText(`${b.id}`, b.x + 2, b.y + 12);
    });

    if (start && drawing) {
      const mouseX = snapToGrid(currentMouse.x);
      const mouseY = snapToGrid(currentMouse.y);
      const width = mouseX - start.x;
      const height = mouseY - start.y;

      ctx.fillStyle = hoveredInvalid ? "rgba(255, 0, 0, 0.4)" : "rgb(0, 0, 0)";
      ctx.fillRect(start.x, start.y, width, height);
    }
  };

  const [currentMouse, setCurrentMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    setCurrentMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Закрыть модальное окно
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas && canvas.parentElement) {
      const { offsetWidth, offsetHeight } = canvas.parentElement;
      canvas.width = offsetWidth;
      canvas.height = offsetHeight;
      setCanvasSize({ width: offsetWidth, height: offsetHeight });
    }
  }, []);

  useEffect(() => {
    draw();
  }, [blocks, start, drawing, hoveredInvalid, currentMouse, canvasSize]);

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <canvas
        ref={canvasRef}
        style={{
          flex: 1,
          background: "rgba(228, 3, 3, 0)",
          display: "block",
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      />

      {/* Модальное окно */}
      {isModalOpen && activeBlock && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
            maxHeight: "80vh",
            overflowY: "auto",
          }}
        >
          <BlockSettingsPanel
            block={activeBlock}
            onChange={handleBlockChange}
            onRemove={handleBlockRemove}
            onClose={handleCloseModal}
          />
        </div>
      )}
    </div>
  );
};

export default ManualBlockCanvas;
