"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
// import WidgetTemplateGrid from "../WidgetTemplateGrid/WidgetTemplateGrid";
import RectLoading from "../Rect/RectLoading";
import { Menu } from "@mui/material";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import ManualBlockCanvas from "../ManualBlockCanvas/ManualBlockCanvas";
import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";
import { appActions } from "@/src/store/slices/app.slice";
import ComponentsModal from "@/src/components/AllModals/ComponentsModal/ComponentsModal";
import { useCounter } from "usehooks-ts";
import { getMappingsWidget } from "@/src/requests/Mapping/getMappingsWidget";
import { storagesAPI } from "@/src/store/api/storagesAPI";
import { useSearchParams } from "next/navigation";
import { IWidgetTemplate } from "@/src/models/IWidgetTemplate";
import { IStorageTemp } from "@/src/models/IStorage";
import { store } from "@/src/store/store";
import { WidgetGridLayout } from "../WidgetGridLayout/WidgetGridLayout";
// import WidgetGridLayout from "./WidgetGridLayout";

function generateUniqueName(
  baseName: string,
  existingItems: { name: string }[],
): string {
  const regex = new RegExp(`^${baseName}(?:_(\\d+))?$`);

  let maxIndex = 0;

  for (const item of existingItems) {
    const match = item.name.match(regex);
    if (match) {
      const index = match[1] ? parseInt(match[1], 10) : 0;
      maxIndex = Math.max(maxIndex, index);
    }
  }

  const nextIndex = maxIndex + 1;
  return nextIndex === 1 ? `${baseName}_1` : `${baseName}_${nextIndex}`;
}

interface ICanvasGridProps {
  width: number;
  height: number;
  onStorage(): void;
  onDashboard(): void;
  onWidget(): void;
  create?: boolean;
  activeEl: any | null;
  setActiveEl: React.Dispatch<React.SetStateAction<any | null>>;
  seeSwitchDashboard: any;
  seeShowPopup: any;
  setSwitchDashboard: React.Dispatch<React.SetStateAction<any>>;
  setShowPopup: React.Dispatch<React.SetStateAction<any>>;
}

export interface IWidgetTemplateFull extends IWidgetTemplate {
  id: string;
  name: string;
  description: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  componentCount: number;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  groupId: string;
  groupName: string;
  publicAccess: boolean;
}

