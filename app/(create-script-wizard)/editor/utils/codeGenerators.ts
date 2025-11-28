import type { Component } from 'grapesjs';

export interface CanvasComponent {
  id: string;
  type: string;
  tagName: string;
  selector: string;
  componentId: string;
  traits: string[];
  attributes: Record<string, any>;
  classes: string[];
  innerHTML?: string;
}

export function generateChartJS(
  hasChartComponents: boolean,
  hasBarChartComponents: boolean,
  hasPieChartComponents: boolean
): string {
  return `
function initCharts() {

// Initialize regular charts
${hasChartComponents ? `initChartComponents('chart');` : ''}

// Initialize bar charts
${hasBarChartComponents ? `initChartComponents('bar-chart');` : ''}

// Initialize pie charts
${hasPieChartComponents ? `initChartComponents('pie-chart-json');` : ''}
}

// Generic chart initialization function
function initChartComponents(componentId) {
const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');

chartContainers.forEach(container => {
const canvas = container.querySelector('canvas');
if (!canvas) {
console.warn('[Chart] Canvas not found in container');
return;
}

// Get chart data from attributes
const chartType = container.getAttribute('data-chart-type') || getDefaultChartType(componentId);
const title = container.getAttribute('data-title') || getDefaultTitle(componentId);
const chartDataAttr = container.getAttribute('data-chart-data');

if (!chartDataAttr) {
console.warn('[Chart] No chart data found');
return;
}

try {
// Decode HTML entities
const decodedData = chartDataAttr
.replace(/&quot;/g, '"')
.replace(/&amp;/g, '&');
const chartData = JSON.parse(decodedData);

if (!chartData.length) {
return;
}

// Render appropriate chart type
renderChart(canvas, chartData, chartType, title, componentId);

} catch (error) {
console.error('[Chart] Error creating ' + componentId + ':', error);
}
});
}

function getDefaultChartType(componentId) {
const types = {
'chart': 'line',
'bar-chart': 'bar',
'pie-chart-json': 'pie'
};
return types[componentId] || 'line';
}

function getDefaultTitle(componentId) {
const titles = {
'chart': 'My Chart',
'bar-chart': 'My Bar Chart',
'pie-chart-json': 'My Pie Chart'
};
return titles[componentId] || 'My Chart';
}

// Main chart rendering function
function renderChart(canvas, chartData, chartType, title, componentId) {
const ctx = canvas.getContext('2d');
if (!ctx) {
console.error('Canvas context not available');
return;
}

// Destroy existing chart if any
if (canvas.chartInstance) {
canvas.chartInstance.destroy();
}

const validLayers = chartData.filter(layer =>
layer.points && Array.isArray(layer.points) && layer.points.length > 0
);

if (validLayers.length === 0) {
console.warn('No valid data for chart');
// Draw placeholder
ctx.fillStyle = '#4a5568';
ctx.font = '16px Arial';
ctx.textAlign = 'center';
ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
return;
}

let config;

if (componentId === 'pie-chart-json') {
// Pie/Doughnut chart
const layer = validLayers[0];
config = {
type: chartType,
data: {
labels: layer.points.map(p => p.label),
datasets: [{
data: layer.points.map(p => p.value),
backgroundColor: layer.points.map(p => p.color || layer.color),
borderColor: '#ffffff',
borderWidth: 2,
hoverOffset: 8
}]
},
options: getPieChartOptions(title)
};
} else if (componentId === 'bar-chart') {
// Bar chart
const labels = validLayers[0].points.map(p => p.label);
const datasets = validLayers.map(layer => ({
label: layer.name,
data: layer.points.map(p => p.value),
backgroundColor: layer.points.map(p => layer.color + '80'),
borderColor: layer.color,
borderWidth: 2,
borderRadius: 4,
borderSkipped: false,
}));

config = {
type: 'bar',
data: { labels, datasets },
options: getBarChartOptions(title, chartType)
};
} else {
// Line/Bar chart
const labels = validLayers[0].points.map(p => p.label);
const datasets = validLayers.map(layer => ({
label: layer.name,
data: layer.points.map(p => p.value),
backgroundColor: layer.points.map(p =>
chartType === 'bar-bg' ? (p.color || layer.color) + '80' :
(chartType === 'bar' ? (p.color || layer.color) + '80' : (p.color || layer.color) + '40')
),
borderColor: layer.color,
borderWidth: chartType === 'line' ? 3 : 2,
fill: chartType === 'line' || chartType === 'bar-bg',
tension: chartType === 'line' ? 0.4 : 0,
pointBackgroundColor: layer.color,
pointBorderColor: '#ffffff',
pointBorderWidth: 2
}));

let finalChartType = chartType;
if (chartType === 'table' || chartType === 'main-text') {
finalChartType = 'bar';
}

config = {
type: finalChartType === 'line' ? 'line' : 'bar',
data: { labels, datasets },
options: getLineChartOptions(title, chartType, finalChartType)
};
}

try {
canvas.chartInstance = new Chart(ctx, config);
} catch (error) {
console.error('Error creating chart:', error);
}
}

// Chart options configurations
function getLineChartOptions(title, originalType, finalType) {
const showLegend = originalType !== 'table' && originalType !== 'main-text';
const showAxes = originalType !== 'table' && originalType !== 'main-text';

return {
responsive: true,
maintainAspectRatio: false,
plugins: {
title: {
display: true,
text: title,
color: '#ffffff',
font: { size: 16, weight: 'bold' }
},
legend: {
display: showLegend,
position: 'top',
labels: {
color: '#ffffff',
pointStyle: 'circle',
usePointStyle: true,
padding: 20,
font: { size: 12 }
}
}
},
scales: {
x: {
display: showAxes,
ticks: { color: '#ffffff' },
grid: { color: '#4a5568' }
},
y: {
display: showAxes,
ticks: { color: '#ffffff' },
grid: { color: '#4a5568' }
}
},
elements: {
line: {
tension: finalType === 'line' ? 0.4 : 0
}
},
interaction: {
intersect: false,
mode: 'index'
},
animations: {
tension: {
duration: 1000,
easing: 'linear'
}
}
};
}

function getBarChartOptions(title, chartType) {
return {
responsive: true,
maintainAspectRatio: false,
indexAxis: chartType === 'horizontal' ? 'y' : 'x',
plugins: {
title: {
display: true,
text: title,
color: '#ffffff',
font: { size: 16, weight: 'bold' }
},
legend: {
display: true,
position: 'top',
labels: {
color: '#ffffff',
pointStyle: 'circle',
usePointStyle: true,
padding: 20,
font: { size: 12 }
}
}
},
scales: {
x: {
display: chartType !== 'horizontal',
ticks: { color: '#ffffff' },
grid: { color: '#4a5568' }
},
y: {
display: chartType === 'horizontal',
ticks: { color: '#ffffff' },
grid: { color: '#4a5568' },
beginAtZero: true
}
},
elements: {
bar: {
borderRadius: 4
}
}
};
}

function getPieChartOptions(title) {
return {
responsive: true,
maintainAspectRatio: false,
plugins: {
title: {
display: true,
text: title,
color: '#ffffff',
font: { size: 16, weight: 'bold' }
},
legend: {
display: true,
position: 'top',
labels: {
color: '#ffffff',
padding: 20,
font: { size: 12 }
}
},
tooltip: {
callbacks: {
label: function(context) {
const label = context.label || '';
const value = context.parsed;
const total = context.dataset.data.reduce((a, b) => a + b, 0);
const percentage = Math.round((value / total) * 100);
return \`\${label}: \${value} (\${percentage}%)\`;
}
}
}
}
};
}

// Initialize charts when everything is ready
function initializeCharts() {
if (typeof Chart === 'undefined') {
setTimeout(initializeCharts, 100);
return;
}

setTimeout(initCharts, 100);
}

// Start chart initialization
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', initializeCharts);
} else {
initializeCharts();
}`;
}

