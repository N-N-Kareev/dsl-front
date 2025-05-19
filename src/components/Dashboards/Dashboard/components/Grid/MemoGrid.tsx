// "use client";
// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { fabric } from "fabric";
// import { useParams, useSearchParams } from "next/navigation";
// import {
//   GridClass,
//   IObjectCords,
// } from "@/src/components/Dashboards/Dashboard/components/Grid/GridClass";
// import { dashboardActions } from "@/src/store/slices/dashboard.slice";
// import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
// import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
// import { IStorageTemp } from "@/src/models/IStorage";
// import WidgetTemplateGrid from "@/src/components/Dashboards/Dashboard/components/WidgetTemplateGrid/WidgetTemplateGrid";
// import { Menu, Switch } from "@mui/material";
// import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
// import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
// import RectLoading from "@/src/components/Dashboards/Dashboard/components/Rect/RectLoading";
// import PerfectScrollbar from "react-perfect-scrollbar";
// import "react-perfect-scrollbar/dist/css/styles.css";
// import { widgetsAPI } from "@/src/store/api/widgetsAPI";
// import { Component } from "@/src/store/counter/componentSlice";
// import ComponentsModal from "@/src/components/AllModals/ComponentsModal/ComponentsModal";
// import { appActions } from "@/src/store/slices/app.slice";
// import { useCounter } from "usehooks-ts";
// import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";
// import { getMappingsWidget } from "@/src/requests/Mapping/getMappingsWidget";
// import { storagesAPI } from "@/src/store/api/storagesAPI";
// import ManualBlockCanvas from "../ManualBlockCanvas/ManualBlockCanvas";
// import WidgetGridLayout from "../WidgetGridLayout/WidgetGridLayout";

// interface ICanvasGridProps {
//   width: number;
//   height: number;
//   onStorage(): void;
//   onDashboard(): void;
//   onWidget(): void;
//   create?: boolean;
//   activeEl: any | null;
//   setActiveEl: React.Dispatch<React.SetStateAction<any | null>>;
//   seeSwitchDashboard: Component | undefined;
//   seeShowPopup: Component | undefined;
//   setSwitchDashboard: React.Dispatch<
//     React.SetStateAction<Component | undefined>
//   >;
//   setShowPopup: React.Dispatch<React.SetStateAction<Component | undefined>>;
// }

// const Grid: React.FC<ICanvasGridProps> = ({
//   width,
//   height,
//   onStorage,
//   create,
//   setSwitchDashboard,
//   setShowPopup,
//   activeEl,
//   setActiveEl,
// }) => {
//   const adjustedWidth = useMemo(() => width - 15, [width]);
//   const adjustedHeight = useMemo(() => height - 15, [height]);
//   const params = useParams<{ id: string }>();
//   const [gridClass, setGridClass] = useState<GridClass | null>(null);
//   const [cellSize, setCellSize] = useState<number>(0);
//   const [coordsMenu, setCoordsMenu] = useState<null | { x: number; y: number }>(
//     null,
//   );
//   const [coordsHover, setCoordsHover] = useState<null | {
//     x: number;
//     y: number;
//     width: number;
//     height: number;
//     status: "success" | "error";
//   }>(null);
//   const stateRef = useRef<any>(null);
//   stateRef.current = coordsHover;
//   const { count, increment } = useCounter(0);

//   const draggingWidgetRef = useRef<any | null>(null);
//   const draggingStorageRef = useRef<IStorageTemp | null>(null);
//   const dispatch = useAppDispatch();
//   const { isFullscreenMode } = useAppSelector((state) => state.common);
//   const {
//     draggingWidgetTemplate,
//     widgets,
//     createdDashboard,
//     draggingStorage,
//     tempDashboard,
//     view,
//     currentStorage,
//   } = useAppSelector((state) => state.dashboard);

//   const [departmentId, setDepartmentId] = useState<string>("");
//   const searchParams = useSearchParams();
//   const [showGrid, setShowGrid] = useState(true);

//   useEffect(() => {
//     const department = searchParams.get("departmentId");
//     if (department) {
//       setDepartmentId(department);
//     }
//   }, [searchParams]);

