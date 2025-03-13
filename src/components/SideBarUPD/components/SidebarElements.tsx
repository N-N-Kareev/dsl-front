import { ActivitiesClock } from "@/public/icons/ActivitiesClock.icon";
import { AddChartIcon } from "@/public/icons/AddChart.icon";
import { AddDatabaseIcon } from "@/public/icons/AddDatabase.icon";
import { AddWidgetIcon } from "@/public/icons/AddWidget.icon";
import { AgreementIcon } from "@/public/icons/Agreement.icon";
import { ChartIcon } from "@/public/icons/Chart.icon";
import { CreateIcon } from "@/public/icons/Create.icon";
import { DataIcon } from "@/public/icons/Data.icon";
import { DataPlusIcon } from "@/public/icons/DataPlus.icon";
import { DatabaseIcon } from "@/public/icons/Database.icon";
import { DepartmentIcon } from "@/public/icons/Department.icon";
import { DocsIcon } from "@/public/icons/Docs.icon";
import { FlowChartIcon } from "@/public/icons/FlowChart.icon";
import { HeroIcon } from "@/public/icons/HeroIcon.icon";
import { HomeIcon } from "@/public/icons/Home.icon";
import { LibraryIcon } from "@/public/icons/Library.icon";
import { PeopleIcon } from "@/public/icons/People.icon";
import { PeoplesIcon } from "@/public/icons/Peoples.icon";
import { SettingsIcon } from "@/public/icons/Settings.icon";
import { ShakeHandsIcon } from "@/public/icons/ShakeHands.icon";
import { TagsIcon } from "@/public/icons/Tags.icon";
import { TaskListIcon } from "@/public/icons/TaskList.icon";
import { TemplatesIcon } from "@/public/icons/Templates.icon";
import { TwoDocs } from "@/public/icons/TwoDocs.icon";
import { WidgetsIcon } from "@/public/icons/Widgets.icon";
import { Department } from "@/src/store/counter/departmentsSlice";
import { Role } from "@/src/store/counter/roleSlice";
import { DashboardsWithDepartment } from "../MainSidebar";

export interface SidebarElementsInteraface {
  href: string;
  icon: JSX.Element;
  title: string;
  forAdmin?: boolean;
  isDepartment?: boolean;
  deparrmentId?: string;
  dashboardId?: string;
  isOpen?: boolean;
  children: SidebarElementsInteraface[] | null;
}

