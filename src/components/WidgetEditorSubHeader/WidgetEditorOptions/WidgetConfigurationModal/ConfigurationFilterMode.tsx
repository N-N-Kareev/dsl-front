import { Box, Icon, Stack } from '@mui/material';
import { filtersSelect } from './ fakeData';
import Image from 'next/image';
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from '@/src/styles/muiEditorStyles';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import SingleSelect from './SingleSelect';
import { useState } from 'react';

const ConfigurationFilterMode = () => {
  const [openedSelect, setOpenedSelect] = useState<number | null>(null);

  const handleSingleSelectOpen = ({
    singleSelectKey,
  }: {
    singleSelectKey: number;
  }) => {
    setOpenedSelect(singleSelectKey);
  };

  const handleSingleSelectNull = () => {
    setOpenedSelect(null);
  };

  return (
    <Box
      sx={{
        // backgroundColor: 'red',
        width: '80%',
        height: '100%',
        borderRadius: '5px',
        background: '#10161C80',
        padding: '16px 0',
      }}
    >
      <Stack
        flexDirection={'column'}
        sx={{ minHeight: '300px', maxHeight: '700px', overflowY: 'scroll' }}
      >
        {filtersSelect.map((singleSelect, singleSelectKey) => (
          <SingleSelect
            key={singleSelectKey}
            singleSelect={singleSelect}
            opened={openedSelect === singleSelectKey ? true : false}
            singleSelectKey={singleSelectKey}
            handleSingleSelectOpen={handleSingleSelectOpen}
            handleSingleSelectNull={handleSingleSelectNull}
            openedSelect={openedSelect}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default ConfigurationFilterMode;
