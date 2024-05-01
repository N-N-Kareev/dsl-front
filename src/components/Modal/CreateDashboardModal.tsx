import React from 'react';
import { CrossIcon } from '@/assets/icons';
import { Formik } from 'formik';
import {useAppDispatch} from "@/src/hooks/typedAsyncThunk";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";
import {appActions} from "@/src/store/slices/app.slice";
import {createDashboardSchema} from "@/src/components/Modal/DashboardSettingsModal/validation";
import { Button } from '../UI/Button/Button';
import { Input } from '../UI/Input/Input';
import {useRouter, useSearchParams} from "next/navigation";

interface FormValues {
  name: string;
  columns: number;
  rows: number;
}

interface CreateDashboardModalProps {
  departmentId: string;
}

export const CreateDashboardModal: React.FC<CreateDashboardModalProps> = ({ departmentId }) => {
  const dispatch = useAppDispatch();
  const {push} = useRouter()
  const searchParams = useSearchParams()
  const [create] = dashboardsAPI.useCreateDraftMutation();
  const [update] = dashboardsAPI.usePublishDraftMutation();
  const department = searchParams.get('departmentId');

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await create({
        name: values.name,
        departmentId: departmentId,
        columns: values.columns,
        rows: values.rows,
      }).unwrap();

      await update({
        draftId: res.draftId,
        name: values.name,
        description: '',
        columns: res.columns,
        rows: res.rows,
      });

      close()

      push(`/dashboards/${res.draftId}?departmentId=${department}`)

    } catch (error) {}
  };

  return (
    <div className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
      <Formik validationSchema={createDashboardSchema} initialValues={{ name: '' } as FormValues} onSubmit={onSubmit}>
        {({ values, setFieldValue, handleSubmit, errors }) => (
          <form onSubmit={handleSubmit}>
            <div className="flex justify-between items-center mb-6">
              <div className="font-medium">Description</div>
              <div>
                <Button onClick={close} size="sm" icon={CrossIcon} />
              </div>
            </div>
            <div className="flex flex-col gap-6 mb-6">
              <Input
                name="name"
                label="Name"
                value={values.name}
                onInput={(e) => setFieldValue('name', e.currentTarget.value)}
                placeholder="Enter name..."
                error={errors.name}
              />
              <Input
                name="rows"
                label="Number of rows"
                value={values.rows}
                type="number"
                onInput={(e) =>
                  setFieldValue('rows', e.currentTarget.value ? parseInt(e.currentTarget.value) : undefined)
                }
                placeholder="Enter number of rows"
                error={errors.rows}
              />
              <Input
                name="columns"
                label="Number of Columns"
                value={values.columns}
                type="number"
                onInput={(e) =>
                  setFieldValue('columns', e.currentTarget.value ? parseInt(e.currentTarget.value) : undefined)
                }
                placeholder="Enter number of Columns"
                error={errors.columns}
              />
            </div>
            <div className="flex justify-end gap-3">
              <div>
                <Button onClick={close} color="secondary">
                  Back
                </Button>
              </div>
              <div>
                <Button type="submit">Save</Button>
              </div>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
};
