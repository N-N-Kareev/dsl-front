'use client';

import { Typography } from '@mui/material';
import { Box, Stack } from '@mui/system';
import WidgetEditorOptions from './WidgetEditorOptions/WidgetEditorOptions';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CopyIcon from '@/public/icons/scriptEditor/Copy.icon';
import {
  SimpleMUIButton,
  BackMUIButton,
  MediumMUIButton
} from '@/src/styles/muiButtonStyles';
import { useRouter } from 'next/navigation';
import { Props } from './interfaces';
import { store } from '@/src/store/store';
import { updateWidgetTemplate } from '@/src/store/actions/updateWidgetTemplate';
import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';

const WidgetEditorSubHeader = ({
  pageName,
  displaysOption,
  setDisplaysOption,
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
  widgetTemplateDraft
}: Props) => {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Stack sx={{ flexDirection: 'row' }}>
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
          description={description}
          setDescription={setDescription}
          marginRight={'16px'}
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
        />
      </Stack>
      <Stack
        flexDirection={'row'}
        gap={'14px'}
      >
        <SimpleMUIButton isicon>
          <CopyIcon />
        </SimpleMUIButton>

        <BackMUIButton onClick={() => router.back()}>
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <MediumMUIButton
          // onClick={() => {
          //   store.dispatch(
          //     updateWidgetTemplate(
          //       widgetTemplateId,
          //       name,
          //       description,
          //       svg,
          //       html,
          //       js,
          //       cssContent,
          //       cssClass,
          //       data
          //     )
          //   );
          // }}
          onClick={() => {
            store.dispatch(
              updateWidgetTemplateDraft(
                widgetTemplateDraft.draftId,
                name,
                description
              )
            );
          }}
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Save
          </TypographyMontserrat500>
        </MediumMUIButton>
      </Stack>
    </Box>
  );
};

export default WidgetEditorSubHeader;