const Grid: React.FC<ICanvasGridProps> = ({
  width,
  height,
  onStorage,
  onWidget,
  create,
  activeEl,
  setActiveEl,
  setShowPopup,
  setSwitchDashboard,
}) => {
  const dispatch = useAppDispatch();
  const {
    draggingWidgetTemplate,
    widgets,
    createdDashboard,
    draggingStorage,
    tempDashboard,
    view,
    currentStorage,
    contextMenuCoords,
    menuTargetEl,
  } = useAppSelector((state) => state.dashboard);
  const dashboardDraftId = localStorage.getItem("dashboardDraftId") || "";
  // console.warn(
  //   "В localStorage хранится устаревший dashboardDraftId:",
  //   dashboardDraftId,
  // );
  const [showGrid, setShowGrid] = useState(true);
  const [coordsMenu, setCoordsMenu] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [coordsDrop, setCoordsDrop] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [coordsHover, setCoordsHover] = useState<any>(null);
  const { count, increment } = useCounter(0);
  const cellSize = 1;
  const draggingWidgetRef = useRef<any | null>(null);
  const draggingStorageRef = useRef<IStorageTemp | null>(null);

  const { toolbar } = useAppSelector((state) => state.common);

  console.log("widgets", widgets);
  console.log("draggingWidgetTemplate", draggingWidgetTemplate);

  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();
  useEffect(() => {
    draggingWidgetRef.current = draggingWidgetTemplate;
  }, [draggingWidgetTemplate]);

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  // handleDrop для добавления новых виджетов по drag&drop шаблона

  const isOccupied = (
    x: number,
    y: number,
    w: number,
    h: number,
    ignoreId?: string,
  ) => {
    return widgets.some((widget) => {
      if (widget.id === ignoreId) return false; // игнорируем перемещаемый виджет

      const horizontalOverlap = x < widget.x + widget.w && x + w > widget.x;
      const verticalOverlap = y < widget.y + widget.h && y + h > widget.y;

      return horizontalOverlap && verticalOverlap;
    });
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    // Добавление нового виджета по дропу шаблона
    if (draggingWidgetTemplate) {
      const x = Math.floor(
        (e.clientX - rect.left) / cellSize -
          draggingWidgetTemplate?.preferredHeight / 2,
      );
      const y = Math.floor(
        (e.clientY - rect.top) / cellSize -
          draggingWidgetTemplate?.preferredWidth / 2,
      );
      setCoordsDrop({ x, y });
      try {
        const content = await createWidgetDraftRequest(
          tempDashboard?.draftId,
          draggingWidgetRef?.current.widgetTemplateId,
          draggingWidgetRef?.current.name,
          x,
          y,
          draggingWidgetTemplate?.preferredWidth || 2,
          draggingWidgetTemplate?.preferredHeight || 2,
          draggingWidgetRef?.current.cssClass,
          draggingWidgetRef?.current.data,
        );
        // Проверяем, есть ли пересечение с другими виджетами
        if (isOccupied(x, y, content.width, content.height, activeEl?.id)) {
          console.warn("Невозможно наложить виджет.");
          // Если есть, то не добавляем новый виджет
          return;
        }
        // Создание нового виджета
        const widget = {
          id: crypto.randomUUID(),
          type: draggingWidgetTemplate.type,
          preferredWidth: content.preferredWidth || content.width,
          preferredHeight: content.preferredHeight || content.height,
          name: generateUniqueName(content.name, widgets),
          widgetTemplateId: content.widgetTemplateId,
          sourceId: content.draftId,
          x,
          y,
          w: content.width,
          h: content.height,
        };

        dispatch(dashboardActions.addWidget(widget));
        dispatch(dashboardActions.setDraggingWidgetTemplate(null));
      } catch (error) {
        console.error("Ошибка при создании драфта виджета:", error);
      }
      return;
    }
  };

  useEffect(() => {
    const canvasWidth = width;
    const canvasHeight = height;

    const correctedWidgets = widgets
      .map((widget) => {
        let newX = widget.x;
        let newY = widget.y;

        if (widget.x < 0) {
          newX = 0;
        } else if (widget.x + widget.w > canvasWidth) {
          newX = Math.max(0, canvasWidth - widget.w);
        }

        if (widget.y < 0) {
          newY = 0;
        } else if (widget.y + widget.h > canvasHeight) {
          newY = Math.max(0, canvasHeight - widget.h);
        }

        if (newX !== widget.x || newY !== widget.y) {
          return {
            ...widget,
            x: newX,
            y: newY,
          };
        }
        return null;
      })
      .filter(Boolean);

    if (correctedWidgets.length > 0) {
      correctedWidgets.forEach((corrected) => {
        dispatch(dashboardActions.updateWidget(corrected));
      });
    }
  }, [widgets, width, height, dispatch]);

  const onSetStorage = useCallback(() => {
    if (!draggingStorageRef.current) {
      console.log("No draggingStorageRef.current, skipping setCurrentStorage");
      return;
    }
    dispatch(dashboardActions.setCurrentStorage(draggingStorageRef.current));
    // Даем Redux время обработать setCurrentStorage
    setTimeout(() => {
      dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
      dispatch(dashboardActions.setDraggingStorage(null));
      setCoordsDrop(null);
      console.log("Switched to EDIT_WIDGET_DATA and cleared draggingStorage");
    }, 0);
  }, [dispatch]);

  useEffect(() => {
    draggingStorageRef.current = draggingStorage;
    if (draggingStorage) {
      //ищем координаты дропа
      const dropX = coordsDrop?.x;
      const dropY = coordsDrop?.y;
      if (dropX === undefined || dropY === undefined) {
        console.log("Drop coordinates are undefined");
        return;
      }

      // const targetWidget = "тут нужно определить виджет по координатам";
      const targetWidget = widgets.find(
        (widget) =>
          dropX >= widget.x &&
          dropX <= widget.x + widget.w * cellSize &&
          dropY >= widget.y &&
          dropY <= widget.y + widget.h * cellSize,
      );

      if (targetWidget) {
        console.log(
          "Drop on widget:",
          targetWidget.id,
          "Storage:",
          draggingStorage,
        );
        store.dispatch(dashboardActions.setTargetWidget(targetWidget));
        store.dispatch(
          dashboardActions.linkStorageToWidget({
            widgetId: targetWidget.id,
            storageId: draggingStorage.id,
          }),
        );
        console.log(
          "Storage linked to widget:",
          targetWidget.id,
          draggingStorage.id,
        );
        store.dispatch(dashboardActions.setDraggingStorage(null));
        onSetStorage();
      } else {
        console.log("No widget found at drop coordinates:", dropX, dropY);
        store.dispatch(dashboardActions.setDraggingStorage(null));
      }
      return;
    }
  }, [coordsDrop, draggingStorage]);

  const onStorageConnect = useCallback(() => {
    if (menuTargetEl) {
      onStorage();
    }
  }, [menuTargetEl, onStorage]);

  const onOpenComponents = () => {
    dispatch(dashboardActions.setContextMenuCoords(null));
    dispatch(
      appActions.setModalContent(
        <ComponentsModal
          count={count}
          increment={increment}
          activeEl={menuTargetEl}
        />,
      ),
    );
  };

  const onRemoveWidget = () => {
    console.log("onRemoveWidget called with activeEl:", menuTargetEl);
    if (menuTargetEl) {
      dispatch(dashboardActions.removeWidget(menuTargetEl.id));
      setActiveEl(null);
      dispatch(dashboardActions.setContextMenuCoords(null));
      setShowPopup(undefined);
      setSwitchDashboard(undefined);
    }
  };

  const onOpenTransitionToPageOrModal = () => {
    if (widgets) {
      dispatch(
        appActions.openToolbarSettings({
          widgetTemplateId: widgets[0].widgetTemplateId,
          widgetId: widgets[0].sourceId ?? "",
        }),
      );
      dispatch(
        appActions.setToolbarOrder({
          type: "list",
        }),
      );
      dispatch(appActions.openTransition(true));
      dispatch(appActions.openTransitionToPageOrModal(true));
    }
  };

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId ?? "" },
    { skip: !departmentId },
  );

  return (
    <>
      {toolbar.isOpen ? (
        <button
          onClick={() => setShowGrid((prev) => !prev)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 20,
            padding: "6px 12px",
            backgroundColor: "#20232a",
            color: "#fff",
            border: "1px solid #fff",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {showGrid ? "Show Grid" : "Hide Grid"}
        </button>
      ) : null}

      {showGrid ? (
        <div
          onClick={() => setCoordsMenu(null)}
          // onMouseUp={handleMouseUpWidgetMove}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            position: "relative",
            width,
            height,
            backgroundSize: `${cellSize}px ${cellSize}px`,
          }}
        >
          <WidgetGridLayout widgets={widgets} />
          {contextMenuCoords && (
            <Menu
              onClose={() => {
                dispatch(dashboardActions.setContextMenuCoords(null));
                setShowPopup(undefined);
                setSwitchDashboard(undefined);
              }}
              open
              anchorReference="anchorPosition"
              anchorPosition={{
                left: contextMenuCoords.x,
                top: contextMenuCoords.y,
              }}
              sx={{
                "& .MuiPaper-root": {
                  backgroundColor: "#10161C",
                  borderRadius: "10px",
                  border: "1px solid white",
                  width: "250px",
                  pt: "0",
                },
              }}
              elevation={0}
            >
              <OptionsMenuItem onClick={onRemoveWidget} sx={{ height: "40px" }}>
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Delete
                </TypographyMontserrat500>
              </OptionsMenuItem>
              <OptionsMenuItem sx={{ height: "40px" }}>
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Connect to Flowchart
                </TypographyMontserrat500>
              </OptionsMenuItem>
              <OptionsMenuItem
                onClick={onStorageConnect}
                sx={{ height: "40px" }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Connect to Storage
                </TypographyMontserrat500>
              </OptionsMenuItem>
              <OptionsMenuItem
                onClick={onOpenComponents}
                sx={{ height: "40px" }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Components
                </TypographyMontserrat500>
              </OptionsMenuItem>
              <OptionsMenuItem
                onClick={onOpenTransitionToPageOrModal}
                sx={{ height: "40px" }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Transition to Page/Modal
                </TypographyMontserrat500>
              </OptionsMenuItem>
              <OptionsMenuItem
                onClick={async () => {
                  const findWidget = widgets.find(
                    (widgetItem) => widgetItem.id === menuTargetEl.id,
                  );
                  if (findWidget) {
                    const widgetMappings = await getMappingsWidget(
                      findWidget.id,
                    );
                    if (widgetMappings.mappings) {
                      const findStorage: any = storages?.content.find(
                        (storageItem) =>
                          storageItem.id ===
                          widgetMappings.mappings[0].storageId,
                      );
                      if (findStorage) {
                        dispatch(
                          dashboardActions.setCurrentStorage(findStorage),
                        );
                        dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
                      }
                    }
                  }
                }}
                sx={{ height: "40px" }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Mapping
                </TypographyMontserrat500>
              </OptionsMenuItem>
            </Menu>
          )}

          {coordsHover && (
            <RectLoading
              height={coordsHover.height}
              width={coordsHover.width}
              status={coordsHover.status}
              x={coordsHover.x}
              y={coordsHover.y}
            />
          )}
        </div>
      ) : (
        <ManualBlockCanvas />
      )}
    </>
  );
};

export const MemoGrid = Grid;
