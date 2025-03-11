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
  departmentId?: string | null;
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
      {item.href ? (
        <Link href={item.href} passHref>
          <ListItemButton selected={isActive} sx={{ pl: barOpen ? 2 : 1 }}>
            {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
            {barOpen && <ListItemText primary={item.title} />}
          </ListItemButton>
        </Link>
      ) : (
        <ListItemButton onClick={handleClick} sx={{ pl: barOpen ? 2 : 1 }}>
          {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
          {barOpen && <ListItemText primary={item.title} />}
          {item.children &&
            item.children.length > 0 &&
            (open ? <ExpandLessIcon /> : <ExpandMoreIcon />)}
        </ListItemButton>
      )}

      {item.children && item.children.length > 0 && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <Stack pl={barOpen ? 4 : 2}>
            {item.children.map((child, index) => (
              <MainSidebarSingleElement
                key={index}
                item={child}
                barOpen={barOpen}
                pathname={pathname}
                setDepartmentDraftId={setDepartmentDraftId}
                setOpenDepartmentModal={setOpenDepartmentModal}
              />
            ))}
          </Stack>
        </Collapse>
      )}
    </>
  );
};

export default MainSidebarSingleElement;
