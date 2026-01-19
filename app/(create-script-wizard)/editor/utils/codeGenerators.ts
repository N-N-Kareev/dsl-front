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
console.warn('[Chart] Canvas not found in container');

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

// export function generateWidgetJS(canvasComponents: CanvasComponent[]): string {
//   const componentsJSON = JSON.stringify(canvasComponents, null, 2);

//   return `
// /**
//  * WIDGET CONTROLLER (index.js)
//  * Connects WZ library events to the UI.
//  * Handles mapping for GrapesJS components.
//  *
//  * 🔍 DEBUG MODE: Extensive logging enabled
//  */

// // --- INITIALIZATION CHECK ---
// console.log('%c🚀 [WZ Init] Widget Controller Starting...', 'color: #4CAF50; font-weight: bold; font-size: 14px;');
// console.log('📅 [WZ Init] Timestamp:', new Date().toISOString());
// console.log('🌐 [WZ Init] User Agent:', navigator.userAgent);

// // Check WZ availability
// if (typeof window.WZ === 'undefined') {
//   console.error('%c❌ [WZ Init] WZ library NOT FOUND!', 'color: #f44336; font-weight: bold; font-size: 14px;');
//   console.error('Please ensure WZ library is loaded before this script.');
// } else {
//   console.log('%c✅ [WZ Init] WZ library detected!', 'color: #4CAF50; font-weight: bold; font-size: 14px;');
//   console.log('📦 [WZ Init] WZ object:', window.WZ);
//   console.log('📋 [WZ Init] Available WZ methods:', Object.keys(window.WZ));
// }

// // --- 1. CANVAS COMPONENTS REGISTRY ---
// const canvasComponents = ${componentsJSON};

// console.group('🎨 [Canvas] Component Registry');
// console.log('Total components:', canvasComponents.length);
// console.table(canvasComponents.map(c => ({
//   ID: c.id,
//   Type: c.type,
//   ComponentID: c.componentId,
//   Tag: c.tagName,
//   Classes: c.classes.join(', ')
// })));
// console.groupEnd();

// // Component-Type Mapping Handlers
// const componentHandlers = {
//   'label-text': function(element, data, config) {
//     console.group('🏷️ [Handler] Label-text');
//     console.log('Element:', element);
//     console.log('Data:', data);
//     console.log('Config:', config);

//     if (!element || !data || data.length === 0) {
//       console.warn('⚠️ No data for label-text');
//       console.groupEnd();
//       return;
//     }

//     const value = Array.isArray(data[0]) ? data[0][0] : data[0];
//     const oldValue = element.textContent;
//     element.textContent = value != null ? String(value) : 'N/A';

//     console.log('🔄 Value changed:', { from: oldValue, to: element.textContent });
//     console.log('✅ Label updated successfully');
//     console.groupEnd();
//   },

//   'button': function(element, data, config) {
//     console.group('🔘 [Handler] Button');
//     console.log('Element:', element);
//     console.log('Data:', data);

//     if (!element || !data || data.length === 0) {
//       console.groupEnd();
//       return;
//     }

//     const value = Array.isArray(data[0]) ? data[0][0] : data[0];
//     element.textContent = value != null ? String(value) : element.textContent;

//     console.log('✅ Button updated to:', element.textContent);
//     console.groupEnd();
//   },

//   'chart': function(element, data, config) {
//     console.group('📊 [Handler] Chart');
//     console.log('Element:', element);
//     console.log('Data:', data);
//     console.log('Config:', config);

//     if (typeof window.updateChart === 'function') {
//       console.log('🔧 Calling window.updateChart...');
//       window.updateChart(element, data, config);
//       console.log('✅ Chart update function called');
//     } else {
//       console.warn('⚠️ window.updateChart function not found');
//     }

//     console.groupEnd();
//   },

//   'table': function(element, data, config) {
//     console.group('📋 [Handler] Table');
//     console.log('Element:', element);
//     console.log('Data rows:', data.length);

//     if (typeof window.updateTable === 'function') {
//       console.log('🔧 Calling window.updateTable...');
//       window.updateTable(element, data, config);
//       console.log('✅ Table update function called');
//     } else {
//       console.warn('⚠️ window.updateTable function not found');
//     }

//     console.groupEnd();
//   },

//   'input': function(element, data, config) {
//     console.group('📝 [Handler] Input');
//     console.log('Element:', element);
//     console.log('Data:', data);

//     if (!element || !data || data.length === 0) {
//       console.groupEnd();
//       return;
//     }

//     const value = Array.isArray(data[0]) ? data[0][0] : data[0];
//     const oldValue = element.value;
//     element.value = value != null ? String(value) : '';

//     console.log('🔄 Value changed:', { from: oldValue, to: element.value });
//     console.log('✅ Input updated');
//     console.groupEnd();
//   },

//   'default': function(element, data, config) {
//     console.group('📌 [Handler] Default');
//     console.log('Element:', element);
//     console.log('Data:', data);
//     console.log('Config:', config);

//     if (!element || !data || data.length === 0) {
//       console.groupEnd();
//       return;
//     }

//     const value = Array.isArray(data[0]) ? data[0][0] : data[0];

//     if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
//       element.value = value != null ? String(value) : '';
//       console.log('✅ Updated input/textarea value');
//     } else {
//       element.textContent = value != null ? String(value) : '';
//       console.log('✅ Updated textContent');
//     }

//     console.groupEnd();
//   }
// };

// // --- 2. WZ CONFIGURATION ---

// // A. Bind Components
// console.log('%c📡 [WZ] Calling bindComponents...', 'color: #2196F3; font-weight: bold;');

// WZ.bindComponents(function (components) {
//     console.group('✅ [WZ] bindComponents callback fired');
//     console.log('Timestamp:', new Date().toISOString());
//     console.log('Components received:', components);
//     console.log('Components count:', components?.length || 0);

//     if (!components) {
//       console.error('❌ Components is null/undefined');
//       console.groupEnd();
//       return;
//     }

//     if (components.length === 0) {
//       console.warn('⚠️ No components bound');
//       console.groupEnd();
//       return;
//     }

//     console.table(components.map((c, i) => ({
//       Index: i,
//       Name: c.name,
//       Type: c.type || 'N/A'
//     })));

//     // Match with canvas components
//     components.forEach((comp, index) => {
//         const canvasComp = canvasComponents.find(c => c.componentId === comp.name);

//         console.group(\`🔗 [Binding] Component \${index + 1}: \${comp.name}\`);

//         if (canvasComp) {
//             console.log('✅ Canvas component found:', canvasComp);
//             console.log('📊 Component details:', {
//               id: canvasComp.id,
//               type: canvasComp.type,
//               tagName: canvasComp.tagName,
//               selector: canvasComp.selector
//             });
//             console.log('🚀 Initiating data fetch...');
//             fetchAndProcess(comp.name);
//         } else {
//             console.warn('⚠️ No canvas component match found');
//             console.log('Available component IDs:', canvasComponents.map(c => c.componentId));
//         }

//         console.groupEnd();
//     });

//     console.groupEnd();
// });

// // B. Get Widget Info
// console.log('%c📡 [WZ] Calling getWidget...', 'color: #2196F3; font-weight: bold;');

// WZ.getWidget(function (widget) {
//     console.group('ℹ️ [WZ] getWidget callback fired');
//     console.log('Timestamp:', new Date().toISOString());
//     console.log('Widget object:', widget);

