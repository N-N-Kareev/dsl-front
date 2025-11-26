import React, { useState } from "react";
import { ShevronLeftIcon, ShevronRightIcon } from "@/assets/icons";
import { Toolbar } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Toolbar";
import { Settings } from "@/src/components/Dashboards/Sidebar/components/Settings/Settings";
import { Transition } from "react-transition-group";
import {
  getDefaultSettingsStyle,
  getDefaultToolbarStyles,
  getTransitionSettingsStyles,
  getTransitionToolbarStyles,
} from "@/src/components/Dashboards/Sidebar/helpers";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";

export const Sidebar: React.FC = () => {
  const [toolbarHeight, setToolbarHeight] = React.useState<number>(0);
  const transitionRef = React.useRef<HTMLDivElement>(null);
  const toolbarRef = React.useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const { toolbar } = useAppSelector((state) => state.common);
  const isOrderGrid = toolbar.order === "grid";

  const defaultToolbarStyles = getDefaultToolbarStyles(
    isOrderGrid,
    toolbar.extended,
  );
  const transitionToolbarStyles = getTransitionToolbarStyles(
    isOrderGrid,
    toolbar.extended,
  );
  const onExtendedToolbar = React.useCallback(() => {
    dispatch(appActions.setToolbarExtended(!toolbar.extended));
  }, [dispatch, toolbar.extended]);

  React.useEffect(() => {
    setToolbarHeight(toolbarRef.current?.clientHeight || 0);
  }, [toolbarRef]);

  return (
    <Transition
      in={Boolean(toolbar.settings)}
      nodeRef={transitionRef}
      timeout={0}
    >
      {(state) => (
        <div
          className="flex relative max-h-full h-full shrink-0 z-30"
          style={{
            ...defaultToolbarStyles,
            ...transitionToolbarStyles[state],
          }}
          ref={toolbarRef}
        >
          <Toolbar height={toolbarHeight} onToggleSidebar={onExtendedToolbar} />
        </div>
      )}
    </Transition>
  );
};
