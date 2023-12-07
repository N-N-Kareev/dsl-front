import OptionsOpenIcon from '@/public/icons/scriptEditor/OptionsOpen.icon';
import { ItalicIcon } from '@/public/icons/widgetEditor/configurationOption/Italic.icon';
import { OpChickSmallIcon } from '@/public/icons/widgetEditor/configurationOption/OpChickSmall.icon';
import { UnderlineIcon } from '@/public/icons/widgetEditor/configurationOption/Underline.icon';
import {
  OptionsMenuItem,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiEditorStyles';
import { Box, Button, Menu, Stack } from '@mui/material';
import { useState } from 'react';

import { fontSizes } from './ fakeData';

const ConfigurationCssUiMode = () => {
  const [fontSizeIndex, setFontSizeIndex] = useState<number>(6);

  const handleFontSizeIncrease = () => {
    if (fontSizeIndex + 1 !== fontSizes.length) {
      setFontSizeIndex(fontSizeIndex + 1);
    }
  };

  const handleFontSizeDecrease = () => {
    if (fontSizeIndex !== 0) {
      setFontSizeIndex(fontSizeIndex - 1);
    }
  };

  const [anchorElStyle, setAnchorElStyle] = useState<null | HTMLElement>(null);
  const openStyle = Boolean(anchorElStyle);

  const [styleOption, setStyleOption] = useState<string>('normal');

  const handleStyleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElStyle(event.currentTarget);
  };

  const handleStyleClose = () => {
    setAnchorElStyle(null);
  };

  return (
    <Box
      sx={{
        width: '80%',
        height: '100%',
        borderRadius: '6px',
        background: '#10161C80',
        padding: '16px 20px'
      }}
    >
      <Stack flexDirection={'column'}>
        <Stack
          flexDirection={'row'}
          sx={{
            justifyContent: 'space-between',
            marginBottom: '3px'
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
            marginBottom: '14px'
          }}
        />
        <Stack
          flexDirection={'row'}
          sx={{ gap: '12px', marginBottom: '14px' }}
        >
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
            marginBottom: '14px'
          }}
        >
          <TypographyMontserrat600
            sx={{ fontSize: '14px', marginRight: '10px' }}
          >
            {'Style:'}
          </TypographyMontserrat600>
          <Button
            id='optionsCssUiStyle-btn'
            onClick={handleStyleOpen}
            aria-controls={openStyle ? 'optionsCssUiStyle-menu' : undefined}
            aria-haspopup='true'
            aria-expanded={openStyle ? 'true' : undefined}
            disableTouchRipple={true}
            sx={{
              height: '100%',
              width: '144px',
              backgroundColor: '#FFFFFF1A',
              borderRadius: '4px',
              alignItems: 'center',
              padding: '0 18px',
              justifyContent: 'space-between',
              '&:hover': { cursor: 'pointer' },
              marginRight: '5px'
            }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '14px', textTransform: 'lowercase' }}
            >
              {styleOption}
            </TypographyMontserrat500>
            <Box sx={{ display: 'flex' }}>
              <OptionsOpenIcon />
            </Box>
          </Button>
          <Menu
            id='optionsCssUiStyle-menu'
            anchorEl={anchorElStyle}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center'
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center'
            }}
            open={openStyle}
            onClose={handleStyleClose}
            MenuListProps={{ 'aria-labelledby': 'optionsCssUiStyle-btn' }}
            sx={{
              '& .MuiPaper-root': {
                backgroundColor: '#2c3138',
                width: '144px',
                borderRadius: '4px',
                border: '1px solid rgba(255, 255, 255, 0.15)'
              },
              fontStyle: ''
            }}
            elevation={0}
          >
            <OptionsMenuItem
              sx={{ height: '34px' }}
              onClick={() => {
                setStyleOption('normal');
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                {'normal'}
              </TypographyMontserrat500>
            </OptionsMenuItem>
            <OptionsMenuItem
              sx={{ height: '34px' }}
              onClick={() => {
                setStyleOption('bold');
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                {'bold'}
              </TypographyMontserrat500>
            </OptionsMenuItem>
          </Menu>
          <Button
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              minHeight: '100%',
              maxHeight: '100%',
              minWidth: '34px',
              maxWidth: '34px',
              marginRight: '5px'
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
              maxWidth: '34px'
            }}
          >
            <UnderlineIcon />
          </Button>
        </Stack>
        <Stack
          flexDirection={'row'}
          sx={{ marginBottom: '26px' }}
        >
          <Stack
            flexDirection={'column'}
            sx={{ marginRight: '20px' }}
          >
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
                overflow: 'hidden'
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
                  marginRight: '8px'
                  //   '&:hover': { cursor: 'pointer' },
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '14px', textTransform: 'lowercase' }}
                >
                  {fontSizes[fontSizeIndex]}
                </TypographyMontserrat500>
              </Stack>

              <Stack
                flexDirection={'column'}
                sx={{ paddingRight: '18px' }}
              >
                <Stack
                  sx={{
                    transform: 'rotate(180deg)',
                    '&:hover': { cursor: 'pointer' },
                    userSelect: 'none'
                  }}
                  onClick={handleFontSizeIncrease}
                >
                  <OpChickSmallIcon />
                </Stack>
                <Stack
                  sx={{ '&:hover': { cursor: 'pointer' }, userSelect: 'none' }}
                  onClick={handleFontSizeDecrease}
                >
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
                border: '1px solid #D3D6E7'
              }}
            >
              <Box
                sx={{
                  backgroundColor: '#1E1E1E',
                  width: '100%',
                  height: '100%'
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
            marginBottom: '15px'
          }}
        />
        <Stack
          flexDirection={'row'}
          sx={{
            height: '34px',
            alignItems: 'center',
            marginBottom: '14px'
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
              marginRight: '5px'
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: '14px',
                textTransform: 'capitalize'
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
              border: '1px solid #D3D6E7'
            }}
          >
            <Box
              sx={{
                backgroundColor: '#1E1E1E',
                width: '100%',
                height: '100%'
              }}
            />
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ConfigurationCssUiMode;
