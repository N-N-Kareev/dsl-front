import React from 'react';
import {CrossIcon} from '@/assets/icons';
import {useAppDispatch} from "@/src/hooks/typedAsyncThunk";
import {appActions} from "@/src/store/slices/app.slice";
import {Button} from '../../UI/Button/Button';
import {useRouter} from "next/navigation";
import {sanitizePath} from "@/src/helpers/basePrefix";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";


interface GetOutModalProps {
  departmentId: string;
}

export const GetOutModal: React.FC<GetOutModalProps> = ({departmentId}) => {
  const dispatch = useAppDispatch();
  const {push} = useRouter()

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmit = async (event: React.SyntheticEvent) => {
    try {

      event.preventDefault()

      close()
      dispatch(dashboardActions.setCurrentStorage(null));

      push(sanitizePath(`/dashboards?departmentId=${departmentId}`))


    } catch (error) {
    }
  };

  return (
    <form className="w-full " onSubmit={onSubmit}>
      <div
        className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
        <div className="flex justify-between items-center mb-6">
          <div className="font-medium">Are you sure want ot get out?</div>
          <div>
            <Button onClick={close} size="sm" icon={CrossIcon}/>
          </div>
        </div>
        <div className="font-medium mt-2 mb-8">If you log out all data will not be saved</div>
        <div className="flex justify-end gap-3">
          <div>
            <Button onClick={close} color="secondary">
              Cancel
            </Button>
          </div>
          <div>
            <Button type="submit">Log out</Button>
          </div>
        </div>
      </div>
    </form>
  );
};