export function generateWidgetJS(
  canvasComponents: any[]
  // hasAnyChartComponents: boolean, // Флаги оставлены для совместимости сигнатуры, но здесь не используются
  // hasChartComponents: boolean,
  // hasBarChartComponents: boolean,
  // hasPieChartComponents: boolean
): string {
  return `
/**
 * WIDGET CONTROLLER (index.js)
 * Connects WZ library events to the UI.
 * Executes immediately, mirroring the reference test file structure.
 */

// --- 1. CONFIGURATION ---
// A. Bind Components
WZ.bindComponents(function (components) {
    console.log("✅ [WZ] Components connected:", components);
    
    if (components && components.length > 0) {
        // Immediately fetch data for bound components
        components.forEach(comp => fetchAndProcess(comp.name));
    }
});

// B. Get Widget Info (Diagnostic)
WZ.getWidget(function (widget) {
    console.log("ℹ️ [WZ] Widget Info:", widget);
});

// C. Get Components Info (Diagnostic)
WZ.getComponents(function (components) {
    console.log("ℹ️ [WZ] Raw Components List:", components);
});

// D. Event Listener (Filters & Updates)
WZ.addEventListener('*', function(event) {
    console.log("📨 [WZ] Got event:", event);
    
    try {
        const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        
        // Handle Filter Events
        if (eventData.type === "FILTER_MAPPING_DATA") {
             console.log("🔍 [WZ] Filter event detected");
             // Refresh all known components with new filters
             canvasComponents.forEach(comp => {
                 fetchAndProcess(comp.componentId, eventData.filters || []);
             });
        }
    } catch (e) {
        console.error("❌ [WZ] Event parsing error:", e);
    }
});

// --- 2. HELPER: DATA FETCHING & BRIDGE ---
function fetchAndProcess(componentName, filters = []) {
    console.log("📡 [WZ] Fetching data for:", componentName);

    if (typeof window.WZ === 'undefined') {
        console.warn("⚠️ [WZ] Library not ready.");
        return;
    }

    WZ.getMappingDataByFilter(componentName, { filters: filters }, function(response) {
        console.log("📥 [WZ] Data received for:", componentName);

        const content = response?.[0]?.content;
        if (!content) {
             // Optional: clear component if no data
             return;
        }

        // 1. Prepare Data
        const values = content.map(row => Array.isArray(row) ? row[0] : row).filter(v => v != null);
        
        // 2. Find Config
        const canvasComp = canvasComponents.find(c => c.componentId === componentName);
        
        // 3. Send to UI (HTML Script)
        // We assume window.uiRenderComponent is defined in the main HTML file
        if (canvasComp && typeof window.uiRenderComponent === 'function') {
            window.uiRenderComponent(canvasComp, values);
        } else {
            console.warn("⚠️ UI Bridge function 'window.uiRenderComponent' not found.");
        }
    });
}

// --- 3. WZ EXECUTION (Immediate) ---

`;
}

