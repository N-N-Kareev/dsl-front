'use client';

import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { Box, Stack } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

export const ChartLine = () => {
  useEffect(() => {
    const ctx = document.getElementById('line') as HTMLCanvasElement;
    if (ctx) {
      ctx.height = 100;
      const myLineChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
          datasets: [
            {
              label: '',
              data: [20, 60, 40, 80, 60, 100, 60],
              borderColor: '#14AF24',
              borderWidth: 3,
              fill: false,
              pointRadius: 7,
              pointHoverBackgroundColor: '#14AF24',
              pointHoverBorderWidth: 10,
              pointHoverBorderColor: '#14AF24',
              pointBackgroundColor: '#394B70',
              tension: 0.3,
              backgroundColor: '#10161C80'
            },
            {
              label: '',
              data: [60, 43, 100, 20, 100, 40, 60],
              borderColor: '#F2AE00',
              fill: false,
              borderWidth: 3,
              pointRadius: 7,
              pointBackgroundColor: '#394B70',
              pointHoverBackgroundColor: '#F2AE00',
              pointHoverBorderWidth: 10,
              pointHoverBorderColor: '#F2AE00',
              tension: 0.3
            }
          ]
        },
        options: {
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              backgroundColor: '#14AF24',
              titleColor: '#FFF',
              titleFont: {
                size: 0
              },
              bodyColor: '#FFF',
              bodyFont: {
                family: 'Montserrat',
                size: 16,
                weight: 'bold'
              },
              displayColors: false,
              titleAlign: 'center',
              enabled: true
            }
          },
          scales: {
            y: {
              beginAtZero: false,
              ticks: {
                stepSize: 20,
                minRotation: 0,
                maxRotation: 100,
                font: {
                  family: 'Montserrat',
                  size: 16
                },
                color: '#D3D6E7'
              },
              grid: {
                color: '#FFFFFF26'
              }
            },
            x: {
              grid: {
                color: 'transparent'
              },
              ticks: {
                font: {
                  family: 'Montserrat',
                  size: 16
                },
                color: '#D3D6E7'
              }
            }
          }
        }
      });
      return () => {
        myLineChart.destroy();
      };
    }
  }, []);

  return (
    <Stack
      direction={'column'}
      sx={{
        backgroundColor: '#10161C80',
        borderRadius: '0 0 6px 6px',
        padding: '22px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{ padding: '0 0 15px 0', justifyContent: 'end' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Example
        </TypographyMontserrat500>
      </Stack>

      <Box sx={{ height: 'calc(22vw - 64px )' }}>
        <canvas id='line'></canvas>
      </Box>
    </Stack>
  );
};
