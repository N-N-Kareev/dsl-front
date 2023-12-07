import { DataCalendar } from '@/public/icons/DataCalendar.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Button, Popper } from '@mui/material';
import { CalendarIcon, DateCalendar } from '@mui/x-date-pickers';
import { useState } from 'react';

interface Props {
  date: string;
}
export const EmployeeEditDate = ({ date }: Props) => {
  const [openComponentModal, setOpenComponentModal] = useState(false);
  const [select, setSelect] = useState('');
  const componentList = ['Edit', 'Profile', 'Activities', 'Remove'];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  return (
    <>
      <Button
        onClick={handleClick}
        sx={{
          border: '1px solid rgba(255, 255, 255, 0.15)',
          width: '139px',
          height: '36px',
          display: 'flex',
          justifyContent: 'space-between'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {date}
        </TypographyMontserrat500>
        <DataCalendar />
      </Button>
      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        placement='bottom-start'
        sx={{ background: 'rgba(16, 22, 28, 1)' }}
      >
        <DateCalendar
          sx={{
            color: '#FFF',
            '& button, & span': {
              color: '#FFF'
            }
          }}
        />
      </Popper>
    </>
  );
};