export function normalizeHTMLWithCharts(
  html: string,
  name: string,
  hasAnyChartComponents: boolean
): string {
  if (html.includes('<!DOCTYPE') && html.includes('<head>')) {
    return html;
  }

  let bodyContent = html;
  if (html.includes('<body>')) {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
    if (bodyMatch) {
      bodyContent = bodyMatch[1];
    }
  }

  const hasPasswordComponent = /password-input-container/.test(bodyContent);
  const hasTextInputComponent = /text-input-container/.test(bodyContent);
  const hasTabsComponents = /tabs-wrapper/.test(bodyContent);
  const hasNumberComponent = /mui-number-input-wrapper/.test(bodyContent);
  // --- СКРИПТЫ ДЛЯ UI (Tabs, Password, Input) ---

  const numberScript = hasNumberComponent
    ? `<script>
  (function() {
    function initNumberInputs() {
      const wrappers = document.querySelectorAll('.mui-number-input-wrapper');
      if (!wrappers.length) return;

      wrappers.forEach(wrapper => {
        const inputEl = wrapper.querySelector('.mui-number-input');
        const upArrow = wrapper.querySelector('.mui-number-arrow-up');
        const downArrow = wrapper.querySelector('.mui-number-arrow-down');

        // Проверка инициализации
        if (!inputEl || (!upArrow && !downArrow) || wrapper._numberInit) return;
        wrapper._numberInit = true;

        const changeValue = (delta) => {
          if (inputEl.disabled) return;

          // 1. Считываем текущее значение
          let currentVal = parseFloat(inputEl.value);
          if (isNaN(currentVal)) currentVal = 0;

          // 2. Считываем шаг (step)
          const stepAttr = inputEl.getAttribute('step');
          const step = (stepAttr && stepAttr !== '') ? parseFloat(stepAttr) : 1;

          // 3. Считываем min/max с проверкой на пустую строку
          const minAttr = inputEl.getAttribute('min');
          const maxAttr = inputEl.getAttribute('max');

          // Если атрибут пустой или отсутствует, используем бесконечность
          const min = (minAttr !== null && minAttr !== '') ? parseFloat(minAttr) : -Infinity;
          const max = (maxAttr !== null && maxAttr !== '') ? parseFloat(maxAttr) : Infinity;

          // 4. Вычисляем новое значение
          let newVal = currentVal + (delta * step);

          // 5. Ограничиваем
          if (newVal > max) newVal = max;
          if (newVal < min) newVal = min;

          // 6. Исправляем ошибки плавающей точки (0.1 + 0.2)
          newVal = Math.round(newVal * 10000) / 10000;

          // 7. Применяем и вызываем события
          inputEl.value = newVal;
          inputEl.dispatchEvent(new Event('input', { bubbles: true }));
          inputEl.dispatchEvent(new Event('change', { bubbles: true }));
        };

        // Обработчик клика с остановкой всплытия (важно для редактора)
        const handleArrowClick = (e, delta) => {
          e.preventDefault();
          e.stopPropagation(); // Останавливает выделение компонента в редакторе
          changeValue(delta);
        };

        if (upArrow) {
          upArrow.addEventListener('click', (e) => handleArrowClick(e, 1));
        }

        if (downArrow) {
          downArrow.addEventListener('click', (e) => handleArrowClick(e, -1));
        }
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initNumberInputs);
    } else {
      initNumberInputs();
    }
  })();
</script>
`
    : '';

  const tabsScript = hasTabsComponents
    ? `<script>
// Tabs functionality
function initTabsStandalone() {
  const tabWrappers = document.querySelectorAll('.tabs-wrapper');

  tabWrappers.forEach(wrapper => {
    const tabButtons = wrapper.querySelectorAll('.tab-button');
    const tabPanes = wrapper.querySelectorAll('.tab-pane');

    function switchTab(tabId) {
      if (!tabId) return;

      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));

      const targetBtn = wrapper.querySelector('.tab-button[data-tab="' + tabId + '"]');
      const targetPane = wrapper.querySelector('.tab-pane[data-tab="' + tabId + '"]');

      if (targetBtn) targetBtn.classList.add('active');
      if (targetPane) targetPane.classList.add('active');
    }

    wrapper.addEventListener('click', function(e) {
      const tabBtn = e.target.closest('.tab-button');
      if (!tabBtn) return;

      const tabId = tabBtn.getAttribute('data-tab');
      switchTab(tabId);

      e.preventDefault();
      e.stopPropagation();
    });

    const hasActive = wrapper.querySelector('.tab-button.active');
    if (!hasActive && tabButtons.length > 0) {
      const firstTabId = tabButtons[0].getAttribute('data-tab');
      switchTab(firstTabId);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTabsStandalone);
} else {
  initTabsStandalone();
}
</script>`
    : '';

  const passwordScript = hasPasswordComponent
    ? `<script>
(function() {
  function initPasswordToggles() {
    const containers = document.querySelectorAll('.password-input-container');
    if (!containers.length) return;
    containers.forEach(container => {
      const inputEl = container.querySelector('.password-input');
      const toggleEl = container.querySelector('.password-toggle');
      if (!inputEl || !toggleEl || toggleEl._passwordInit) return;
      toggleEl._passwordInit = true;
      if (container.hasAttribute('data-placeholder')) {
        inputEl.placeholder = container.getAttribute('data-placeholder') || '';
      }
      const footerEl = container.querySelector('.password-footer-link');
      if (footerEl && container.hasAttribute('data-footer-text')) {
        footerEl.textContent = container.getAttribute('data-footer-text') || '';
      }
      const iconEl = container.querySelector('.password-toggle-icon');
      if (iconEl && container.hasAttribute('data-select-image')) {
        iconEl.src = container.getAttribute('data-select-image') || iconEl.src;
      }
      if (container.hasAttribute('data-show-toggle')) {
        toggleEl.style.display = 'inline-block';
      } else {
        toggleEl.style.display = 'none';
      }
      toggleEl.addEventListener('click', () => {
        inputEl.type = inputEl.type === 'password' ? 'text' : 'password';
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPasswordToggles);
  } else {
    initPasswordToggles();
  }
})();
</script>`
    : '';

  const textInputScript = hasTextInputComponent
    ? `<script>
(function() {
  function initTextInput() {
    const containers = document.querySelectorAll('.text-input-container');
    containers.forEach(container => {
      if (container._textInputInit) return;
      container._textInputInit = true;
      const toggleEl = container.querySelector('.text-input-toggle'); 
      if (!toggleEl) return;
      let inputEl = container.querySelector('.text-input, .text-input-multiline');
      if (!inputEl) return;
      const placeholder = container.getAttribute('data-placeholder') || inputEl.placeholder || 'Enter text';
      const iconSrc = container.getAttribute('data-selectimage');
      const iconEl = toggleEl.querySelector('.text-input-icon');
      if (iconEl && iconSrc) iconEl.src = iconSrc;
      function toggleInputType(e) {
        e.preventDefault();
        e.stopPropagation();
        const currentEl = container.querySelector('.text-input, .text-input-multiline');
        if (!currentEl) return;
        const isTextarea = currentEl.tagName === 'TEXTAREA';
        const newTag = isTextarea ? 'input' : 'textarea';
        const newClass = isTextarea ? 'text-input' : 'text-input-multiline';
        const newEl = document.createElement(newTag);
        newEl.className = newClass;
        newEl.id = currentEl.id;
        if (!isTextarea) { newEl.type = 'text'; }
        newEl.placeholder = placeholder;
        newEl.value = currentEl.value;
        newEl.style.cssText = currentEl.style.cssText; 
        currentEl.replaceWith(newEl);
      }
      toggleEl.addEventListener('click', toggleInputType);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTextInput);
  } else {
    initTextInput();
  }
})();
</script>`
    : '';

  //   const tabsScript = `<script>
  // function initTabsStandalone() {
  //   const tabWrappers = document.querySelectorAll('.tabs-wrapper');
  //   tabWrappers.forEach(wrapper => {
  //     const tabButtons = wrapper.querySelectorAll('.tab-button');
  //     const tabPanes = wrapper.querySelectorAll('.tab-pane');
  //     function switchTab(tabId) {
  //       if (!tabId) return;
  //       tabButtons.forEach(btn => btn.classList.remove('active'));
  //       tabPanes.forEach(pane => pane.classList.remove('active'));
  //       const targetBtn = wrapper.querySelector('.tab-button[data-tab="' + tabId + '"]');
  //       const targetPane = wrapper.querySelector('.tab-pane[data-tab="' + tabId + '"]');
  //       if (targetBtn) targetBtn.classList.add('active');
  //       if (targetPane) targetPane.classList.add('active');
  //     }
  //     wrapper.addEventListener('click', function(e) {
  //       const tabBtn = e.target.closest('.tab-button');
  //       if (!tabBtn) return;
  //       const tabId = tabBtn.getAttribute('data-tab');
  //       switchTab(tabId);
  //       e.preventDefault();
  //       e.stopPropagation();
  //     });
  //     const hasActive = wrapper.querySelector('.tab-button.active');
  //     if (!hasActive && tabButtons.length > 0) {
  //       const firstTabId = tabButtons[0].getAttribute('data-tab');
  //       switchTab(firstTabId);
  //     }
  //   });
  // }
  // if (document.readyState === 'loading') {
  //   document.addEventListener('DOMContentLoaded', initTabsStandalone);
  // } else {
  //   initTabsStandalone();
  // }
  // </script>`;

  // --- СКРИПТ ДЛЯ ЧАРТОВ (Взято из вашего старого кода) ---

  const chartScript = hasAnyChartComponents
    ? `<script>
(function() {
  // Main Initialization
  function initializeCharts() {
    if (typeof Chart === 'undefined') {
      setTimeout(initializeCharts, 100);
      return;
    }
    setTimeout(initCharts, 100);
  }

  function initCharts() {
    // Initialize all chart types
    initChartComponents('chart');
    initChartComponents('bar-chart');
    initChartComponents('pie-chart-json');
  }

  // Generic chart initialization function
  function initChartComponents(componentId) {
    const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');
    
    chartContainers.forEach(container => {
      const canvas = container.querySelector('canvas');
      if (!canvas) {
        console.warn('[Chart] Canvas not found in container');
        return;
      }

      const chartType = container.getAttribute('data-chart-type') || getDefaultChartType(componentId);
      const title = container.getAttribute('data-title') || getDefaultTitle(componentId);
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      if (!chartDataAttr) {
        console.warn('[Chart] No chart data found for', componentId);
        return;
      }

      try {
        const decodedData = chartDataAttr.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        const chartData = JSON.parse(decodedData);
        
        if (!chartData.length) return;

        renderChart(canvas, chartData, chartType, title, componentId);
        
      } catch (error) {
        console.error('[Chart] Error creating ' + componentId + ':', error);
      }
    });
  }

  function getDefaultChartType(componentId) {
    const types = { 'chart': 'line', 'bar-chart': 'bar', 'pie-chart-json': 'pie' };
    return types[componentId] || 'line';
  }

  function getDefaultTitle(componentId) {
    const titles = { 'chart': 'My Chart', 'bar-chart': 'My Bar Chart', 'pie-chart-json': 'My Pie Chart' };
    return titles[componentId] || 'My Chart';
  }

  // Main chart rendering function
  function renderChart(canvas, chartData, chartType, title, componentId) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.chartInstance) {
      canvas.chartInstance.destroy();
    }

    const validLayers = chartData.filter(layer =>
      layer.points && Array.isArray(layer.points) && layer.points.length > 0
    );

    if (validLayers.length === 0) {
      ctx.fillStyle = '#4a5568';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
      return;
    }

    let config;
    
    if (componentId === 'pie-chart-json') {
      const layer = validLayers[0];
      config = {
        type: chartType,
        data: {
          labels: layer.points.map(p => p.label),
          datasets: [{
            data: layer.points.map(p => p.value),
            backgroundColor: layer.points.map(p => p.color || layer.color),
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverOffset: 8
          }]
        },
        options: getPieChartOptions(title)
      };
    } else if (componentId === 'bar-chart') {
      const labels = validLayers[0].points.map(p => p.label);
      const datasets = validLayers.map(layer => ({
        label: layer.name,
        data: layer.points.map(p => p.value),
        backgroundColor: layer.points.map(p => layer.color + '80'),
        borderColor: layer.color,
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      }));
      
      config = {
        type: 'bar',
        data: { labels, datasets },
        options: getBarChartOptions(title, chartType)
      };
    } else {
      const labels = validLayers[0].points.map(p => p.label);
      const datasets = validLayers.map(layer => ({
        label: layer.name,
        data: layer.points.map(p => p.value),
        backgroundColor: layer.points.map(p => 
          chartType === 'bar-bg' ? (p.color || layer.color) + '80' :
          (chartType === 'bar' ? (p.color || layer.color) + '80' : (p.color || layer.color) + '40')
        ),
        borderColor: layer.color,
        borderWidth: chartType === 'line' ? 3 : 2,
        fill: chartType === 'line' || chartType === 'bar-bg',
        tension: chartType === 'line' ? 0.4 : 0,
        pointBackgroundColor: layer.color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2
      }));

      let finalChartType = chartType;
      if (chartType === 'table' || chartType === 'main-text') {
        finalChartType = 'bar';
      }

      config = {
        type: finalChartType === 'line' ? 'line' : 'bar',
        data: { labels, datasets },
        options: getLineChartOptions(title, chartType, finalChartType)
      };
    }

    try {
      canvas.chartInstance = new Chart(ctx, config);
    } catch (error) {
      console.error('Error creating chart:', error);
    }
  }

  function getLineChartOptions(title, originalType, finalType) {
    const showLegend = originalType !== 'table' && originalType !== 'main-text';
    const showAxes = originalType !== 'table' && originalType !== 'main-text';
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: { display: true, text: title, color: '#ffffff', font: { size: 16, weight: 'bold' } },
        legend: { 
          display: showLegend, 
          position: 'top', 
          labels: { color: '#ffffff', pointStyle: 'circle', usePointStyle: true, padding: 20, font: { size: 12 } } 
        }
      },
      scales: {
        x: { display: showAxes, ticks: { color: '#ffffff' }, grid: { color: '#4a5568' } },
        y: { display: showAxes, ticks: { color: '#ffffff' }, grid: { color: '#4a5568' } }
      },
      elements: { line: { tension: finalType === 'line' ? 0.4 : 0 } },
      interaction: { intersect: false, mode: 'index' },
      animations: { tension: { duration: 1000, easing: 'linear' } }
    };
  }

  function getBarChartOptions(title, chartType) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: chartType === 'horizontal' ? 'y' : 'x',
      plugins: {
        title: { display: true, text: title, color: '#ffffff', font: { size: 16, weight: 'bold' } },
        legend: { display: true, position: 'top', labels: { color: '#ffffff', pointStyle: 'circle', usePointStyle: true, padding: 20, font: { size: 12 } } }
      },
      scales: {
        x: { display: chartType !== 'horizontal', ticks: { color: '#ffffff' }, grid: { color: '#4a5568' } },
        y: { display: chartType === 'horizontal', ticks: { color: '#ffffff' }, grid: { color: '#4a5568' }, beginAtZero: true }
      },
      elements: { bar: { borderRadius: 4 } }
    };
  }

  function getPieChartOptions(title) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: { display: true, text: title, color: '#ffffff', font: { size: 16, weight: 'bold' } },
        legend: { display: true, position: 'top', labels: { color: '#ffffff', padding: 20, font: { size: 12 } } },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = Math.round((value / total) * 100);
              return \`\${label}: \${value} (\${percentage}%)\`;
            }
          }
        }
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCharts);
  } else {
    initializeCharts();
  }
})();
</script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="index.css">
  <script src="wz.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
  <script src="index.js"></script>
</head>
<style>
  body { 
    margin: 0; 
    padding: 20px; 
    background-color: #3D3AB81A;
    font-family: system-ui, -apple-system, sans-serif;
    height:100%;
  }
</style>
<body>
${bodyContent}
</body>
${chartScript}
${tabsScript}
${passwordScript}
${textInputScript}
${numberScript}
</html>`;
}