//     if (widget) {
//       console.table({
//         ID: widget.id || 'N/A',
//         Name: widget.name || 'N/A',
//         Type: widget.type || 'N/A'
//       });
//     } else {
//       console.warn('⚠️ Widget is null/undefined');
//     }

//     console.groupEnd();
// });

// // C. Get Components Info
// console.log('%c📡 [WZ] Calling getComponents...', 'color: #2196F3; font-weight: bold;');

// WZ.getComponents(function (components) {
//     console.group('ℹ️ [WZ] getComponents callback fired');
//     console.log('Timestamp:', new Date().toISOString());
//     console.log('Raw components list:', components);

//     if (components && components.length > 0) {
//       console.table(components.map((c, i) => ({
//         Index: i,
//         Name: c.name || 'N/A',
//         Type: c.type || 'N/A',
//         ID: c.id || 'N/A'
//       })));
//     } else {
//       console.warn('⚠️ No components returned');
//     }

//     console.groupEnd();
// });

// // D. Event Listener
// console.log('%c📡 [WZ] Setting up event listener...', 'color: #2196F3; font-weight: bold;');

// WZ.addEventListener('*', function(event) {
//     console.group('📨 [WZ] Event received');
//     console.log('Timestamp:', new Date().toISOString());
//     console.log('Event object:', event);
//     console.log('Event type:', typeof event);
//     console.log('Event data:', event.data);

//     try {
//         const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;

//         console.log('📦 Parsed event data:', eventData);
//         console.log('Event type field:', eventData.type);

//         if (eventData.type === "FILTER_MAPPING_DATA") {
//             console.group('🔍 [Event] FILTER_MAPPING_DATA');
//             console.log('Filters:', eventData.filters);
//             console.log('Refreshing all components...');

//             let refreshCount = 0;
//             canvasComponents.forEach(comp => {
//                 if (comp.componentId) {
//                     console.log(\`  🔄 Refreshing: \${comp.componentId}\`);
//                     fetchAndProcess(comp.componentId, eventData.filters || []);
//                     refreshCount++;
//                 }
//             });

//             console.log(\`✅ Refreshed \${refreshCount} components\`);
//             console.groupEnd();
//         }

//         if (eventData.type === "REFRESH_DATA") {
//             console.group('🔄 [Event] REFRESH_DATA');
//             console.log('Refreshing all components...');

//             let refreshCount = 0;
//             canvasComponents.forEach(comp => {
//                 if (comp.componentId) {
//                     console.log(\`  🔄 Refreshing: \${comp.componentId}\`);
//                     fetchAndProcess(comp.componentId);
//                     refreshCount++;
//                 }
//             });

//             console.log(\`✅ Refreshed \${refreshCount} components\`);
//             console.groupEnd();
//         }

//         if (eventData.type === "UPDATE_COMPONENT") {
//             console.group('🔃 [Event] UPDATE_COMPONENT');
//             console.log('Component ID:', eventData.componentId);
//             console.log('Filters:', eventData.filters);

//             if (eventData.componentId) {
//                 fetchAndProcess(eventData.componentId, eventData.filters || []);
//                 console.log('✅ Component update initiated');
//             } else {
//                 console.warn('⚠️ No componentId in event data');
//             }

//             console.groupEnd();
//         }
//     } catch (e) {
//         console.error('❌ Event parsing error:', e);
//         console.error('Stack trace:', e.stack);
//     }

//     console.groupEnd();
// });

// console.log('%c✅ [WZ] All WZ callbacks configured', 'color: #4CAF50; font-weight: bold;');

// // --- 3. DATA FETCHING & PROCESSING ---
// function fetchAndProcess(componentName, filters = []) {
//     console.group(\`📡 [Fetch] Starting for: \${componentName}\`);
//     console.log('Timestamp:', new Date().toISOString());
//     console.log('Filters:', filters);
//     console.log('Filters count:', filters.length);

//     if (typeof window.WZ === 'undefined') {
//         console.error('❌ WZ library not available');
//         console.groupEnd();
//         return;
//     }

//     const canvasComp = canvasComponents.find(c => c.componentId === componentName);

//     if (!canvasComp) {
//         console.error(\`❌ No canvas component found for: \${componentName}\`);
//         console.log('Available components:', canvasComponents.map(c => c.componentId));
//         console.groupEnd();
//         return;
//     }

//     console.log('✅ Canvas component found:', canvasComp);
//     console.log('🚀 Calling WZ.getMappingDataByFilter...');

//     const startTime = performance.now();

//     WZ.getMappingDataByFilter(componentName, { filters: filters }, function(response) {
//         const endTime = performance.now();
//         const duration = (endTime - startTime).toFixed(2);

//         console.group(\`📥 [WZ Response] Data for: \${componentName}\`);
//         console.log(\`⏱️ Response time: \${duration}ms\`);
//         console.log('Full response:', response);
//         console.log('Response type:', typeof response);
//         console.log('Response is array:', Array.isArray(response));

//         if (!response) {
//             console.error('❌ Response is null/undefined');
//             console.groupEnd();
//             console.groupEnd();
//             return;
//         }

//         console.log('Response[0]:', response[0]);
//         const content = response?.[0]?.content;

//         console.log('Content:', content);
//         console.log('Content type:', typeof content);
//         console.log('Content is array:', Array.isArray(content));
//         console.log('Content length:', content?.length);

//         if (!content || content.length === 0) {
//             console.warn(\`⚠️ Empty content for: \${componentName}\`);
//             console.log('Clearing component...');
//             clearComponent(canvasComp);
//             console.groupEnd();
//             console.groupEnd();
//             return;
//         }

//         // Process data
//         const processedData = content.map((row, index) => {
//             const processed = Array.isArray(row) ? row : [row];
//             console.log(\`  Row \${index}:\`, row, '→', processed);
//             return processed;
//         });

//         console.log('📊 Processed data:', processedData);
//         console.log('🎯 Updating component...');

//         updateComponent(canvasComp, processedData);

//         console.log('✅ Fetch and process complete');
//         console.groupEnd();
//         console.groupEnd();
//     });
// }

// // --- 4. COMPONENT UPDATE LOGIC ---
// function updateComponent(config, data) {
//     console.group(\`🎯 [Update] Component: \${config.componentId}\`);
//     console.log('Config:', config);
//     console.log('Data:', data);
//     console.log('Data length:', data.length);

//     // Find DOM element
//     let element = null;
//     const searchStrategies = [
//       { name: 'data-component-id', selector: \`[data-component-id="\${config.componentId}"]\` },
//       { name: 'config.selector', selector: config.selector },
//       { name: 'config.id', selector: \`#\${config.id}\` }
//     ];

//     console.log('🔍 Searching for element...');

//     for (const strategy of searchStrategies) {
//       if (strategy.selector) {
//         console.log(\`  Trying: \${strategy.name} → "\${strategy.selector}"\`);
//         element = document.querySelector(strategy.selector);
//         if (element) {
//           console.log(\`  ✅ Found using: \${strategy.name}\`);
//           break;
//         } else {
//           console.log(\`  ❌ Not found\`);
//         }
//       }
//     }

//     if (!element) {
//         console.error(\`❌ Element not found for: \${config.componentId}\`);
//         console.log('Searched selectors:', searchStrategies.map(s => s.selector));
//         console.log('Available elements in DOM:', Array.from(document.querySelectorAll('[data-component-id]')).map(el => el.getAttribute('data-component-id')));
//         console.groupEnd();
//         return;
//     }

