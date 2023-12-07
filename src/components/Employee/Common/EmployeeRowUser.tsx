import { ThreeDots } from '@/public/icons/ThreeDots';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import {
  TableRowStyled,
  TableCellStyled,
  BlueLink
} from '@/src/styles/muiStyledGlobal';
import {
  Button,
  InputAdornment,
  Modal,
  Popper,
  Stack,
  TextField
} from '@mui/material';
import { useState } from 'react';
import { DateCalendar } from '@mui/x-date-pickers';
import { ModalItem } from '../../ProfileModal/style';
import { Box } from '@mui/system';
import { SearchIcon } from '@/public/icons/Search.icon';
import { EmployeeEditDate } from './EmployeeEditDate';
import { EmployeeEditRole } from './EmployeeEditRole';

interface EmployeeRowUserProps {
  name: string;
  creationDate: string;
  expiredDate: string;
  role: string;
}

export const EmployeeRowUser = (props: EmployeeRowUserProps) => {
  const [openComponentModal, setOpenComponentModal] = useState(false);
  const [select, setSelect] = useState('');
  const { name, creationDate, expiredDate, role } = props;
  const componentList = ['Edit', 'Profile', 'Activities', 'Remove'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  return (
    <TableRowStyled sx={{ width: '100%', mt: '4px', position: 'relative' }}>
      <TableCellStyled sx={{ pl: '34px', height: '64px' }}>
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {name}
        </TypographyMontserrat500>
      </TableCellStyled>
      <TableCellStyled sx={{ height: '64px' }}>{creationDate}</TableCellStyled>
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
          {/* {select === 'Edit' ? (
            <>
              <EmployeeEditRole role={role} />
            </>
          ) : (
            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              {role}
            </TypographyMontserrat500>
          )} */}

          {role}
          <SimpleMUIButton
            isicon
            verysmall
            onClick={handleClick}
          >
            <ThreeDots />
          </SimpleMUIButton>
          <Popper
            id={id}
            open={open}
            anchorEl={anchorEl}
            placement='bottom-start'
          >
            <Stack
              flexDirection={'column'}
              sx={{
                width: '150px',
                height: '186px',
                padding: '12px 0',
                position: 'absolute',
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
          </Popper>
        </Stack>
      </TableCellStyled>
    </TableRowStyled>
  );
};
