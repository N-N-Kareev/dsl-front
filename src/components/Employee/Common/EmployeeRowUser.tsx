'use client';

import { ThreeDots } from '@/public/icons/ThreeDots';
import { SmallMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Box, Button, Popover, Stack, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { EmployeeEditDate } from './EmployeeEditDate';
import { ModalItemWorking } from '../../AllModals/ProfileModal/style';
import { EmployeeEditRole } from './EmployeeEditRole';
import { User } from '@/src/store/counter/usersSlice';
import { formatedDate } from '@/src/helpers/formatedDate';
import SaveIcon from '@mui/icons-material/Save';

import { store } from '@/src/store/store';
import { createUserDraftWithId } from '@/src/store/actions/createUserDraftWithId';
import { createUserDraftById } from '@/src/store/actions/createUserDraftById';
import { updateUser } from '@/src/store/actions/updateUser';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { Role } from '@/src/store/counter/rolesSlice';
import { updateOtherUser } from '@/src/store/actions/updateOtherUser';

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

export interface EmployeeUserSingle {
  firstName: string;
  lastName: string;
  createdTimestamp: string;
  roleObj: Role;
  userId: string;
  userIterator: number;
}

export const EmployeeRowUser = ({
  firstName,
  lastName,
  createdTimestamp,
  roleObj,
  userId,
  userIterator
}: EmployeeUserSingle) => {
  const [editMode, setEditMode] = useState(false);
  const componentList = ['Edit', 'Profile', 'Activities', 'Remove'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [select, setSelected] = useState('');

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const openId = open ? 'simple-popover' : undefined;

  const storeUserDraftId = useAppSelector((state) => state.userDraft.draftId);

  const [firstNameField, setFirstNameField] = useState<string>(firstName);
  const [lastNameField, setLastNameField] = useState<string>(lastName);
  const [roleObjField, setRoleObjField] = useState<Role>(roleObj);

  // useEffect(() => {
  //   setFirstNameField(firstName);
  //   setLastNameField(lastName);
  //   setRoleObjField(roleObj);
  // }, [editMode === true]);

  return (
    <TableRowStyled sx={{ mt: '4px' }}>
      <TableCellStyled sx={{ pl: '34px', height: '64px', width: '25%' }}>
        {editMode ? (
          <Stack
            flexDirection={'row'}
            gap={'4px'}
          >
            <TextField
              id='input-with-icon-textfield'
              variant='standard'
              value={firstNameField}
              sx={inputSX}
              onChange={(e) => {
                setFirstNameField(e.target.value);
              }}
              InputProps={{
                disableUnderline: true,
                style: {
                  paddingLeft: '8px'
                }
              }}
            />
            <TextField
              id='input-with-icon-textfield'
              variant='standard'
              value={lastNameField}
              sx={inputSX}
              onChange={(e) => {
                setLastNameField(e.target.value);
              }}
              InputProps={{
                disableUnderline: true,
                style: {
                  paddingLeft: '8px'
                }
              }}
            />
          </Stack>
        ) : (
          <TypographyMontserrat500
            flexDirection={'row'}
          >{`${firstName} ${lastName}`}</TypographyMontserrat500>
        )}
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
            {/* <EmployeeEditDate date={formatedDate(createdTimestamp)} /> */}
            <TypographyMontserrat500>No backend data!</TypographyMontserrat500>
          </>
        ) : (
          <TypographyMontserrat500>No backend data!</TypographyMontserrat500>
          // formatedDate(createdTimestamp)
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
            <EmployeeEditRole
              name={roleObjField.name}
              id={roleObjField.id}
              setRoleObjField={setRoleObjField}
            />
          ) : (
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {roleObj.name}
            </TypographyMontserrat500>
          )}

          {!editMode ? (
            <SmallMUIButton onClick={handleClick}>
              <ThreeDots />
            </SmallMUIButton>
          ) : (
            <SmallMUIButton
              onClick={() => {
                store.dispatch(
                  updateOtherUser({
                    userId: userId,
                    userDraftId: storeUserDraftId,
                    firstName: firstNameField,
                    lastName: lastNameField,
                    roleId: roleObjField.id,
                    roleName: roleObjField.name,
                    setEditMode: setEditMode
                  })
                );
              }}
            >
              <SaveIcon />
            </SmallMUIButton>
          )}

          <Popover
            id={openId}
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
                    if (item === 'Edit') {
                      // console.log(userId);
                      store.dispatch(
                        createUserDraftById({
                          setOpen: setEditMode,
                          id: userId
                        })
                      );
                    }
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
