import React from 'react';
import Link from 'next/link';
import { DetailedDropdown } from '@/app/dashboards/[id]/components/Header/components/DetailedDropdown/DetailedDropdown';
import {useParams, useSearchParams} from 'next/navigation';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import {useAppDispatch, useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import { Button } from '@/src/components/UI/Button/Button';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams()
  const { currentStorage } = useAppSelector((state) => state.dashboard);
  const params = useParams<{ id: string }>();
  const { data, ...other } = dashboardsAPI.useGetDashboardByIdQuery(params?.id as string);
  const department = searchParams.get('departmentId');

  const onDashboardSaveClick = () => {

  };

  const onWidgetDataSaveClick = () => {
    dispatch(dashboardActions.setCurrentStorage(null));
  };

  const onBackClick = () => {
    dispatch(dashboardActions.setCurrentStorage(null));
  };

  return (
    <div className="flex justify-between items-center w-full p-10">
      <div className="flex gap-10 items-center">
        <h1 className="font-medium text-3xl w-52">
          {data ? data.name : <Skeleton width={200} height={40} baseColor="#161C23" highlightColor="#2e3033" />}
        </h1>
        <div>
          <DetailedDropdown />
        </div>
      </div>
      <div className="flex gap-3">
        <Link href={`/dashboards?departmentId=${department}`} onClick={onBackClick}>
          <Button color="secondary">Back</Button>
        </Link>
        <Button onClick={currentStorage ? onWidgetDataSaveClick : onDashboardSaveClick}>Save</Button>
      </div>
    </div>
  );
};
