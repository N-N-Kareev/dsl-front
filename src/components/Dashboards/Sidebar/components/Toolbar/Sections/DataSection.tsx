import React, {useEffect} from 'react';
import { DashboardIcon } from '@/assets/icons';
import classNames from 'classnames';
import { transformArray } from '@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/helpers';
import {useAppDispatch, useAppSelector} from '@/src/hooks/typedAsyncThunk';
import {departmentsAPI} from "@/src/store/api/departmentsAPI";
import {storagesAPI} from "@/src/store/api/storagesAPI";
import {IStorage} from "@/src/models/IStorage";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import { Group } from '@/src/components/Group/Group';
import { Button } from '@/src/components/UI/Button/Button';
import {groupStorage} from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/const";
import {useSearchParams} from "next/navigation";

interface DataSectionProps {}

export const DataSection: React.FC<DataSectionProps> = () => {
  const dispatch = useAppDispatch();
  const { order } = useAppSelector((state) => state.common.toolbar);
  const searchParams = useSearchParams();
  const departmentId = searchParams.get('departmentId')

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId ?? '' },
    { skip: !departmentId }
  );

  // @ts-ignore
  const storagesWithGroups = storages?.content.filter((storage: { groupId: any; }) => storage.groupId);
  // @ts-ignore
  const storagesWithoutGroups = storages?.content.filter((storage: { groupId: any; }) => !storage.groupId);
  const groupedStorages = transformArray(storagesWithGroups ?? []);

  const isOrderGrid = order === 'grid';
  const isOrderList = order === 'list';

  // const onDragStart = (storage: Omit<IStorage, 'groupId' | 'groupName'>) => {
  const onDragStart = (storage: any) => {
    dispatch(dashboardActions.setDraggingStorage(storage));
  };
  const onDragEnd = () => {
    dispatch(dashboardActions.setDraggingStorage(null));
  };

  return (
    <div className={classNames({ 'border-b border-white': isOrderList }, 'flex flex-col gap-6 pt-6 pb-5')}>
      {isOrderGrid ? <h3 className="text-center font-semibold text-xs">Data</h3> : null}
      <div className="flex flex-col gap-1">
        {groupedStorages.map((groupStorage) => (
          <Group
            key={groupStorage.groupId}
            size={isOrderList ? 'sm' : 'md'}
            isFullWidth={isOrderGrid}
            label={groupStorage.groupName}
          >
            <div className={classNames({ 'items-center': isOrderList }, 'flex flex-col gap-1')}>
              {groupStorage.storages.map((storage) => (
                <Button
                  key={storage.id}
                  align="left"
                  fontWeight="semibold"
                  color="dark"
                  icon={DashboardIcon}
                  size="sm"
                  fitContent
                  draggable
                  onDragStart={() => onDragStart(storage)}
                  onDragEnd={onDragEnd}
                >
                  {isOrderGrid ? storage.name : undefined}
                </Button>
              ))}
            </div>
          </Group>
        ))}
        {storagesWithoutGroups?.map((storage: any) => (
          <Button
            key={storage.id}
            align="left"
            fontWeight="semibold"
            color="dark"
            icon={DashboardIcon}
            size="sm"
            fitContent
            draggable
            onDragStart={() => onDragStart(storage)}
            onDragEnd={onDragEnd}
          >
            {isOrderGrid ? <span className="whitespace-nowrap text-ellipsis overflow-hidden ">{storage.name}</span> : undefined}
          </Button>
        ))}
      </div>
    </div>
  );
};
