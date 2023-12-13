import { Stack } from '@mui/material';
import { Chart } from 'chart.js/auto';
import { useEffect } from 'react';
import { chartPiePlugins } from './plugins';

const GeneralPagePieChart = ({ height }: { height: string }) => {
  useEffect(() => {
    const canvas = document.getElementById(
      'generalPagePie'
    ) as HTMLCanvasElement;
    if (canvas) {
      const generalPagePieChart = new Chart(canvas, {
        type: 'pie',
        data: {
          labels: [
            'Chrome',
            'Safari',
            'Firefox'
            // 'Opera', 'Other'
          ],
          datasets: [
            {
              data: [
                32, 28, 16
                //  16, 8
              ],
              backgroundColor: [
                '#4170FF',
                '#D4843B',
                '#3D3AB8'
                // '#8225A3',
                // '#C83B0E'
              ]
            }
          ]
        },
        options: {
          layout: {
            padding: 20
          },
          datasets: {
            pie: {
              borderColor: 'transparent'
            }
          },
          plugins: {
            legend: {
              labels: {
                usePointStyle: true,
                pointStyle: 'circular',
                color: '#D3D6E7',
                borderRadius: 12,
                // padding: 10,
                font: {
                  size: 14,
                  family: 'Montserrat'
                },

                useBorderRadius: true
              },
              display: true,
              position: 'bottom',
              maxHeight: 60,
              maxWidth: 300,
              align: 'start'
            }
          }
        },
        // @ts-ignore
        plugins: chartPiePlugins
      });

      return () => {
        generalPagePieChart.destroy();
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
        <canvas id='generalPagePie'></canvas>
      </Stack>
    </Stack>
  );
};

export default GeneralPagePieChart;
