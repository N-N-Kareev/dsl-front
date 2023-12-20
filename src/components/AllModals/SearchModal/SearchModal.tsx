'use client';

import { Box, Button, Modal, TextField, Typography } from '@mui/material';
import { Props } from './interface';
import { StyledBackdrop } from '@/public/style';
import { FullScreenIcon } from '@/public/icons/FullScreen.icon';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { InfoIcon } from '@/public/icons/Info.icon';
import { FilterTwoIcon } from '@/public/icons/FilterTwo.icon';
import { SearchIcon } from '@/public/icons/Search.icon';
import { useRouter } from 'next/navigation';
import { FilterButton, FullScreenButton, input } from '../../Header/style';
import { CodeEditor } from '../../CodeEditor/CodeEditor';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const SearchModal = ({
  search,
  setSearch,
  filter,
  searchValue,
  handleInputChange
}: Props): JSX.Element => {
  const router = useRouter();

  const handleSearchClose = (event: React.MouseEvent) => {
    event.stopPropagation();
    setSearch(false);
  };

  return (
    <Modal
      open={search}
      onClose={handleSearchClose}
      BackdropComponent={StyledBackdrop}
      disableAutoFocus
      disableEnforceFocus
    >
      <Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px',
            position: 'fixed',
            top: '23px',
            left: '160px'
          }}
        >
          <Box
            sx={{
              width: '300px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px',
              boxSizing: 'border-box',
              '&:hover': {
                height: '32px',
                border: '1px solid #4170FF',
                backgroundColor: 'rgba(255, 255, 255, 0.15)'
              },
              '&:active': {
                border: '1px solid #4170FF',
                backgroundColor: 'rgba(255, 255, 255, 0.15)'
              },
              borderRadius: '4px',
              background: 'rgba(255, 255, 255, 0.10)',
              paddingLeft: '18px'
            }}
          >
            <SearchIcon />
            <TextField
              variant='standard'
              placeholder='Search'
              InputProps={input}
              name='xyz123'
              id='xyz123'
              autoComplete='xyz123'
              value={searchValue}
              onChange={handleInputChange}
            />
          </Box>
          <FilterButton>
            <FilterTwoIcon />
          </FilterButton>

          <IconButtonWithoutBackground>
            <InfoIcon />
          </IconButtonWithoutBackground>
        </Box>
        <Box
          sx={{
            width: '900px',
            height: '564px',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
            position: 'fixed',
            top: '71px',
            left: '160px',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Box
            sx={{ position: 'absolute', top: '16px', right: '14px', zIndex: 5 }}
          >
            <FullScreenButton
              onClick={() => {
                router.push(sanitizePath('/search_scripts'));
              }}
            >
              <FullScreenIcon />
            </FullScreenButton>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'start',
              alignItems: 'start',
              flexDirection: 'column',
              gap: '24px',
              overflowY: 'auto',
              padding: '31px 24px',
              '::-webkit-scrollbar': {
                display: 'none'
              },
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {filter?.map((item, index) => (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'start',
                  justifyContent: 'center',
                  gap: '10px'
                }}
                key={index}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'start',
                    alignItems: 'center',
                    gap: '20px',
                    width: '80vw'
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: 'Montserrat',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#FFF'
                    }}
                  >
                    Default processing for Infogreffe (Opendata)
                  </Typography>
                  <Button
                    sx={{
                      width: '150px',
                      height: '34px',
                      borderRadius: '4px',
                      backgroundColor: '#4170FF',
                      fontFamily: 'Montserrat',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#FFF',
                      '&:hover': {
                        backgroundColor: '#547FFF'
                      },
                      '&:active': {
                        backgroundColor: '#6188FF'
                      },
                      textTransform: 'initial'
                    }}
                  >
                    Open Full Script
                  </Button>
                </Box>
                <CodeEditor
                  defaultValue={item.script}
                  fullPage={false}
                  openBar={false}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};
