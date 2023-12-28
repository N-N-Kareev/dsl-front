import { ThreeDots } from '@/public/icons/ThreeDots';
import { SmallMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Button, Popover, Stack } from '@mui/material';
import { useState } from 'react';
import { EmployeeEditDate } from './EmployeeEditDate';
import { ModalItem } from '../../AllModals/ProfileModal/style';
import { EmployeeEditRole } from './EmployeeEditRole';
import { User } from '@/src/store/counter/usersSlice';
import { formatedDate } from '@/src/helpers/formatedDate';

interface EmployeeRowUserProps {
  name: string;
  creationDate: string;
  expiredDate: string;
  role: string;
}

export const EmployeeRowUser = (props: User) => {
  const [select, setSelect] = useState('');
  const { firstName, lastName, createdTimestamp, roleName } = props;
  const componentList = ['Edit', 'Profile', 'Activities', 'Remove'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  return (
    <TableRowStyled sx={{ width: '100%', mt: '4px', position: 'relative' }}>
      <TableCellStyled sx={{ pl: '34px', height: '64px' }}>
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {select === 'Edit' ? (
            <>
              <Button
                sx={{
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  height: '36px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  textTransform: 'capitalize'
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                  `${firstName} ${lastName}`
                </TypographyMontserrat500>
              </Button>
            </>
          ) : (
            `${firstName} ${lastName}`
          )}
        </TypographyMontserrat500>
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px' }}>
        {select === 'Edit' ? (
          <>
            <Button
              sx={{
                border: '1px solid rgba(255, 255, 255, 0.15)',
                height: '36px',
                display: 'flex',
                justifyContent: 'space-between',
                textTransform: 'capitalize'
              }}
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
      <TableCellStyled sx={{ height: '64px' }}>
        {select === 'Edit' ? (
          <>
            <EmployeeEditDate date={formatedDate(createdTimestamp)} />
          </>
        ) : (
          formatedDate(createdTimestamp)
        )}
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px' }}>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
          sx={{ width: '80%' }}
        >
          {select === 'Edit' ? (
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
                <ModalItem
                  key={index}
                  index={index}
                  onClick={(e) => {
                    setSelect(item);
                    handleClick(e);
                  }}
                  sx={{ cursor: 'pointer' }}
                >
                  {item}
                </ModalItem>
              ))}
            </Stack>
          </Popover>
        </Stack>
      </TableCellStyled>
    </TableRowStyled>
  );
};
