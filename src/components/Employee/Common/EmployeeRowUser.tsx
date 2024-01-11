'use client';

import { ThreeDots } from '@/public/icons/ThreeDots';
import { SmallMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Box, Button, Popover, Stack, TextField } from '@mui/material';
import { useState } from 'react';
import { EmployeeEditDate } from './EmployeeEditDate';
import { ModalItemWorking } from '../../AllModals/ProfileModal/style';
import { EmployeeEditRole } from './EmployeeEditRole';
import { User } from '@/src/store/counter/usersSlice';
import { formatedDate } from '@/src/helpers/formatedDate';

const inputSX = {
  background: 'transparent',
  borderRadius: '5px',
  color: ' #D3D6E7',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  border: '1px solid rgba(255, 255, 255, 0.15)',
  '& input::placeholder': {
    color: ' #D3D6E7',
    fontFamily: 'Montserrat',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: '500'
  },
  '& input': {
    color: '#D3D6E7'
  }
};
export const EmployeeRowUser = (props: User) => {
  const [editMode, setEditMode] = useState(false);
  const { firstName, lastName, createdTimestamp, roleName, roleId } = props;
  const componentList = ['Edit', 'Profile', 'Activities', 'Remove'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [select, setSelected] = useState('');

  const [fullName, setFullName] = useState<string>('');
  const [idRole, seIdRole] = useState<string>(roleId);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  return (
    <TableRowStyled sx={{ mt: '4px' }}>
      <TableCellStyled sx={{ pl: '34px', height: '64px', width: '25%' }}>
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {editMode ? (
            <>
              <Box sx={{ width: '90%' }}>
                <TextField
                  id='input-with-icon-textfield'
                  variant='standard'
                  placeholder='Search'
                  value={`${firstName} ${lastName}`}
                  sx={inputSX}
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      paddingLeft: '8px'
                    }
                  }}
                />
              </Box>
            </>
          ) : (
            `${firstName} ${lastName}`
          )}
        </TypographyMontserrat500>
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px', width: '25%' }}>
        {editMode ? (
          <>
            <Button
              sx={{
                border: '1px solid rgba(255, 255, 255, 0.15)',
                height: '36px',
                display: 'flex',
                justifyContent: 'space-between',
                textTransform: 'capitalize'
              }}
              disableTouchRipple
            >
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                {formatedDate(createdTimestamp)}
              </TypographyMontserrat500>
            </Button>
          </>
        ) : (
          formatedDate(createdTimestamp)
        )}
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px', width: '25%' }}>
        {editMode ? (
          <>
            <EmployeeEditDate date={formatedDate(createdTimestamp)} />
          </>
        ) : (
          formatedDate(createdTimestamp)
        )}
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px', width: '25%' }}>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
          sx={{ width: '80%' }}
        >
          {editMode ? (
            <>
              <EmployeeEditRole role={roleName} />
            </>
          ) : (
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {roleName}
            </TypographyMontserrat500>
          )}

          <SmallMUIButton onClick={handleClick}>
            <ThreeDots />
          </SmallMUIButton>

          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left'
            }}
            PaperProps={{
              sx: {
                backgroundColor: 'transparent'
              }
            }}
          >
            <Stack
              flexDirection={'column'}
              sx={{
                width: '150px',
                height: '160px',
                padding: '12px 0',
                borderRadius: '10px',
                backgroundColor: 'rgba(16, 22, 28)',
                border: '1px solid rgba(255, 255, 255, 0.15)'
              }}
            >
              {componentList.map((item, index) => (
                <ModalItemWorking
                  key={index}
                  selected={false}
                  onClick={(e) => {
                    setSelected(item);
                    handleClick(e);
                    if (item === 'Edit') setEditMode((prev) => !prev);
                  }}
                  sx={{ cursor: 'pointer' }}
                >
                  {item}
                </ModalItemWorking>
              ))}
            </Stack>
          </Popover>
        </Stack>
      </TableCellStyled>
    </TableRowStyled>
  );
};
