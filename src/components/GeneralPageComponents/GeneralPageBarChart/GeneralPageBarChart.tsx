'use client';

import { Stack } from '@mui/material';
import { Chart } from 'chart.js';
import { useEffect } from 'react';

const GeneralPageBarChart = ({ height }: { height: string }) => {
  useEffect(() => {
    const canvas = document.getElementById(
      'generalPageBars'
    ) as HTMLCanvasElement;
    if (canvas) {
      const generalPageBarChart = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['2016', '2017', '2018', '2019', '2020', '2021'],
          datasets: [
            {
              label: 'Boys',
              data: [28000, 28000, 28000, 28000, 28000, 28000],
              backgroundColor: [
                '#4170FF',
                '#4170FF',
                '#4170FF',
                '#4170FF',
                '#4170FF',
                '#4170FF'
              ],
              borderRadius: {
                topLeft: 4,
                topRight: 4,
                bottomLeft: 0,
                bottomRight: 0
              },
              borderSkipped: false
            },
            {
              label: 'Girls',
              data: [22000, 22000, 22000, 22000, 22000, 22000],
              backgroundColor: [
                '#3D3AB8',
                '#3D3AB8',
                '#3D3AB8',
                '#3D3AB8',
                '#3D3AB8',
                '#3D3AB8'
              ],
              borderRadius: {
                topLeft: 4,
                topRight: 4,
                bottomLeft: 0,
                bottomRight: 0
              },
              borderSkipped: false
            }
          ]
        },
        options: {
          layout: {
            padding: 10
          },
          scales: {
            y: {
              ticks: {
                callback: function (value) {
                  if (value === 0) return value;
                  return Number(value) / 1000 + 'k';
                }
              }
            }
          },
          datasets: {
            pie: {
              borderColor: 'transparent'
            }
          },
          plugins: {
            legend: {
              labels: {
                font: {
                  size: 14,
                  family: 'Montserrat',
                  weight: 500
                },
                color: '#FFFFFF',
                boxWidth: 10,
                boxHeight: 10,
                useBorderRadius: true,
                borderRadius: 5
              },
              display: true,

              position: 'bottom',
              maxHeight: 60,
              align: 'start'
            }
          }
        }
      });
      return () => {
        generalPageBarChart.destroy();
      };
    }
  }, []);

  return (
    <Stack sx={{ width: '100%', height: height }}>
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <canvas id='generalPageBars'></canvas>
      </Stack>
    </Stack>
  );
};

export default GeneralPageBarChart;
