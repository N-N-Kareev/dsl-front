import React from "react";
import { CrossIcon } from "@/assets/icons";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import { updateDashboardScaleConfigurationSchema } from "@/src/components/Dashboards/DashboardGridConfigurationModal/validation";
import { appActions } from "@/src/store/slices/app.slice";
import { Input } from "@/src/components/UI/Input/Input";
import { Button } from "@/src/components/UI/Button/Button";
import { SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import PublicOrAutorizationForDashboard from "../../PublicOrAutorization/PublicOrAutorizationForDashboard";

interface FormValues {
  rows: number;
  columns: number;
  modalHeight?: number;
  modalWidth?: number;
}

interface DashboardGridConfigurationModalProps {
  initialValues?: FormValues;
  publicOrAutorization: boolean;
  onSubmit?: (values: FormValues) => void;
  setDashboardWidth: React.Dispatch<React.SetStateAction<number>>;
  setDashboardHeight: React.Dispatch<React.SetStateAction<number>>;
  setPublicOrAutorization: React.Dispatch<React.SetStateAction<boolean>>;
}

export const DashboardGridConfigurationModal: React.FC<
  DashboardGridConfigurationModalProps
> = ({
  onSubmit,
  setDashboardWidth,
  setDashboardHeight,
  publicOrAutorization,
  setPublicOrAutorization,
  initialValues = {} as FormValues,
}) => {
  const dispatch = useDispatch();
  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmitForm = (values: FormValues) => {
    if (onSubmit) {
      onSubmit(values);
    }
    dispatch(appActions.clearModalContent());
  };

  return (
    <div className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmitForm}
        validationSchema={updateDashboardScaleConfigurationSchema}
      >
        {({ values, setFieldValue, handleSubmit, errors, isValid }) => (
          <form onSubmit={handleSubmit}>
            <div className="flex justify-between items-center mb-6">
              <div className="font-medium">Configuration grid</div>
              <div>
                <SimpleMUIButton isicon verysmall onClick={close}>
                  <CrossIcon color="white" />
                </SimpleMUIButton>
              </div>
            </div>
            <div className="flex flex-col gap-6 mb-6">
              <PublicOrAutorizationForDashboard
                publicOrAutorizationProp={publicOrAutorization}
                setPublicOrAutorizationProp={setPublicOrAutorization}
              />
              <Input
                name="rows"
                label="Number of rows"
                value={values.rows}
                onInput={(e) => setFieldValue("rows", e.currentTarget.value)}
                placeholder="Enter number of rows"
                type="number"
                error={errors.rows}
              />
              <Input
                name="columns"
                label="Number of Columns"
                value={values.columns}
                onInput={(e) => setFieldValue("columns", e.currentTarget.value)}
                placeholder="Enter number of Columns"
                type="number"
                error={errors.columns}
              />
            </div>
            <div className="flex justify-between items-center mb-3">
              <div className="font-medium">Size in modal window</div>
            </div>
            <div className="flex flex-col gap-6 mb-6">
              <Input
                name="height"
                label="Height"
                value={values.modalHeight}
                onChange={(e) => {
                  const val = e.target.value;
                  setDashboardHeight(Number(val));
                  setFieldValue("modalHeight", val);
                }}
                placeholder="Enter height"
                type="text"
                error={errors.modalHeight}
              />

              <Input
                name="width"
                label="Width"
                value={values.modalWidth}
                onChange={(e) => {
                  const val = e.target.value;
                  setDashboardWidth(Number(val));
                  setFieldValue("modalWidth", val);
                }}
                placeholder="Enter width"
                type="text"
                error={errors.modalWidth}
              />
            </div>
            <div className="flex justify-end gap-1">
              <div>
                <Button disabled={!isValid} type="submit">
                  Save
                </Button>
              </div>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
};
