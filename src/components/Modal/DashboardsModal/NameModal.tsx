import React from 'react';
import {CrossIcon} from '@/assets/icons';
import {useAppDispatch} from "@/src/hooks/typedAsyncThunk";
import {appActions} from "@/src/store/slices/app.slice";
import {Button} from '../../UI/Button/Button';
import {useRouter} from "next/navigation";
import {sanitizePath} from "@/src/helpers/basePrefix";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import {CreateGroupModal} from "@/src/components/AllModals/CreateGroupModal/CreateGroupModal";
import { Formik } from 'formik';
import {Input} from "@/src/components/UI/Input/Input";


interface NameModalProps {
  departmentId: string;
  onSuccess: (data: any) => Promise<void>;
}

export const NameModal: React.FC<NameModalProps> = ({departmentId, onSuccess}) => {
  const dispatch = useAppDispatch();

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmitForm = async (data: any) => {
    try {

      await onSuccess(data)

      close()

    } catch (error) {
    }
  };

  return (
      <Formik
        initialValues={{name: ''}}
        enableReinitialize
        onSubmit={onSubmitForm}
      >
        {({values, setFieldValue, handleSubmit}) => {
          return <form className="w-full" onSubmit={handleSubmit}>
            <div
              className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
              <div className="flex justify-between items-center mb-6">
                <div className="font-medium">Create a name</div>
                <div>
                  <Button onClick={close} size="sm" icon={CrossIcon}/>
                </div>
              </div>
              <div className="font-medium mt-2 mb-8">You have not create a name, enter it</div>
              <div className="flex flex-col gap-6 mb-6">
                <Input
                  name="name"
                  label="Name"
                  value={values.name}
                  onInput={(e) => setFieldValue('name', e.currentTarget.value)}
                  placeholder="Enter name..."
                />
              </div>
              <div className="flex justify-end gap-3">
                <div>
                  <Button onClick={close} color="secondary">
                    Cancel
                  </Button>
                </div>
                <div>
                  <Button type="submit">Save</Button>
                </div>
              </div>
            </div>
          </form>
        }}
      </Formik>
  );
};

