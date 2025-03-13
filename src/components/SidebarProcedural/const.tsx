// import { ActivitiesClock } from "@/public/icons/ActivitiesClock.icon";
// import { AgreementIcon } from "@/public/icons/Agreement.icon";
// import { DocsIcon } from "@/public/icons/Docs.icon";
// import { HomeIcon } from "@/public/icons/Home.icon";
// import { PeopleIcon } from "@/public/icons/People.icon";
// import { PeoplesIcon } from "@/public/icons/Peoples.icon";
// import { SettingsIcon } from "@/public/icons/Settings.icon";
// import { ShakeHandsIcon } from "@/public/icons/ShakeHands.icon";
// import { TaskListIcon } from "@/public/icons/TaskList.icon";
// import { TemplatesIcon } from "@/public/icons/Templates.icon";
// import { TwoDocs } from "@/public/icons/TwoDocs.icon";
// import { SidebarElementInterface } from "./interfaces";
// import { DepartmentIcon } from "@/public/icons/Department.icon";
// import { CreateIcon } from "@/public/icons/Create.icon";
// import { Department } from "@/src/store/counter/departmentsSlice";
// import { AddDatabaseIcon } from "@/public/icons/AddDatabase.icon";
// import { AddChartIcon } from "@/public/icons/AddChart.icon";
// import { HeroIcon } from "@/public/icons/HeroIcon.icon";
// import { AddWidgetIcon } from "@/public/icons/AddWidget.icon";
// import { DataPlusIcon } from "@/public/icons/DataPlus.icon";
// import { DatabaseIcon } from "@/public/icons/Database.icon";
// import { ChartIcon } from "@/public/icons/Chart.icon";
// import { WidgetsIcon } from "@/public/icons/Widgets.icon";
// import { LibraryIcon } from "@/public/icons/Library.icon";
// import { DataIcon } from "@/public/icons/Data.icon";
// import { FlowChartIcon } from "@/public/icons/FlowChart.icon";
// import { TagsIcon } from "@/public/icons/Tags.icon";

// const DepartmentSubElementsConstructor = ({
//   departmentItem,
//   isAdmin,
// }: {
//   isAdmin: boolean;
//   departmentItem: Department;
// }) => {
//   const departmentSubElement: SidebarElementInterface[] = isAdmin
//     ? [
//         {
//           path: "/404",
//           icon: <AgreementIcon />,
//           title: "Dashboard 1 (Agreements)",
//           subElements: [],
//           position: 2,
//         },
//         {
//           path: "/404",
//           icon: <ShakeHandsIcon />,
//           title: "Dashboard 2 (Transacrion)",
//           subElements: [],
//           position: 2,
//         },
//         {
//           path: `/create_script/?departmentId=${departmentItem.id}`,
//           icon: <AddDatabaseIcon />,
//           title: "Create a script",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `/create_widget/?departmentId=${departmentItem.id}`,
//           icon: <AddChartIcon />,
//           title: "Create a widget",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: "/404",
//           icon: <HeroIcon />,
//           title: "Create a template",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `/dashboards/create?departmentId=${departmentItem.id}`,
//           icon: <AddWidgetIcon />,
//           title: "Create a dashboard",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: "/404",
//           icon: <DataPlusIcon />,
//           title: "Create storage",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `/scripts/?departmentId=${departmentItem.id}`,
//           icon: <DatabaseIcon />,
//           title: "List of scripts",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `/widgets/?departmentId=${departmentItem.id}`,
//           icon: <ChartIcon />,
//           title: "List of widgets",
//           position: 2,
//           subElements: [],
//         },
//         // {
//         //   path: '/404',
//         //   icon: <ProjectIcon />,
//         //   title: 'List of template',
//         //   position: 2,
//         //   subElements: []
//         // },
//         {
//           path: `/dashboards/?departmentId=${departmentItem.id}`,
//           icon: <WidgetsIcon />,
//           title: "List of dashboards",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `scripts_library/?departmentId=${departmentItem.id}`,
//           icon: <LibraryIcon />,
//           title: "Library",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: `/storage_list/?departmentId=${departmentItem.id}`,
//           icon: <DataIcon />,
//           title: "Storage",
//           position: 2,
//           subElements: [],
//         },
//       ]
//     : [
//         {
//           path: "/404",
//           icon: <AgreementIcon />,
//           title: "Dashboard 1 (Agreements)",
//           subElements: [],
//           position: 2,
//         },
//         {
//           path: "/404",
//           icon: <ShakeHandsIcon />,
//           title: "Dashboard 2 (Transacrions)",
//           subElements: [],
//           position: 2,
//         },
//         {
//           path: `/storage_list/?departmentId=${departmentItem.id}`,
//           icon: <DataIcon />,
//           title: "Storage",
//           position: 2,
//           subElements: [],
//         },
//       ];

