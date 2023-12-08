import { DataCalendar } from '@/public/icons/DataCalendar.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Box, Button, Popover, Popper, TextField } from '@mui/material';
import { CalendarIcon, DateCalendar } from '@mui/x-date-pickers';
import { useState } from 'react';

interface Props {
  date: string;
}
export const EmployeeEditDate = ({ date }: Props) => {
  const [select, setSelect] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [time, setTime] = useState('12:12:12');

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
        <Box sx={{ position: 'relative' }}>
          <DateCalendar
            sx={{
              color: '#FFF',
              background: 'rgba(16, 22, 28, 1)',
              width: '356px',
              height: '335px',
              '& div': {
                overflow: 'hidden'
              },
              '& button': {
                color: '#FFF'
              },
              '& button:hover, & .Mui-selected': {
                borderRadius: '10px'
              },
              '& MuiPickersDay-today': {
                borderRadius: '0'
              },
              '&.MuiDayCalendar-weekDayLabel ': {
                fontSize: '12px'
              },
              '& .MuiPickersDay-dayWithMargin, & span ': {
                color: '#FFF',
                width: '44px',
                height: '44px'
              },
              '& .MuiPickersDay-dayWithMargin': {
                fontSize: '16px'
              }
            }}
            slotProps={{
              day: () =>
                ({
                  disableTouchRipple: true,
                  sx: {
                    borderRadius: '10px'
                  }
                }) as any,
              calendarHeader: () =>
                ({
                  sx: {
                    '& span': {
                      display: 'none'
                    }
                  }
                }) as any
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              left: '175px',
              top: '13px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '4px'
            }}
          >
            <TextField
              type='time'
              variant='standard'
              sx={{
                'input[type="time"]::-webkit-calendar-picker-indicator': {
                  display: 'none'
                },
                input: {
                  color: '#FFF'
                }
              }}
              inputProps={{
                style: {
                  padding: '4px 10px 4px 10px'
                }
              }}
              InputProps={{
                disableUnderline: true
              }}
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </Box>
        </Box>
      </Popover>
    </>
  );
};
