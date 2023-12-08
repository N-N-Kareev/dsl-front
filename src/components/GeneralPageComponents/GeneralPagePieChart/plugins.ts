import { Chart } from 'chart.js';

// @ts-ignore
const getSuitableY = (y, yArray = [], direction) => {
  let result = y;
  yArray.forEach((existedY) => {
    if (existedY - 14 < result && existedY + 14 > result) {
      if (direction === 'right') {
        result = existedY + 14;
      } else {
        result = existedY - 14;
      }
    }
  });
  return result;
};

// @ts-ignore
const getOriginPoints = (source, center, l) => {
  // console.log(source, center, l)

  let a = { x: 0, y: 0 };
  var dx = (center.x - source.x) / l;
  var dy = (center.y - source.y) / l;
  a.x = center.x + l * dx;
  a.y = center.y + l * dy;
  return a;
};

export const chartPiePlugins = [
  // {
  //   beforeInit: (chart: Chart) => {
  //     const originalFit = chart?.legend?.fit;

  //     // Override the fit function
  //     chart.legend.fit = function fit() {
  //       // Call the original function and bind scope in order to use `this` correctly inside it
  //       originalFit.bind(chart.legend)();
  //       // Change the height as suggested in other answers
  //       this.height += 15;
  //     };
  //   }
  // },
  {
    afterDraw: (chart: Chart) => {
      const ctx = chart.ctx;
      ctx.save();
      ctx.font = "10px 'Averta Std CY'";
      const leftLabelCoordinates: number[] = [];
      const rightLabelCoordinates: number[] = [];
      const chartCenterPoint = {
        x:
          (chart.chartArea.right - chart.chartArea.left) / 2 +
          chart.chartArea.left,
        y:
          (chart.chartArea.bottom - chart.chartArea.top) / 2 +
          chart.chartArea.top
      };

      // console.log('chart.config?.data', chart.config?.data);
      chart.config?.data?.labels?.forEach((label, i) => {
        const meta = chart.getDatasetMeta(0);
        const arc = meta.data[i];
        // console.log('ARC', arc);
        const dataset = chart.config.data.datasets[0];

        // Prepare data to draw
        // important point 1
        // @ts-ignore
        const centerPoint = arc.getCenterPoint();
        // @ts-ignore
        let color = chart.config._config.data.datasets[0].backgroundColor[i];
        let labelColor =
          // @ts-ignore
          chart.config?._config.data.datasets[0].backgroundColor[i];

        const angle = Math.atan2(
          centerPoint.y - chartCenterPoint.y,
          centerPoint.x - chartCenterPoint.x
        );

        // important point 2, this point overlapsed with existed points
        // so we will reduce y by 14 if it's on the right
        // or add by 14 if it's on the left
        let originPoint = getOriginPoints(
          chartCenterPoint,
          centerPoint,
          // @ts-ignore
          arc.outerRadius
        );
        const point2X =
          chartCenterPoint.x +
          Math.cos(angle) *
            (centerPoint.x < chartCenterPoint.x
              ? // @ts-ignore
                arc.outerRadius + 10
              : // @ts-ignore
                arc.outerRadius + 10);
        let point2Y =
          chartCenterPoint.y +
          Math.sin(angle) *
            (centerPoint.y < chartCenterPoint.y
              ? // @ts-ignore
                arc.outerRadius + 15
              : // @ts-ignore
                arc.outerRadius + 15);

        let suitableY;
        if (point2X < chartCenterPoint.x) {
          // on the left
          // @ts-ignore
          suitableY = getSuitableY(point2Y, leftLabelCoordinates, 'left');
        } else {
          // on the right
          // @ts-ignore
          suitableY = getSuitableY(point2Y, rightLabelCoordinates, 'right');
        }

        point2Y = suitableY;

        let value = dataset.data[i];
        // if (dataset.polyline && dataset.polyline.formatter) {
        //   value = dataset.polyline.formatter(value);
        // }
        let edgePointX =
          point2X < chartCenterPoint.x
            ? // @ts-ignore
              chartCenterPoint.x - arc.outerRadius - 10
            : // @ts-ignore
              chartCenterPoint.x + arc.outerRadius + 10;

        if (point2X < chartCenterPoint.x) {
          leftLabelCoordinates.push(point2Y);
        } else {
          rightLabelCoordinates.push(point2Y);
        }

        //DRAW CODE
        // first line: connect between arc's center point and outside point
        ctx.lineWidth = 2;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(originPoint.x, originPoint.y);
        ctx.lineTo(point2X, point2Y);
        ctx.stroke();
        // second line: connect between outside point and chart's edge
        ctx.beginPath();
        ctx.moveTo(point2X, point2Y);
        ctx.lineTo(edgePointX, point2Y);
        ctx.stroke();
        //fill custom label
        const labelAlignStyle =
          edgePointX < chartCenterPoint.x ? 'right' : 'left';
        const labelX =
          edgePointX < chartCenterPoint.x ? edgePointX : edgePointX + 0;
        const labelY = point2Y + 7;
        ctx.textAlign = labelAlignStyle;
        ctx.textBaseline = 'bottom';
        ctx.font = 'bold 12px Montserrat';
        ctx.fillStyle = 'white';
        // ctx.fillStyle = labelColor;
        // console.log('CTX value', value);
        // @ts-ignore
        ctx.fillText(value, labelX, labelY);
      });
      ctx.restore();
    }
  }
];
