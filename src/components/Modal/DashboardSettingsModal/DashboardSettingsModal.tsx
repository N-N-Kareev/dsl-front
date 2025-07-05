import React, { useEffect, useState } from "react";
import { CrossIcon } from "@/assets/icons";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import { appActions } from "@/src/store/slices/app.slice";
import { Button } from "../../UI/Button/Button";
import { Input } from "@/src/components/UI/Input/Input";
import { Textarea } from "@/src/components/UI/Textarea/Textarea";
import { Select } from "../../UI/Select/Select";
import { store } from "@/src/store/store";
import { getGroupsAction } from "@/src/store/actions/getGroupsAction";
import { State } from "@/src/store/initialState";
import { CreateGroupModal } from "@/src/components/AllModals/CreateGroupModal/CreateGroupModal";
import FileUI from "@/src/components/UI/File/FileUI";
import { onImageEdit } from "@/src/helpers/file";
import { IconButton } from "@mui/material";
import PublicOrAutorization from "../../PublicOrAutorization/PublicOrAutorization";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

interface FormValues {
  name: string;
  description: string;
  group: any | null;
  file: any;
  publicAccess: boolean | undefined;
}

interface DashboardSettingsModalProps {
  initialValues?: any;
  departmentId?: string | undefined;
  onSubmit?: (values: FormValues) => void;
}

export const DashboardSettingsModal: React.FC<DashboardSettingsModalProps> = ({
  initialValues,
  departmentId,
  onSubmit,
}) => {
  const dispatch = useDispatch();
  const [file, setFile] = useState<File | null>(null);
  const { publicAccess } = useAppSelector((state) => state.dashboard);
  const [defaulthValues, setInitialValues] = useState<Omit<FormValues, "file">>(
    {
      name: "",
      description: "",
      group: null,
      publicAccess: undefined,
    },
  );

  const groups = useSelector((state: State) => state.groups);
  const [openCreateGroup, setOpenCreateGroup] = useState<boolean>(false);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, "DASHBOARD"));
    }
  }, [departmentId]);

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const handleCloseCreateGroupModal = () => {
    if (departmentId) {
      setOpenCreateGroup(false);
    }
  };

  const [publicOrAutorization, setPublicOrAutorization] = useState<
    boolean | undefined
  >(publicAccess);

  const hasValuesChanged = (values: FormValues, initialValues: FormValues) => {
    return (
      initialValues.name !== values.name ||
      initialValues.description !== values.description ||
      initialValues.publicAccess !== publicOrAutorization
    );
  };

  const onSubmitForm = (values: FormValues) => {
    if (onSubmit) {
      onSubmit({ ...values, file });
    }
    close();
  };

  useEffect(() => {
    if (initialValues) {
      setInitialValues({
        name: initialValues.name,
        group: "",
        description: initialValues.description ?? "",
        publicAccess: initialValues.publicAccess,
      });

      if (initialValues.logoUrl) {
        onImageEdit(initialValues.logoUrl).then((res) => {
          setFile(res);
        });
      }
      store.dispatch(
        dashboardActions.setPublicAccess(initialValues.publicAccess),
      );

      setPublicOrAutorization(initialValues.publicAccess);
    }
  }, [initialValues, groups]);

  useEffect(() => {
    console.log("use effect");

    store.dispatch(dashboardActions.setPublicAccess(publicOrAutorization));
  }, [publicOrAutorization]);

  useEffect(() => {
    if (initialValues?.groupId && groups.content?.length) {
      const group = initialValues.groupId
        ? groups.content.find((el) => el.id === initialValues.groupId)
        : "";

      setInitialValues((prev) => {
        return {
          ...prev,
          group,
        };
      });
    }
  }, [initialValues, groups]);

  return (
    <div className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
      <Formik
        initialValues={defaulthValues as FormValues}
        enableReinitialize
        onSubmit={onSubmitForm}
      >
        {({ values, setFieldValue, handleSubmit }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="flex justify-between items-center mb-6">
                <div className="font-medium">Description</div>
                <div>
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
              <FileUI file={file} setFile={setFile} />
              <div className="flex flex-col gap-6 mb-6">
                <Input
                  name="name"
                  label="Name"
                  value={values.name}
                  onInput={(e) => setFieldValue("name", e.currentTarget.value)}
                  placeholder="Enter name..."
                />
                <Textarea
                  name="description"
                  value={values.description}
                  onInput={(e) =>
                    setFieldValue("description", e.currentTarget.value)
                  }
                  placeholder="Enter description..."
                />
                <Select
                  label="Group"
                  size="sm"
                  placeholder="Choose group..."
                  options={
                    groups.content?.map((el) => {
                      return {
                        label: el.name,
                        value: el.id,
                      };
                    }) ?? []
                  }
                  onChange={(option) => {
                    setFieldValue("group", {
                      id: option.value,
                      name: option.label,
                    });
                  }}
                  activeOption={values.group ?? undefined}
                  extendable={{
                    label: "Create new group",
                    // @ts-ignore
                    onClick: (e: any) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenCreateGroup(true);
                    },
                  }}
                ></Select>
              </div>
              <PublicOrAutorization
                isColumn={true}
                title="Dashboard"
                publicOrAutorization={publicOrAutorization}
                setPublicOrAutorization={setPublicOrAutorization}
              />
              <div className="flex justify-end gap-3">
                <div>
                  <Button onClick={close} color="secondary">
                    Back
                  </Button>
                </div>
                <div>
                  <Button
                    disabled={
                      !hasValuesChanged(values, {
                        name: initialValues?.name,
                        description: initialValues?.description,
                        group: null,
                        publicAccess: initialValues?.publicAccess,
                      } as FormValues)
                    }
                    type="submit"
                  >
                    Save
                  </Button>
                </div>
              </div>
            </form>
          );
        }}
      </Formik>
      <CreateGroupModal
        open={openCreateGroup}
        handleClose={handleCloseCreateGroupModal}
        groupType={"DASHBOARD"}
      />
    </div>
  );
};