export function collectCanvasComponents(
  comp: Component,
  components: CanvasComponent[]
): void {
  const id = comp.getId();
  const type = comp.get('type') || 'component';
  const tagName = comp.get('tagName') || 'div';
  const selector = comp.get('selector') || `#${id}`;
  const componentId = comp.getAttributes()['data-component-id'] || '';
  const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
  const attributes = comp.getAttributes() || {};
  const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
  const innerHTML = comp.getInnerHTML();

  if (componentId) {
    components.push({
      id,
      type: type.toLowerCase(),
      tagName: tagName.toLowerCase(),
      selector,
      componentId,
      traits,
      attributes,
      classes,
      innerHTML
    });
  }

  comp.get('components')?.forEach((child: Component) => {
    collectCanvasComponents(child, components);
  });
}

export function hasChartComponents(canvasComponents: CanvasComponent[]): {
  hasAny: boolean;
  hasChart: boolean;
  hasBarChart: boolean;
  hasPieChart: boolean;
} {
  const hasChart = canvasComponents.some(
    (comp) => comp.componentId === 'chart'
  );
  const hasBarChart = canvasComponents.some(
    (comp) => comp.componentId === 'bar-chart'
  );
  const hasPieChart = canvasComponents.some(
    (comp) => comp.componentId === 'pie-chart-json'
  );
  const hasAny = hasChart || hasBarChart || hasPieChart;

  return { hasAny, hasChart, hasBarChart, hasPieChart };
}

// import type { Component } from 'grapesjs';

// export interface CanvasComponent {
//   id: string;
//   type: string;
//   tagName: string;
//   selector: string;
//   componentId: string;
//   traits: string[];
//   attributes: Record<string, any>;
//   classes: string[];
//   innerHTML?: string;
// }

// export function generateChartJS(
//   hasChartComponents: boolean,
//   hasBarChartComponents: boolean,
//   hasPieChartComponents: boolean
// ): string {
//   return `
//   function initCharts() {

//     // Initialize regular charts
//     ${hasChartComponents ? `initChartComponents('chart');` : ''}

//     // Initialize bar charts
//     ${hasBarChartComponents ? `initChartComponents('bar-chart');` : ''}

//     // Initialize pie charts
//     ${hasPieChartComponents ? `initChartComponents('pie-chart-json');` : ''}
//   }

//   // Generic chart initialization function
//   function initChartComponents(componentId) {
//     const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');

//     chartContainers.forEach(container => {
//       const canvas = container.querySelector('canvas');
//       if (!canvas) {
//         console.warn('[Chart] Canvas not found in container');
//         return;
//       }

//       // Get chart data from attributes
//       const chartType = container.getAttribute('data-chart-type') || getDefaultChartType(componentId);
//       const title = container.getAttribute('data-title') || getDefaultTitle(componentId);
//       const chartDataAttr = container.getAttribute('data-chart-data');

//       if (!chartDataAttr) {
//         console.warn('[Chart] No chart data found');
//         return;
//       }

//       try {
//         // Decode HTML entities
//         const decodedData = chartDataAttr
//           .replace(/&quot;/g, '"')
//           .replace(/&amp;/g, '&');
//         const chartData = JSON.parse(decodedData);

//         if (!chartData.length) {
//           return;
//         }

//         // Render appropriate chart type
//         renderChart(canvas, chartData, chartType, title, componentId);

//       } catch (error) {
//         console.error('[Chart] Error creating ' + componentId + ':', error);
//       }
//     });
//   }

//   function getDefaultChartType(componentId) {
//     const types = {
//       'chart': 'line',
//       'bar-chart': 'bar',
//       'pie-chart-json': 'pie'
//     };
//     return types[componentId] || 'line';
//   }

//   function getDefaultTitle(componentId) {
//     const titles = {
//       'chart': 'My Chart',
//       'bar-chart': 'My Bar Chart',
//       'pie-chart-json': 'My Pie Chart'
//     };
//     return titles[componentId] || 'My Chart';
//   }

//   // Main chart rendering function
//   function renderChart(canvas, chartData, chartType, title, componentId) {
//     const ctx = canvas.getContext('2d');
//     if (!ctx) {
//       console.error('Canvas context not available');
//       return;
//     }

//     // Destroy existing chart if any
//     if (canvas.chartInstance) {
//       canvas.chartInstance.destroy();
//     }

//     const validLayers = chartData.filter(layer =>
//       layer.points && Array.isArray(layer.points) && layer.points.length > 0
//     );

//     if (validLayers.length === 0) {
//       console.warn('No valid data for chart');
//       // Draw placeholder
//       ctx.fillStyle = '#4a5568';
//       ctx.font = '16px Arial';
//       ctx.textAlign = 'center';
//       ctx.fillText('No chart data available', canvas.width / 2, canvas.height / 2);
//       return;
//     }

