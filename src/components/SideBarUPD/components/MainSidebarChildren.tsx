import {
  Stack,
  Collapse,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { useState } from "react";
import Link from "next/link";
import { MainSidebarElementsInteraface } from "./SliceItemSections";
import { sanitizePath } from "@/src/helpers/basePrefix";

const MainSidebarChildren = ({
  groupedItems,
}: {
  groupedItems: MainSidebarElementsInteraface[];
}) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Stack pl={4}>
      {groupedItems.map((group, index) => (
        <div key={index}>
          <ListItemButton onClick={() => toggleGroup(group.title)}>
            {group.icon && <ListItemIcon>{group.icon}</ListItemIcon>}
            <ListItemText primary={group.title} />
            {openGroups[group.title] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </ListItemButton>

          <Collapse in={openGroups[group.title]} timeout="auto" unmountOnExit>
            <Stack pl={4}>
              {group.children?.map((child, idx) => (
                <Link
                  key={idx}
                  href={child.href ? sanitizePath(child.href) : "#"}
                  passHref
                >
                  <ListItemButton>
                    {child.icon && <ListItemIcon>{child.icon}</ListItemIcon>}
                    <ListItemText primary={child.title} />
                  </ListItemButton>
                </Link>
              ))}
            </Stack>
          </Collapse>
        </div>
      ))}
    </Stack>
  );
};

export default MainSidebarChildren;
