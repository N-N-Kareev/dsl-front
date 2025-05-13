"use client";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { fabric } from "fabric";
import { useParams, useSearchParams } from "next/navigation";
import {
  GridClass,
  IObjectCords,
} from "@/src/components/Dashboards/Dashboard/components/Grid/GridClass";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IStorageTemp } from "@/src/models/IStorage";
import WidgetTemplateGrid from "@/src/components/Dashboards/Dashboard/components/WidgetTemplateGrid/WidgetTemplateGrid";
import { Menu } from "@mui/material";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { OptionsMenuItem } from "@/src/styles/muiEditorStyles";
import RectLoading from "@/src/components/Dashboards/Dashboard/components/Rect/RectLoading";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { Component } from "@/src/store/counter/componentSlice";
import ComponentsModal from "@/src/components/AllModals/ComponentsModal/ComponentsModal";
import { appActions } from "@/src/store/slices/app.slice";
import { useCounter } from "usehooks-ts";
import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";
import { getMappingsWidget } from "@/src/requests/Mapping/getMappingsWidget";
import { storagesAPI } from "@/src/store/api/storagesAPI";

interface ICanvasGridProps {
  width: number;
  height: number;
  onStorage(): void;
  onDashboard(): void;
  onWidget(): void;
  create?: boolean;
  activeEl: any | null;
  setActiveEl: React.Dispatch<React.SetStateAction<any | null>>;
  seeSwitchDashboard: Component | undefined;
  seeShowPopup: Component | undefined;
  setSwitchDashboard: React.Dispatch<
    React.SetStateAction<Component | undefined>
  >;
  setShowPopup: React.Dispatch<React.SetStateAction<Component | undefined>>;
}

