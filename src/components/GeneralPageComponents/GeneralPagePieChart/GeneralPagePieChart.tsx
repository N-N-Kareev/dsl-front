import { Button, Stack } from '@mui/material';
import { Chart, ChartTypeRegistry } from 'chart.js/auto';
import { useEffect, useRef, useState } from 'react';
import { chartPiePlugins } from './plugins';
import { ChartButton } from '../../Statistics/common/ChartButton';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
const GeneralPagePieChart = ({ height }: { height: string }) => {
  //as
  const backgroundColor = [
    '#4170FF',
    '#D4843B',
    '#3D3AB8',
    '#C83B0E',
    '#8225A3'
  ];
  const ref = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart<
    keyof ChartTypeRegistry,
    number[],
    string
  > | null>(null);
  const originalData = [32, 28, 16, 20, 12];
  useEffect(() => {
    if (ref.current) {
      chartInstance.current = new Chart(ref.current, {
        type: 'pie',
        data: {
          labels: ['Chrome', 'Safari', 'Firefox', 'Opera', 'Other'],
          datasets: [
            {
              data: [32, 28, 16, 20, 12],
              backgroundColor: [
                '#4170FF',
                '#D4843B',
                '#3D3AB8',
                '#C83B0E',
                '#8225A3'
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
              display: false
            }
          },
          maintainAspectRatio: false,
          responsive: true
        },
        // @ts-ignore
        plugins: chartPiePlugins
      });

      return () => {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
      };
    }
  }, []);

  const [visibility, setVisibility] = useState([true, true, true, true, true]);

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
    <Stack sx={{ width: 'calc((100vw - 300px) / 2)', height: height }}>
      <Stack
        direction={'column'}
        sx={{
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Stack
          sx={{
            width: '90%',
            height: '90%',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <canvas ref={ref} />
        </Stack>

        <Stack direction={'row'}>
          {chartInstance.current?.data.labels?.map((item, index) => (
            <Button
              key={index}
              onClick={() => toggleData(index)}
              disableTouchRipple
              sx={{
                '&.MuiButton-root': {
                  '&:hover': {
                    backgroundColor: 'transparent'
                  }
                }
              }}
            >
              <Stack
                direction={'row'}
                alignItems={'center'}
                gap={'14px'}
                textTransform={'initial'}
              >
                <FiberManualRecordIcon
                  sx={{ height: '10px' }}
                  htmlColor={backgroundColor[index]}
                />
                <TypographyMontserrat500 fontSize={'14px'}>
                  {item}
                </TypographyMontserrat500>
              </Stack>
            </Button>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default GeneralPagePieChart;
