import { CrossIcon } from '@/public/icons/Cross.icon';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

interface EnvStackLayoutProps {
  id: number;
  removeField: (id: number) => void;
}

const EnvStackLayout = ({ id, removeField }: EnvStackLayoutProps) => {
  return (
    <Stack
      flexDirection={'row'}
      sx={{ alignItems: 'center', justifyContent: 'space-between' }}
    >
      <Stack
        flexDirection={'row'}
        gap={'10px'}
        sx={{
          height: '44px',
          alignItems: 'center'
        }}
      >
        <Stack
          flexDirection={'row'}
          gap={'4px'}
          sx={{
            height: '34px'
          }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              width: '110px',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              backgroundColor: '#10161C'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Parameter'}
            </TypographyMontserrat500>
          </Stack>
          <Stack
            flexDirection={'row'}
            sx={{
              width: '180px',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <TextFieldConfCustom
              placeholder='Enter parameter key'
              InputLabelProps={{
                shrink: false,
                style: { height: '34px' }
              }}
              variant='outlined'
              inputProps={{
                style: {
                  height: '34px',
                  padding: '0 14px',
                  textAlign: 'center'
                }
              }}
            />
          </Stack>
        </Stack>
        <Stack
          flexDirection={'row'}
          gap={'4px'}
          sx={{ height: '34px' }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              width: '110px',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              backgroundColor: '#10161C'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Value'}
            </TypographyMontserrat500>
          </Stack>
          <Stack
            flexDirection={'row'}
            sx={{
              width: '180px',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <TextFieldConfCustom
              placeholder='Enter parameter value'
              InputLabelProps={{
                shrink: false,
                style: { height: '34px' }
              }}
              variant='outlined'
              inputProps={{
                style: {
                  height: '34px',
                  padding: '0 14px',
                  textAlign: 'center'
                }
              }}
            />
          </Stack>
        </Stack>
      </Stack>
      <SimpleMUIButton
        sx={{ width: '34px', height: '34px' }}
        onClick={() => {
          removeField(id);
        }}
      >
        <CrossIcon />
      </SimpleMUIButton>
    </Stack>
  );
};

export default EnvStackLayout;