//   useEffect(() => {
//     if (tempDashboard) {
//       localStorage.setItem("dashboardDraftId", tempDashboard.draftId);
//     }
//   }, [tempDashboard]);

//   const { data } = dashboardsAPI.useGetDashboardByIdQuery(params?.id as string);
//   const [getWidgetComponents] = widgetsAPI.useGetWidgetComponentsMutation();

//   const onAddWidgetHandle = async (
//     id: string,
//     x: number,
//     y: number,
//     w: number,
//     h: number,
//   ) => {
//     console.log("draggingWidgetRef.current", draggingWidgetRef.current);

//     if (!draggingWidgetRef.current) {
//       console.log("!draggingWidgetRef.current - No widget to add");
//       return;
//     }
//     const dashboardDraftId = localStorage.getItem("dashboardDraftId") || "";
//     try {
//       const content = await createWidgetDraftRequest(
//         dashboardDraftId,
//         draggingWidgetRef.current.widgetTemplateId,
//         draggingWidgetRef.current.name,
//         x,
//         y,
//         w,
//         h,
//         draggingWidgetRef.current.cssClass,
//         draggingWidgetRef.current.data,
//       );
//       const widget = {
//         id,
//         type: content.type ?? "INFO_BLOCK",
//         preferredWidth: content.preferredWidth,
//         preferredHeight: content.preferredHeight,
//         name: content.name,
//         widgetTemplateId: content.widgetTemplateId ?? "",
//         sourceId: content.draftId,
//         x,
//         y,
//         w,
//         h,
//       };
//       dispatch(dashboardActions.addWidget(widget));
//       dispatch(dashboardActions.setDraggingWidgetTemplate(null));
//     } catch (error) {
//       console.error("Error creating widget draft:", error);
//     }
//   };

//   const onUpdateWidgetHandle = useCallback(
//     (id: string, data: IObjectCords) => {
//       dispatch(dashboardActions.updateWidget({ id, ...data }));
//       console.log("Updated widget in Redux:", { id, ...data });
//     },
//  import ComponentsModal from "@/src/components/AllModals/ComponentsModal/ComponentsModal";   [dispatch],
//   );

//   const onSetCoords = (
//     coords: { x: number; y: number } | null,
//     values?: any,
//   ) => {
//     setCoordsMenu(coords);
//     setActiveEl(values ? values : null);
//   };

//   const onSetHover = (
//     coords: { x: number; y: number; width: number; height: number } | null,
//     isFail?: boolean,
//   ) => {
//     const prev = { ...stateRef.current };
//     if (coords === null) setCoordsHover(null);
//     if (
//       (prev?.x !== coords?.x || prev?.y !== coords?.y) &&
//       typeof isFail === "boolean"
//     ) {
//       setCoordsHover({
//         ...coords,
//         status: isFail ? "error" : "success",
//       } as any);
//     } else if (coords === null || typeof isFail !== "boolean") {
//       setCoordsHover(null);
//     }
//   };
//   const onSetStorage = useCallback(() => {
//     console.log(
//       "onSetStorage called, draggingStorageRef:",
//       draggingStorageRef.current,
//     );
//     if (!draggingStorageRef.current) {
//       console.log("No draggingStorageRef.current, skipping setCurrentStorage");
//       return;
//     }
//     console.log("Setting currentStorage:", draggingStorageRef.current);
//     dispatch(dashboardActions.setCurrentStorage(draggingStorageRef.current));
//     // Даем Redux время обработать setCurrentStorage
//     setTimeout(() => {
//       dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
//       dispatch(dashboardActions.setDraggingStorage(null));
//       console.log("Switched to EDIT_WIDGET_DATA and cleared draggingStorage");
//     }, 0);
//   }, [dispatch]);

//   useEffect(() => {
//     draggingStorageRef.current = draggingStorage;
//     console.log("Dragging storage updated:", draggingStorageRef.current);
//   }, [draggingStorage]);

//   useEffect(() => {
//     console.log(
//       "Redux state - currentStorage:",
//       currentStorage,
//       "draggingStorage:",
//       draggingStorage,
//     );
//   }, [currentStorage, draggingStorage]);