//     console.log('✅ Element found:', element);
//     console.log('Element tag:', element.tagName);
//     console.log('Element classes:', element.className);
//     console.log('Element attributes:', Array.from(element.attributes).map(a => \`\${a.name}="\${a.value}"\`));

//     // Get handler
//     const handler = componentHandlers[config.type] || componentHandlers['default'];
//     console.log(\`🔧 Using handler: \${config.type in componentHandlers ? config.type : 'default'}\`);

//     // Execute handler
//     try {
//         handler(element, data, config);
//         console.log('✅ Handler executed successfully');
//     } catch (error) {
//         console.error('❌ Handler execution error:', error);
//         console.error('Stack trace:', error.stack);
//     }

//     console.groupEnd();
// }

// // --- 5. COMPONENT CLEAR LOGIC ---
// function clearComponent(config) {
//     console.group(\`🧹 [Clear] Component: \${config.componentId}\`);

//     let element = document.querySelector(\`[data-component-id="\${config.componentId}"]\`);

//     if (!element && config.selector) {
//         element = document.querySelector(config.selector);
//     }

//     if (!element && config.id) {
//         element = document.getElementById(config.id);
//     }

//     if (!element) {
//         console.warn('⚠️ Element not found for clearing');
//         console.groupEnd();
//         return;
//     }

//     console.log('Element found:', element);

//     if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
//         element.value = '';
//         console.log('✅ Cleared input/textarea value');
//     } else {
//         element.textContent = '';
//         console.log('✅ Cleared textContent');
//     }

//     console.groupEnd();
// }

// // --- 6. GLOBAL UI BRIDGE ---
// window.uiRenderComponent = function(config, values) {
//     console.group('🌉 [Bridge] Legacy render');
//     console.log('Config:', config);
//     console.log('Values:', values);

//     const data = values.map(v => [v]);
//     console.log('Converted data:', data);

//     updateComponent(config, data);
//     console.groupEnd();
// };

// console.log('✅ [Bridge] window.uiRenderComponent registered');

// // --- 7. AUTO-INITIALIZATION ---
// console.log('%c⏳ [Init] Starting auto-initialization...', 'color: #FF9800; font-weight: bold;');

// if (canvasComponents.length > 0) {
//     console.log(\`📦 [Init] Found \${canvasComponents.length} components to initialize\`);

//     let checkCount = 0;
//     const maxChecks = 50; // 5 seconds max

//     const checkWZ = setInterval(function() {
//         checkCount++;

//         if (typeof window.WZ !== 'undefined') {
//             clearInterval(checkWZ);
//             console.log(\`%c✅ [Init] WZ ready after \${checkCount * 100}ms\`, 'color: #4CAF50; font-weight: bold;');
//             console.log('%c🚀 [Init] Starting auto-fetch...', 'color: #4CAF50; font-weight: bold;');

//             let fetchedCount = 0;
//             canvasComponents.forEach((comp, index) => {
//                 if (comp.componentId) {
//                     console.log(\`  [\${index + 1}/\${canvasComponents.length}] Fetching: \${comp.componentId}\`);
//                     fetchAndProcess(comp.componentId);
//                     fetchedCount++;
//                 }
//             });

//             console.log(\`%c✅ [Init] Auto-fetch completed for \${fetchedCount} components\`, 'color: #4CAF50; font-weight: bold;');
//         } else if (checkCount >= maxChecks) {
//             clearInterval(checkWZ);
//             console.error(\`%c❌ [Init] WZ library not found after \${maxChecks * 100}ms\`, 'color: #f44336; font-weight: bold;');
//         } else {
//             console.log(\`⏳ [Init] Waiting for WZ... (\${checkCount * 100}ms)\`);
//         }
//     }, 100);
// } else {
//     console.warn('⚠️ [Init] No components to initialize');
// }

