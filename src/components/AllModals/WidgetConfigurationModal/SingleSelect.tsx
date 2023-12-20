import { Stack } from '@mui/material';
import { SingleFilterSelect } from './ fakeData';
import {
  OptionsMenuItem,
  SingleElementRounded
} from '@/src/styles/muiEditorStyles';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { ChartLineIcon } from '@/public/icons/ChartLine.icon';

const SingleSelect = ({
  singleSelect,
  opened,
  singleSelectKey,
  handleSingleSelectOpen,
  handleSingleSelectNull,
  openedSelect
}: {
  singleSelect: SingleFilterSelect;
  opened: boolean;
  singleSelectKey: number;
  handleSingleSelectOpen: ({
    singleSelectKey
  }: {
    singleSelectKey: number;
  }) => void;
  handleSingleSelectNull: () => void;
  openedSelect: number | null;
}) => {
  return (
    <Stack>
      <OptionsMenuItem
        onClick={() => {
          {
            openedSelect !== singleSelectKey
              ? handleSingleSelectOpen({ singleSelectKey: singleSelectKey })
              : handleSingleSelectNull();
          }
        }}
        sx={{
          cursor: 'pointer',
          height: '44px',
          alignItems: 'center',
          gap: '12px',
          paddingLeft: '30px'
        }}
      >
        <ChartLineIcon />
        <TypographyMontserrat600
          sx={{ marginRight: '4px' }}
          fontSize={'14px'}
        >
          {singleSelect.name}
        </TypographyMontserrat600>
        <Stack sx={{ transform: opened ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
          <OptionsOpenIcon />
        </Stack>
      </OptionsMenuItem>
      {opened && (
        <Stack
          sx={{ padding: '30px' }}
          flexWrap={'wrap'}
          flexDirection={'row'}
          justifyContent={'center'}
          gap={'10px'}
        >
          {singleSelect.containing.map((singleElement, singleElementKey) => (
            <SingleElementRounded key={singleElementKey}>
              <TypographyMontserrat500
                fontSize={'14px'}
                textTransform={'none'}
              >
                {singleElement}
              </TypographyMontserrat500>
            </SingleElementRounded>
          ))}
        </Stack>
      )}
    </Stack>
  );
};

export default SingleSelect;
