'use client';

import { Stack, Typography } from '@mui/material';
import { Box } from '@mui/system';
import ScriptEditorOptions from './Buttons/ScriptEditorOptions/ScriptEditorOptions';
import ScriptEditorCollaboration from './Buttons/ScriptEditorCollaboration/ScriptEditorCollaboration';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  BackMUIButton,
  MediumMUIButton,
  SimpleMUIButton
} from '@/src/styles/muiButtonStyles';
import CopyIcon from '@/public/icons/scriptEditor/Copy.icon';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { updateScriptDraft } from '@/src/requests/updateScriptDraft';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { ScriptEditorSubHeaderProps } from './interfaces';

const ScriptEditorSubHeader = ({
  pageName,
  content,
  editMode = false,
  fetchData,
  currentDraft
}: ScriptEditorSubHeaderProps) => {
  const router = useRouter();

  const [name, setName] = useState<string>('');

  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const scriptOne = useSelector((state: State) => state.scriptOne);
  useEffect(() => {
    if (scriptOne.name && !editMode) {
      setName(scriptOne.name);
    }
  }, [scriptOne]);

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
        <ScriptEditorOptions
          name={name}
          setName={setName}
          marginRight={'16px'}
        />
        <ScriptEditorCollaboration />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px'
          }}
        ></Box>
      </Stack>
      <Stack
        flexDirection={'row'}
        gap={'14px'}
      >
        <SimpleMUIButton isicon>
          <CopyIcon />
        </SimpleMUIButton>

        <BackMUIButton
          onClick={() => {
            router.back();
          }}
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <MediumMUIButton
          onClick={async () => {
            if (!name) {
              store.dispatch(
                openSnackBarAction(
                  SnackType.warning,
                  'Enter a script name!',
                  true
                )
              );
            } else {
              console.log(name, content, scriptDraft.draftId, currentDraft);
              const id = await updateScriptDraft(
                name,
                content,
                scriptDraft.draftId,
                currentDraft
              );
              if (id?.sourceId) {
                store.dispatch(getScriptOne(id.sourceId));
              }
            }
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

export default ScriptEditorSubHeader;