// console.log('%c🎉 [Complete] Widget Controller initialized successfully!', 'color: #4CAF50; font-weight: bold; font-size: 16px;');
// `;
// }
export function generateWidgetJS(canvasComponents: CanvasComponent[]): string {
  const componentsJSON = JSON.stringify(canvasComponents, null, 2);

  return `
console.log('🚀 [WZ] Widget Controller Starting...');
console.log('📅 [WZ] Timestamp:', new Date().toISOString());

if (typeof window.WZ === 'undefined') {
  console.error('❌ [WZ] Library NOT FOUND!');
} else {
  console.log('✅ [WZ] Library loaded successfully');
  console.log('📋 [WZ] Available methods:', Object.keys(window.WZ));
}

var canvasComponents = ${componentsJSON};

console.log('🎨 [Canvas] Registered components:', canvasComponents.length);
if (canvasComponents.length > 0) {
  console.table(canvasComponents.map(function(c) { 
    return { ID: c.id, Type: c.type, Selector: c.selector };
  }));
}

// ========================================
// COMPONENT HANDLERS
// ========================================

var componentHandlers = {
  'label-text': function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    
    console.log('📊 [Label] Processing', data.length, 'rows');
    
    // ✅ Находим или создаём контейнер для множественных элементов
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      // ✅ Скрываем оригинальный элемент (используем как шаблон)
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      
      // ✅ Удаляем все предыдущие клоны
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) {
        clone.remove();
      });
      
      // ✅ Создаём клон для каждой строки
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        
        // Клонируем оригинальный элемент
        var clone = element.cloneNode(true);
        clone.style.display = ''; // Показываем клон
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id'); // Убираем ID чтобы не было дубликатов
        
        // Устанавливаем значение
        clone.textContent = value != null ? String(value) : '';
        
        // Вставляем после оригинала
        container.insertBefore(clone, element.nextSibling);
        
        console.log('✅ [Label] Clone', index, ':', value);
      });
      
      console.log('✅ [Label] Created', data.length, 'clones');
    } else if (isOriginal && data.length === 1) {
      // Только одна строка - показываем оригинальный элемент
      element.style.display = '';
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      element.textContent = value != null ? String(value) : 'N/A';
      console.log('✅ [Label] Single value:', element.textContent);
    }
  },
  
  'text-input': function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    
    console.log('📊 [Input] Processing', data.length, 'rows');
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) {
        clone.remove();
      });
      
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        
        var clone = element.cloneNode(true);
        clone.style.display = '';
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        
        clone.value = value != null ? String(value) : '';
        
        container.insertBefore(clone, element.nextSibling);
        
        console.log('✅ [Input] Clone', index, ':', value);
      });
      
      console.log('✅ [Input] Created', data.length, 'clones');
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      element.value = value != null ? String(value) : '';
      console.log('✅ [Input] Single value:', element.value);
    }
  },
  
  'button': function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    
    console.log('📊 [Button] Processing', data.length, 'rows');
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) {
        clone.remove();
      });
      
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        
        var clone = element.cloneNode(true);
        clone.style.display = '';
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        
        clone.textContent = value != null ? String(value) : element.textContent;
        
        container.insertBefore(clone, element.nextSibling);
        
        console.log('✅ [Button] Clone', index, ':', value);
      });
      
      console.log('✅ [Button] Created', data.length, 'clones');
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      element.textContent = value != null ? String(value) : element.textContent;
      console.log('✅ [Button] Single value:', element.textContent);
    }
  },
  
  'default': function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) {
        clone.remove();
      });
      
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        
        var clone = element.cloneNode(true);
        clone.style.display = '';
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        
        if (clone.tagName === 'INPUT' || clone.tagName === 'TEXTAREA') {
          clone.value = value != null ? String(value) : '';
        } else {
          clone.textContent = value != null ? String(value) : '';
        }
        
        container.insertBefore(clone, element.nextSibling);
      });
      
      console.log('✅ [Component] Created', data.length, 'clones');
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = value != null ? String(value) : '';
      } else {
        element.textContent = value != null ? String(value) : '';
      }
    }
  }
};


// ========================================
// WZ COMPONENT MAPPING
// ========================================

var wzComponentMap = {};

console.log('📡 [WZ] Calling getComponents first...');

// ✅ КРИТИЧНО: Сначала получаем компоненты из WZ чтобы узнать их selector
WZ.getComponents(function(wzComponents) {
    console.log('📋 [WZ] Server components:', wzComponents ? wzComponents.length : 0);
    
    if (!wzComponents || wzComponents.length === 0) {
      console.warn('⚠️ [WZ] No components from server');
      return;
    }
    
    console.table(wzComponents.map(function(c, i) {
      return { 
        Index: i, 
        Name: c.name || c.Name || 'N/A', 
        Type: c.type || c.Type || 'N/A',
        Selector: c.selector || 'N/A'
      };
    }));

    // ✅ Создаём маппинг по selector из WZ компонента
    wzComponents.forEach(function(wzComp) {
        var wzName = wzComp.name || wzComp.Name;
        var wzSelector = wzComp.selector;
        
        if (!wzSelector) {
          console.warn('⚠️ [Mapping] WZ component has no selector:', wzName);
          return;
        }
        
        console.log('🔍 [Mapping] WZ component:', wzName, 'selector:', wzSelector);
        
        // Находим canvas компонент по селектору
        var canvasComp = canvasComponents.find(function(c) {
          // Сравниваем селекторы или DOM ID
          return c.selector === wzSelector || '#' + c.id === wzSelector;
        });
        
        if (canvasComp) {
          wzComponentMap[wzName] = {
            selector: wzSelector,
            type: canvasComp.type,
            id: canvasComp.id
          };
          
          console.log('✅ [Mapping] WZ:', wzName, '→ Selector:', wzSelector);
        } else {
          // Если не нашли по селектору, пробуем найти по типу
          var typeMatch = wzName.match(/^([A-Z][a-z]+)_([a-z]+)/i);
          if (typeMatch) {
            var componentType = (typeMatch[1] + '-' + typeMatch[2]).toLowerCase();
            var compByType = canvasComponents.find(function(c) { 
              return c.type === componentType; 
            });
            
            if (compByType) {
              wzComponentMap[wzName] = {
                selector: compByType.selector || '#' + compByType.id,
                type: compByType.type,
                id: compByType.id
              };
              
              console.log('✅ [Mapping] WZ:', wzName, '→ Type match:', componentType, '→', wzComponentMap[wzName].selector);
            } else {
              console.warn('⚠️ [Mapping] No match for WZ component:', wzName);
            }
          }
        }
    });
    
    console.log('📊 [Mapping] Total mappings created:', Object.keys(wzComponentMap).length);
    
    // После создания маппинга вызываем bindComponents
    initializeBindings();
});

console.log('📡 [WZ] Calling getWidget...');

WZ.getWidget(function(widget) {
    console.log('ℹ️ [WZ] Widget info:', widget);
});

// ========================================
// BINDING INITIALIZATION
// ========================================

function initializeBindings() {
  console.log('📡 [WZ] Calling bindComponents...');

  WZ.bindComponents(function(components) {
      console.log('✅ [WZ] bindComponents callback - Components:', components ? components.length : 0);
      
      if (!components || components.length === 0) {
        console.warn('⚠️ [WZ] No components bound');
        return;
      }
      
      console.table(components.map(function(c, i) {
        return { Index: i, Name: c.name || c.Name, Type: c.type || c.Type || 'N/A' };
      }));
      
      // Загружаем данные для всех компонентов
      components.forEach(function(wzComp) {
          var wzName = wzComp.name || wzComp.Name;
          
          if (wzComponentMap[wzName]) {
              console.log('🔗 [Binding] Auto-fetching:', wzName);
              fetchAndProcess(wzName);
          }
      });
  });

  console.log('📡 [WZ] Setting up event listener...');

  WZ.addEventListener('*', function(event) {
      console.log('📨 [WZ] Event received:', event.data);
      
      try {
          var eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
          console.log('📦 [WZ] Event type:', eventData.type);
          
          if (eventData.type === "FILTER_MAPPING_DATA") {
              console.log('🔍 [WZ] Filter event - Refreshing all components');
              Object.keys(wzComponentMap).forEach(function(wzName) {
                  fetchAndProcess(wzName, eventData.filters || []);
              });
          }
          
          if (eventData.type === "REFRESH_DATA") {
              console.log('🔄 [WZ] Refresh event - Reloading data');
              Object.keys(wzComponentMap).forEach(function(wzName) {
                  fetchAndProcess(wzName);
              });
          }
      } catch (e) {
          console.error('❌ [WZ] Event parsing error:', e);
      }
  });

  console.log('✅ [WZ] All callbacks configured');
}

// ========================================
// DATA FETCHING
// ========================================

function fetchAndProcess(wzComponentName, filters) {
    filters = filters || [];
    
    console.log('📡 [Fetch]', wzComponentName, 'Filters:', filters.length);
    
    if (typeof window.WZ === 'undefined') {
        console.error('❌ [Fetch] WZ not available');
        return;
    }
    
    var mapping = wzComponentMap[wzComponentName];
    
    if (!mapping) {
        console.error('❌ [Fetch] No mapping for:', wzComponentName);
        console.log('📋 [Available]', Object.keys(wzComponentMap));
        return;
    }
    
    var startTime = performance.now();
    
    WZ.getMappingDataByFilter(wzComponentName, { filters: filters }, function(response) {
        var duration = (performance.now() - startTime).toFixed(2);
        
        console.log('📥 [Response]', wzComponentName, duration + 'ms', response);
        
        if (!response || !response[0]) {
            console.error('❌ [Response] No data for:', wzComponentName);
            return;
        }
        
        var content = response[0].content;
        
        if (!content || content.length === 0) {
            console.warn('⚠️ [Response] Empty content for:', wzComponentName);
            clearComponent(mapping);
            return;
        }
        
        var processedData = content.map(function(row) {
            return Array.isArray(row) ? row : [row];
        });
        
        console.log('📊 [Data]', wzComponentName, '→', processedData.length, 'rows');
        updateComponent(mapping, processedData);
        console.log('✅ [Complete]', wzComponentName);
    });
}

// ========================================
// DOM UPDATE
// ========================================

function updateComponent(mapping, data) {
    console.log('🎯 [Update] Selector:', mapping.selector);
    
    var element = document.querySelector(mapping.selector);
    
    if (!element) {
        console.error('❌ [Update] Element not found:', mapping.selector);
        console.log('📋 [Debug] Available selectors:', 
          canvasComponents.map(function(c) { return c.selector; })
        );
        return;
    }
    
    console.log('✅ [Update] Found element:', element.tagName, element.id || element.className);
    
    var handler = componentHandlers[mapping.type] || componentHandlers['default'];
    
    try {
        handler(element, data, mapping);
    } catch (error) {
        console.error('❌ [Update] Handler error:', error);
    }
}

function clearComponent(mapping) {
    var element = document.querySelector(mapping.selector);
    
    if (!element) return;
    
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = '';
    } else {
        element.textContent = '';
    }
    console.log('🧹 [Clear]', mapping.selector);
}

window.uiRenderComponent = function(config, values) {
    console.log('🌉 [Bridge] Rendering:', config);
    var data = values.map(function(v) { return [v]; });
    updateComponent(config, data);
};

console.log('🎉 [Complete] Widget Controller initialized');
`.trim();
}

