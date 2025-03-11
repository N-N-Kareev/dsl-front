import { Stack } from "@mui/material";
import MainSidebarSingleElement from "./MainSidebarSingleElement";
import { MainSidebarElementsInteraface } from "./SliceItemSections";

const StaticItems = ({
  items,
  barOpen,
  pathname,
  setDepartmentDraftId,
  setOpenDepartmentModal,
}: {
  items: MainSidebarElementsInteraface[];
  barOpen: boolean;
  pathname: string;
  setDepartmentDraftId: (id: string | null) => void;
  setOpenDepartmentModal: (state: boolean) => void;
}) => {
  return (
    <Stack flexDirection="column" gap={1}>
      {items.map((item, index) => (
        <MainSidebarSingleElement
          key={index}
          item={item}
          barOpen={barOpen}
          pathname={pathname}
          setDepartmentDraftId={setDepartmentDraftId}
          setOpenDepartmentModal={setOpenDepartmentModal}
        />
      ))}
    </Stack>
  );
};

export default StaticItems;
