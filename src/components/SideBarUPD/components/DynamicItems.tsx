import { useState, useEffect } from "react";
import { Stack } from "@mui/material";
import { MainSidebarElementsInteraface } from "./SliceItemSections";
import MainSidebarSingleElement from "./MainSidebarSingleElement";

const categoryMapping: Record<string, string> = {
  Tasks: "Task",
  Documents: "Document",
  Tags: "Metadata",
  Templates: "Components",
  "Create a script": "Script",
  "List of scripts": "Script",
  "Create a widget": "Widget",
  "List of widgets": "Widget",
  "Create a dashboard": "Dashboard",
  "List of dashboards": "Dashboard",
  "Create storage": "Storage",
  Storage: "Storage",
  Strategy: "Strategy",
  "Strategy Second": "Strategy",
  "Create a template": "Components",
  Library: "Components",
};

// Функция группировки
const groupItemsByCategory = (items: MainSidebarElementsInteraface[]) => {
  return items.reduce(
    (acc, item) => {
      const category = categoryMapping[item.title] || "Other";
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    },
    {} as Record<string, MainSidebarElementsInteraface[]>,
  );
};

const DynamicItems = ({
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
  const [groupedItems, setGroupedItems] = useState<
    MainSidebarElementsInteraface[]
  >([]);

  useEffect(() => {
    const updatedItems = items.map((item) => {
      if (item.children && item.children.length > 0) {
        const groupedChildren = Object.entries(
          groupItemsByCategory(item.children),
        ).map(
          ([category, children]) =>
            ({
              title: category,
              icon: <></>,
              children,
            }) as MainSidebarElementsInteraface,
        );

        return {
          ...item,
          children: groupedChildren,
        };
      }
      return item;
    });

    setGroupedItems(updatedItems);
  }, [items]);

  return (
    <Stack flexDirection="column" gap={1}>
      {groupedItems.map((item, index) => (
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

export default DynamicItems;
