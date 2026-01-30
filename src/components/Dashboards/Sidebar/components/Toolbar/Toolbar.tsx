import React, { useState } from "react";
import classNames from "classnames";
import { WidgetsSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/WidgetsSection";
import { DataSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/DataSection";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { WidgetDraftComponent } from "@/src/store/slices/dashboard.slice";
import TransitionToPageOrModal from "../Transition/TransitionToPageOrModal";
import TransitionToPage from "../Transition/TransitionToPage";
import TransitionToModal from "../Transition/TransitionToModal";
import TransitionParameters from "../Transition/TransitionParameters";

interface ToolbarProps {
  height: number;
  onToggleSidebar: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  height,
  onToggleSidebar,
}) => {
  const { toolbar } = useAppSelector((state) => state.common);
  const { view } = useAppSelector((state) => state.dashboard);

  const { transitionToPageOrModal } = useAppSelector((state) => state.common);

  const handleOpenSidebar = (id: string) => {
    onToggleSidebar();
  };

  const [activeComponent, setActiveComponent] =
    useState<WidgetDraftComponent | null>(null);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const [isTransition, setIsTransition] = useState<
    "OPEN_DASHBOARD" | "POPUP_DASHBOARD" | null
  >(null);

  return (
    <div
      className={classNames(
        "w-full z-20 !h-full shrink-0 flex flex-col gap-1 transition-all duration-300",
        "pl-1",
        view === "EDIT_WIDGET_DATA" && "blur-sm pointer-events-none",
      )}
      style={{
        backgroundColor: "#10161C80",
        paddingRight: "0px",
        maxHeight: "94.5vh",
        borderRadius: "16px",
        scrollbarWidth: "none",
      }}
    >
      <div
        className="flex-1 overflow-y-auto p-1 flex flex-col gap-4 hide-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        {!transitionToPageOrModal.isOpen ? (
          <>
            <WidgetsSection />
            <DataSection onOpenSidebar={handleOpenSidebar} />
          </>
        ) : (
          <>
            {transitionToPageOrModal.transitionToPageOrModal && (
              <TransitionToPageOrModal
                setIsTransition={setIsTransition}
                setActiveComponent={setActiveComponent}
              />
            )}
            {transitionToPageOrModal.transitionToPage && (
              <TransitionToPage
                activeComponent={activeComponent}
                setActivePageId={setActivePageId}
              />
            )}
            {transitionToPageOrModal.transitionToModal && (
              <TransitionToModal
                activeComponent={activeComponent}
                setActiveModalId={setActiveModalId}
              />
            )}
            {transitionToPageOrModal.transitionParameters && (
              <TransitionParameters
                activeComponent={activeComponent}
                activePageId={activePageId}
                activeModalId={activeModalId}
                isTransition={isTransition}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
