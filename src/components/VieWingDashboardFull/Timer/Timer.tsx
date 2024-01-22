'use client';

import { useEffect, useState } from 'react';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { TimerIcon } from '@/public/icons/Timer.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';

export const Timer = (): JSX.Element => {
  const [targetTime] = useState(new Date('2023-12-27T00:00:00'));

  const calculateTimeLeft = (): number => {
    const serverTime = new Date();
    const difference = targetTime.getTime() - serverTime.getTime();
    return difference > 0 ? difference : 0;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time: number): string => {
    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);

    return `${days} дней ${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        height: '100%',
        minHeight: '221px',
        gap: '4px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          backgroundColor: '#10161C80',
          borderRadius: '6px 6px 0 0'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%',
            gap: '12px',
            marginLeft: '30px'
          }}
        >
          <TimerIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Таймер
          </TypographyMontserrat500>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <EditIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <ArrowPatchIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '10px 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>
      <Stack
        direction={'column'}
        sx={{
          width: '100%',
          height: '100%',
          backgroundColor: '#10161C80',
          borderRadius: '0 0 6px 6px'
        }}
      >
        <Stack
          direction={'row'}
          sx={{ margin: '30px 0 0 30px' }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px', fontWeight: '700' }}>
            Отсчёт до: закрытия сделки
          </TypographyMontserrat500>
        </Stack>
        <Stack
          sx={{ height: '100%' }}
          justifyContent={'center'}
        >
          <Stack
            direction={'row'}
            sx={{ justifyContent: 'center' }}
          >
            <TypographyMontserrat500
              sx={{ fontSize: '48px' }}
              suppressHydrationWarning
            >
              {formatTime(timeLeft)}
            </TypographyMontserrat500>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
