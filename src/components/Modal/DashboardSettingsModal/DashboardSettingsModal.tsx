import React, {useEffect, useState} from 'react';
import {CrossIcon} from '@/assets/icons';
import {useDispatch, useSelector} from 'react-redux';
import {Formik} from 'formik';
import {IDashboard} from '@/src/models/IDashboard';
import {appActions} from '@/src/store/slices/app.slice';
import {Button} from '../../UI/Button/Button';
import {Input} from "@/src/components/UI/Input/Input";
import {Textarea} from "@/src/components/UI/Textarea/Textarea";
import {Select} from '../../UI/Select/Select';
import {store} from "@/src/store/store";
import {getGroupsAction} from "@/src/store/actions/getGroupsAction";
import {State} from "@/src/store/initialState";
import {CreateGroupModal} from "@/src/components/AllModals/CreateGroupModal/CreateGroupModal";
import backgroundImage from "@/public/images/dashedBorder.png";
import {UploadPhotoIcon} from "@/public/icons/UploadPhoto.icon";
import {Stack} from "@mui/material";
import {useDropzone} from "react-dropzone";

interface FormValues {
  name: string;
  description: string;
  group: any | null;
  file: any;
}

interface DashboardSettingsModalProps {
  initialValues?: IDashboard;
  departmentId?: string | undefined
  onSubmit?: (values: FormValues) => void;
}

export const DashboardSettingsModal: React.FC<DashboardSettingsModalProps> = ({initialValues, departmentId, onSubmit}) => {
  const dispatch = useDispatch();
  const [file, setFile] = useState<File | null>(null)
  const groups = useSelector((state: State) => state.groups);
  const [openCreateGroup, setOpenCreateGroup] = useState<boolean>(false);

  const {getRootProps, getInputProps} = useDropzone({
    maxFiles: 1, multiple: false,
    onDrop: acceptedFiles1 => {
      setFile(acceptedFiles1[0])
    },
    useFsAccessApi: false,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpeg'],
    },
    maxSize: 10485760
  });


  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, 'DASHBOARD'));
    }
  }, [departmentId])

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const handleCloseCreateGroupModal = () => {
    if (departmentId) {
      setOpenCreateGroup(false);
    }
  };

  const hasValuesChanged = (values: FormValues, initialValues: FormValues) => {
    return initialValues.name !== values.name || initialValues.description !== values.description;
  };

  const onSubmitForm = (values: FormValues) => {
    if (onSubmit) {
      onSubmit({...values, file});
    }
    close();
  };

  return (
    <div
      className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full">
      <Formik
        initialValues={
          {
            name: initialValues?.name ?? '',
            description: initialValues?.description ?? '',
            group: null,
          } as FormValues
        }
        onSubmit={onSubmitForm}
      >
        {({values, setFieldValue, handleSubmit}) => {

          return (
            <form onSubmit={handleSubmit}>
              <div className="flex justify-between items-center mb-6">
                <div className="font-medium">Description</div>
                <div>
                  <Button onClick={close} size="sm" icon={CrossIcon}/>
                </div>
              </div>
              <div {...getRootProps()} className="flex flex-col items-center gap-y-[12px] w-full">
                <input {...getInputProps()} type="file" className="hidden"/>
                <div className="text-[14px] text-white">
                  {file ? "File uploaded" : "Upload one file"}
                </div>
                {file ? <Stack
                  flexDirection={'row'}
                  alignSelf="center"
                  component="button"
                  type="button"
                  sx={{
                    width: '117px',
                    height: '117px', mx: 'auto',
                    mb: 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundImage: `url(${URL.createObjectURL(file)})`
                  }}
                >
                </Stack> : <Stack
                  flexDirection={'row'}
                  alignSelf="center"
                  component="button"
                  type="button"
                  sx={{
                    width: '117px',
                    height: '117px', mx: 'auto',
                    mb: 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `url(${backgroundImage.src})`
                  }}
                >
                  <UploadPhotoIcon />
                </Stack>}
              </div>
              <div className="flex flex-col gap-6 mb-6">
                <Input
                  name="name"
                  label="Name"
                  value={values.name}
                  onInput={(e) => setFieldValue('name', e.currentTarget.value)}
                  placeholder="Enter name..."
                />
                <Textarea
                  name="description"
                  value={values.description}
                  onInput={(e) => setFieldValue('description', e.currentTarget.value)}
                  placeholder="Enter description..."
                />
                <Select
                  label="Group"
                  size="sm"
                  placeholder="Choose group..."
                  options={ groups.content?.map(el => {
                    return {
                      label: el.name,
                      value: el.id
                    }
                  }) ?? []}
                  onChange={(option) => {
                    setFieldValue('group', {id: option.value, name: option.label});
                  }}
                  activeOption={values.group ?? undefined}
                  extendable={{
                    label: 'Create new group',
                    // @ts-ignore
                    onClick: (e: any) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setOpenCreateGroup(true)
                    },
                  }}
                ></Select>
              </div>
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
                      } as FormValues)
                    }
                    type="submit"
                  >
                    Save
                  </Button>
                </div>
              </div>
            </form>
          )
        }}
      </Formik>
      <CreateGroupModal
        open={openCreateGroup}
        handleClose={handleCloseCreateGroupModal}
        groupType={'DASHBOARD'}
      />
    </div>
  );
};