//     let config;

//     if (componentId === 'pie-chart-json') {
//       // Pie/Doughnut chart
//       const layer = validLayers[0];
//       config = {
//         type: chartType,
//         data: {
//           labels: layer.points.map(p => p.label),
//           datasets: [{
//             data: layer.points.map(p => p.value),
//             backgroundColor: layer.points.map(p => p.color || layer.color),
//             borderColor: '#ffffff',
//             borderWidth: 2,
//             hoverOffset: 8
//           }]
//         },
//         options: getPieChartOptions(title)
//       };
//     } else if (componentId === 'bar-chart') {
//       // Bar chart
//       const labels = validLayers[0].points.map(p => p.label);
//       const datasets = validLayers.map(layer => ({
//         label: layer.name,
//         data: layer.points.map(p => p.value),
//         backgroundColor: layer.points.map(p => layer.color + '80'),
//         borderColor: layer.color,
//         borderWidth: 2,
//         borderRadius: 4,
//         borderSkipped: false,
//       }));

//       config = {
//         type: 'bar',
//         data: { labels, datasets },
//         options: getBarChartOptions(title, chartType)
//       };
//     } else {
//       // Line/Bar chart
//       const labels = validLayers[0].points.map(p => p.label);
//       const datasets = validLayers.map(layer => ({
//         label: layer.name,
//         data: layer.points.map(p => p.value),
//         backgroundColor: layer.points.map(p =>
//           chartType === 'bar-bg' ? (p.color || layer.color) + '80' :
//           (chartType === 'bar' ? (p.color || layer.color) + '80' : (p.color || layer.color) + '40')
//         ),
//         borderColor: layer.color,
//         borderWidth: chartType === 'line' ? 3 : 2,
//         fill: chartType === 'line' || chartType === 'bar-bg',
//         tension: chartType === 'line' ? 0.4 : 0,
//         pointBackgroundColor: layer.color,
//         pointBorderColor: '#ffffff',
//         pointBorderWidth: 2
//       }));

//       let finalChartType = chartType;
//       if (chartType === 'table' || chartType === 'main-text') {
//         finalChartType = 'bar';
//       }

//       config = {
//         type: finalChartType === 'line' ? 'line' : 'bar',
//         data: { labels, datasets },
//         options: getLineChartOptions(title, chartType, finalChartType)
//       };
//     }

//     try {
//       canvas.chartInstance = new Chart(ctx, config);
//     } catch (error) {
//       console.error('Error creating chart:', error);
//     }
//   }

//   // Chart options configurations
//   function getLineChartOptions(title, originalType, finalType) {
//     const showLegend = originalType !== 'table' && originalType !== 'main-text';
//     const showAxes = originalType !== 'table' && originalType !== 'main-text';

//     return {
//       responsive: true,
//       maintainAspectRatio: false,
//       plugins: {
//         title: {
//           display: true,
//           text: title,
//           color: '#ffffff',
//           font: { size: 16, weight: 'bold' }
//         },
//         legend: {
//           display: showLegend,
//           position: 'top',
//           labels: {
//             color: '#ffffff',
//             pointStyle: 'circle',
//             usePointStyle: true,
//             padding: 20,
//             font: { size: 12 }
//           }
//         }
//       },
//       scales: {
//         x: {
//           display: showAxes,
//           ticks: { color: '#ffffff' },
//           grid: { color: '#4a5568' }
//         },
//         y: {
//           display: showAxes,
//           ticks: { color: '#ffffff' },
//           grid: { color: '#4a5568' }
//         }
//       },
//       elements: {
//         line: {
//           tension: finalType === 'line' ? 0.4 : 0
//         }
//       },
//       interaction: {
//         intersect: false,
//         mode: 'index'
//       },
//       animations: {
//         tension: {
//           duration: 1000,
//           easing: 'linear'
//         }
//       }
//     };
//   }

//   function getBarChartOptions(title, chartType) {
//     return {
//       responsive: true,
//       maintainAspectRatio: false,
//       indexAxis: chartType === 'horizontal' ? 'y' : 'x',
//       plugins: {
//         title: {
//           display: true,
//           text: title,
//           color: '#ffffff',
//           font: { size: 16, weight: 'bold' }
//         },
//         legend: {
//           display: true,
//           position: 'top',
//           labels: {
//             color: '#ffffff',
//             pointStyle: 'circle',
//             usePointStyle: true,
//             padding: 20,
//             font: { size: 12 }
//           }
//         }
//       },
//       scales: {
//         x: {
//           display: chartType !== 'horizontal',
//           ticks: { color: '#ffffff' },
//           grid: { color: '#4a5568' }
//         },
//         y: {
//           display: chartType === 'horizontal',
//           ticks: { color: '#ffffff' },
//           grid: { color: '#4a5568' },
//           beginAtZero: true
//         }
//       },
//       elements: {
//         bar: {
//           borderRadius: 4
//         }
//       }
//     };
//   }

//   function getPieChartOptions(title) {
//     return {
//       responsive: true,
//       maintainAspectRatio: false,
//       plugins: {
//         title: {
//           display: true,
//           text: title,
//           color: '#ffffff',
//           font: { size: 16, weight: 'bold' }
//         },
//         legend: {
//           display: true,
//           position: 'top',
//           labels: {
//             color: '#ffffff',
//             padding: 20,
//             font: { size: 12 }
//           }
//         },
//         tooltip: {
//           callbacks: {
//             label: function(context) {
//               const label = context.label || '';
//               const value = context.parsed;
//               const total = context.dataset.data.reduce((a, b) => a + b, 0);
//               const percentage = Math.round((value / total) * 100);
//               return \`\${label}: \${value} (\${percentage}%)\`;
//             }
//           }
//         }
//       }
//     };
//   }

//   // Initialize charts when everything is ready
//   function initializeCharts() {
//     if (typeof Chart === 'undefined') {
//       setTimeout(initializeCharts, 100);
//       return;
//     }

//     setTimeout(initCharts, 100);
//   }

//   // Start chart initialization
//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', initializeCharts);
//   } else {
//     initializeCharts();
//   }`;
// }

// export function generateWidgetJS(
//   canvasComponents: any[],
//   hasAnyChartComponents: boolean,
//   hasChartComponents: boolean,
//   hasBarChartComponents: boolean,
//   hasPieChartComponents: boolean
// ): string {
//   const hasTabsComponents = canvasComponents.some(
//     (comp) => comp.type === 'tabs' || comp.classes.includes('tabs-wrapper')
//   );

//   return `// Universal Widget JS - Dynamic Components from Canvas
// (function() {

//   if (!window.WZ) {
//     console.error("WZ.js not loaded!");
//     return;
//   }

//   // Canvas components configuration
//   const canvasComponents = ${JSON.stringify(canvasComponents, null, 2)};

// ${hasAnyChartComponents ? generateChartJS(hasChartComponents, hasBarChartComponents, hasPieChartComponents) : ''}

// ${
//   hasTabsComponents
//     ? `
//   // Tabs functionality
//   function initTabsStandalone() {
//     const tabWrappers = document.querySelectorAll('.tabs-wrapper');

//     tabWrappers.forEach(wrapper => {
//       const tabButtons = wrapper.querySelectorAll('.tab-button');
//       const tabPanes = wrapper.querySelectorAll('.tab-pane');

//       function switchTab(tabId) {
//         if (!tabId) return;

//         tabButtons.forEach(btn => btn.classList.remove('active'));
//         tabPanes.forEach(pane => pane.classList.remove('active'));

//         const targetBtn = wrapper.querySelector('.tab-button[data-tab="' + tabId + '"]');
//         const targetPane = wrapper.querySelector('.tab-pane[data-tab="' + tabId + '"]');

//         if (targetBtn) targetBtn.classList.add('active');
//         if (targetPane) targetPane.classList.add('active');
//       }

