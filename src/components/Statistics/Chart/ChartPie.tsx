'use client';

import { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { Divider, Stack } from '@mui/material';
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { PieChartIcon } from '@/public/icons/PieChart.icon';
import { ChartButton } from '../common/ChartButton';

const buttonData = [
  {
    color: '#14AF24',
    percent: '43%',
    title: 'Завершённые'
  },
  {
    color: '#2A2B6B',
    percent: '36%',
    title: 'Срочные'
  },
  {
    color: '#F2AE00',
    percent: '21%',
    title: 'В процессе'
  }
];

export const ChartPie = ({ small }: { small?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart<'pie', number[], string> | null>(null);
  const originalData = [43, 36, 21];
  //as
  useEffect(() => {
    if (ref.current) {
      chartInstance.current = new Chart(ref.current, {
        type: 'pie',
        data: {
          labels: ['Завершённые', 'Срочные', 'В процессе'],
          datasets: [
            {
              data: [43, 36, 21],
              backgroundColor: ['#14AF24', '#2A2B6B', '#F2AE00'],
              borderColor: ['#10161C80', '#10161C80', '#10161C80'],
              hoverOffset: 4,
              borderWidth: 5
            }
          ]
        },
        options: {
          datasets: {
            pie: {
              borderColor: 'black'
            }
          },
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });
    }
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);
  const [visibility, setVisibility] = useState([true, true, true]);

  const toggleData = (datasetIndex: number) => {
    if (!chartInstance.current) return;
    const chartData = chartInstance.current.data.datasets[0].data;
    const newVisibility = visibility.map((value, index) =>
      index === datasetIndex ? !value : value
    );
    for (let i = 0; i < chartData.length; i++) {
      chartData[i] = newVisibility[i] ? originalData[i] : 0;
    }

    setVisibility(() => newVisibility);
    chartInstance.current.update();
  };

  return (
    <Stack
      direction={'column'}
      sx={{
        backgroundColor: '#10161C80',
        borderRadius: '6px',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          borderRadius: '6px 6px 0 0',
          borderBottom: '2px solid #FFFFFF26'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '55%',
            height: '64px',
            gap: '12px',
            marginLeft: '30px'
          }}
        >
          <PieChartIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Диаграмма
          </TypographyMontserrat500>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '15%',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <EditIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '15%',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <ArrowPatchIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '15%',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>
      <Stack
        alignItems={'flex-end'}
        sx={{
          width: '90%',
          padding: small ? '12px 0 0 0' : '24px 24px 0 0'
        }}
      >
        <TypographyMontserrat500>Example</TypographyMontserrat500>
      </Stack>
      <Stack
        alignItems={'center'}
        sx={{
          width: small ? '35%' : '50%',
          height: '100%',
          padding: small ? '0' : '24px'
        }}
      >
        <canvas ref={ref} />
      </Stack>
      <Divider
        sx={{
          background: '#475D86',
          width: '100%'
        }}
      />
      <Stack
        direction={'row'}
        sx={{ height: '120px', pt: '12px' }}
      >
        {buttonData.map((item, index) => (
          <ChartButton
            small={small}
            key={index}
            index={index}
            toggleData={toggleData}
            {...item}
          />
        ))}
      </Stack>
    </Stack>
  );
};
