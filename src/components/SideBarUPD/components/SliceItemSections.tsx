import { Button } from "@mui/material";
import DynamicItems from "./DynamicItems";
import StaticItems from "./StaticItems";

export interface MainSidebarElementsInteraface {
  href?: string;
  icon: JSX.Element;
  title: string;
  forAdmin?: boolean;
  isDepartment?: boolean;
  deparrmentId?: string;
  dashboardId?: string;
  isOpen?: boolean;
  children?: MainSidebarElementsInteraface[] | null;
}

const staticTitles = new Set([
  "My profile",
  "Employee",
  "Access settings",
  "General page",
  "Activities",
  "Create a department",
]);

const SliceItemSection = ({
  sidebarElements,
  barOpen,
  pathname,
  setDepartmentDraftId,
  setOpenDepartmentModal,
}: {
  sidebarElements: MainSidebarElementsInteraface[];
  barOpen: boolean;
  pathname: string;
  setDepartmentDraftId: (id: string | null) => void;
  setOpenDepartmentModal: (state: boolean) => void;
}) => {
  const staticItems = sidebarElements.filter((item) =>
    staticTitles.has(item.title),
  );
  const dynamicItems = sidebarElements.filter(
    (item) =>
      !staticTitles.has(item.title) && item.title !== "Create a department",
  );

  const handleCreateDepartmentClick = () => {
    setOpenDepartmentModal(true);
    setDepartmentDraftId(null);
  };

  return (
    <>
      <StaticItems
        items={staticItems}
        barOpen={barOpen}
        pathname={pathname}
        setDepartmentDraftId={setDepartmentDraftId}
        setOpenDepartmentModal={setOpenDepartmentModal}
      />
      <DynamicItems
        items={dynamicItems}
        barOpen={barOpen}
        pathname={pathname}
        setDepartmentDraftId={setDepartmentDraftId}
        setOpenDepartmentModal={setOpenDepartmentModal}
      />
    </>
  );
};

export default SliceItemSection;