//   useEffect(() => {
//     draggingStorageRef.current = draggingStorage;
//     console.log("Dragging storage updated:", draggingStorageRef.current);
//   }, [draggingStorage]);

//   // Логируем изменения состояния
//   useEffect(() => {
//     console.log(
//       "Redux state - currentStorage:",
//       currentStorage,
//       "draggingStorage:",
//       draggingStorage,
//     );
//   }, [currentStorage, draggingStorage]);

//   const onRemoveWidget = () => {
//     if (activeEl) {
//       dispatch(dashboardActions.removeWidget(activeEl.id));
//       setActiveEl(null);
//       setCoordsMenu(null);
//       setShowPopup(undefined);
//       setSwitchDashboard(undefined);
//     }
//   };

//   const onOpenComponents = () => {
//     setCoordsMenu(null);
//     dispatch(
//       appActions.setModalContent(
//         <ComponentsModal
//           count={count}
//           increment={increment}
//           activeEl={activeEl}
//         />,
//       ),
//     );
//   };

//   const onOpenTransitionToPageOrModal = () => {
//     if (widgets) {
//       dispatch(appActions.openToolbarSettings(widgets[0].widgetTemplateId));
//       dispatch(
//         appActions.setToolbarOrder({
//           type: "list",
//         }),
//       );
//       dispatch(appActions.openTransition(true));
//       dispatch(appActions.openTransitionToPageOrModal(true));
//     }
//   };

//   const onStorageConnect = useCallback(() => {
//     if (activeEl) {
//       onStorage();
//     }
//   }, [activeEl, onStorage]);

//   useEffect(() => {
//     console.log("activeEl", activeEl);

//     if (activeEl?.id || activeEl?.id) {
//       getWidgetComponents({
//         widgetId: activeEl?.id || activeEl?.id,
//         variant: activeEl?.id ? "widget_templates" : "widgets",
//       })
//         .unwrap()
//         .then(({ content }) => {
//           const switchDashboard = content.find(
//             (c) => c.name === "switchDashboard",
//           );
//           const showPopup = content.find((c) => c.name === "showPopup");
//           if (switchDashboard) setSwitchDashboard(switchDashboard);
//           if (showPopup) setShowPopup(showPopup);
//           dispatch(dashboardActions.setComponents(content));
//         });
//     }
//   }, [activeEl, getWidgetComponents]);

//   useEffect(() => {
//     draggingWidgetRef.current = draggingWidgetTemplate;
//     console.log("Dragging widget updated:", draggingWidgetRef.current);
//   }, [draggingWidgetTemplate]);

//   useEffect(() => {
//     draggingStorageRef.current = draggingStorage;
//     console.log("Dragging storage updated:", draggingStorageRef.current);
//   }, [draggingStorage]);

//   const initializeGrid = (rows: number, columns: number) => {
//     const cellSize = adjustedWidth / columns;
//     const canvasHeight = rows * cellSize;
//     const canvas = new fabric.Canvas("grid", {
//       width: adjustedWidth,
//       height: canvasHeight,
//       selection: false,
//     });
//     const grid = new GridClass(
//       canvas,
//       draggingWidgetRef,
//       onSetCoords,
//       onSetHover,
//     );
//     grid.onAddHandler = onAddWidgetHandle;
//     grid.onUpdateWidgetHandle = onUpdateWidgetHandle;
//     grid.onSetStorage = onSetStorage;
//     grid.widgets = [...widgets];
//     grid.init(adjustedWidth, columns, rows);
//     setCellSize(grid.cellSize);
//     setGridClass(grid);
//   };

//   useEffect(() => {
//     if (!create && data) {
//       let { rows, columns } = data;
//       initializeGrid(rows + 1, columns + 1);

//       if (createdDashboard?.rows) rows = Number(createdDashboard?.rows);
//       if (createdDashboard?.columns)
//         columns = Number(createdDashboard?.columns);
//     } else if (create && createdDashboard?.rows && createdDashboard?.columns) {
//       const rows = Number(createdDashboard?.rows);
//       const columns = Number(createdDashboard?.columns);
//       initializeGrid(rows + 1, columns + 1);
//     }
//     console.log("Widgets in state:", widgets);