export const SidebarItems = (
  departments?: Department[],
  dashboardsWithDepartment?: DashboardsWithDepartment[],
  userRole?: Role,
): SidebarElementsInteraface[] => {
  return [
    {
      href: "/my_profile",
      icon: <PeopleIcon />,
      title: "My profile",
      children: null,
    },
    {
      href: "/employee",
      icon: <PeoplesIcon />,
      title: "Employee",
      children: null,
    },
    ...(userRole?.name === "Administrator"
      ? [
          {
            href: "/access_settings",
            icon: <SettingsIcon color="white" />,
            title: "Access settings",
            children: null,
          },
        ]
      : []),
    {
      href: "/general",
      icon: <HomeIcon />,
      title: "General page",
      children: null,
    },
    {
      href: "/404",
      icon: <FlowChartIcon />,
      title: "Flowchart",
      children: null,
    },
    ...(userRole?.name === "Administrator"
      ? [
          {
            href: "/activities",
            icon: <ActivitiesClock />,
            title: "Activities",
            children: null,
          },
        ]
      : []),
    {
      href: "/404",
      icon: <DocsIcon />,
      title: "Document flow",
      isOpen: true,
      children: [
        {
          href: "/404",
          icon: <TaskListIcon />,
          title: "Tasks",
          children: null,
        },
        {
          href: "/404",
          icon: <TwoDocs />,
          title: "Documents",
          children: null,
        },
        {
          href: "/404",
          icon: <TagsIcon />,
          title: "Tags",
          children: null,
        },
        {
          href: "/404",
          icon: <TemplatesIcon />,
          title: "Templates",
          children: null,
        },
      ],
    },
    ...(userRole?.departmentAccess
      ? [
          {
            href: "/404",
            icon: <CreateIcon />,
            title: "Create a department",
            children: null,
          },
        ]
      : []),
    ...(departments
      ? departments
          .filter((filterItem) => {
            if (!userRole?.departmentDataAccess) return;
            if (userRole.name === "Administrator") return true;
            return userRole?.departmentDataAccess.find(
              (departmentDataAccess) =>
                departmentDataAccess.id === filterItem.id,
            )?.access;
          })
          .map((item) => {
            const currentDashboardWithDepartment =
              dashboardsWithDepartment?.find(
                (dashboardItem) => dashboardItem.departmentId === item.id,
              );

            const departmentAccess =
              userRole?.name &&
              userRole?.departmentDataAccess.find(
                (departmentDataAccess) => departmentDataAccess.id === item.id,
              )?.access;

            return {
              href: "/404",
              icon: <DepartmentIcon />,
              title: item.name,
              isDepartment: true,
              deparrmentId: item.id,
              children: [
                ...(currentDashboardWithDepartment
                  ? currentDashboardWithDepartment?.content
                      .filter((item) => {
                        const access = userRole?.dashboardDataAccess.find(
                          (access) => access.id === item.id,
                        );
                        return access;
                      })
                      .map((dashboard) => {
                        return {
                          href: `/viewing_dashboard_page/${dashboard.id}?departmentId=${item.id}`,
                          icon: <AgreementIcon />,
                          title: dashboard.name,
                          dashboardId: dashboard.id,
                          children: null,
                        };
                      })
                  : []),
                ...(userRole
                  ? userRole.name === "Administrator" ||
                    departmentAccess === "WRITE"
                    ? [
                        {
                          href: `/create_script/?departmentId=${item.id}`,
                          icon: <AddDatabaseIcon />,
                          title: "Create a script",
                          children: [],
                        },

                        {
                          href: `/create_widget/?departmentId=${item.id}`,
                          icon: <AddChartIcon />,
                          title: "Create a widget",
                          children: [],
                        },
                        {
                          href: "/404",
                          icon: <HeroIcon />,
                          title: "Create a template",
                          children: [],
                        },
                        {
                          href: `/strategy/?departmentId=${item.id}`,
                          icon: <DatabaseIcon />,
                          title: "Strategy",
                          children: [],
                        },
                        {
                          href: `/strategy_second/?departmentId=${item.id}`,
                          icon: <DatabaseIcon />,
                          title: "Strategy Second",
                          children: [],
                        },
                        {
                          href: `/dashboards/create?departmentId=${item.id}`,
                          icon: <AddWidgetIcon />,
                          title: "Create a dashboard",
                          children: [],
                        },
                        {
                          href: "/404",
                          icon: <DataPlusIcon />,
                          title: "Create storage",
                          children: [],
                        },
                        {
                          href: `/scripts/?departmentId=${item.id}`,
                          icon: <DatabaseIcon />,
                          title: "List of scripts",
                          children: [],
                        },
                        {
                          href: `/widgets/?departmentId=${item.id}`,
                          icon: <ChartIcon />,
                          title: "List of widgets",
                          children: [],
                        },
                        {
                          href: `/dashboards/?departmentId=${item.id}`,
                          icon: <WidgetsIcon />,
                          title: "List of dashboards",
                          children: [],
                        },
                        {
                          href: `/404`,
                          icon: <LibraryIcon />,
                          title: "Library",
                          children: [],
                        },
                      ]
                    : []
                  : []),

                ...(departmentAccess === "READ" ||
                departmentAccess === "WRITE" ||
                userRole?.name === "Administrator"
                  ? [
                      {
                        href: `/storage_list/?departmentId=${item.id}`,
                        icon: <DataIcon />,
                        title: "Storage",
                        children: [],
                      },
                    ]
                  : []),
              ],
            };
          })
      : []),
  ];
};
