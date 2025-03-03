import React from "react";
import { CrossIcon } from "@/assets/icons";
import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { Button } from "../../UI/Button/Button";
import { Formik } from "formik";
import { Input } from "@/src/components/UI/Input/Input";
import { IconButton } from "@mui/material";

interface NameModalProps {
  onSuccess: (data: any) => Promise<void>;
}

export const NameModal: React.FC<NameModalProps> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const onSubmitForm = async (data: any) => {
    try {
      await onSuccess(data);

      close();
    } catch (error) {}
  };

  return (
    <Formik
      initialValues={{ name: "" }}
      enableReinitialize
      onSubmit={onSubmitForm}
    >
      {({ values, setFieldValue, handleSubmit }) => {
        return (
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
              <div className="flex justify-between items-center mb-6">
                <div className="font-medium">Create a name</div>
                <div>
                  {/* <Button onClick={close} size="sm" sx={{}}>
                    <CrossIcon color="white" />
                  </Button> */}
                  <IconButton
                    onClick={close}
                    sx={{
                      width: "24px",
                      height: "24px",
                      background: "rgba(61, 58, 184, 1)",
                      padding: "2px",
                      borderRadius: "3px",
                    }}
                  >
                    <CrossIcon color="white" />
                  </IconButton>
                </div>
              </div>
              <div className="font-medium mt-2 mb-8">
                You have not create a name, enter it
              </div>
              <div className="flex flex-col gap-6 mb-6">
                <Input
                  name="name"
                  label="Name"
                  value={values.name}
                  onInput={(e) => setFieldValue("name", e.currentTarget.value)}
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
        );
      }}
    </Formik>
  );
};
