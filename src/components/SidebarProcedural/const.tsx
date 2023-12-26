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
import { useState } from 'react';

const FetchedDepartmentConstructor = ({
  departments
}: {
  departments: Department[];
}) => {
  console.log(departments);
  const arr: any = [];
  departments.map((departmentItem) => {
    console.log('departmentItem:', departmentItem);

    const newDepartment: SidebarElementInterface = {
      path: '/404',
      icon: <DepartmentIcon />,
      id: departmentItem.id,
      title: departmentItem.name,
      subElements: []
    };
    console.log('newDepartment:', newDepartment);
    arr.push(newDepartment);
  });
  console.log('arr:', arr);
  return arr;
};

//: {departments}: {departments: Department[];}) => SidebarElementInterface[] = ({departments}: {departments: Department[];}

export const SidebarElementsConstructor = ({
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
      opened: false,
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
        }
      ]
    },
    FetchedDepartmentConstructor({ departments: departments })
  ];
};