//       wrapper.addEventListener('click', function(e) {
//         const tabBtn = e.target.closest('.tab-button');
//         if (!tabBtn) return;

//         const tabId = tabBtn.getAttribute('data-tab');
//         switchTab(tabId);

//         e.preventDefault();
//         e.stopPropagation();
//       });

//       // Активируем первую вкладку, если нет активных
//       const hasActive = wrapper.querySelector('.tab-button.active');
//       if (!hasActive && tabButtons.length > 0) {
//         const firstTabId = tabButtons[0].getAttribute('data-tab');
//         switchTab(firstTabId);
//       }
//     });
//   }`
//     : ''
// }

//   // Universal component rendering system
//   const componentSystem = {
//     // Base renderers for common types
//     baseRenderers: {
//       // Text elements
//       text: function(componentData, targetElement) {
//         if (componentData.value != null) {
//           targetElement.textContent = componentData.value;
//         }
//       },

//       // Buttons
//       button: function(componentData, targetElement) {
//         const label = targetElement.querySelector('.button-label') || targetElement;
//         if (componentData.value != null) {
//           label.textContent = componentData.value;
//         }
//       },

//       // Images
//       image: function(componentData, targetElement) {
//         if (componentData.value != null) {
//           targetElement.src = componentData.value;
//           if (!targetElement.alt) {
//             targetElement.alt = componentData.componentId;
//           }
//         }
//       },

//       // Input elements
//       input: function(componentData, targetElement) {
//         if (componentData.value != null) {
//           targetElement.value = componentData.value;
//         }
//       },

//       // Select elements
//       select: function(componentData, targetElement) {
//         if (Array.isArray(componentData.values)) {
//           targetElement.innerHTML = '';
//           componentData.values.forEach(function(value, index) {
//             const option = document.createElement('option');
//             option.value = value;
//             option.textContent = value;
//             if (index === 0) option.selected = true;
//             targetElement.appendChild(option);
//           });
//         } else if (componentData.value != null) {
//           targetElement.value = componentData.value;
//         }
//       },

//       // Links
//       link: function(componentData, targetElement) {
//         if (componentData.value != null) {
//           targetElement.href = componentData.value;
//         }
//         if (componentData.text != null) {
//           targetElement.textContent = componentData.text;
//         }
//       }${
//         hasAnyChartComponents
//           ? `,

//       // Chart component renderers
//       chart: function(componentData, targetElement) {
//         console.log('[Chart] Chart component detected, will be initialized separately');
//       },
//       'bar-chart': function(componentData, targetElement) {
//         console.log('[Chart] Bar Chart component detected, will be initialized separately');
//       },
//       'pie-chart-json': function(componentData, targetElement) {
//         console.log('[Chart] Pie Chart component detected, will be initialized separately');
//       }`
//           : ''
//       }
//     },

//     // Default universal renderer
//     defaultRenderer: function(componentData, targetElement) {

//       const tagName = targetElement.tagName.toLowerCase();
//       const isInputLike = ['input', 'textarea', 'select'].includes(tagName);
//       const isMedia = ['img', 'video', 'audio'].includes(tagName);
//       const isLink = tagName === 'a';

//       if (isInputLike && componentData.value != null) {
//         targetElement.value = componentData.value;
//       } else if (isMedia && componentData.value != null) {
//         targetElement.src = componentData.value;
//       } else if (isLink && componentData.value != null) {
//         targetElement.href = componentData.value;
//       } else if (componentData.value != null) {
//         targetElement.textContent = componentData.value;
//       }
//     },

//     // Get appropriate renderer for component
//     getRenderer: function(canvasComp) {
//       if (this.baseRenderers[canvasComp.type]) {
//         return this.baseRenderers[canvasComp.type];
//       }

//       if (this.baseRenderers[canvasComp.tagName]) {
//         return this.baseRenderers[canvasComp.tagName];
//       }

//       for (let i = 0; i < canvasComp.classes.length; i++) {
//         const className = canvasComp.classes[i];
//         if (this.baseRenderers[className]) {
//           return this.baseRenderers[className];
//         }
//       }

//       return this.defaultRenderer;
//     },

//     // Render single value
//     renderSingleValue: function(canvasComp, value, targetElement) {
//       ${
//         hasAnyChartComponents
//           ? `
//       // Skip chart components as they are handled separately
//       if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
//         return;
//       }`
//           : ''
//       }

//       const renderer = this.getRenderer(canvasComp);
//       const componentData = {
//         componentId: canvasComp.componentId,
//         value: value,
//         values: [value],
//         rowIndex: 0
//       };

//       renderer(componentData, targetElement);
//     },

//     // Render multiple values
//     renderMultipleValues: function(canvasComp, values, targetElement) {
//       ${
//         hasAnyChartComponents
//           ? `
//       // Skip chart components as they are handled separately
//       if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
//         return;
//       }`
//           : ''
//       }

//       const renderer = this.getRenderer(canvasComp);

//       if (canvasComp.tagName === 'select') {
//         const componentData = {
//           componentId: canvasComp.componentId,
//           values: values,
//           value: values[0]
//         };
//         renderer(componentData, targetElement);
//       } else {
//         this.createDynamicContainer(canvasComp, values, targetElement);
//       }
//     },

//     // Create container with dynamic elements
//     createDynamicContainer: function(canvasComp, values, originalElement) {
//       originalElement.style.display = 'none';

//       let container = document.getElementById('dynamic-' + canvasComp.componentId + '-container');
//       if (!container) {
//         container = document.createElement('div');
//         container.id = 'dynamic-' + canvasComp.componentId + '-container';
//         container.className = 'dynamic-container ' + canvasComp.componentId + '-container';
//         container.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; padding: 8px;';
//         originalElement.parentNode.insertBefore(container, originalElement.nextSibling);
//       } else {
//         container.innerHTML = '';
//       }

//       values.forEach(function(value, index) {
//         const element = originalElement.cloneNode(true);
//         element.id = canvasComp.componentId + '-' + index;
//         element.style.display = 'block';
//         element.style.flex = '0 1 auto';
//         element.style.opacity = '1';
//         element.style.visibility = 'visible';

//         const renderer = componentSystem.getRenderer(canvasComp);
//         const componentData = {
//           componentId: canvasComp.componentId,
//           value: value,
//           rowIndex: index
//         };

//         renderer(componentData, element);

//         // Add event handlers
//         if (['button', 'a', 'div', 'span'].includes(canvasComp.tagName)) {
//           element.addEventListener('click', function() {

//             WZ.event.emit('widget.data.update', {
//               targetWidgetId: 'ALL',
//               data: {
//                 componentId: canvasComp.componentId,
//                 value: value,
//                 rowIndex: index,
//                 eventType: 'click'
//               }
//             });
//           });
//         }

//         if (canvasComp.tagName === 'input') {
//           element.addEventListener('change', function(e) {
//             WZ.event.emit('widget.data.update', {
//               targetWidgetId: 'ALL',
//               data: {
//                 componentId: canvasComp.componentId,
//                 value: e.target.value,
//                 rowIndex: index,
//                 eventType: 'change'
//               }
//             });
//           });
//         }

//         container.appendChild(element);
//       });

//     }
//   };

//   // Main initialization logic
//   function initializeWidget() {

//     // Initialize WZ components
//     WZ.getComponents(function(components) {

//       WZ.getWidgetMappings(function(result) {
//         const mappings = result.mappings || [];

//         canvasComponents.forEach(function(canvasComp) {
//           ${
//             hasAnyChartComponents
//               ? `
//           // Skip chart components as they are already initialized
//           if (['chart', 'bar-chart', 'pie-chart-json'].includes(canvasComp.componentId)) {
//             console.log('[Chart] Skipping WZ initialization for chart component:', canvasComp.componentId);
//             return;
//           }`
//               : ''
//           }
//           processCanvasComponent(canvasComp, components, mappings);
//         });
//       });
//     });
//   }

