import {
  Stack,
  Collapse,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useState } from "react";
import Link from "next/link";
import { MainSidebarElementsInteraface } from "./SliceItemSections";
import { sanitizePath } from "@/src/helpers/basePrefix";

const MainSidebarChildren = ({
  groupedItems,
  barOpen,
}: {
  groupedItems: MainSidebarElementsInteraface[];
  barOpen: boolean;
}) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Stack pl={3}>
      {groupedItems.map((group, index) => (
        <div key={index}>
          <ListItemButton onClick={() => toggleGroup(group.title)}>
            {group.icon && <ListItemIcon>{group.icon}</ListItemIcon>}
            {barOpen && <ListItemText primary={group.title} />}

            {/* Box обертка для контроля иконки */}
            <Box sx={{ display: "flex", alignItems: "center", ml: 0 }}>
              <ExpandMoreIcon
                sx={{
                  transition: "0.2s",
                  transform: openGroups[group.title]
                    ? "rotate(-90deg)"
                    : "rotate(0deg)",
                  marginLeft: barOpen ? "0" : "-22px",
                  marginRight: barOpen ? "-8px" : "10px",
                }}
              />
            </Box>
          </ListItemButton>

          <Collapse in={openGroups[group.title]} timeout="auto" unmountOnExit>
            <Stack pl={5}>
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
                    {barOpen && <ListItemText primary={child.title} />}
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
