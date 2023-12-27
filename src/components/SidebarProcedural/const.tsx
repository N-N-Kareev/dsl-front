import { ActivitiesClock } from '@/public/icons/ActivitiesClock.icon';
import { AgreementIcon } from '@/public/icons/Agreement.icon';
import { DocsIcon } from '@/public/icons/Docs.icon';
import { HomeIcon } from '@/public/icons/Home.icon';
import { LanguageIcon } from '@/public/icons/Language.icon';
import { PeopleIcon } from '@/public/icons/People.icon';
import { PeoplesIcon } from '@/public/icons/Peoples.icon';
import { SettingsIcon } from '@/public/icons/Settings.icon';
import { ShakeHandsIcon } from '@/public/icons/ShakeHands.icon';
import { TaskListIcon } from '@/public/icons/TaskList.icon';
import { TemplatesIcon } from '@/public/icons/Templates.icon';
import { TwoDocs } from '@/public/icons/TwoDocs.icon';
import { SidebarElementInterface } from './interfaces';
import { DepartmentIcon } from '@/public/icons/Department.icon';
import { CreateIcon } from '@/public/icons/Create.icon';
import { Department } from '@/src/store/counter/departmentsSlice';
import { AddDatabaseIcon } from '@/public/icons/AddDatabase.icon';
import { AddChartIcon } from '@/public/icons/AddChart.icon';
import { HeroIcon } from '@/public/icons/HeroIcon.icon';
import { AddWidgetIcon } from '@/public/icons/AddWidget.icon';
import { DataPlusIcon } from '@/public/icons/DataPlus.icon';
import { DatabaseIcon } from '@/public/icons/Database.icon';
import { ChartIcon } from '@/public/icons/Chart.icon';
import { ProjectIcon } from '@/public/icons/Project.icon';
import { WidgetsIcon } from '@/public/icons/Widgets.icon';
import { LibraryIcon } from '@/public/icons/Library.icon';
import { DataIcon } from '@/public/icons/Data.icon';

const DepartmentSubElementsConstructor = ({
  departmentItem
}: {
  departmentItem: Department;
}) => {
  const departmentSubElement: SidebarElementInterface[] = [
    {
      path: `/script_editor/?departmentId=${departmentItem.id}`,
      icon: <AddDatabaseIcon />,
      title: 'Create a script',
      subElements: []
    },
    {
      path: `/widget_editor/?departmentId=${departmentItem.id}`,
      icon: <AddChartIcon />,
      title: 'Create a widget',
      subElements: []
    },
    {
      path: '/404',
      icon: <HeroIcon />,
      title: 'Create a Template',
      subElements: []
    },
    {
      path: '/404',
      icon: <AddWidgetIcon />,
      title: 'Create a dashboard',
      subElements: []
    },
    {
      path: '/404',
      icon: <DataPlusIcon />,
      title: 'Create data',
      subElements: []
    },
    {
      path: `/scripts/?departmentId=${departmentItem.id}`,
      icon: <DatabaseIcon />,
      title: 'List of scripts',
      subElements: []
    },
    {
      path: `/widgets/?departmentId=${departmentItem.id}`,
      icon: <ChartIcon />,
      title: 'List of widgets',
      subElements: []
    },
    {
      path: '/404',
      icon: <ProjectIcon />,
      title: 'List of Template',
      subElements: []
    },
    {
      path: `/dashboards/?departmentId=${departmentItem.id}`,
      icon: <WidgetsIcon />,
      title: 'List of dashboards',
      subElements: []
    },
    {
      path: `scripts_library/?departmentId=${departmentItem.id}`,
      icon: <LibraryIcon />,
      title: 'Library',
      subElements: []
    },
    {
      path: `/storage_list/?departmentId=${departmentItem.id}`,
      icon: <DataIcon />,
      title: 'List of storage',
      subElements: []
    }
  ];

  return departmentSubElement;
};

const FetchedDepartmentConstructor = ({
  departments
}: {
  departments: Department[];
}) => {
  const combinedDepartments = departments.map((departmentItem) => {
    const newDepartment: SidebarElementInterface = {
      path: '/404',
      icon: <DepartmentIcon />,
      id: departmentItem.id,
      title: departmentItem.name,
      subElements: DepartmentSubElementsConstructor({
        departmentItem: departmentItem
      })
    };

    return newDepartment;
  });
  return combinedDepartments;
};

//: {departments}: {departments: Department[];}) => SidebarElementInterface[] = ({departments}: {departments: Department[];}

export const SidebarElementsConstructor: ({
  departments
}: {
  departments: Department[];
}) => SidebarElementInterface[] = ({
  departments
}: {
  departments: Department[];
}) => {
  return [
    {
      path: '/my_profile',
      icon: <PeopleIcon />,
      title: 'My profile',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/employee',
      icon: <PeoplesIcon />,
      title: 'Employee',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/access_settings',
      icon: <SettingsIcon />,
      title: 'Access settings',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/general',
      icon: <HomeIcon />,
      title: 'General page',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/all_activities',
      icon: <ActivitiesClock />,
      title: 'Activities',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/definitions',
      icon: <LanguageIcon />,
      title: 'Definitions',
      subElements: [],
      redirectOnClick: true
    },
    {
      path: '/404',
      icon: <AgreementIcon />,
      title: 'Dashboard 1 (Agreements)',
      subElements: []
    },
    {
      path: '/404',
      icon: <ShakeHandsIcon />,
      title: 'Dashboard 2 (Transacrions)',
      subElements: []
    },
    {
      path: '/404',
      icon: <DocsIcon />,
      title: 'Document flow',
      opened: true,
      redirectOnClick: false,
      subElements: [
        {
          path: '/404',
          icon: <TaskListIcon />,
          title: 'Tasks',
          subElements: []
        },
        {
          path: '/404',
          icon: <TwoDocs />,
          title: 'Tasks',
          subElements: []
        },
        {
          path: '/404',
          icon: <TemplatesIcon />,
          title: 'Templates',
          subElements: []
        }
      ]
    },
    {
      path: '/404',
      icon: <DepartmentIcon />,
      title: 'Departments',
      opened: true,
      redirectOnClick: false,
      subElements: [
        {
          path: '/404',
          icon: <CreateIcon />,
          title: 'Create a department',
          subElements: []
        },
        ...FetchedDepartmentConstructor({ departments: departments })
      ]
    }
  ];
};
