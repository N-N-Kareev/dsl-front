import {
  Stack,
  Collapse,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
    <Stack pl={2}>
      {groupedItems.map((group, index) => (
        <div key={index}>
          <ListItemButton onClick={() => toggleGroup(group.title)}>
            {group.icon && <ListItemIcon>{group.icon}</ListItemIcon>}
            <ListItemText primary={group.title} />
            {openGroups[group.title] ? (
              <ExpandMoreIcon sx={{ transform: "rotate(-90deg)" }} />
            ) : (
              <ExpandMoreIcon />
            )}
          </ListItemButton>

          <Collapse in={openGroups[group.title]} timeout="auto" unmountOnExit>
            <Stack pl={7}>
              {group.children?.map((child, idx) => (
                <Link
                  key={idx}
                  href={child.href ? sanitizePath(child.href) : "#"}
                  passHref
                >
                  <ListItemButton>
                    {child.icon && (
                      <ListItemIcon sx={{ minWidth: "30px", mr: 1 }}>
                        {child.icon}
                      </ListItemIcon>
                    )}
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
