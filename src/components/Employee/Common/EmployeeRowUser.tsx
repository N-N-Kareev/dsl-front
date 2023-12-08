import { ThreeDots } from '@/public/icons/ThreeDots';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { TableRowStyled, TableCellStyled } from '@/src/styles/muiStyledGlobal';
import { Button, Popover, Stack } from '@mui/material';
import { useState } from 'react';
import { EmployeeEditDate } from './EmployeeEditDate';
import { ModalItem } from '../../AllModals/ProfileModal/style';
import { EmployeeEditRole } from './EmployeeEditRole';

interface EmployeeRowUserProps {
  name: string;
  creationDate: string;
  expiredDate: string;
  role: string;
}

export const EmployeeRowUser = (props: EmployeeRowUserProps) => {
  const [select, setSelect] = useState('');
  const { name, creationDate, expiredDate, role } = props;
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
                  {name}
                </TypographyMontserrat500>
              </Button>
            </>
          ) : (
            name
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
                {creationDate}
              </TypographyMontserrat500>
            </Button>
          </>
        ) : (
          creationDate
        )}
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px' }}>
        {select === 'Edit' ? (
          <>
            <EmployeeEditDate date={expiredDate} />
          </>
        ) : (
          expiredDate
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
              <EmployeeEditRole role={role} />
            </>
          ) : (
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {role}
            </TypographyMontserrat500>
          )}

          <SimpleMUIButton
            isicon
            verysmall
            onClick={handleClick}
          >
            <ThreeDots />
          </SimpleMUIButton>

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
