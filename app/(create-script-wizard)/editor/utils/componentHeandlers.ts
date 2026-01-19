// src/features/editor/utils/componentHandlers.ts

export const HANDLER_TEMPLATES = {
  'label-text': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Label] Processing', data.length, 'rows');
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });
      
      var clones = [];
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        var clone = element.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        copyAllStyles(element, clone);
        clone.textContent = value != null ? String(value) : '';
        clones.push(clone);
      });
      
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      clones.forEach(function(clone) {
        container.insertBefore(clone, element.nextSibling);
      });
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      element.removeAttribute('data-template');
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      element.textContent = value != null ? String(value) : 'N/A';
    }
  }`,

  'text-input': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Input] Processing', data.length, 'rows');
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });
      
      var clones = [];
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        var clone = element.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        copyAllStyles(element, clone);
        
        var inputEl = clone.querySelector('.text-input, .text-input-multiline, input, textarea');
        if (inputEl) {
          inputEl.value = value != null ? String(value) : '';
          inputEl.removeAttribute('id');
        }
        clones.push(clone);
      });
      
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      clones.forEach(function(clone) {
        container.insertBefore(clone, element.nextSibling);
      });
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      element.removeAttribute('data-template');
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      var inputEl = element.querySelector('.text-input, .text-input-multiline, input, textarea');
      if (inputEl) {
        inputEl.value = value != null ? String(value) : '';
      }
    }
  }`,

  'custom-button': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Button] Processing', data.length, 'rows');
    
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });
      
      var clones = [];
      data.forEach(function(row, index) {
        var value = Array.isArray(row) ? row[0] : row;
        var clone = element.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        copyAllStyles(element, clone);
        
        var buttonLabel = clone.querySelector('.button-label');
        if (buttonLabel) {
          buttonLabel.textContent = value != null ? String(value) : '';
        }
        clones.push(clone);
      });
      
      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
      clones.forEach(function(clone) {
        container.insertBefore(clone, element.nextSibling);
      });
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      element.removeAttribute('data-template');
      var value = Array.isArray(data[0]) ? data[0][0] : data[0];
      var buttonLabel = element.querySelector('.button-label');
      if (buttonLabel) {
        buttonLabel.textContent = value != null ? String(value) : '';
      }
    }
  }`,

  'checkbox-label': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    var checkboxGroup = element.closest('[data-component-type="checkbox-group"]');
    if (!checkboxGroup) return;
    componentHandlers['checkbox-group'](checkboxGroup, data, config);
  }`,

  'checkbox-group': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Checkbox] Processing', data.length, 'rows');
    
    var wrapper = element.querySelector('.checkbox-wrapper');
    if (!wrapper) return;
    
    var container = element;
    var isOriginal = !wrapper.hasAttribute('data-cloned');
    
    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('.checkbox-wrapper[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });
      
      var clones = [];
      data.forEach(function(row, index) {
        var labelText = 'Checkbox';
        var isChecked = false;
        
        if (Array.isArray(row)) {
          var firstValue = row[0];
          if (typeof firstValue === 'object' && firstValue !== null) {
            if (firstValue.values && Array.isArray(firstValue.values)) {
              labelText = firstValue.values[0] || 'Checkbox';
            } else {
              labelText = firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Checkbox';
            }
          } else {
            labelText = firstValue != null ? String(firstValue) : 'Checkbox';
          }
          
          if (row.length > 1) {
            var secondValue = row[1];
            if (typeof secondValue === 'object' && secondValue !== null) {
              var checkValue = secondValue.values ? secondValue.values[0] : (secondValue.value || Object.values(secondValue)[0]);
              isChecked = checkValue === true || checkValue === 'true' || checkValue === 1 || checkValue === '1';
            } else {
              isChecked = secondValue === true || secondValue === 'true' || secondValue === 1 || secondValue === '1';
            }
          }
        }
        
        var clone = wrapper.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');
        copyAllStyles(wrapper, clone);
        
        var labelEl = clone.querySelector('.checkbox-label');
        if (labelEl) {
          labelEl.textContent = String(labelText);
          labelEl.removeAttribute('id');
        }
        
        var inputEl = clone.querySelector('.checkbox-input, input[type="checkbox"]');
        if (inputEl) {
          inputEl.checked = isChecked;
          inputEl.removeAttribute('id');
          var uniqueId = 'checkbox-' + index + '-' + Date.now();
          inputEl.id = uniqueId;
          if (labelEl) labelEl.setAttribute('for', uniqueId);
        }
        
        clones.push(clone);
      });
      
      wrapper.style.display = 'none';
      wrapper.setAttribute('data-template', 'true');
      clones.forEach(function(clone) { container.appendChild(clone); });
    } else if (isOriginal && data.length === 1) {
      wrapper.style.display = '';
      wrapper.removeAttribute('data-template');
      
      var row = data[0];
      var labelText = 'Checkbox';
      var isChecked = false;
      
      if (Array.isArray(row)) {
        var firstValue = row[0];
        if (typeof firstValue === 'object' && firstValue !== null) {
          labelText = firstValue.values ? firstValue.values[0] : (firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Checkbox');
        } else {
          labelText = firstValue != null ? String(firstValue) : 'Checkbox';
        }
        
        if (row.length > 1) {
          var secondValue = row[1];
          if (typeof secondValue === 'object' && secondValue !== null) {
            var checkValue = secondValue.values ? secondValue.values[0] : (secondValue.value || Object.values(secondValue)[0]);
            isChecked = checkValue === true || checkValue === 'true' || checkValue === 1 || checkValue === '1';
          } else {
            isChecked = secondValue === true || secondValue === 'true' || secondValue === 1 || secondValue === '1';
          }
        }
      }
      
      var labelEl = wrapper.querySelector('.checkbox-label');
      if (labelEl) labelEl.textContent = String(labelText);
      
      var inputEl = wrapper.querySelector('.checkbox-input, input[type="checkbox"]');
      if (inputEl) inputEl.checked = isChecked;
    }
  }`,

  //   tabs: `function(element, data, config) {
  //   if (!element || !data || data.length === 0) return;
  //   console.log('📊 [Tabs] Processing', data.length, 'rows');

  //   var tabsNav = element.querySelector('.tabs-nav');
  //   var tabsContent = element.querySelector('.tabs-content');
  //   if (!tabsNav || !tabsContent) return;

  //   // ✅ КРИТИЧНО: Уничтожаем существующие графики перед сохранением
  //   var existingPanes = tabsContent.querySelectorAll('.tab-pane');
  //   existingPanes.forEach(function(pane) {
  //     var canvases = pane.querySelectorAll('canvas');
  //     canvases.forEach(function(canvas) {
  //       if (canvas.chartInstance) {
  //         console.log('🗑️ [Tabs] Destroying chart instance');
  //         canvas.chartInstance.destroy();
  //         canvas.chartInstance = null;
  //       }
  //     });
  //   });

  //   // Сохраняем существующий контент из tab-pane
  //   var existingContent = {};
  //   existingPanes.forEach(function(pane, index) {
  //     var allChildren = Array.from(pane.children);

  //     if (allChildren.length > 0) {
  //       existingContent[index] = allChildren.map(function(el) {
  //         var clone = el.cloneNode(true);

  //         if (el.classList.contains('placeholder-text')) {
  //           var hasRealContent = el.querySelector('[data-component-id], [data-component-type]');
  //           if (hasRealContent) {
  //             return clone;
  //           }
  //           return null;
  //         }

  //         return clone;
  //       }).filter(function(el) { return el !== null; });
  //     }
  //   });

  //   console.log('💾 [Tabs] Saved existing content for', Object.keys(existingContent).length, 'tabs');

  //   // Очищаем навигацию и контент
  //   tabsNav.innerHTML = '';
  //   tabsContent.innerHTML = '';

  //   data.forEach(function(row, index) {
  //     var labelText = 'Tab';
  //     var contentText = '';

  //     if (Array.isArray(row)) {
  //       var firstValue = row[0];
  //       if (typeof firstValue === 'object' && firstValue !== null) {
  //         labelText = firstValue.values ? firstValue.values[0] : (firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Tab');
  //       } else {
  //         labelText = firstValue != null ? String(firstValue) : 'Tab';
  //       }

  //       if (row.length > 1) {
  //         var secondValue = row[1];
  //         if (typeof secondValue === 'object' && secondValue !== null) {
  //           contentText = secondValue.values ? secondValue.values[0] : (secondValue.value || Object.values(secondValue)[0] || '');
  //         } else {
  //           contentText = secondValue != null ? String(secondValue) : '';
  //         }
  //       }
  //     }

  //     var tabId = 'tab-' + index + '-' + Date.now();
  //     var isFirst = index === 0;

  //     // Создаём кнопку вкладки
  //     var tabButton = document.createElement('button');
  //     tabButton.className = 'tab-button' + (isFirst ? ' active' : '');
  //     tabButton.setAttribute('data-tab', tabId);
  //     tabButton.textContent = labelText;
  //     tabsNav.appendChild(tabButton);

  //     // Создаём панель вкладки
  //     var tabPane = document.createElement('div');
  //     tabPane.className = 'tab-pane' + (isFirst ? ' active' : '');
  //     tabPane.setAttribute('data-tab', tabId);
  //     tabPane.setAttribute('data-container', 'true');

  //     // Восстанавливаем сохранённый контент если он есть
  //     if (existingContent[index] && existingContent[index].length > 0) {
  //       console.log('♻️ [Tabs] Restoring', existingContent[index].length, 'elements for tab', index);
  //       existingContent[index].forEach(function(el) {
  //         tabPane.appendChild(el);
  //       });

  //       if (contentText) {
  //         var contentDiv = document.createElement('div');
  //         contentDiv.className = 'placeholder-text';
  //         contentDiv.textContent = contentText;
  //         tabPane.appendChild(contentDiv);
  //       }
  //     } else {
  //       var contentDiv = document.createElement('div');
  //       contentDiv.className = 'placeholder-text';
  //       contentDiv.textContent = contentText || ('Content for ' + labelText);
  //       tabPane.appendChild(contentDiv);
  //     }

  //     tabsContent.appendChild(tabPane);
  //   });

  //   // Инициализация обработчиков табов
  //   if (typeof initTabsStandalone === 'function') {
  //     initTabsStandalone();
  //   }

  //   // ✅ КРИТИЧНО: Переинициализируем ВСЕ графики
  //   console.log('🔄 [Tabs] Reinitializing charts...');

  //   setTimeout(function() {
  //     // Переинициализация Chart.js графиков
  //     var chartContainers = element.querySelectorAll('[data-component-id="chart"], [data-component-id="bar-chart"], [data-component-id="pie-chart-json"]');

  //     chartContainers.forEach(function(container) {
  //       var canvas = container.querySelector('canvas');
  //       if (!canvas) return;

  //       console.log('🎨 [Tabs] Reinitializing chart:', container.getAttribute('data-component-id'));

  //       var componentId = container.getAttribute('data-component-id');

  //       // Вызываем соответствующую функцию инициализации
  //       if (componentId === 'pie-chart-json') {
  //         if (typeof initPieChartComponents === 'function') {
  //           initPieChartComponents(componentId);
  //         }
  //       } else if (componentId === 'bar-chart') {
  //         if (typeof initBarChartComponents === 'function') {
  //           initBarChartComponents(componentId);
  //         }
  //       } else if (componentId === 'chart') {
  //         if (typeof initChartComponents === 'function') {
  //           initChartComponents(componentId);
  //         }
  //       }
  //     });

  //     console.log('✅ [Tabs] Charts reinitialized');
  //   }, 150);
  // }`
  tabs: `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  console.log('📊 [Tabs] Processing', data.length, 'rows');
  
  var tabsNav = element.querySelector('.tabs-nav');
  var tabsContent = element.querySelector('.tabs-content');
  if (!tabsNav || !tabsContent) return;

  // ✅ Уничтожаем существующие графики
  var existingPanes = tabsContent.querySelectorAll('.tab-pane');
  existingPanes.forEach(function(pane) {
    var canvases = pane.querySelectorAll('canvas');
    canvases.forEach(function(canvas) {
      if (canvas.chartInstance) {
        console.log('🗑️ [Tabs] Destroying chart instance');
        canvas.chartInstance.destroy();
        canvas.chartInstance = null;
      }
    });
  });

  // ✅ КРИТИЧНО: Сохраняем контент ПЕРВОЙ вкладки как шаблон
  var templateContent = null;
  var firstPane = tabsContent.querySelector('.tab-pane');
  
  if (firstPane) {
    var allChildren = Array.from(firstPane.children);
    
    templateContent = allChildren.map(function(el) {
      // Пропускаем только пустые placeholder-text
      if (el.classList.contains('placeholder-text')) {
        var hasRealContent = el.querySelector('[data-component-id], [data-component-type]');
        if (!hasRealContent && !el.textContent.trim()) {
          return null;
        }
      }
      
      // Клонируем элемент со всем содержимым
      return el.cloneNode(true);
    }).filter(function(el) { return el !== null; });
    
    console.log('💾 [Tabs] Saved template with', templateContent.length, 'elements');
  }

  // Очищаем навигацию и контент
  tabsNav.innerHTML = '';
  tabsContent.innerHTML = '';
  
  data.forEach(function(row, index) {
    var labelText = 'Tab';
    var contentText = '';
    
    if (Array.isArray(row)) {
      var firstValue = row[0];
      if (typeof firstValue === 'object' && firstValue !== null) {
        labelText = firstValue.values ? firstValue.values[0] : (firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Tab');
      } else {
        labelText = firstValue != null ? String(firstValue) : 'Tab';
      }
      
      if (row.length > 1) {
        var secondValue = row[1];
        if (typeof secondValue === 'object' && secondValue !== null) {
          contentText = secondValue.values ? secondValue.values[0] : (secondValue.value || Object.values(secondValue)[0] || '');
        } else {
          contentText = secondValue != null ? String(secondValue) : '';
        }
      }
    }
    
    var tabId = 'tab-' + index + '-' + Date.now();
    var isFirst = index === 0;
    
    // Создаём кнопку вкладки
    var tabButton = document.createElement('button');
    tabButton.className = 'tab-button' + (isFirst ? ' active' : '');
    tabButton.setAttribute('data-tab', tabId);
    tabButton.textContent = labelText;
    tabsNav.appendChild(tabButton);
    
    // Создаём панель вкладки
    var tabPane = document.createElement('div');
    tabPane.className = 'tab-pane' + (isFirst ? ' active' : '');
    tabPane.setAttribute('data-tab', tabId);
    tabPane.setAttribute('data-container', 'true');
    
    // ✅ КРИТИЧНО: Дублируем шаблонный контент в КАЖДУЮ вкладку
    if (templateContent && templateContent.length > 0) {
      console.log('♻️ [Tabs] Duplicating template to tab', index);
      
      templateContent.forEach(function(el) {
        // Создаём новый клон для каждой вкладки
        var clone = el.cloneNode(true);
        
        // Удаляем id у клонированных элементов (кроме первой вкладки)
        if (!isFirst) {
          var allElements = [clone].concat(Array.from(clone.querySelectorAll('[id]')));
          allElements.forEach(function(elem) {
            if (elem.id) {
              elem.id = elem.id + '-tab-' + index;
            }
          });
        }
        
        tabPane.appendChild(clone);
      });
      
      // Добавляем текст из маппинга если есть
      if (contentText) {
        var contentDiv = document.createElement('div');
        contentDiv.className = 'placeholder-text';
        contentDiv.textContent = contentText;
        tabPane.appendChild(contentDiv);
      }
    } else {
      // Если шаблона нет, создаём только placeholder
      var contentDiv = document.createElement('div');
      contentDiv.className = 'placeholder-text';
      contentDiv.textContent = contentText || ('Content for ' + labelText);
      tabPane.appendChild(contentDiv);
    }
    
    tabsContent.appendChild(tabPane);
  });
  
  // Инициализация обработчиков табов
  if (typeof initTabsStandalone === 'function') {
    initTabsStandalone();
  }
  
  // ✅ КРИТИЧНО: Переинициализируем графики через setTimeout
  console.log('🔄 [Tabs] Scheduling chart reinitialization');
  
  setTimeout(function() {
    var allChartContainers = element.querySelectorAll('[data-component-id="chart"], [data-component-id="bar-chart"], [data-component-id="pie-chart-json"]');
    
    console.log('🎨 [Tabs] Found', allChartContainers.length, 'chart containers to reinitialize');
    
    allChartContainers.forEach(function(container) {
      var componentId = container.getAttribute('data-component-id');
      
      if (componentId === 'chart' && typeof window.initChartComponents === 'function') {
        window.initChartComponents('chart');
      } else if (componentId === 'bar-chart' && typeof window.initBarChartComponents === 'function') {
        window.initBarChartComponents('bar-chart');
      } else if (componentId === 'pie-chart-json' && typeof window.initPieChartComponents === 'function') {
        window.initPieChartComponents('pie-chart-json');
      }
    });
    
    console.log('✅ [Tabs] Charts reinitialized');
  }, 200);
}`
};

