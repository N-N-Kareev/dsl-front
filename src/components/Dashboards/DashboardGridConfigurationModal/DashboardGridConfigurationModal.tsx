import React, { useState } from "react";
import { CrossIcon } from "@/assets/icons";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import { updateDashboardScaleConfigurationSchema } from "@/src/components/Dashboards/DashboardGridConfigurationModal/validation";
import { appActions } from "@/src/store/slices/app.slice";
import { Input } from "@/src/components/UI/Input/Input";
import { Button } from "@/src/components/UI/Button/Button";
import PublicOrAutorization from "../../PublicOrAutorization/PublicOrAutorization";
import { SimpleMUIButton } from "@/src/styles/muiButtonStyles";

interface FormValues {
  rows: number;
  columns: number;
  modalHeight?: number;
  modalWidth?: number;
}

interface DashboardGridConfigurationModalProps {
  initialValues?: FormValues;
  onSubmit?: (values: FormValues) => void;
  dashboardWidth: number;
  dashboardHeight: number;
  setDashboardWidth: React.Dispatch<React.SetStateAction<number>>;
  setDashboardHeight: React.Dispatch<React.SetStateAction<number>>;
}

export const DashboardGridConfigurationModal: React.FC<
  DashboardGridConfigurationModalProps
> = ({
  initialValues = {} as FormValues,
  onSubmit,
  dashboardWidth,
  dashboardHeight,
  setDashboardWidth,
  setDashboardHeight,
}) => {
  const dispatch = useDispatch();
  const close = () => {
    console.log("close");

    dispatch(appActions.clearModalContent());
  };

  const onSubmitForm = (values: FormValues) => {
    if (onSubmit) {
      onSubmit(values);
    }
    dispatch(appActions.clearModalContent());
  };

  const [publicOrAutorization, setPublicOrAutorization] =
    useState<boolean>(true);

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
              <PublicOrAutorization
                isColumn={false}
                title="Dashboard"
                publicOrAutorization={publicOrAutorization}
                setPublicOrAutorization={setPublicOrAutorization}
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
                  setDashboardHeight(Number(val)); // <-- твой стейт
                  setFieldValue("modalHeight", val); // <-- передаём в Formik чтобы оно ушло в submit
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
                  setDashboardWidth(Number(val)); // <-- твой стейт
                  setFieldValue("modalWidth", val); // <-- Formik принимает итог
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
