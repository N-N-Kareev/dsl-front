'use client';

import {Typography} from '@mui/material';
import {Box, Stack} from '@mui/system';
import WidgetEditorOptions from './WidgetEditorOptions/WidgetEditorOptions';
import {TypographyMontserrat500} from '@/src/styles/muiStyledGlobal';
import CopyIcon from '@/public/icons/scriptEditor/Copy.icon';
import {
  SimpleMUIButton,
  BackMUIButton,
  MediumMUIButton
} from '@/src/styles/muiButtonStyles';
import {useRouter, useSearchParams} from 'next/navigation';
import {Props} from './interfaces';
import {store} from '@/src/store/store';
import {updateWidgetTemplateDraft} from '@/src/store/actions/updateWidgetTemplateDraft';
import {uploadWidgetTemplateFileRequest} from '@/src/requests/uploadWidgetTemplateFileRequest';
import {sanitizePath} from '@/src/helpers/basePrefix';
import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {State} from '@/src/store/initialState';
import {openSnackBarAction} from '@/src/store/actions/openSnackBar';
import {SnackType} from '@/src/store/counter/snackBarSlice';
import {appActions} from "@/src/store/slices/app.slice";
import {RemoveModal} from "@/src/components/Modal/DashboardsModal/RemoveModal";
import {useAppDispatch} from "@/src/hooks/typedAsyncThunk";
import {deleteWidgetTemplateRequest} from "@/src/requests/deleteWidgetTemplateRequest";
import {getRoles} from "@/src/store/actions/getRoles";
import {getWidgetsRequest} from "@/src/requests/getWidgetsRequest";
import {useFormContext} from "react-hook-form";
import {addWidgetMapping} from "@/src/requests/Components/addWidgetMapping";
import {saveWidgetTemplate} from "@/src/requests/Components/saveWidgetTemplate";

const WidgetEditorSubHeader = ({
                                 pageName,
                                 displaysOption,
                                 setDisplaysOption,
                                 openMappingEditor,
                                 name,
                                 setName,
                                 description,
                                 setDescription,
                                 cssClass,
                                 setCssClass,
                                 data,
                                 setData,
                                 svg,
                                 setSvg,
                                 html,
                                 js,
                                 cssContent,
                                 widgetTemplateId,
                                 widgetTemplateDraft,
                                 widgetTemplateFiles,
                                 departmentId,
                                 openInfoModal,
                                 setOpenInfoModal,
                                 isNew
                               }: Props) => {
  const [groupId, setGroupId] = useState<string>('');
  const [groupName, setGroupName] = useState<string>('');
  const [checkName, setCheckName] = useState<boolean>(false);
  const searchParams = useSearchParams()
  const department = searchParams.get('departmentId');
  const {push} = useRouter()
  const dispatch = useAppDispatch();

  const {
    getValues
  } = useFormContext()

  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (groups.content?.length && !widgetTemplateDraft.groupId) {
      setGroupId(groups.content[0].id);
      setGroupName(groups.content[0].name);
    }
    if (groups.content?.length && widgetTemplateDraft.groupId) {
      setGroupId(widgetTemplateDraft.groupId);
      const foundGroup = groups.content.find(
        (group) => group.id === widgetTemplateDraft.groupId
      );
      if (foundGroup) {
        setGroupName(foundGroup.name);
      }
    }
  }, [groups, widgetTemplateDraft]);

  const router = useRouter();

  const onDelete = async () => {

    if (department) {
      dispatch(
        appActions.setModalContent(
          <RemoveModal onSuccess={async () => {

            await deleteWidgetTemplateRequest(widgetTemplateId)
            push(sanitizePath(`/widgets?departmentId=${department}`))

          }}
          />
        )
      )
    }
  }


  const handleSave = async () => {

    if (!name) {
      setCheckName(true);
      store.dispatch(
        openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
      );
    } else {
      widgetTemplateFiles.content.map(async (file) => {
        if (file.contentType === 'text/html') {
          await uploadWidgetTemplateFileRequest(
            html,
            widgetTemplateDraft.draftId,
            file.contentType,
            file.name,
            file.path,
            widgetTemplateDraft.sourceId
          );
        }

        if (file.contentType === 'text/javascript') {
          await uploadWidgetTemplateFileRequest(
            js,
            widgetTemplateDraft.draftId,
            file.contentType,
            file.name,
            file.path,
            widgetTemplateDraft.sourceId
          );
        }

        if (file.contentType === 'text/css') {
          await uploadWidgetTemplateFileRequest(
            cssContent,
            widgetTemplateDraft.draftId,
            file.contentType,
            file.name,
            file.path,
            widgetTemplateDraft.sourceId
          );
        }
      });

      const items = getValues('items')

      if (items?.length) {
        for (const item of items) {
          await addWidgetMapping(
            widgetTemplateDraft.draftId,
            {
              name: item.name,
              multiple: item.multiple
            }
          )
        }
      }

      store.dispatch(
        updateWidgetTemplateDraft(
          widgetTemplateDraft.draftId,
          name,
          description,
          departmentId,
          groupId
        )
      );
      setOpenInfoModal(false);
      if (!widgetTemplateId) {
        router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
      }
    }
  };
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Stack sx={{flexDirection: 'row'}}>
        <Typography
          sx={{
            fontFamily: 'Montserrat',
            fontSize: '32px',
            fontWeight: '500',
            color: '#FFFFFF',
            marginRight: '42px'
          }}
        >
          {pageName}
        </Typography>
        <WidgetEditorOptions
          name={name}
          setName={setName}
          checkName={checkName}
          setCheckName={setCheckName}
          groupId={groupId}
          setGroupId={setGroupId}
          groups={groups}
          groupName={groupName}
          setGroupName={setGroupName}
          description={description}
          setDescription={setDescription}
          marginRight={'16px'}
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
          openInfoModal={openInfoModal}
          setOpenInfoModal={setOpenInfoModal}
          isNew={isNew}
          onDelete={onDelete}
          openMappingEditor={openMappingEditor}
          handleSave={handleSave}
        />
      </Stack>
      <Stack
        flexDirection={'row'}
        gap={'14px'}
      >
        <SimpleMUIButton isicon>
          <CopyIcon/>
        </SimpleMUIButton>

        <BackMUIButton
          onClick={() =>
            router.push(sanitizePath(`/widgets?departmentId=${departmentId}`))
          }
        >
          <TypographyMontserrat500 sx={{color: 'white', fontSize: '16px'}}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <MediumMUIButton onClick={handleSave}>
          <TypographyMontserrat500 sx={{color: 'white', fontSize: '16px'}}>
            Save
          </TypographyMontserrat500>
        </MediumMUIButton>
      </Stack>
    </Box>
  );
};

export default WidgetEditorSubHeader;