//   // Process single canvas component
//   function processCanvasComponent(canvasComp, wzComponents, mappings) {

//     const wzComponent = findWZComponent(canvasComp, wzComponents);
//     if (!wzComponent) {
//       console.warn("[widget] WZ component not found for:", canvasComp.componentId);
//       return;
//     }

//     const mapping = findMapping(wzComponent, mappings);
//     if (!mapping) {
//       console.warn("[widget] Mapping not found for:", canvasComp.componentId);
//       return;
//     }

//     loadComponentData(canvasComp, wzComponent, mapping);
//   }

//   // Find WZ component
//   function findWZComponent(canvasComp, wzComponents) {
//     return wzComponents.find(function(wzComp) {
//       return wzComp.name === canvasComp.componentId ||
//              wzComp.id === canvasComp.componentId ||
//              wzComp.selector === canvasComp.selector;
//     });
//   }

//   // Find mapping
//   function findMapping(wzComponent, mappings) {
//     return mappings.find(function(m) {
//       return m.componentId === wzComponent.id ||
//              m.widgetTemplateMappingId === wzComponent.id;
//     });
//   }

//   // Load component data
//   function loadComponentData(canvasComp, wzComponent, mapping) {
//     WZ.getMappingData(wzComponent.name, function(response) {
//       const values = extractValues(response);

//       if (values.length === 0) {
//         console.warn("[widget] No data for:", canvasComp.componentId);
//         return;
//       }

//       const targetElement = document.querySelector(canvasComp.selector);
//       if (!targetElement) {
//         console.error("[widget] Element not found:", canvasComp.selector);
//         return;
//       }

//       if (values.length === 1) {
//         componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
//       } else {
//         componentSystem.renderMultipleValues(canvasComp, values, targetElement);
//       }
//     });
//   }

//   // Extract values from WZ response
//   function extractValues(response) {
//     let values = [];
//     if (Array.isArray(response) && response[0] && response[0].content) {
//       values = response[0].content.map(function(row) {
//         return Array.isArray(row) ? row[0] : row;
//       }).filter(function(value) {
//         return value != null;
//       });
//     }
//     return values;
//   }

//   // Filter event handling
//   WZ.addEventListener("*", function(event) {
//     try {
//       const eventData = JSON.parse(event.data);

//       if (eventData.type === "FILTER_MAPPING_DATA") {
//         handleFilterEvent(eventData);
//       }
//     } catch (error) {
//       console.error("[widget] Error processing WZ event:", error);
//     }
//   });

//   function handleFilterEvent(eventData) {
//     const compName = eventData.componentName;

//     WZ.getMappingDataByFilter(compName, {filters: eventData.filters}, function(data) {

//       const canvasComp = canvasComponents.find(function(comp) {
//         return comp.componentId === compName;
//       });
//       if (!canvasComp) return;

//       const targetElement = document.querySelector(canvasComp.selector);
//       if (!targetElement) return;

//       const values = extractValues(data);

//       if (values.length === 1) {
//         componentSystem.renderSingleValue(canvasComp, values[0], targetElement);
//       } else {
//         componentSystem.renderMultipleValues(canvasComp, values, targetElement);
//       }
//     });
//   }

//   // Universal API
//   window.widgetAPI = {
//     updateComponent: function(componentId, value) {
//       const canvasComp = canvasComponents.find(function(comp) {
//         return comp.componentId === componentId;
//       });
//       if (!canvasComp) {
//         console.warn("[widget] Component not found:", componentId);
//         return;
//       }

//       const targetElement = document.querySelector(canvasComp.selector);
//       if (!targetElement) {
//         console.error("[widget] Element not found:", canvasComp.selector);
//         return;
//       }

//       componentSystem.renderSingleValue(canvasComp, value, targetElement);
//     },

//     updateComponents: function(updates) {
//       updates.forEach(function(update) {
//         this.updateComponent(update.componentId, update.value);
//       }.bind(this));
//     },

//     getComponents: function() {
//       return canvasComponents;
//     },

//     getComponent: function(componentId) {
//       return canvasComponents.find(function(comp) {
//         return comp.componentId === componentId;
//       });
//     },

//     reloadData: function() {
//       initializeWidget();
//     },

//     addRenderer: function(componentType, renderFunction) {
//       componentSystem.baseRenderers[componentType] = renderFunction;
//     }${
//       hasAnyChartComponents
//         ? `,

//     // Chart-specific API methods
//     refreshCharts: function() {
//       if (typeof initCharts !== 'undefined') {
//         initCharts();
//       }
//     }`
//         : ''
//     }
//   };

//   // Start initialization
//   initializeWidget();
// })();`;
// }

// export function normalizeHTMLWithCharts(
//   html: string,
//   name: string,
//   hasAnyChartComponents: boolean
// ): string {
//   if (html.includes('<!DOCTYPE') && html.includes('<head>')) {
//     return html;
//   }

//   let bodyContent = html;
//   if (html.includes('<body>')) {
//     const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
//     if (bodyMatch) {
//       bodyContent = bodyMatch[1];
//     }
//   }

//   const hasPasswordComponent = /password-input-container/.test(bodyContent);
//   const hasTextInputComponent = /text-input-container/.test(bodyContent);

//   const passwordScript = hasPasswordComponent
//     ? `<script>
// (function() {
//   function initPasswordToggles() {
//     const containers = document.querySelectorAll('.password-input-container');
//     if (!containers.length) return;

//     containers.forEach(container => {
//       const inputEl = container.querySelector('.password-input');
//       const toggleEl = container.querySelector('.password-toggle');
//       if (!inputEl || !toggleEl || toggleEl._passwordInit) return;

//       toggleEl._passwordInit = true;

//       // Data attributes
//       if (container.hasAttribute('data-placeholder')) {
//         inputEl.placeholder = container.getAttribute('data-placeholder') || '';
//       }
//       const footerEl = container.querySelector('.password-footer-link');
//       if (footerEl && container.hasAttribute('data-footer-text')) {
//         footerEl.textContent = container.getAttribute('data-footer-text') || '';
//       }
//       const iconEl = container.querySelector('.password-toggle-icon');
//       if (iconEl && container.hasAttribute('data-select-image')) {
//         iconEl.src = container.getAttribute('data-select-image') || iconEl.src;
//       }
//       if (container.hasAttribute('data-show-toggle')) {
//         toggleEl.style.display = 'inline-block';
//       } else {
//         toggleEl.style.display = 'none';
//       }

//       // Toggle functionality
//       toggleEl.addEventListener('click', () => {
//         inputEl.type = inputEl.type === 'password' ? 'text' : 'password';
//       });
//     });
//   }

//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', initPasswordToggles);
//   } else {
//     initPasswordToggles();
//   }
// })();
// </script>`
//     : '';
//   const textInputScript = hasTextInputComponent
//     ? `<script>
// (function() {
//   function initTextInput() {
//     const containers = document.querySelectorAll('.text-input-container');

//     containers.forEach(container => {
//       if (container._textInputInit) return;
//       container._textInputInit = true;

//       // Ищем кнопку
//       const toggleEl = container.querySelector('.text-input-toggle');
//       if (!toggleEl) return;

//       // Ищем инпут (любого типа)
//       let inputEl = container.querySelector('.text-input, .text-input-multiline');
//       if (!inputEl) return;

//       // Читаем настройки
//       const placeholder = container.getAttribute('data-placeholder') || inputEl.placeholder || 'Enter text';
//       const iconSrc = container.getAttribute('data-selectimage');
//       const iconEl = toggleEl.querySelector('.text-input-icon');

//       // Обновляем иконку
//       if (iconEl && iconSrc) iconEl.src = iconSrc;

//       // Функция переключения
//       function toggleInputType(e) {
//         e.preventDefault(); // Важно! Чтобы кнопка не сабмитила формы
//         e.stopPropagation();

//         // Всегда ищем актуальный элемент перед действием
//         const currentEl = container.querySelector('.text-input, .text-input-multiline');
//         if (!currentEl) return;

