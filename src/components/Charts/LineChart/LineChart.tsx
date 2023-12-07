'use client';

import { useEffect, useState } from 'react';
import Chart from 'chart.js/auto';
import { Box, Stack } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
let selectedPoints = [];

export const LineChart = () => {
  useEffect(() => {
    const ctx = document.getElementById('line') as HTMLCanvasElement;
    if (ctx) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.width = width / 2;
      ctx.height = height / 4;
      const myLineChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
          datasets: [
            {
              label: '',
              data: [20, 60, 40, 80, 60, 100, 60], // Ваши данные для отображения на графике
              borderColor: '#14AF24', // Цвет линии
              borderWidth: 3, // Ширина линии
              fill: false, // Заливка под линией (false для прозрачности)
              pointRadius: 7,
              pointBorderWidth: 4.5,
              pointHoverBackgroundColor: '#14AF24',
              pointHoverBorderWidth: 10,
              pointHoverBorderColor: '#14AF24',
              // pointHitRadius: 7,
              pointBackgroundColor: '#394B70',
              tension: 0.3,
              backgroundColor: '#10161C'
            },
            {
              label: '',
              data: [60, 43, 100, 20, 100, 40, 60], // Ваши данные для отображения на графике
              borderColor: '#F2AE00', // Цвет линии
              fill: false, // Заливка под линией (false для прозрачности)
              borderWidth: 3, // Ширина линии
              pointRadius: 7,
              pointBorderWidth: 4.5,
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
      const legendLength = myLineChart.data;
      console.log('line chart', legendLength);
      return () => {
        myLineChart.destroy();
      };
    }
  }, []);

  return (
    <Stack
      direction={'column'}
      sx={{
        backgroundColor: '#10161C',
        borderRadius: '0 0 6px 6px',
        padding: '22px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{ padding: '0 0 46px 0', justifyContent: 'end' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Example
        </TypographyMontserrat500>
      </Stack>
      <canvas id='line'></canvas>
    </Stack>
  );
};
