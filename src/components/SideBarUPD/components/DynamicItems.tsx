import { useState, useEffect } from "react";
import { Stack } from "@mui/material";
import { MainSidebarElementsInteraface } from "./SliceItemSections";
import MainSidebarSingleElement from "./MainSidebarSingleElement";
import { ScriptGroupIcon } from "../../../../public/icons/Groups/ScriptGroup";
import { WidgetGroupIcon } from "../../../../public/icons/Groups/WidgetGroup";
import { DashboardGroupIcon } from "../../../../public/icons/Groups/DashboardGroup";
import { StorageGroupIcon } from "../../../../public/icons/Groups/StorageGroup";
import { ComponentGroupIcon } from "../../../../public/icons/Groups/ComponentGroup";
import { EDMGroupIcon } from "../../../../public/icons/Groups/EDMGroup";
import { FlowChartGroupIcon } from "../../../../public/icons/Groups/FlowChartGroup";
import { GroupIcon } from "../../../../public/icons/Groups/Group";
import { PieChartIcon } from "@/public/icons/PieChart.icon";

const categoryMapping: Record<string, string> = {
  Tasks: "EDM",
  Documents: "EDM",
  Tags: "Metadata",
  Templates: "Components",
  "Create a template": "Components",
  Library: "Components",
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

const categoryIcons: Record<string, JSX.Element> = {
  Components: <ComponentGroupIcon />,
  Dashboard: <DashboardGroupIcon />,
  EDM: <EDMGroupIcon />,
  FlowChart: <FlowChartGroupIcon />,
  Script: <ScriptGroupIcon />,
  Storage: <StorageGroupIcon />,
  Widget: <WidgetGroupIcon />,
  Group: <GroupIcon />,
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
              icon: categoryIcons[category] || <PieChartIcon />,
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
    <Stack flexDirection="column">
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