//         const isTextarea = currentEl.tagName === 'TEXTAREA';
//         const newTag = isTextarea ? 'input' : 'textarea';
//         const newClass = isTextarea ? 'text-input' : 'text-input-multiline';

//         const newEl = document.createElement(newTag);
//         newEl.className = newClass;
//         newEl.id = currentEl.id;

//         if (!isTextarea) {
//           newEl.type = 'text';
//         }

//         newEl.placeholder = placeholder;
//         newEl.value = currentEl.value;
//         // Копируем инлайн стили (если есть)
//         newEl.style.cssText = currentEl.style.cssText;

//         currentEl.replaceWith(newEl);
//       }

//       toggleEl.addEventListener('click', toggleInputType);
//     });
//   }

//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', initTextInput);
//   } else {
//     initTextInput();
//   }
// })();
// </script>`
//     : '';

//   const tabsScript = `<script>
// // Tabs functionality
// function initTabsStandalone() {
//   const tabWrappers = document.querySelectorAll('.tabs-wrapper');

//   tabWrappers.forEach(wrapper => {
//     const tabButtons = wrapper.querySelectorAll('.tab-button');
//     const tabPanes = wrapper.querySelectorAll('.tab-pane');

//     function switchTab(tabId) {
//       if (!tabId) return;

//       tabButtons.forEach(btn => btn.classList.remove('active'));
//       tabPanes.forEach(pane => pane.classList.remove('active'));

//       const targetBtn = wrapper.querySelector('.tab-button[data-tab="' + tabId + '"]');
//       const targetPane = wrapper.querySelector('.tab-pane[data-tab="' + tabId + '"]');

//       if (targetBtn) targetBtn.classList.add('active');
//       if (targetPane) targetPane.classList.add('active');
//     }

//     wrapper.addEventListener('click', function(e) {
//       const tabBtn = e.target.closest('.tab-button');
//       if (!tabBtn) return;

//       const tabId = tabBtn.getAttribute('data-tab');
//       switchTab(tabId);

//       e.preventDefault();
//       e.stopPropagation();
//     });

//     const hasActive = wrapper.querySelector('.tab-button.active');
//     if (!hasActive && tabButtons.length > 0) {
//       const firstTabId = tabButtons[0].getAttribute('data-tab');
//       switchTab(firstTabId);
//     }
//   });
// }

// if (document.readyState === 'loading') {
//   document.addEventListener('DOMContentLoaded', initTabsStandalone);
// } else {
//   initTabsStandalone();
// }
// </script>`;

//   const chartScript = hasAnyChartComponents
//     ? `<script>
// (function() {
//   document.addEventListener('DOMContentLoaded', function() {
//     const chartContainers = document.querySelectorAll('[data-component-id="chart"], [data-component-id="bar-chart"], [data-component-id="pie-chart-json"]');

//     chartContainers.forEach(container => {
//       const canvas = container.querySelector('canvas');
//       if (!canvas) return;

//       const chartType = container.getAttribute('data-chart-type') || 'line';
//       const title = container.getAttribute('data-title') || 'My Chart';
//       const chartDataAttr = container.getAttribute('data-chart-data');

//       if (!chartDataAttr) return;

//       try {
//         const decodedData = chartDataAttr.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
//         const chartData = JSON.parse(decodedData);

//         if (!chartData.length) return;

//         const labels = chartData[0].points.map(p => p.label);

//         if (container.getAttribute('data-component-id') === 'pie-chart-json') {
//           const layer = chartData[0];
//           new Chart(canvas.getContext('2d'), {
//             type: chartType,
//             data: {
//               labels: labels,
//               datasets: [{
//                 data: layer.points.map(p => p.value),
//                 backgroundColor: layer.points.map(p => p.color || layer.color),
//                 borderColor: '#ffffff',
//                 borderWidth: 2
//               }]
//             },
//             options: {
//               responsive: true,
//               maintainAspectRatio: false,
//               plugins: {
//                 title: { display: true, text: title, color: '#ffffff' },
//                 legend: { display: true, labels: { color: '#ffffff' } }
//               }
//             }
//           });
//         } else if (container.getAttribute('data-component-id') === 'bar-chart') {
//           const datasets = chartData.map(layer => ({
//             label: layer.name,
//             data: layer.points.map(p => p.value),
//             backgroundColor: layer.color + '80',
//             borderColor: layer.color,
//             borderWidth: 1
//           }));

//           new Chart(canvas.getContext('2d'), {
//             type: 'bar',
//             data: { labels, datasets },
//             options: {
//               responsive: true,
//               maintainAspectRatio: false,
//               indexAxis: chartType === 'horizontal' ? 'y' : 'x',
//               plugins: {
//                 title: { display: true, text: title, color: '#ffffff' },
//                 legend: { display: true, labels: { color: '#ffffff' } }
//               }
//             }
//           });
//         } else {
//           const datasets = chartData.map(layer => ({
//             label: layer.name,
//             data: layer.points.map(p => p.value),
//             backgroundColor: layer.color + '40',
//             borderColor: layer.color,
//             borderWidth: 3,
//             fill: true,
//             tension: 0.4
//           }));

//           new Chart(canvas.getContext('2d'), {
//             type: 'line',
//             data: { labels, datasets },
//             options: {
//               responsive: true,
//               maintainAspectRatio: false,
//               plugins: {
//                 title: { display: true, text: title, color: '#ffffff' },
//                 legend: { display: true, labels: { color: '#ffffff' } }
//               }
//             }
//           });
//         }
//       } catch (error) {
//         console.error('Chart error:', error);
//       }
//     });
//   });
// })();
// </script>`
//     : '';

//   return `<!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>${name}</title>
//   <link rel="stylesheet" href="index.css">
// </head>
// <style>
//   body {
//     margin: 0;
//     padding: 20px;
//     background-color: #3D3AB81A;
//     font-family: system-ui, -apple-system, sans-serif;
//     height:100%;
//   }
// </style>
// <body>
// ${bodyContent}
// </body>
// <script src="wz.js"></script>
// <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
// ${chartScript}
// ${tabsScript}
// ${passwordScript}
// ${textInputScript}
// <script src="index.js"></script>
// </html>`;
// }

// export function collectCanvasComponents(
//   comp: Component,
//   components: CanvasComponent[]
// ): void {
//   const id = comp.getId();
//   const type = comp.get('type') || 'component';
//   const tagName = comp.get('tagName') || 'div';
//   const selector = comp.get('selector') || `#${id}`;
//   const componentId = comp.getAttributes()['data-component-id'] || '';
//   const traits = comp.get('traits')?.map((t: any) => t.get('name')) || [];
//   const attributes = comp.getAttributes() || {};
//   const classes = comp.get('classes')?.map((c: any) => c.getName()) || [];
//   const innerHTML = comp.getInnerHTML();

//   if (componentId) {
//     components.push({
//       id,
//       type: type.toLowerCase(),
//       tagName: tagName.toLowerCase(),
//       selector,
//       componentId,
//       traits,
//       attributes,
//       classes,
//       innerHTML
//     });
//   }

//   comp.get('components')?.forEach((child: Component) => {
//     collectCanvasComponents(child, components);
//   });
// }

// export function hasChartComponents(canvasComponents: CanvasComponent[]): {
//   hasAny: boolean;
//   hasChart: boolean;
//   hasBarChart: boolean;
//   hasPieChart: boolean;
// } {
//   const hasChart = canvasComponents.some(
//     (comp) => comp.componentId === 'chart'
//   );
//   const hasBarChart = canvasComponents.some(
//     (comp) => comp.componentId === 'bar-chart'
//   );
//   const hasPieChart = canvasComponents.some(
//     (comp) => comp.componentId === 'pie-chart-json'
//   );
//   const hasAny = hasChart || hasBarChart || hasPieChart;

//   return { hasAny, hasChart, hasBarChart, hasPieChart };
// }
