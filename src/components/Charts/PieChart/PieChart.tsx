'use client';

import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { Stack } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';

export const PieChart = () => {
  useEffect(() => {
    const canvas = document.getElementById('pie') as HTMLCanvasElement;
    if (canvas) {
      // const width = window.innerWidth;
      // const height = window.innerHeight;
      // canvas.width = 0;
      // canvas.height = 0;
      // canvas.style.width = "400px";
      // canvas.style.height = "370px";
      const myPieChart = new Chart(canvas, {
        type: 'pie',
        data: {
          labels: ['Завершённые', 'Срочные', 'В процессе'],
          datasets: [
            {
              data: [43, 36, 21],
              backgroundColor: ['#14AF24', '#2A2B6B', '#F2AE00']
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
            title: {
              align: 'end',
              color: '#FFF',
              display: true,
              text: 'Example',
              font: {
                weight: 'lighter',
                family: 'Montserrat',
                size: 16
              },
              padding: {
                bottom: 46
              }
            },
            legend: {
              labels: {
                usePointStyle: true,
                pointStyle: 'circular',
                color: '#D3D6E7',
                borderRadius: 12,
                font: {
                  size: 14,
                  family: 'Montserrat'
                },

                useBorderRadius: true
              },
              display: true,

              position: 'bottom',
              maxHeight: 120,
              align: 'center'
            }
          }
        }
      });

      const legendLength = myPieChart.data;
      console.log(legendLength);

      return () => {
        myPieChart.destroy();
      };
    }
  }, []);

  return (
    <Stack
      direction={'column'}
      sx={{
        backgroundColor: '#10161C',
        borderRadius: '0 0 6px 6px',
        padding: '22px',
        width: '400px',
        height: '370px',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box'
      }}
    >
      <canvas id='pie'></canvas>
    </Stack>
  );
};