export function normalizeHTMLWithCharts(
  html: string,
  name: string,
  hasAnyChartComponents: boolean,
  availableFiles?: Array<{ name: string; contentType: string }>,
  cssFileName?: string,
  jsFileName?: string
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

  const finalCssFileName = cssFileName || 'index.css';
  const finalJsFileName = jsFileName || 'index.js';

  const hasWzJs = availableFiles?.some((f) => f.name === 'wz.js') || false;
  const hasPasswordComponent = /password-input-container/.test(bodyContent);
  const hasTextInputComponent = /text-input-container/.test(bodyContent);
  const hasTabsComponents = /tabs-wrapper/.test(bodyContent);
  const hasNumberComponent = /mui-number-input-wrapper/.test(bodyContent);
  const hasTableComponents = /table-wrapper/.test(bodyContent);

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

  const tableScript = hasTableComponents
    ? `<script>
// Table Sorting functionality
function initTableSortStandalone() {
  const tableWrappers = document.querySelectorAll('.table-wrapper');

  tableWrappers.forEach(wrapper => {
    const table = wrapper.querySelector('table');
    if (!table) return;

    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    // Находим все заголовки с кнопками сортировки
    const ths = table.querySelectorAll('th');

    // Функция сравнения
    const compare = (rowA, rowB, index, asc) => {
      const cellA = rowA.children[index] ? rowA.children[index].textContent.trim() : '';
      const cellB = rowB.children[index] ? rowB.children[index].textContent.trim() : '';
      
      if (!cellA || !cellB) return 0;
      
      // Пытаемся распарсить как числа (удаляем валюту и пробелы)
      const numA = parseFloat(cellA.replace(/[^0-9.-]+/g,""));
      const numB = parseFloat(cellB.replace(/[^0-9.-]+/g,""));
      
      if (!isNaN(numA) && !isNaN(numB)) {
        return asc ? numA - numB : numB - numA;
      }
      
      // Иначе сравниваем как строки
      return asc ? cellA.localeCompare(cellB) : cellB.localeCompare(cellA);
    };

    ths.forEach((th, index) => {
      const btn = th.querySelector('.sort-btn');
      if (!btn) return;

      // Удаляем старые листенеры через клонирование (на всякий случай)
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);

      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        // Сброс состояния других кнопок
        const allBtns = table.querySelectorAll('.sort-btn');
        allBtns.forEach(b => {
          if (b !== newBtn) {
            b.classList.remove('active', 'desc');
          }
        });

        // Переключение направления
        const isAsc = !newBtn.classList.contains('active') || newBtn.classList.contains('desc');
        
        newBtn.classList.add('active');
        if (isAsc) {
          newBtn.classList.remove('desc');
        } else {
          newBtn.classList.add('desc');
        }

        // Сортировка строк
        const rows = Array.from(tbody.querySelectorAll('tr'));
        rows.sort((a, b) => compare(a, b, index, isAsc));
        
        // Вставка отсортированных строк обратно в DOM
        rows.forEach(row => tbody.appendChild(row));
      });
    });
  });
}

// Запуск после загрузки DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTableSortStandalone);
} else {
  initTableSortStandalone();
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

  const chartScript = hasAnyChartComponents
    ? `<script>
(function() {
  // --- 1. LOADER ---
  const loadScripts = [{ src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js', global: 'Chart', fallback: 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.3/chart.umd.min.js' }];
  let scriptsLoaded = false;
  const activePieCharts = new Map();

  function loadScript(s) {
    return new Promise((res, rej) => {
      if (window[s.global]) { res(); return; }
      const e = document.createElement('script');
      e.src = s.src; e.async = true;
      e.onload = () => res();
      e.onerror = () => {
        if (s.fallback) {
          e.src = s.fallback; e.onload = () => res();
          e.onerror = () => rej(new Error('Failed'));
          document.head.appendChild(e);
        } else { rej(new Error('Failed')); }
      };
      document.head.appendChild(e);
    });
  }

  function loadLibraries() {
    if (scriptsLoaded) return Promise.resolve();
    return Promise.all(loadScripts.map(loadScript)).then(() => { scriptsLoaded = true; });
  }

  // --- HELPER: DOMParser Decode ---
  function safeDecode(str) {
    if (!str) return '[]';
    try {
        const doc = new DOMParser().parseFromString(str, "text/html");
        return doc.documentElement.textContent;
    } catch (e) {
        console.error('Decode error', e);
        return '[]';
    }
  }

  // --- 2. INIT ---
  function initializeCharts() {
    loadLibraries().then(() => {
        setTimeout(() => {
            initChartComponents('chart');
            initBarChartComponents('bar-chart');
            initPieChartComponents('pie-chart-json'); 
        }, 100);
    }).catch(err => console.error('Failed to load Chart.js', err));
  }

  // --- GENERIC CHART INIT ---
  function initChartComponents(componentId) {
    const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');
    chartContainers.forEach(container => {
      const canvas = container.querySelector('canvas');
      if (!canvas) return;

      const chartType = container.getAttribute('data-chart-type') || 'line';
      const title = container.getAttribute('data-title') || 'My Chart';
      const subTitle = container.getAttribute('data-sub-title') || 'Values';
      const infoText = container.getAttribute('data-info-text') || 'Total Balance';
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      try {
        const chartData = JSON.parse(safeDecode(chartDataAttr));
        if (!chartData || !chartData.length) return;
        renderChart(canvas, chartData, chartType, title, subTitle, infoText, container);
      } catch (error) {
        console.error('[Chart] Error parsing data for ' + componentId, error);
      }
    });
  }

  // --- BAR CHART INIT ---
  function initBarChartComponents(componentId) {
    const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');
    chartContainers.forEach(container => {
      const canvas = container.querySelector('canvas');
      if (!canvas) return;

      const chartType = container.getAttribute('data-chart-type') || 'bar';
      const title = container.getAttribute('data-title') || 'My Bar Chart';
      const subTitle = container.getAttribute('data-sub-title') || '';
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      try {
        const chartData = JSON.parse(safeDecode(chartDataAttr));
        if (!chartData || !chartData.length) return;
        renderBarChart(canvas, chartData, chartType, title, subTitle, container);
      } catch (error) {
        console.error('[Bar Chart] Error parsing data', error);
      }
    });
  }

  // --- RENDER GENERIC CHART ---
  function renderChart(canvas, chartData, chartType, title, subTitle, infoText, container) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (canvas.chartInstance) canvas.chartInstance.destroy();

    const validLayers = chartData.filter(l => l.points && l.points.length > 0);
    if (validLayers.length === 0) return;
    
    // Флаг для нового табличного типа (Chart for Table)
    const isTableChart = chartType === 'main-text';

    // --- Стили контейнера ---
    if (isTableChart) {
        container.style.backgroundColor = 'transparent';
        container.style.border = 'none';
        container.style.boxShadow = 'none';
    } else {
        // Сброс стилей, если они были изменены инлайново
        container.style.backgroundColor = '';
        container.style.border = '';
        container.style.boxShadow = '';
    }

    const style = getComputedStyle(container);
    const headerColor = style.getPropertyValue('--chart-header-color').trim() || '#ffffff';
    const headerSize = parseInt(style.getPropertyValue('--chart-header-size').trim() || '16', 10);
    const subHeaderColor = style.getPropertyValue('--chart-subheader-color').trim() || '#a0aec0';
    const subHeaderSize = parseInt(style.getPropertyValue('--chart-subheader-size').trim() || '14', 10);
    const gridColor = style.getPropertyValue('--chart-grid-color').trim() || '#ffffff';
    const gridSize = parseInt(style.getPropertyValue('--chart-grid-size').trim() || '12', 10);
    const infoColor = style.getPropertyValue('--chart-info-color').trim() || '#ffffff';
    const infoSize = parseInt(style.getPropertyValue('--chart-info-size').trim() || '24', 10);
    const infoWeight = style.getPropertyValue('--chart-info-weight').trim() || '700';
    
    const labels = validLayers[0].points.map(p => p.label);
    let jsChartType = 'line'; 
    // Если chartType == 'bar-val', это все равно технически Line (area),
    // но если в будущем захотите Bar, раскомментируйте:
    // if (chartType === 'bar-val') jsChartType = 'bar';

    let totalSum = 0;
    if (chartType === 'bar-val') {
        validLayers.forEach(layer => { layer.points.forEach(p => { totalSum += (Number(p.value) || 0); }); });
        totalSum = totalSum.toLocaleString(); 
    }

    const datasets = validLayers.map(layer => {
        let backgroundColor = layer.color + '40'; let borderColor = layer.color;
        let borderWidth = 3; let pointRadius = 3; let fill = true; let tension = 0.4;

        if (chartType === 'line') { 
            fill = false; backgroundColor = 'transparent'; tension = 0.4; 
        } 
        else if (chartType === 'bar-val') { 
            // Chart for Main Text: Line with low tension & fill
            fill = true; borderWidth = 0; pointRadius = 0; backgroundColor = layer.color + '80'; tension = 0.1; 
        }
        else if (chartType === 'bar-bg' || chartType === 'main-text') { 
            // Background Chart & Chart for Table: Smooth Area
            fill = true; borderWidth = 0; pointRadius = 0; backgroundColor = layer.color + '40'; tension = 0.4; 
        }
        else if (chartType === 'table') { 
            fill = true; borderWidth = 3; pointRadius = 3; tension = 0.4; 
        }

        return {
            label: layer.name, data: layer.points.map(p => p.value),
            backgroundColor, borderColor, borderWidth, fill, tension, pointRadius,
            pointBackgroundColor: layer.points.map(p => p.color || layer.color),
            pointBorderColor: '#ffffff', pointBorderWidth: pointRadius > 0 ? 2 : 0, pointHoverRadius: pointRadius > 0 ? 6 : 0,
            originalBorderColor: borderColor, originalBackgroundColor: backgroundColor
        };
    });

    // Скрываем оси для bar-bg и main-text
    const showScales = chartType !== 'bar-bg' && chartType !== 'main-text';
    // Скрываем легенду для table, main-text, bar-bg, bar-val
    const showLegend = chartType !== 'table' && chartType !== 'main-text' && chartType !== 'bar-bg' && chartType !== 'bar-val';

    const totalLabelPlugin = {
        id: 'totalLabel',
        beforeDraw: (chart) => {
           if (chartType !== 'bar-val') return; 
           const { ctx, width, height } = chart;
           ctx.save();
           const xPos = width / 2; const yPos = height / 2; 
           ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
           ctx.fillStyle = subHeaderColor; ctx.font = 'normal 16px Inter, sans-serif'; ctx.fillText(infoText, xPos, yPos - 15); 
           ctx.fillStyle = infoColor; ctx.font = infoWeight + ' ' + infoSize + 'px Inter, sans-serif'; ctx.fillText(totalSum, xPos, yPos + 15); 
           ctx.restore();
        }
    };

    const config = {
        type: jsChartType, data: { labels, datasets }, plugins: [totalLabelPlugin], 
        options: {
          responsive: true, maintainAspectRatio: false,
          layout: isTableChart ? { padding: 0 } : {},
          interaction: { mode: 'nearest', axis: 'xy', intersect: true },
          onHover: (event, activeElements, chart) => {
             // Hover эффект только для стандартного Line chart
             if (chartType !== 'line') return; 
             if (activeElements && activeElements.length > 0) {
                const activeDatasetIndex = activeElements[0].datasetIndex;
                chart.data.datasets.forEach((dataset, i) => {
                   if (i === activeDatasetIndex) { dataset.borderColor = dataset.originalBorderColor; dataset.borderWidth = 4; } 
                   else { dataset.borderColor = dataset.originalBorderColor + '20'; dataset.borderWidth = 3; }
                });
             } else {
                chart.data.datasets.forEach(dataset => { dataset.borderColor = dataset.originalBorderColor; dataset.borderWidth = 3; });
             }
             chart.update('none');
          },
          plugins: {
            title: { 
                display: !isTableChart, 
                text: title, color: headerColor, font: { size: headerSize, weight: 'bold' } 
            },
            legend: {
              display: showLegend, position: 'bottom', align: 'start',
              labels: { color: gridColor, usePointStyle: true, padding: 40, font: { size: gridSize },
                  generateLabels: function(chart) {
                      const originalLabels = Chart.defaults.plugins.legend.labels.generateLabels(chart);
                      return originalLabels.map(label => {
                          const dataset = chart.data.datasets[label.datasetIndex];
                          if(dataset && dataset.originalBorderColor) { label.fillStyle = dataset.originalBorderColor; label.strokeStyle = 'transparent'; }
                          return label;
                      });
                  }
              } 
            }
          },
          scales: {
            x: { 
                display: showScales, 
                ticks: { color: gridColor, font: { size: gridSize } }, 
                grid: { display: false, color: '#FFFFFF26' } 
            },
            y: {
              display: showScales,
              ticks: { color: gridColor, font: { size: gridSize }, stepSize: 10 },
              grid: { color: '#FFFFFF26', drawBorder: false },
              title: { 
                  display: showScales && !!subTitle, 
                  text: subTitle, color: subHeaderColor, font: { size: subHeaderSize, weight: 'normal' }, 
                  padding: { bottom: 10 } 
              }
            }
          }
        }
    };
    
    if (isTableChart) {
        config.options.maintainAspectRatio = false;
    }

    try { canvas.chartInstance = new Chart(ctx, config); } catch (error) { console.error(error); }
  }


  // --- RENDER BAR CHART ---
  function renderBarChart(canvas, chartData, chartType, title, subTitle, container) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (canvas.chartInstance) canvas.chartInstance.destroy();

    const validLayers = chartData.filter(l => l.points && l.points.length > 0);
    if (validLayers.length === 0) return;

    const isHorizontal = chartType === 'horizontal';
    const isStacked = chartType === 'bar-stacked';
    const isTableStyle = chartType === 'bar-table';

    if (isTableStyle) {
        container.style.backgroundColor = 'transparent';
        container.style.border = 'none';
        container.style.boxShadow = 'none';
    } else {
        container.style.backgroundColor = '';
        container.style.border = '';
        container.style.boxShadow = '';
    }

    const style = getComputedStyle(container);
    const headerColor = style.getPropertyValue('--chart-header-color').trim() || '#ffffff';
    const headerSize = parseInt(style.getPropertyValue('--chart-header-size').trim() || '16', 10);
    const subHeaderColor = style.getPropertyValue('--chart-subheader-color').trim() || '#a0aec0';
    const subHeaderSize = parseInt(style.getPropertyValue('--chart-subheader-size').trim() || '14', 10);
    const gridColor = style.getPropertyValue('--chart-grid-color').trim() || '#ffffff';
    const gridSize = parseInt(style.getPropertyValue('--chart-grid-size').trim() || '12', 10);

    const labels = validLayers[0].points.map(p => p.label);
    const datasets = validLayers.map(layer => ({
        label: layer.name, 
        data: layer.points.map(p => p.value),
        backgroundColor: layer.points.map(p => (p.color || layer.color) + '80'),
        borderColor: layer.color, 
        borderWidth: 0, 
        borderRadius: 4, 
        borderSkipped: false,
    }));

    const config = {
        type: 'bar', data: { labels, datasets },
        options: {
          responsive: true, maintainAspectRatio: false,
          indexAxis: isHorizontal ? 'y' : 'x',
          layout: isTableStyle ? { padding: 0 } : {},
          interaction: {
              mode: 'nearest',
              intersect: true, 
              axis: isHorizontal ? 'y' : 'x'
          },
          plugins: {
            title: {
              display: !isTableStyle, 
              text: title, color: headerColor, font: { size: headerSize, weight: 'bold' }
            },
            legend: {
              display: !isTableStyle, 
              position: 'bottom', align: 'start',
              labels: { color: gridColor, usePointStyle: true, padding: 20, font: { size: gridSize } }
            },
            tooltip: {
                mode: isStacked ? 'index' : 'nearest',
                intersect: true, 
                enabled: true 
            }
          },
          scales: {
            x: {
              display: !isTableStyle,
              stacked: isStacked,
              ticks: { color: gridColor, font: { size: gridSize } },
              grid: { display: false, color: '#4a5568' }
            },
            y: {
              display: !isTableStyle,
              stacked: isStacked,
              ticks: { color: gridColor, font: { size: gridSize }, stepSize: 10 },
              grid: { color: '#4a5568', drawBorder: false },
              beginAtZero: true,
              title: {
                display: !isTableStyle && !!subTitle,
                text: subTitle, color: subHeaderColor,
                font: { size: subHeaderSize, weight: 'normal' }, padding: { bottom: 10 }
              }
            }
          },
          elements: { bar: { borderRadius: 4 } }
        }
    };
  
    if (isHorizontal && !isTableStyle) {
        config.options.scales.x.display = true; config.options.scales.y.display = true;
        config.options.scales.y.grid.display = false; config.options.scales.x.grid = { color: '#4a5568', drawBorder: false };
        config.options.scales.x.title = config.options.scales.y.title; config.options.scales.y.title = { display: false };
        config.options.scales.x.ticks = { color: gridColor, font: { size: gridSize }, stepSize: 10 };
    }
    
    if (isTableStyle) {
        config.options.maintainAspectRatio = false;
    }

    try { canvas.chartInstance = new Chart(ctx, config); } catch (error) { console.error(error); }
  }

  // --- PIE CHART INIT ---
  function initPieChartComponents(componentId) {
    const chartContainers = document.querySelectorAll('[data-component-id="' + componentId + '"]');
    chartContainers.forEach(container => {
      const chartType = container.getAttribute('data-chart-type') || 'doughnut';
      const title = container.getAttribute('data-title') || 'Browser Market Share';
      const subTitle = container.getAttribute('data-sub-title') || '';
      const chartDataAttr = container.getAttribute('data-chart-data');
      
      try {
        const chartData = JSON.parse(safeDecode(chartDataAttr));
        if (!chartData || !chartData.length) return;
        renderPieCharts(container, chartData, chartType, title, subTitle);
      } catch (error) {
        console.error('[Pie Chart] Error parsing data', error);
      }
    });
  }

  // --- RENDER PIE CHARTS ---
  function renderPieCharts(container, chartData, chartTypeRaw, globalTitle, globalSubTitle) {
    if (container._chartInstances) {
        container._chartInstances.forEach(i => i.destroy());
    }
    container._chartInstances = [];
    container.innerHTML = ''; 
    
    container.style.backgroundColor = 'transparent';
    container.style.border = 'none';
    container.style.boxShadow = 'none';

    let chartJsType = chartTypeRaw;
    let isTransparentStyle = false;

    if (chartTypeRaw === 'doughnut-transparent') {
        chartJsType = 'doughnut'; isTransparentStyle = true;
    } else if (chartTypeRaw === 'pie-transparent') {
        chartJsType = 'pie'; isTransparentStyle = true;
    }

    const style = getComputedStyle(container);
    const headerColor = style.getPropertyValue('--chart-header-color').trim() || '#ffffff';
    const headerSize = style.getPropertyValue('--chart-header-size').trim() || '16px';
    const subHeaderColor = style.getPropertyValue('--chart-subheader-color').trim() || '#a0aec0';
    const subHeaderSize = style.getPropertyValue('--chart-subheader-size').trim() || '14px';
    const legendColor = style.getPropertyValue('--chart-grid-color').trim() || '#ffffff';
    const legendSize = parseInt(style.getPropertyValue('--chart-grid-size').trim() || '12', 10);

    if (!isTransparentStyle) {
        const headerContainer = document.createElement('div');
        headerContainer.style.width = '100%';
        headerContainer.style.textAlign = 'center';
        headerContainer.style.marginBottom = '20px';

        if (globalTitle) {
            const h2 = document.createElement('h2');
            h2.textContent = globalTitle;
            h2.style.color = headerColor;
            h2.style.fontSize = headerSize;
            h2.style.margin = '0 0 5px 0';
            h2.style.fontWeight = 'bold';
            headerContainer.appendChild(h2);
        }
        if (globalSubTitle) {
            const h4 = document.createElement('h4');
            h4.textContent = globalSubTitle;
            h4.style.color = subHeaderColor;
            h4.style.fontSize = subHeaderSize;
            h4.style.margin = '0';
            h4.style.fontWeight = 'normal';
            headerContainer.appendChild(h4);
        }
        container.appendChild(headerContainer);
    }

    const chartsGrid = document.createElement('div');
    chartsGrid.style.display = 'flex';
    chartsGrid.style.flexWrap = 'wrap';
    chartsGrid.style.justifyContent = 'center';
    chartsGrid.style.gap = '20px';
    chartsGrid.style.width = '100%';
    container.appendChild(chartsGrid);

    const validLayers = chartData.filter(l => l.points && l.points.length > 0);
    if (validLayers.length === 0) return;

    const outerLabelsPlugin = {
      id: 'outerLabels',
      afterDatasetsDraw: (chart) => {
        const { ctx, chartArea: { top, bottom, left, right } } = chart;
        chart.data.datasets.forEach((dataset, i) => {
          const meta = chart.getDatasetMeta(i);
          if (meta.hidden) return;
          const centerX = (left + right) / 2;
          const centerY = (top + bottom) / 2;
          let total = 0; dataset.data.forEach(val => total += val);

          meta.data.forEach((element, index) => {
            const value = dataset.data[index];
            if (!value) return;
            const label = chart.data.labels[index];
            const percentage = Math.round((value / total) * 100) + '%';
            const color = element.options.backgroundColor;
            
            const outerRadius = element.outerRadius;
            const angle = element.startAngle + (element.endAngle - element.startAngle) / 2;
            const lineStartOffset = 5; const lineLength = 20; const lineBend = 15;
            const startX = centerX + Math.cos(angle) * (outerRadius + lineStartOffset);
            const startY = centerY + Math.sin(angle) * (outerRadius + lineStartOffset);
            const midX = centerX + Math.cos(angle) * (outerRadius + lineStartOffset + lineLength);
            const midY = centerY + Math.sin(angle) * (outerRadius + lineStartOffset + lineLength);
            const alignLeft = midX < centerX;
            const endX = alignLeft ? midX - lineBend : midX + lineBend;
            const endY = midY;

            ctx.save();
            ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(midX, midY); ctx.lineTo(endX, endY);
            ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.font = 'bold 11px Inter, sans-serif'; ctx.fillStyle = '#ffffff';
            ctx.textBaseline = 'middle'; ctx.textAlign = alignLeft ? 'right' : 'left';
            const textX = alignLeft ? endX - 8 : endX + 8;
            ctx.fillText(label + ' ' + percentage, textX, endY);
            ctx.restore();
          });
        });
      }
    };

    validLayers.forEach((layer) => {
        const chartBox = document.createElement('div');
        chartBox.className = 'single-chart-box';
        chartBox.style.flex = '1 1 300px';
        chartBox.style.minWidth = '280px';
        chartBox.style.maxWidth = '600px';
        chartBox.style.position = 'relative';

        const canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        canvas.style.minHeight = '350px';
        chartBox.appendChild(canvas);
        chartsGrid.appendChild(chartBox);

        const ctx = canvas.getContext('2d');
        const labels = layer.points.map(p => p.label);
        
        const borderWidth = isTransparentStyle ? 0 : 2;
        const borderColor = isTransparentStyle ? 'transparent' : '#10161C';
        const hoverOffset = isTransparentStyle ? 8 : 4;

        const dataset = {
            label: layer.name,
            data: layer.points.map(p => p.value),
            backgroundColor: layer.points.map(p => p.color || layer.color),
            borderColor: borderColor, borderWidth: borderWidth, hoverOffset: hoverOffset, spacing: 0
        };

        const pluginsList = isTransparentStyle ? [] : [outerLabelsPlugin];
        const layoutPadding = isTransparentStyle 
            ? { top: 10, bottom: 10, left: 10, right: 10 }
            : { top: 30, bottom: 30, left: 60, right: 60 };

        const config = {
            type: chartJsType, data: { labels, datasets: [dataset] }, plugins: pluginsList,
            options: {
              responsive: true, maintainAspectRatio: false,
              layout: { padding: layoutPadding },
              cutout: (chartJsType === 'doughnut') ? (isTransparentStyle ? '75%' : '50%') : undefined,
              plugins: {
                title: { 
                    display: !isTransparentStyle && validLayers.length > 1, 
                    text: layer.name, color: headerColor, font: { size: 14, weight: 'bold' }, padding: { bottom: 10 } 
                },
                subtitle: { display: false },
                legend: { 
                    display: !isTransparentStyle, position: 'bottom', align: 'center', 
                    labels: { color: legendColor, usePointStyle: true, padding: 20, font: { size: legendSize } } 
                },
                tooltip: {
                    enabled: true,
                    callbacks: { label: function(c) { return (c.label || '') + ': ' + c.parsed; } }
                }
              }
            }
        };

        try { 
            const newChart = new Chart(ctx, config);
            container._chartInstances.push(newChart);
        } catch (error) { console.error(error); }
    });
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initializeCharts); } 
  else { initializeCharts(); }
})();
</script>`
    : '';

  const wzJsTag = hasWzJs ? '<script src="wz.js"></script>' : '';

  const cleanedBody = bodyContent
    .replace(/<script>[\s\S]*?var props = \{[\s\S]*?\};[\s\S]*?<\/script>/g, '')
    .replace(/\(function initLabelScript[\s\S]*?\}\(props\[el\.id\]\);/g, '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="${finalCssFileName}">
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
</head>
<style>
  body { 
    margin: 0; 
    padding: 20px; 
    background-color: #3D3AB81A;
    font-family: system-ui, -apple-system, sans-serif;
    height: 100%;
  }
</style>
<body>
${cleanedBody}

<!-- Component Scripts -->
${chartScript}
${tabsScript}
${passwordScript}
${textInputScript}
${numberScript}
${tableScript}

<!-- WZ Integration -->
<script src="wz.js"></script>
<script src="${finalJsFileName}"></script>

<script>
  console.log('🎬 [HTML] Page loaded: ${name}');
  console.log('📅 [HTML] Timestamp:', new Date().toISOString());
  
  if (typeof window.WZ !== 'undefined') {
    console.log('✅ [HTML] WZ library available');
  } else {
    console.warn('⚠️ [HTML] WZ library NOT available');
  }

  window.addEventListener('message', function(event) {
    if (event.data?.type === 'INJECT_WZ_JS' && event.data?.wzJsUrl) {
      if (document.querySelector('script[src*="wz.js"]')) {
        console.log('⚠️ [HTML] wz.js already loaded');
        return;
      }

      const script = document.createElement('script');
      script.src = event.data.wzJsUrl;
      script.async = false;
      
      script.onload = () => {
        console.log('✅ [HTML] wz.js loaded via injection');
        if (typeof window.WZ !== 'undefined') {
          window.dispatchEvent(new CustomEvent('wz-ready'));
        }
      };
      
      script.onerror = (error) => {
        console.error('❌ [HTML] Failed to load wz.js:', error);
      };
      
      document.head.appendChild(script);
    }
  });

  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link) {
      const target = link.getAttribute('data-href') || link.getAttribute('href');
      
      if (target && (target.endsWith('.html') || (!target.startsWith('http') && !target.startsWith('#')))) {
        e.preventDefault();
        const widgetId = new URLSearchParams(window.location.search).get('widgetId');
        
        window.parent.postMessage({
          type: 'NAVIGATE_TO_FILE',
          target: target,
          widgetId: widgetId
        }, '*');
      }
    }
  });
  
  console.log('✅ [HTML] Navigation script loaded');
</script>
</body>
</html>`;
}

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

