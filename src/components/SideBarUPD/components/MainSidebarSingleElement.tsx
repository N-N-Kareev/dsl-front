import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Stack,
} from "@mui/material";
import { useState, useEffect } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Link from "next/link";
import { MainSidebarElementsInteraface } from "./SliceItemSections";
import { useSearchParams } from "next/navigation";
import MainSidebarChildren from "./MainSidebarChildren";

const MainSidebarSingleElement = ({
  item,
  barOpen,
  pathname,
  setDepartmentDraftId,
  setOpenDepartmentModal,
}: {
  item: MainSidebarElementsInteraface;
  barOpen: boolean;
  pathname: string;
  setDepartmentDraftId?: (id: string | null) => void;
  setOpenDepartmentModal: (state: boolean) => void;
}) => {
  const [open, setOpen] = useState(false);
  const isActive = pathname === item.href;
  const depParams = useSearchParams();
  const departmentId = depParams.get("departmentId");

  useEffect(() => {
    if (item.deparrmentId && item.deparrmentId === departmentId) {
      setOpen(true);
    }
  }, [departmentId]);

  const handleClick = () => {
    if (item.title === "Create a department" && setOpenDepartmentModal) {
      setOpenDepartmentModal(true);
      return;
    }

    if (item.children && item.children.length > 0) {
      setOpen(!open);
    }
  };

  return (
    <>
      <ListItemButton onClick={handleClick} sx={{ pl: barOpen ? 2 : 1 }}>
        {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
        {barOpen && <ListItemText primary={item.title} />}
        {item.children &&
          item.children.length > 0 &&
          (open ? <ExpandLessIcon /> : <ExpandMoreIcon />)}
      </ListItemButton>

      {item.children && item.children.length > 0 && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <MainSidebarChildren groupedItems={item.children} />
        </Collapse>
      )}
    </>
  );
};

export default MainSidebarSingleElement;
