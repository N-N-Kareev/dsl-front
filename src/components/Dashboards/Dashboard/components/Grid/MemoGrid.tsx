"use client";
import ComponentsModal from "@/src/components/AllModals/ComponentsModal/ComponentsModal";
import RectLoading from "@/src/components/Dashboards/Dashboard/components/Rect/RectLoading";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IStorageTemp } from "@/src/models/IStorage";
import { IWidgetTemplate } from "@/src/models/IWidgetTemplate";
import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";
import { getMappingsWidget } from "@/src/requests/Mapping/getMappingsWidget";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { storagesAPI } from "@/src/store/api/storagesAPI";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { store } from "@/src/store/store";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Menu } from "@mui/material";
import { useParams, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useCounter } from "usehooks-ts";
import ManualBlockCanvas from "../ManualBlockCanvas/ManualBlockCanvas";
// import WidgetTemplateGrid from "../WidgetTemplateGrid/WidgetTemplateGrid";
import { WidgetGridLayout } from "../WidgetGridLayout/WidgetGridLayout";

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
  create?: boolean;
  activeEl: any | null;
  setActiveEl: React.Dispatch<React.SetStateAction<any | null>>;
  seeSwitchDashboard: any;
  seeShowPopup: any;
  setSwitchDashboard: React.Dispatch<React.SetStateAction<any>>;
  setShowPopup: React.Dispatch<React.SetStateAction<any>>;
  setDashboardRect: React.Dispatch<React.SetStateAction<DOMRect | null>>;
  onAllWidgetsLoaded?: () => void;

  onStorage(): void;

  onDashboard(): void;

  onWidget(): void;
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
  setDashboardRect,
  onAllWidgetsLoaded,
}) => {
  const dispatch = useAppDispatch();
  const {
    draggingWidgetTemplate,
    widgets,
    draggingStorage,
    tempDashboard,
    contextMenuCoords,
    menuTargetEl,
    dashboard,
  } = useAppSelector((state) => state.dashboard);

  const [getWidgetDraft] = dashboardsAPI.useGetWidgetDraftMutation();

  // const dashboardDraftId = localStorage.getItem("dashboardDraftId") || "";
  // console.warn(
  //   "В localStorage хранится устаревший dashboardDraftId:",
  //   dashboardDraftId,
  // );
  // const [coordsMenu, setCoordsMenu] = useState<{ x: number; y: number } | null>(
  //   null,
  // );
  // const [coordsDrop, setCoordsDrop] = useState<{ x: number; y: number } | null>(
  //   null,
  // );
  const [showGrid, setShowGrid] = useState(true);
  const [coordsHover, setCoordsHover] = useState<any>(null);
  const { count, increment } = useCounter(0);
  const cellSize = 1;
  const draggingWidgetRef = useRef<any | null>(null);
  const draggingStorageRef = useRef<IStorageTemp | null>(null);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      const rect = gridRef.current.getBoundingClientRect();
      setDashboardRect(rect);
    }
  }, [setDashboardRect]);

  const { toolbar } = useAppSelector((state) => state.common);

  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();

  useEffect(() => {
    if (dashboardId !== tempDashboard?.sourceId && create) {
      dispatch(dashboardActions.clearWidgets());
    }
  }, [dashboardId]);

  useEffect(() => {
    draggingWidgetRef.current = draggingWidgetTemplate;
  }, [draggingWidgetTemplate]);

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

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
    if (draggingWidgetTemplate) {
      const x = Math.floor(
        (e.clientX - rect.left) / cellSize -
          draggingWidgetTemplate?.preferredHeight / 2,
      );
      const y = Math.floor(
        (e.clientY - rect.top) / cellSize -
          draggingWidgetTemplate?.preferredWidth / 2,
      );
      // setCoordsDrop({ x, y });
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
        if (isOccupied(x, y, content.width, content.height, activeEl?.id)) {
          store.dispatch(
            openSnackBarAction(
              SnackType.error,
              "Unable to overlay widget.",
              true,
            ),
          );
          return;
        }
        const widget = {
          id: crypto.randomUUID(),
          type: draggingWidgetTemplate.type,
          preferredWidth: content.preferredWidth || content.width,
          preferredHeight: content.preferredHeight || content.height,
          name: generateUniqueName(content.name, widgets),
          widgetTemplateId: content.widgetTemplateId,
          sourceId: content.draftId,
          htmlRootUrl: content.htmlRootUrl,
          x,
          y,
          w: content.width,
          h: content.height,
        };

        if (isOccupied(x, y, content.width, content.height, activeEl?.id)) {
          store.dispatch(
            openSnackBarAction(
              SnackType.error,
              "Unable to overlay widget.",
              true,
            ),
          );
          return;
        }

        dispatch(dashboardActions.addWidget(widget));
        dispatch(dashboardActions.setDraggingWidgetTemplate(null));
      } catch (error) {
        store.dispatch(
          openSnackBarAction(
            SnackType.error,
            "Error creating widget draft.",
            true,
          ),
        );
      }
      return;
    } else if (draggingStorageRef) {
      draggingStorageRef.current = draggingStorage;
      if (draggingStorage) {
        const targetWidget = widgets.find(
          (widget) =>
            Math.floor((e.clientX - rect.left) / cellSize) >= widget.x &&
            Math.floor((e.clientX - rect.left) / cellSize) <=
              widget.x + widget.w * cellSize &&
            Math.floor((e.clientY - rect.top) / cellSize) >= widget.y &&
            Math.floor((e.clientY - rect.top) / cellSize) <=
              widget.y + widget.h * cellSize,
        );

        if (targetWidget) {
          store.dispatch(dashboardActions.setTargetWidget(targetWidget));
          store.dispatch(
            dashboardActions.linkStorageToWidget({
              widgetId: targetWidget.id,
              storageId: draggingStorage.id,
            }),
          );
          store.dispatch(dashboardActions.setDraggingStorage(null));
          onSetStorage();
        } else {
          store.dispatch(
            openSnackBarAction(
              SnackType.error,
              "No widget found at drop coordinates",
              true,
            ),
          );
          store.dispatch(dashboardActions.setDraggingStorage(null));
        }
        return;
      }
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
      // setCoordsDrop(null);
      console.log("Switched to EDIT_WIDGET_DATA and cleared draggingStorage");
    }, 0);
  }, [dispatch]);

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

  const onOpenTransitionToPageOrModal = async () => {
    try {
      if (!menuTargetEl.sourceId) {
        const { content } = await getWidgetDraft({
          dashboardId: String(tempDashboard?.draftId),
          //@ts-ignore
          // sessionId: tempDashboard.sessionId,
          sessionId: dashboard?.sessionId,
        }).unwrap();

        const widgets: DashboardWidget[] = content.map((widget) => ({
          id: widget.sourceId,
          x: widget.x,
          y: widget.y,
          w: widget.width,
          h: widget.height,
          name: widget.name,
          sourceId: widget.draftId,
          htmlRootUrl: widget.htmlRootUrl,
          widgetTemplateId: widget.widgetTemplateId,
          type: "INFO_BLOCK",
          preferredWidth: 200,
          preferredHeight: 200,
        }));

        const findWidget = widgets.find(
          (widgetItem) => widgetItem.id === menuTargetEl.id,
        );

        if (!findWidget) return;

        dispatch(
          appActions.openToolbarSettings({
            widgetTemplateId: findWidget.widgetTemplateId,
            widgetId: String(findWidget.sourceId),
          }),
        );
        dispatch(
          appActions.setToolbarOrder({
            type: "list",
          }),
        );
        dispatch(appActions.openTransition(true));
        dispatch(appActions.openTransitionToPageOrModal(true));
        dispatch(dashboardActions.addWidgets(widgets));
      } else {
        dispatch(
          appActions.openToolbarSettings({
            widgetTemplateId: menuTargetEl.widgetTemplateId,
            widgetId: menuTargetEl.sourceId,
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
    } catch (error) {
      console.log(error);
    }
  };

  const onOpenMappingMode = async () => {
    try {
      if (!menuTargetEl.sourceId) {
        console.log("click3");

        const { content } = await getWidgetDraft({
          dashboardId: String(tempDashboard?.draftId),
          //@ts-ignore
          // sessionId: tempDashboard.sessionId,
          sessionId: dashboard?.sessionId,
        }).unwrap();

        const widgets: DashboardWidget[] = content.map((widget) => ({
          id: widget.sourceId,
          x: widget.x,
          y: widget.y,
          w: widget.width,
          h: widget.height,
          name: widget.name,
          sourceId: widget.draftId,
          htmlRootUrl: widget.htmlRootUrl,
          widgetTemplateId: widget.widgetTemplateId,
          type: "INFO_BLOCK",
          preferredWidth: 200,
          preferredHeight: 200,
        }));

        const findWidget = widgets.find(
          (widgetItem) => widgetItem.id === menuTargetEl.id,
        );

        if (!findWidget) return;

        const widgetMappings = await getMappingsWidget(findWidget.id);

        if (!widgetMappings.mappings?.length) return;

        const findStorage: any = storages?.content.find(
          (storageItem) =>
            storageItem.id === widgetMappings.mappings[0].storageId,
        );

        if (!findStorage) return;

        dispatch(dashboardActions.setCurrentStorage(findStorage));
        store.dispatch(dashboardActions.setTargetWidget(findWidget));
        store.dispatch(
          dashboardActions.linkStorageToWidget({
            widgetId: findWidget.id,
            storageId: findStorage.id,
          }),
        );
        dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
        dispatch(dashboardActions.addWidgets(widgets));
      } else {
        const findWidget = widgets.find(
          (widgetItem) => widgetItem.id === menuTargetEl.id,
        );
        if (findWidget) {
          const widgetMappings = await getMappingsWidget(findWidget.id);
          if (widgetMappings.mappings) {
            const findStorage: any = storages?.content.find(
              (storageItem) =>
                storageItem.id === widgetMappings.mappings[0].storageId,
            );
            if (findStorage) {
              dispatch(dashboardActions.setCurrentStorage(findStorage));
              store.dispatch(dashboardActions.setTargetWidget(findWidget));
              store.dispatch(
                dashboardActions.linkStorageToWidget({
                  widgetId: findWidget.id,
                  storageId: findStorage.id,
                }),
              );
              dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
            }
          }
        }
      }
    } catch (err) {
      console.error("Ошибка при загрузке/маппинге виджетов:", err);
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
          // onClick={() => setCoordsMenu(null)}
          // onMouseUp={handleMouseUpWidgetMove}
          ref={gridRef}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            position: "relative",
            width,
            height,
            backgroundSize: `${cellSize}px ${cellSize}px`,
          }}
        >
          <WidgetGridLayout
            widgets={widgets}
            onAllWidgetsLoaded={onAllWidgetsLoaded}
          />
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
                onClick={onOpenMappingMode}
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