const Grid: React.FC<ICanvasGridProps> = ({
  width,
  height,
  onStorage,
  create,
  setSwitchDashboard,
  setShowPopup,
  activeEl,
  setActiveEl,
}) => {
  const adjustedWidth = useMemo(() => width - 15, [width]);
  const adjustedHeight = useMemo(() => height - 15, [height]);
  const params = useParams<{ id: string }>();
  const [gridClass, setGridClass] = useState<GridClass | null>(null);
  const [cellSize, setCellSize] = useState<number>(0);
  const [coordsMenu, setCoordsMenu] = useState<null | { x: number; y: number }>(
    null,
  );
  const [coordsHover, setCoordsHover] = useState<null | {
    x: number;
    y: number;
    width: number;
    height: number;
    status: "success" | "error";
  }>(null);
  const stateRef = useRef<any>(null);
  stateRef.current = coordsHover;
  const { count, increment } = useCounter(0);

  const draggingWidgetRef = useRef<any | null>(null);
  const draggingStorageRef = useRef<IStorageTemp | null>(null);
  const dispatch = useAppDispatch();
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const {
    draggingWidgetTemplate,
    widgets,
    createdDashboard,
    draggingStorage,
    tempDashboard,
    view,
    currentStorage,
  } = useAppSelector((state) => state.dashboard);

  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (tempDashboard) {
      localStorage.setItem("dashboardDraftId", tempDashboard.draftId);
    }
  }, [tempDashboard]);

  const { data } = dashboardsAPI.useGetDashboardByIdQuery(params?.id as string);
  const [getWidgetComponents] = widgetsAPI.useGetWidgetComponentsMutation();

  const onAddWidgetHandle = async (
    id: string,
    x: number,
    y: number,
    w: number,
    h: number,
  ) => {
    console.log("draggingWidgetRef.current", draggingWidgetRef.current);

    if (!draggingWidgetRef.current) {
      console.log("!draggingWidgetRef.current - No widget to add");
      return;
    }
    const dashboardDraftId = localStorage.getItem("dashboardDraftId") || "";
    try {
      const content = await createWidgetDraftRequest(
        dashboardDraftId,
        draggingWidgetRef.current.widgetTemplateId,
        draggingWidgetRef.current.name,
        x,
        y,
        w,
        h,
        draggingWidgetRef.current.cssClass,
        draggingWidgetRef.current.data,
      );
      const widget = {
        id,
        type: content.type ?? "INFO_BLOCK",
        preferredWidth: content.preferredWidth,
        preferredHeight: content.preferredHeight,
        name: content.name,
        widgetTemplateId: content.widgetTemplateId ?? "",
        sourceId: content.draftId,
        x,
        y,
        w,
        h,
      };
      dispatch(dashboardActions.addWidget(widget));
      dispatch(dashboardActions.setDraggingWidgetTemplate(null));
    } catch (error) {
      console.error("Error creating widget draft:", error);
    }
  };

  const onUpdateWidgetHandle = useCallback(
    (id: string, data: IObjectCords) => {
      dispatch(dashboardActions.updateWidget({ id, ...data }));
      console.log("Updated widget in Redux:", { id, ...data });
    },
    [dispatch],
  );

  const onSetCoords = (
    coords: { x: number; y: number } | null,
    values?: any,
  ) => {
    setCoordsMenu(coords);
    setActiveEl(values ? values : null);
  };

  const onSetHover = (
    coords: { x: number; y: number; width: number; height: number } | null,
    isFail?: boolean,
  ) => {
    const prev = { ...stateRef.current };
    if (coords === null) setCoordsHover(null);
    if (
      (prev?.x !== coords?.x || prev?.y !== coords?.y) &&
      typeof isFail === "boolean"
    ) {
      setCoordsHover({
        ...coords,
        status: isFail ? "error" : "success",
      } as any);
    } else if (coords === null || typeof isFail !== "boolean") {
      setCoordsHover(null);
    }
  };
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
      console.log("Switched to EDIT_WIDGET_DATA and cleared draggingStorage");
    }, 0);
  }, [dispatch]);

  useEffect(() => {
    draggingStorageRef.current = draggingStorage;
    console.log("Dragging storage updated:", draggingStorageRef.current);
  }, [draggingStorage]);

  useEffect(() => {
    console.log(
      "Redux state - currentStorage:",
      currentStorage,
      "draggingStorage:",
      draggingStorage,
    );
  }, [currentStorage, draggingStorage]);

  useEffect(() => {
    draggingStorageRef.current = draggingStorage;
    console.log("Dragging storage updated:", draggingStorageRef.current);
  }, [draggingStorage]);

  // Логируем изменения состояния
  useEffect(() => {
    console.log(
      "Redux state - currentStorage:",
      currentStorage,
      "draggingStorage:",
      draggingStorage,
    );
  }, [currentStorage, draggingStorage]);

  const onRemoveWidget = () => {
    if (activeEl) {
      dispatch(dashboardActions.removeWidget(activeEl.id));
      setActiveEl(null);
      setCoordsMenu(null);
      setShowPopup(undefined);
      setSwitchDashboard(undefined);
    }
  };

  const onOpenComponents = () => {
    setCoordsMenu(null);
    dispatch(
      appActions.setModalContent(
        <ComponentsModal
          count={count}
          increment={increment}
          activeEl={activeEl}
        />,
      ),
    );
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

  const onStorageConnect = useCallback(() => {
    if (activeEl) {
      onStorage();
    }
  }, [activeEl, onStorage]);

  useEffect(() => {
    console.log("activeEl", activeEl);

    if (activeEl?.id || activeEl?.id) {
      getWidgetComponents({
        widgetId: activeEl?.id || activeEl?.id,
        variant: activeEl?.id ? "widget_templates" : "widgets",
      })
        .unwrap()
        .then(({ content }) => {
          const switchDashboard = content.find(
            (c) => c.name === "switchDashboard",
          );
          const showPopup = content.find((c) => c.name === "showPopup");
          if (switchDashboard) setSwitchDashboard(switchDashboard);
          if (showPopup) setShowPopup(showPopup);
          dispatch(dashboardActions.setComponents(content));
        });
    }
  }, [activeEl, getWidgetComponents]);

  useEffect(() => {
    draggingWidgetRef.current = draggingWidgetTemplate;
    console.log("Dragging widget updated:", draggingWidgetRef.current);
  }, [draggingWidgetTemplate]);

  useEffect(() => {
    draggingStorageRef.current = draggingStorage;
    console.log("Dragging storage updated:", draggingStorageRef.current);
  }, [draggingStorage]);

  const initializeGrid = (rows: number, columns: number) => {
    const cellSize = adjustedWidth / columns;
    const canvasHeight = rows * cellSize;
    const canvas = new fabric.Canvas("grid", {
      width: adjustedWidth,
      height: canvasHeight,
      selection: false,
    });
    const grid = new GridClass(
      canvas,
      draggingWidgetRef,
      onSetCoords,
      onSetHover,
    );
    grid.onAddHandler = onAddWidgetHandle;
    grid.onUpdateWidgetHandle = onUpdateWidgetHandle;
    grid.onSetStorage = onSetStorage;
    grid.widgets = [...widgets];
    grid.init(adjustedWidth, columns, rows);
    setCellSize(grid.cellSize);
    setGridClass(grid);
  };

  useEffect(() => {
    if (!create && data) {
      let { rows, columns } = data;
      initializeGrid(rows + 1, columns + 1);

      if (createdDashboard?.rows) rows = Number(createdDashboard?.rows);
      if (createdDashboard?.columns)
        columns = Number(createdDashboard?.columns);
    } else if (create && createdDashboard?.rows && createdDashboard?.columns) {
      const rows = Number(createdDashboard?.rows);
      const columns = Number(createdDashboard?.columns);
      initializeGrid(rows + 1, columns + 1);
    }
    console.log("Widgets in state:", widgets);

    if (gridClass) {
      gridClass.widgets = [...widgets];
    }
  }, [
    adjustedWidth,
    create,
    createdDashboard?.columns,
    createdDashboard?.rows,
    data,
    isFullscreenMode,
    widgets,
  ]);

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId ?? "" },
    { skip: !departmentId },
  );

  useEffect(() => {
    console.log("View changed:", view);
    console.log("Grid dimensions:", { adjustedWidth, adjustedHeight });
  }, [view, adjustedWidth, adjustedHeight]);

  return (
    <PerfectScrollbar
      className="relative overflow-y-auto"
      style={{
        maxHeight: adjustedHeight + 15,
        width: adjustedWidth + 15,
        overflow: "hidden",
        pointerEvents: "auto",
        position: "relative", // Фиксируем позицию
      }}
    >
      <canvas
        className="relative border-r-dsl-gray-900 z-10"
        id="grid"
        style={{ pointerEvents: "all", zIndex: 10 }}
      ></canvas>
      {gridClass?.cellSize &&
        widgets.map((widget: any) => (
          <WidgetTemplateGrid
            key={widget.id}
            widget={widget}
            cellSize={cellSize}
          />
        ))}
      {coordsMenu && (
        <Menu
          onClose={() => {
            setCoordsMenu(null);
            setShowPopup(undefined);
            setSwitchDashboard(undefined);
          }}
          open
          anchorReference="anchorPosition"
          anchorPosition={{
            left: coordsMenu.x,
            top: coordsMenu.y,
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
          <OptionsMenuItem onClick={onStorageConnect} sx={{ height: "40px" }}>
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              Connect to Storage
            </TypographyMontserrat500>
          </OptionsMenuItem>
          <OptionsMenuItem onClick={onOpenComponents} sx={{ height: "40px" }}>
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
                (widgetItem) => widgetItem.id === activeEl.id,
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
          widgetName={draggingWidgetRef?.current?.name ?? undefined}
          y={coordsHover.y}
        />
      )}
    </PerfectScrollbar>
  );
};

export const MemoGrid = Grid;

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
// import { Menu } from "@mui/material";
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
//   } = useAppSelector((state) => state.dashboard);

//   const [departmentId, setDepartmentId] = useState<string>("");
//   const searchParams = useSearchParams();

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
//     },
//     [dispatch],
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
//     if (!draggingStorageRef.current) return;
//     dispatch(dashboardActions.setCurrentStorage(draggingStorageRef.current));
//     dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
//   }, [dispatch]);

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

//   return (
//     <PerfectScrollbar
//       className="relative overflow-y-auto"
//       style={{
//         maxHeight: adjustedHeight + 15,
//         width: adjustedWidth + 15,
//         overflow: "hidden",
//         pointerEvents: "auto",
//       }}
//     >
//       <canvas
//         className="relative border-r-dsl-gray-900 z-10"
//         id="grid"
//         style={{ pointerEvents: "all", zIndex: 10 }}
//       ></canvas>
//       {gridClass?.cellSize &&
//         widgets.map((widget: any) => (
//           <WidgetTemplateGrid
//             key={widget.id}
//             widget={widget}
//             cellSize={cellSize}
//           />
//         ))}
//       {coordsMenu && (
//         <Menu
//           onClose={() => {
//             setCoordsMenu(null);
//             setShowPopup(undefined);
//             setSwitchDashboard(undefined);
//           }}
//           open
//           anchorReference="anchorPosition"
//           anchorPosition={{
//             left: coordsMenu.x,
//             top: coordsMenu.y,
//           }}
//           sx={{
//             "& .MuiPaper-root": {
//               backgroundColor: "#10161C",
//               borderRadius: "10px",
//               border: "1px solid white",
//               width: "250px",
//               pt: "0",
//             },
//           }}
//           elevation={0}
//         >
//           <OptionsMenuItem onClick={onRemoveWidget} sx={{ height: "40px" }}>
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Delete
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//           <OptionsMenuItem sx={{ height: "40px" }}>
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Connect to Flowchart
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//           <OptionsMenuItem onClick={onStorageConnect} sx={{ height: "40px" }}>
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Connect to Storage
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//           <OptionsMenuItem onClick={onOpenComponents} sx={{ height: "40px" }}>
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Components
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//           <OptionsMenuItem
//             onClick={onOpenTransitionToPageOrModal}
//             sx={{ height: "40px" }}
//           >
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Transition to Page/Modal
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//           <OptionsMenuItem
//             onClick={async () => {
//               const findWidget = widgets.find(
//                 (widgetItem) => widgetItem.id === activeEl.id,
//               );
//               if (findWidget) {
//                 const widgetMappings = await getMappingsWidget(findWidget.id);
//                 if (widgetMappings.mappings) {
//                   const findStorage: any = storages?.content.find(
//                     (storageItem) =>
//                       storageItem.id === widgetMappings.mappings[0].storageId,
//                   );
//                   if (findStorage) {
//                     dispatch(dashboardActions.setCurrentStorage(findStorage));
//                     dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
//                   }
//                 }
//               }
//             }}
//             sx={{ height: "40px" }}
//           >
//             <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
//               Mapping
//             </TypographyMontserrat500>
//           </OptionsMenuItem>
//         </Menu>
//       )}
//       {coordsHover && (
//         <RectLoading
//           height={coordsHover.height}
//           width={coordsHover.width}
//           status={coordsHover.status}
//           x={coordsHover.x}
//           widgetName={draggingWidgetRef?.current?.name ?? undefined}
//           y={coordsHover.y}
//         />
//       )}
//     </PerfectScrollbar>
//   );
// };

// export const MemoGrid = Grid;
