'use client';
import React from 'react';
import {fabric} from 'fabric';
import {useParams} from 'next/navigation';
import {GridClass, IObjectCords} from '@/src/components/Dashboards/Dashboard/components/Grid/GridClass';
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";
import {useAppDispatch, useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {IStorageTemp} from "@/src/models/IStorage";
import WidgetTemplateGrid from "@/src/components/Dashboards/Dashboard/components/WidgetTemplateGrid/WidgetTemplateGrid";
import {Menu} from "@mui/material";
import {TypographyMontserrat500} from "@/src/styles/muiStyledGlobal";
import {OptionsMenuItem} from "@/src/styles/muiEditorStyles";
import RectLoading from "@/src/components/Dashboards/Dashboard/components/Rect/RectLoading";
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';


interface ICanvasGridProps {
  width: number;
  height: number;

  onStorage(): void;

  create?: boolean
}

export const Grid: React.FC<ICanvasGridProps> = ({width, height, onStorage, create}) => {
  width -= 15;
  height -= 15;
  const params = useParams<{ id: string }>();
  const [gridClass, setGridClass] = React.useState<GridClass | null>(null);
  const [firstInit, setFirstInit] = React.useState<boolean>(false);
  const [cellSize, setCellSize] = React.useState<number>(0);
  const [coordsMenu, setCoordsMenu] = React.useState<null | { x: number, y: number }>(null);
  const [coordsHover, setCoordsHover] =
    React.useState<null | { x: number, y: number, width: number, height: number, status: 'success' | 'error' }>(null);
  const stateRef = React.useRef<any>(null);
  stateRef.current = coordsHover;

  const [activeEl, setActiveEl] = React.useState<any | null>(null)
  const draggingWidgetRef = React.useRef<any | null>(null);
  const draggingStorageRef = React.useRef<IStorageTemp | null>(null);
  const dispatch = useAppDispatch();
  const {isFullscreenMode} = useAppSelector((state) => state.common);
  const {
    draggingWidgetTemplate,
    widgets,
    createdDashboard,
    draggingStorage,
    viewDashboardId,
  } = useAppSelector((state) => state.dashboard);

  const {data} = dashboardsAPI.useGetDashboardByIdQuery(params?.id as string);

  const onAddWidgetHandle = React.useCallback(
    (id: string, x: number, y: number, w: number, h: number) => {

      if (!draggingWidgetRef.current) return;

      const widget = {
        id,
        type: draggingWidgetRef.current.type,
        preferredWidth: draggingWidgetRef.current.preferredWidth,
        preferredHeight: draggingWidgetRef.current.preferredHeight,
        name: draggingWidgetRef.current.name,
        widgetTemplateId: draggingWidgetRef.current.widgetTemplateId ?? '',
        x,
        y,
        w,
        h,
      }

      dispatch(
        dashboardActions.addWidget({
          ...widget
        })
      );

    },
    [dispatch]
  );
  const onUpdateWidgetHandle = React.useCallback(
    (id: string, data: IObjectCords) => {
      dispatch(
        dashboardActions.updateWidget({
          id,
          ...data,
        })
      );
    },
    [dispatch]
  );

  const onSetCoords = React.useCallback((coords: {
    x: number;
    y: number;
  } | null, values?: any) => {
    setCoordsMenu(coords)
    setActiveEl(values ? values : null)
  }, [dispatch]);

  const onSetHover = (coords: {
    x: number;
    y: number;
    width: number;
    height: number;
  } | null, isFail?: boolean) => {

    const prev = {...stateRef.current}

    if (coords === null) setCoordsHover(null)

    if ((prev?.x !== coords?.x || prev?.y !== coords?.y) && typeof isFail === 'boolean') {
      setCoordsHover({
        ...coords,
        status: isFail ? 'error' : 'success'
      } as any)
    } else if (coords === null || typeof isFail !== 'boolean') {
      setCoordsHover(null)
    }

  };

  const onSetStorage = React.useCallback(() => {
    if (!draggingStorageRef.current) return;

    dispatch(dashboardActions.setCurrentStorage(draggingStorageRef.current));
    dispatch(dashboardActions.setView('EDIT_WIDGET_DATA'));
  }, [dispatch]);

  const onRemoveWidget = React.useCallback(() => {
      if (activeEl) {
        dispatch(dashboardActions.removeWidget(activeEl.id))
        setActiveEl(null)
        setCoordsMenu(null)
      }
    }
    , [activeEl])

  const onStorageConnect = React.useCallback(() => {
      if (activeEl) {
        onStorage()
      }
    }
    , [activeEl])

  React.useEffect(() => {
    draggingWidgetRef.current = draggingWidgetTemplate;
  }, [draggingWidgetTemplate]);

  React.useEffect(() => {
    draggingStorageRef.current = draggingStorage;
  }, [draggingStorage]);

  React.useEffect(() => {

      if (!create) {

        if (!data) return;
        let {rows, columns} = data;

        if (createdDashboard?.rows) rows = Number(createdDashboard?.rows)
        if (createdDashboard?.columns) columns = Number(createdDashboard?.columns)

        if (!firstInit) {

          const cellSize = width / columns;

          const canvasHeight = rows * cellSize;

          const canvas = new fabric.Canvas('grid', {width, height: canvasHeight});
          const grid = new GridClass(canvas, draggingWidgetRef, onSetCoords, onSetHover);

          canvas.selection = false;
          grid.onAddHandler = onAddWidgetHandle;
          grid.onUpdateWidgetHandle = onUpdateWidgetHandle;
          grid.onSetStorage = onSetStorage;
          grid.widgets = widgets;
          grid.init(width, columns, rows);
          setCellSize(grid.cellSize);
          setGridClass(grid);
          setFirstInit(true);
          return;
        }

        if (!gridClass) return;

        gridClass.widgets = widgets;
        gridClass.viewOnly = isFullscreenMode;
        gridClass.init(width, columns, rows);
        setCellSize(gridClass.cellSize);
      } else if (create && createdDashboard?.rows && createdDashboard?.columns) {
        const rows = Number(createdDashboard?.rows)
        const columns = Number(createdDashboard?.columns)

        if (!firstInit) {

          const cellSize = width / columns;

          const canvasHeight = rows * cellSize;

          const canvas = new fabric.Canvas('grid', {width, height: canvasHeight});
          const grid = new GridClass(canvas, draggingWidgetRef, onSetCoords, onSetHover);

          canvas.selection = false;
          grid.onAddHandler = onAddWidgetHandle;
          grid.onUpdateWidgetHandle = onUpdateWidgetHandle;
          grid.onSetStorage = onSetStorage;
          grid.widgets = widgets;
          grid.init(width, columns, rows);
          setCellSize(grid.cellSize);
          setGridClass(grid);
          setFirstInit(true);
          return;
        }

        if (!gridClass) return;

        gridClass.widgets = widgets;
        gridClass.viewOnly = isFullscreenMode;
        gridClass.init(width, columns, rows);
        setCellSize(gridClass.cellSize);
      }

    },
    [
      widgets,
      width,
      data?.columns,
      data?.rows,
      data,
      gridClass,
      firstInit,
      onAddWidgetHandle,
      onUpdateWidgetHandle,
      onSetStorage,
      onSetHover,
      createdDashboard,
      isFullscreenMode,
      viewDashboardId,
      create
    ]);

  return (
    <PerfectScrollbar className="relative overflow-y-auto" style={{maxHeight: height + 15, width: width + 15}}>
      <canvas className="relative border-r-dsl-gray-900 z-10" id="grid"></canvas>
      {gridClass?.cellSize
        ? widgets.map((widget: any) => {

          return (
            <WidgetTemplateGrid key={widget.id} widget={widget} cellSize={cellSize}/>
          )
        })
        : null}

      {coordsMenu ? <Menu onBackdropClick={() => setCoordsMenu(null)}
                          open anchorReference="anchorPosition"
                          anchorPosition={{
                            left: coordsMenu.x,
                            top: coordsMenu.y
                          }}
                          sx={{
                            '& .MuiPaper-root': {
                              backgroundColor: '#10161C',
                              borderRadius: '10px',
                              border: '1px solid white',
                              width: '250px',
                              pt: '0'
                            },
                          }}
                          elevation={0}
      >
        <OptionsMenuItem
          onClick={onRemoveWidget}
          sx={{height: '40px'}}
        >
          <TypographyMontserrat500 sx={{fontSize: '14px'}}>
            Delete
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          sx={{height: '40px'}}
        >
          <TypographyMontserrat500 sx={{fontSize: '14px'}}>
            Connect to Flowchart
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={onStorageConnect}
          sx={{height: '40px'}}
        >
          <TypographyMontserrat500 sx={{fontSize: '14px'}}>
            Connect to Storage
          </TypographyMontserrat500>
        </OptionsMenuItem>
      </Menu> : null}
      {
        coordsHover ? <RectLoading
          height={coordsHover.height}
          width={coordsHover.width}
          x={coordsHover.x}
          widgetName={draggingWidgetRef?.current?.name ?? undefined}
          y={coordsHover.y}
        /> : null
      }
    </PerfectScrollbar>
  );
};

export const MemoGrid = React.memo(Grid);