//   return departmentSubElement;
// };

// const FetchedDepartmentConstructor = ({
//   departments,
//   isAdmin,
// }: {
//   isAdmin: boolean;
//   departments: Department[];
// }) => {
//   const combinedDepartments = departments.map((departmentItem) => {
//     const newDepartment: SidebarElementInterface = {
//       path: "/404",
//       icon: <DepartmentIcon />,
//       id: departmentItem.id,
//       title: departmentItem.name,
//       position: 1,
//       department: true,
//       subElements: DepartmentSubElementsConstructor({
//         departmentItem: departmentItem,
//         isAdmin,
//       }),
//     };

//     return newDepartment;
//   });
//   return combinedDepartments;
// };

// export const SidebarElementsConstructor: ({
//   isAdmin,
//   departments,
// }: {
//   isAdmin: boolean;
//   departments: Department[];
// }) => SidebarElementInterface[] | undefined = ({
//   isAdmin,
//   departments,
// }: {
//   isAdmin: boolean;
//   departments: Department[];
// }) => {
//   if (isAdmin) {
//     return [
//       {
//         path: "/my_profile",
//         icon: <PeopleIcon />,
//         title: "My profile",
//         subElements: [],
//         redirectOnClick: true,
//         position: 1,
//       },
//       {
//         path: "/employee",
//         icon: <PeoplesIcon />,
//         title: "Employee",
//         subElements: [],
//         redirectOnClick: true,
//         position: 1,
//       },
//       {
//         path: "/access_settings",
//         icon: <SettingsIcon color="white" />,
//         title: "Access settings",
//         subElements: [],
//         redirectOnClick: true,
//         position: 1,
//       },
//       {
//         path: "/general",
//         icon: <HomeIcon />,
//         title: "General page",
//         subElements: [],
//         redirectOnClick: true,
//         position: 1,
//       },
//       {
//         path: "/404",
//         icon: <FlowChartIcon />,
//         title: "Flowchart",
//         subElements: [],
//         redirectOnClick: false,
//         position: 1,
//       },
//       {
//         path: "/activities",
//         icon: <ActivitiesClock />,
//         title: "Activities",
//         subElements: [],
//         redirectOnClick: true,
//         position: 1,
//       },
//       {
//         path: "/404",
//         icon: <DocsIcon />,
//         title: "Document flow",
//         opened: true,
//         redirectOnClick: false,
//         position: 1,
//         subElements: [
//           {
//             path: "/404",
//             icon: <TaskListIcon />,
//             title: "Tasks",
//             position: 2,
//             subElements: [],
//           },
//           {
//             path: "/404",
//             icon: <TwoDocs />,
//             title: "Documents",
//             position: 2,
//             subElements: [],
//           },
//           {
//             path: "/404",
//             icon: <TagsIcon />,
//             title: "Tags",
//             position: 2,
//             subElements: [],
//           },
//           {
//             path: "/404",
//             icon: <TemplatesIcon />,
//             title: "Templates",
//             position: 2,
//             subElements: [],
//           },
//         ],
//       },
//       {
//         path: "/404",
//         icon: <CreateIcon />,
//         title: "Create a department",
//         position: 1,
//         subElements: [],
//       },
//       ...(departments
//         ? FetchedDepartmentConstructor({ departments, isAdmin })
//         : []),
//     ];
//   }
//   return [
//     {
//       path: "/my_profile",
//       icon: <PeopleIcon />,
//       title: "My profile",
//       subElements: [],
//       redirectOnClick: true,
//       position: 1,
//     },
//     {
//       path: "/general",
//       icon: <HomeIcon />,
//       title: "General page",
//       subElements: [],
//       redirectOnClick: true,
//       position: 1,
//     },
//     {
//       path: "/404",
//       icon: <FlowChartIcon />,
//       title: "Flowchart",
//       subElements: [],
//       redirectOnClick: false,
//       position: 1,
//     },
//     {
//       path: "/404",
//       icon: <DocsIcon />,
//       title: "Document flow",
//       opened: true,
//       redirectOnClick: false,
//       position: 1,
//       subElements: [
//         {
//           path: "/404",
//           icon: <TaskListIcon />,
//           title: "Tasks",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: "/404",
//           icon: <TwoDocs />,
//           title: "Documents",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: "/404",
//           icon: <TagsIcon />,
//           title: "Tags",
//           position: 2,
//           subElements: [],
//         },
//         {
//           path: "/404",
//           icon: <TemplatesIcon />,
//           title: "Templates",
//           position: 2,
//           subElements: [],
//         },
//       ],
//     },
//     {
//       path: "/404",
//       icon: <CreateIcon />,
//       title: "Create a department",
//       position: 1,
//       subElements: [],
//     },
//     ...(departments
//       ? FetchedDepartmentConstructor({ departments, isAdmin })
//       : []),
//   ];
// };