//     if (gridClass) {
//       gridClass.widgets = [...widgets];
//     }
//   }, [
//     adjustedWidth,
//     create,
//     createdDashboard?.columns,
//     createdDashboard?.rows,
//     data,
//     isFullscreenMode,
//     widgets,
//   ]);

//   const { data: storages } = storagesAPI.useGetAllStoragesQuery(
//     { departmentId: departmentId ?? "" },
//     { skip: !departmentId },
//   );

//   useEffect(() => {
//     console.log("View changed:", view);
//     console.log("Grid dimensions:", { adjustedWidth, adjustedHeight });
//   }, [view, adjustedWidth, adjustedHeight]);

//   return (
//     <>
//       <button
//         onClick={() => setShowGrid((prev) => !prev)}
//         style={{
//           position: "absolute",
//           top: 10,
//           right: 10,
//           zIndex: 1000,
//           padding: "6px 12px",
//           backgroundColor: "#20232a",
//           color: "#fff",
//           border: "1px solid #fff",
//           borderRadius: "6px",
//           cursor: "pointer",
//         }}
//       >
//         {showGrid ? "Add Block Grid" : "none"}
//       </button>

//       {showGrid ? (
//         <PerfectScrollbar
//           className="relative overflow-y-auto"
//           style={{
//             maxHeight: adjustedHeight + 15,
//             width: adjustedWidth + 15,
//             overflow: "hidden",
//             pointerEvents: "auto",
//             position: "relative", // Фиксируем позицию
//           }}
//         >
//           <canvas
//             className="relative border-r-dsl-gray-900 z-10"
//             id="grid"
//             style={{ pointerEvents: "all", zIndex: 10 }}
//           ></canvas>
//           {gridClass?.cellSize &&
//             widgets.map((widget: any) => (
//               <WidgetTemplateGrid
//                 key={widget.id}
//                 widget={widget}
//                 cellSize={cellSize}
//               />
//               // <WidgetGridLayout
//               //   key={widget.id}
//               //   widgets={widgets}
//               //   cellSize={cellSize}
//               // />
//             ))}

//           {coordsMenu && (
//             <Menu
//               onClose={() => {
//                 setCoordsMenu(null);
//                 setShowPopup(undefined);
//                 setSwitchDashboard(undefined);
//               }}
//               open
//               anchorReference="anchorPosition"
//               anchorPosition={{
//                 left: coordsMenu.x,
//                 top: coordsMenu.y,
//               }}
//               sx={{
//                 "& .MuiPaper-root": {
//                   backgroundColor: "#10161C",
//                   borderRadius: "10px",
//                   border: "1px solid white",
//                   width: "250px",
//                   pt: "0",
//                 },
//               }}
//               elevation={0}
//             >
//               <OptionsMenuItem onClick={onRemoveWidget} sx={{ height: "40px" }}>
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Delete
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//               <OptionsMenuItem sx={{ height: "40px" }}>
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Connect to Flowchart
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//               <OptionsMenuItem
//                 onClick={onStorageConnect}
//                 sx={{ height: "40px" }}
//               >
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Connect to Storage
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//               <OptionsMenuItem
//                 onClick={onOpenComponents}
//                 sx={{ height: "40px" }}
//               >
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Components
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//               <OptionsMenuItem
//                 onClick={onOpenTransitionToPageOrModal}
//                 sx={{ height: "40px" }}
//               >
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Transition to Page/Modal
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//               <OptionsMenuItem
//                 onClick={async () => {
//                   const findWidget = widgets.find(
//                     (widgetItem) => widgetItem.id === activeEl.id,
//                   );
//                   if (findWidget) {
//                     const widgetMappings = await getMappingsWidget(
//                       findWidget.id,
//                     );
//                     if (widgetMappings.mappings) {
//                       const findStorage: any = storages?.content.find(
//                         (storageItem) =>
//                           storageItem.id ===
//                           widgetMappings.mappings[0].storageId,
//                       );
//                       if (findStorage) {
//                         dispatch(
//                           dashboardActions.setCurrentStorage(findStorage),
//                         );
//                         dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
//                       }
//                     }
//                   }
//                 }}
//                 sx={{ height: "40px" }}
//               >
//                 <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//                   Mapping
//                 </TypographyMontserrat500>
//               </OptionsMenuItem>
//             </Menu>
//           )}
//           {coordsHover && (
//             <RectLoading
//               height={coordsHover.height}
//               width={coordsHover.width}
//               status={coordsHover.status}
//               x={coordsHover.x}
//               widgetName={draggingWidgetRef?.current?.name ?? undefined}
//               y={coordsHover.y}
//             />
//           )}
//         </PerfectScrollbar>
//       ) : (
//         <ManualBlockCanvas />
//       )}
//     </>
//   );
// };