export const DEFAULT_HANDLER = `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  
  var container = element.parentElement;
  var isOriginal = !element.hasAttribute('data-cloned');
  
  if (isOriginal && data.length > 1) {
    var existingClones = container.querySelectorAll('[data-cloned="true"]');
    existingClones.forEach(function(clone) { clone.remove(); });
    
    var clones = [];
    data.forEach(function(row, index) {
      var value = Array.isArray(row) ? row[0] : row;
      var clone = element.cloneNode(true);
      clone.setAttribute('data-cloned', 'true');
      clone.setAttribute('data-row-index', index);
      clone.removeAttribute('id');
      copyAllStyles(element, clone);
      
      if (clone.tagName === 'INPUT' || clone.tagName === 'TEXTAREA') {
        clone.value = value != null ? String(value) : '';
      } else {
        clone.textContent = value != null ? String(value) : '';
      }
      clones.push(clone);
    });
    
    element.style.display = 'none';
    element.setAttribute('data-template', 'true');
    clones.forEach(function(clone) {
      container.insertBefore(clone, element.nextSibling);
    });
  } else if (isOriginal && data.length === 1) {
    element.style.display = '';
    element.removeAttribute('data-template');
    var value = Array.isArray(data[0]) ? data[0][0] : data[0];
    
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      element.value = value != null ? String(value) : '';
    } else {
      element.textContent = value != null ? String(value) : '';
    }
  }
}`;
