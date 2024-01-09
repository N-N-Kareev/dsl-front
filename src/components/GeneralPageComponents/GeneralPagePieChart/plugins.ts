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
  let a = { x: 0, y: 0 };
  var dx = (center.x - source.x) / l;
  var dy = (center.y - source.y) / l;
  a.x = center.x + l * dx;
  a.y = center.y + l * dy;
  return a;
};

export const chartPiePlugins = [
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

      chart.config?.data?.labels?.forEach((label, i) => {
        const meta = chart.getDatasetMeta(0);
        const arc = meta.data[i];
        const dataset = chart.config.data.datasets[0];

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
          // @ts-ignore
          suitableY = getSuitableY(point2Y, leftLabelCoordinates, 'left');
        } else {
          // @ts-ignore
          suitableY = getSuitableY(point2Y, rightLabelCoordinates, 'right');
        }

        point2Y = suitableY;
        // @ts-ignore
        let value = ` ${chart.config.data.labels[i] + ' ' + dataset.data[i]}% `;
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

        ctx.lineWidth = 2;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(originPoint.x, originPoint.y);
        ctx.lineTo(point2X, point2Y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(point2X, point2Y);
        ctx.lineTo(edgePointX, point2Y);
        ctx.stroke();
        const labelAlignStyle =
          edgePointX < chartCenterPoint.x ? 'right' : 'left';
        const labelX =
          edgePointX < chartCenterPoint.x ? edgePointX : edgePointX + 0;
        const labelY = point2Y + 7;
        ctx.textAlign = labelAlignStyle;
        ctx.textBaseline = 'bottom';
        ctx.font = 'bold 12px Montserrat';
        ctx.fillStyle = 'white';
        // @ts-ignore
        ctx.fillText(value, labelX, labelY);
      });
      ctx.restore();
    }
  }
];