// export const MemoGrid = Grid;

// =================================================================================================================================================================================

"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import WidgetTemplateGrid from "../WidgetTemplateGrid/WidgetTemplateGrid";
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
  console.log("draggingStorage", draggingStorage);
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

  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();
  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  // Универсальный handleDrop для добавления новых виджетов по drag&drop шаблона
  // и перемещения существующих виджетов при ручном drag
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / cellSize);
    const y = Math.floor((e.clientY - rect.top) / cellSize);
    setCoordsDrop({ x, y });
    // Добавление нового виджета по дропу шаблона
    if (draggingWidgetTemplate) {
      try {
        const content = await createWidgetDraftRequest(
          tempDashboard?.draftId,
          draggingWidgetRef.current.widgetTemplateId,
          draggingWidgetRef.current.name,
          x,
          y,
          draggingWidgetTemplate.preferredWidth || 2,
          draggingWidgetTemplate.preferredHeight || 2,
          draggingWidgetRef.current.cssClass,
          draggingWidgetRef.current.data,
        );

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

        console.log("NewWidget", widget);

        dispatch(dashboardActions.addWidget(widget));
        dispatch(dashboardActions.setDraggingWidgetTemplate(null));
      } catch (error) {
        console.error("Ошибка при создании драфта виджета:", error);
      }
      return;
    }

    // Перемещение существующего виджета (если активен)
    if (activeEl) {
      dispatch(
        dashboardActions.updateWidget({
          ...activeEl,
          x,
          y,
        }),
      );
      setActiveEl(null);
    }
  };

  useEffect(() => {
    console.log("activeEl", activeEl);
  }, [activeEl]);
  // Обработчик для mouse up - если перемещение реализовано через mouse events
  const handleMouseUpWidgetMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activeEl) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / cellSize);
    const y = Math.floor((e.clientY - rect.top) / cellSize);
    dispatch(
      dashboardActions.updateWidget({
        ...activeEl,
        x,
        y,
      }),
    );
    setActiveEl(null);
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

  // ===========================================================================================
  // new::::

  const onSetStorage = useCallback(() => {
    console.log(
      "onSetStorage called, draggingStorageRef:",
      draggingStorageRef.current,
    );
    if (!draggingStorageRef.current) {
      console.log("No draggingStorageRef.current, skipping setCurrentStorage");
      return;
    }
    console.log("Setting currentStorage:", draggingStorageRef.current);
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
    console.log("Dragging storage updated:", draggingStorageRef.current);
    if (draggingStorage) {
      //ищем координаты дропа
      const dropX = coordsDrop?.x;
      const dropY = coordsDrop?.y;
      if (dropX === undefined || dropY === undefined) {
        console.log("Drop coordinates are undefined");
        return;
      }

      // const targetWidget = "тут нужно определить виджет по координатам";
      // Например, если у вас есть массив виджетов и вы хотите найти виджет по координатам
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
      dispatch(appActions.openToolbarSettings(widgets[0].widgetTemplateId));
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

  // ==========================================================================================

  return (
    <>
      <button
        onClick={() => setShowGrid((prev) => !prev)}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 1000,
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

      {showGrid ? (
        <div
          onClick={() => setCoordsMenu(null)}
          onMouseUp={handleMouseUpWidgetMove}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            position: "relative",
            width,
            height,
            backgroundSize: `${cellSize}px ${cellSize}px`,
          }}
        >
          {widgets.map((widget) => (
            <WidgetTemplateGrid
              key={widget.id}
              widget={widget}
              cellSize={cellSize}
            />
          ))}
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
