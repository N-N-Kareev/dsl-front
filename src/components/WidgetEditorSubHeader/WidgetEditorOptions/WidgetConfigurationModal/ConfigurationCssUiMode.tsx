import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { ItalicIcon } from '@/public/icons/widgetEditor/configurationOption/Italic.icon';
import { OpChickSmallIcon } from '@/public/icons/widgetEditor/configurationOption/OpChickSmall.icon';
import { UnderlineIcon } from '@/public/icons/widgetEditor/configurationOption/Underline.icon';
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from '@/src/styles/muiEditorStyles';
import { Box, Button, Stack } from '@mui/material';

const ConfigurationCssUiMode = () => {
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
          flexDirection={'row'}
          sx={{
            justifyContent: 'space-between',
            marginBottom: '3px',
          }}
        >
          <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
            {'Font'}
          </TypographyMontserrat600>
          <Box sx={{ display: 'flex', '&:hover': { cursor: 'pointer' } }}>
            <OptionsOpenIcon />
          </Box>
        </Stack>
        <Box
          sx={{
            width: '100%',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.15)',
            marginBottom: '14px',
          }}
        />
        <Stack flexDirection={'row'} sx={{ gap: '12px', marginBottom: '14px' }}>
          <TypographyMontserrat600 sx={{ fontSize: '14px' }}>
            {'Font:'}
          </TypographyMontserrat600>
          <TypographyMontserrat600
            sx={{ color: '#4170FF', '&:hover': { cursor: 'pointer' } }}
          >
            {'SourceSansPro'}
          </TypographyMontserrat600>
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{
            height: '34px',
            // backgroundColor: 'red',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <TypographyMontserrat600
            sx={{ fontSize: '14px', marginRight: '10px' }}
          >
            {'Style:'}
          </TypographyMontserrat600>
          <Button
            sx={{
              height: '100%',
              width: '144px',
              backgroundColor: '#FFFFFF1A',
              borderRadius: '4px',
              alignItems: 'center',
              padding: '0 18px',
              justifyContent: 'space-between',
              '&:hover': { cursor: 'pointer' },
              marginRight: '5px',
            }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', textTransform: 'lowercase' }}
            >
              {'normal'}
            </TypographyMontserrat500>
            <Box sx={{ display: 'flex' }}>
              <OptionsOpenIcon />
            </Box>
          </Button>
          <Button
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              minHeight: '100%',
              maxHeight: '100%',
              minWidth: '34px',
              maxWidth: '34px',
              marginRight: '5px',
            }}
          >
            <ItalicIcon />
          </Button>
          <Button
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              minHeight: '100%',
              maxHeight: '100%',
              minWidth: '34px',
              maxWidth: '34px',
            }}
          >
            <UnderlineIcon />
          </Button>
        </Stack>
        <Stack flexDirection={'row'} sx={{ marginBottom: '26px' }}>
          <Stack flexDirection={'column'} sx={{ marginRight: '20px' }}>
            <TypographyMontserrat600
              sx={{ fontSize: '14px', marginBottom: '4px' }}
            >
              {'Font Size:'}
            </TypographyMontserrat600>
            <Stack
              flexDirection={'row'}
              sx={{
                height: '34px',
                width: '150px',
                backgroundColor: '#FFFFFF1A',
                borderRadius: '4px',
                alignItems: 'center',
                overflow: 'hidden',
                // padding: '0 18px',
                // justifyContent: 'space-between',
                // '&:hover': { cursor: 'pointer' },
              }}
            >
              <Stack
                flexDirection={'row'}
                sx={{
                  //turn on backgroundColor: 'red' to see what this Stack is
                  // backgroundColor: 'red',
                  width: '100%',
                  height: '100%',
                  paddingLeft: '18px',
                  alignItems: 'center',
                  marginRight: '8px',
                  '&:hover': { cursor: 'pointer' },
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '14px', textTransform: 'lowercase' }}
                >
                  {'12'}
                </TypographyMontserrat500>
              </Stack>

              <Stack flexDirection={'column'} sx={{ paddingRight: '18px' }}>
                <Stack
                  sx={{
                    transform: 'rotate(180deg)',
                    '&:hover': { cursor: 'pointer' },
                  }}
                >
                  <OpChickSmallIcon />
                </Stack>
                <Stack sx={{ '&:hover': { cursor: 'pointer' } }}>
                  <OpChickSmallIcon />
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <Stack flexDirection={'column'}>
            <TypographyMontserrat600
              sx={{ fontSize: '14px', marginBottom: '4px' }}
            >
              {'Font Color:'}
            </TypographyMontserrat600>
            <Box
              sx={{
                width: '34px',
                height: '34px',
                overflow: 'hidden',
                borderRadius: '4px',
                border: '1px solid #D3D6E7',
              }}
            >
              <Box
                sx={{
                  backgroundColor: '#1E1E1E',
                  width: '100%',
                  height: '100%',
                }}
              />
            </Box>
          </Stack>
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{ justifyContent: 'space-between', marginBottom: '5px' }}
        >
          <TypographyMontserrat600 fontSize={'16px'}>
            {'Background'}
          </TypographyMontserrat600>
          <OptionsOpenIcon />
        </Stack>
        <Box
          sx={{
            width: '100%',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.15)',
            marginBottom: '15px',
          }}
        />
        <Stack
          flexDirection={'row'}
          sx={{
            height: '34px',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <TypographyMontserrat600
            fontSize={'14px'}
            sx={{ marginRight: '10px' }}
          >
            {'Fill Type:'}
          </TypographyMontserrat600>
          <Button
            sx={{
              height: '100%',
              width: '144px',
              backgroundColor: '#FFFFFF1A',
              borderRadius: '4px',
              alignItems: 'center',
              padding: '0 18px',
              justifyContent: 'space-between',
              '&:hover': { cursor: 'pointer' },
              marginRight: '5px',
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: '14px',
                textTransform: 'capitalize',
              }}
            >
              {'Solid'}
            </TypographyMontserrat500>
            <Box sx={{ display: 'flex' }}>
              <OptionsOpenIcon />
            </Box>
          </Button>
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{ height: '34px', alignItems: 'center' }}
        >
          <TypographyMontserrat600
            fontSize={'14px'}
            sx={{ marginRight: '10px' }}
          >
            {'Fill Type Color:'}
          </TypographyMontserrat600>
          <Box
            sx={{
              width: '34px',
              height: '34px',
              overflow: 'hidden',
              borderRadius: '4px',
              border: '1px solid #D3D6E7',
            }}
          >
            <Box
              sx={{
                backgroundColor: '#1E1E1E',
                width: '100%',
                height: '100%',
              }}
            />
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ConfigurationCssUiMode;