// В utils/codeGenerators.ts
export function collectCanvasComponents(
  comp: Component,
  components: CanvasComponent[]
): void {
  const componentType = comp.get('type') || 'component';
  const mappableTypes = [
    'label-text',
    'text-input',
    'button',
    'number',
    'select',
    'email',
    'phone',
    'password',
    'checkbox',
    'checkbox-group',
    'radio',
    'switch',
    'range',
    'chart',
    'pie-chart',
    'bar-chart',
    'table',
    'counter',
    'text-redactor'
  ];

  if (mappableTypes.includes(componentType)) {
    const attributes = comp.getAttributes() || {};

    // ✅ ВАЖНО: Используем тип компонента как componentId
    // WZ будет использовать тип + индекс для маппинга
    const componentId = componentType; // Просто тип без генерации ID

    components.push({
      id: comp.getId(),
      type: componentType.toLowerCase(),
      tagName: (comp.get('tagName') || 'span').toLowerCase(),
      selector: `[data-component-type="${componentType}"]`,
      componentId: componentType, // Используем тип
      traits: comp.get('traits')?.map((t: any) => t.get('name')) || [],
      attributes: {
        ...attributes,
        'data-component-type': componentType // Используем data-component-type вместо data-component-id
      },
      classes: comp.get('classes')?.map((c: any) => c.getName()) || [],
      innerHTML: comp.getInnerHTML()
    });

    console.log('✅ [Collect] Added component with type:', componentType);
  }

  // Рекурсия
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
