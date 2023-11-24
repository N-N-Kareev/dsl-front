import { MenuOpenIcon } from '@/public/icons/MenuOpen.icon';
import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import {
  TextFieldConfCustom,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from '@/src/styles/muiEditorStyles';
import {
  Box,
  Button,
  IconButton,
  Input,
  Stack,
  TextField,
} from '@mui/material';

const ConfigurationComponentsMode = () => {
  return (
    <Box
      sx={{
        // backgroundColor: 'red',
        width: '80%',
        height: '100%',
        borderRadius: '5px',
        background: '#10161C80',
        padding: '16px 20px',
      }}
    >
      <Stack flexDirection={'column'}>
        <Stack
          sx={{
            position: 'absolute',
            float: 'left',
            height: '30px',
            // backgroundColor: 'red',
            '&:hover': {
              cursor: 'pointer',
            },
          }}
        >
          <MenuOpenIcon />
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            height: '30px',
            marginBottom: '15px',
          }}
        >
          <TypographyMontserrat600 fontSize={'12px'}>
            {'Widgets'}
          </TypographyMontserrat600>
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{ height: '44px', width: '100%', marginBottom: '24px' }}
        >
          <Button
            sx={{
              height: '100%',
              width: '100%',
              backgroundColor: '#FFFFFF1A',
              borderRadius: '6px',
              alignItems: 'center',
              padding: '0 18px',
              justifyContent: 'space-between',
              '&:hover': { cursor: 'pointer' },
            }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', textTransform: 'capitalize' }}
            >
              {'Components'}
            </TypographyMontserrat500>
            <Box sx={{ display: 'flex' }}>
              <OptionsOpenIcon />
            </Box>
          </Button>
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            marginBottom: '14px',
          }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            Widget name
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder="Enter widget name"
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant="outlined"
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            marginBottom: '14px',
          }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            Group
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder="Enter group"
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant="outlined"
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            marginBottom: '14px',
          }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            ID
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder="Enter ID"
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant="outlined"
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            marginBottom: '14px',
          }}
        >
          {' '}
          <TypographyMontserrat500 fontSize={'14px'}>
            {'Main description'}
          </TypographyMontserrat500>
          <Box
            sx={{
              width: 'calc(100% - 28px)',
              borderRadius: '6px',
              padding: '14px',
              backgroundColor: '#FFFFFF26',
              marginBottom: '14px',
            }}
          >
            <Stack flexDirection={'column'} sx={{ gap: '14px' }}>
              <Stack flexDirection={'column'} sx={{ gap: '6px' }}>
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'SVG'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder="Enter SVG"
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant="outlined"
                  inputProps={{ style: { height: '34px', padding: '0 14px' } }}
                />
              </Stack>
              <Stack flexDirection={'column'} sx={{ gap: '6px' }}>
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Header'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder="Enter header"
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant="outlined"
                  inputProps={{ style: { height: '34px', padding: '0 14px' } }}
                />
              </Stack>
              <Stack flexDirection={'column'} sx={{ gap: '6px' }}>
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Picture'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder="Enter picture"
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant="outlined"
                  inputProps={{ style: { height: '34px', padding: '0 14px' } }}
                />
              </Stack>
              <Stack flexDirection={'column'} sx={{ gap: '6px' }}>
                <TypographyMontserrat500 fontSize={'14px'}>
                  {'Description'}
                </TypographyMontserrat500>
                <TextFieldConfCustom
                  placeholder="Enter description"
                  InputLabelProps={{ shrink: false, style: { height: '34px' } }}
                  variant="outlined"
                  inputProps={{ style: { height: '34px', padding: '0 14px' } }}
                />
              </Stack>
            </Stack>
          </Box>
          <Stack flexDirection={'column'} sx={{ gap: '6px' }}>
            <TypographyMontserrat500 fontSize={'14px'}>
              {'CSS UI widgets'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder="Enter CSS UI widgets"
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant="outlined"
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ConfigurationComponentsMode;
