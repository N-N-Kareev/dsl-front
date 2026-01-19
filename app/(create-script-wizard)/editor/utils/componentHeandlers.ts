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
}`,
  th: `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  console.log('📊 [TH] Processing column mapping for', data.length, 'rows');
  
  var th = element.tagName === 'TH' ? element : element.closest('th');
  if (!th) {
    console.warn('⚠️ [TH] TH element not found');
    return;
  }
  
  var table = th.closest('table');
  if (!table) {
    console.warn('⚠️ [TH] Table not found');
    return;
  }
  
  var thead = table.querySelector('thead');
  var tbody = table.querySelector('tbody');
  
  if (!thead || !tbody) {
    console.warn('⚠️ [TH] thead or tbody not found');
    return;
  }
  
  // Определяем индекс колонки
  var headerRow = th.parentElement;
  var headerCells = Array.from(headerRow.children);
  var columnIndex = headerCells.indexOf(th);
  
  console.log('📍 [TH] Column index:', columnIndex);
  
  // ✅ КРИТИЧНО: Получаем название колонки из config (название из Storage)
  var columnName = config && config.columnName ? config.columnName : null;
  
  // ✅ КРИТИЧНО: Обновляем заголовок колонки названием из Storage
  if (columnName) {
    var thContentSpan = th.querySelector('.th-content span');
    
    if (thContentSpan) {
      // Структура: <th><div class="th-content"><span>Text</span><button>...</button></div></th>
      thContentSpan.textContent = columnName;
      console.log('✅ [TH] Updated header via span:', columnName);
    } else {
      // Структура: <th>Text <button class="sort-btn">...</button></th>
      var sortBtn = th.querySelector('.sort-btn');
      
      if (sortBtn) {
        // Ищем и обновляем текстовый узел
        var updated = false;
        th.childNodes.forEach(function(node) {
          if (node.nodeType === 3) { // Text node
            node.textContent = columnName + ' ';
            updated = true;
          }
        });
        
        // Если текстового узла нет, создаём его
        if (!updated) {
          var textNode = document.createTextNode(columnName + ' ');
          th.insertBefore(textNode, sortBtn);
        }
      } else {
        // Простая структура: <th>Text</th>
        th.textContent = columnName;
      }
      
      console.log('✅ [TH] Updated header via text node:', columnName);
    }
  } else {
    console.warn('⚠️ [TH] No column name provided in config');
  }
  
  // ✅ Заполняем ячейки колонки данными
  var rows = Array.from(tbody.querySelectorAll('tr'));
  var firstRowCells = rows.length > 0 ? rows[0].querySelectorAll('td') : [];
  var columnCount = firstRowCells.length;
  
  console.log('📊 [TH] Rows:', rows.length, ', Data rows:', data.length, ', Columns:', columnCount);
  
  data.forEach(function(row, dataIndex) {
    var value = '';
    
    // Извлекаем значение из данных
    if (Array.isArray(row)) {
      var cellData = row[0];
      if (typeof cellData === 'object' && cellData !== null) {
        value = cellData.values ? cellData.values[0] : (cellData.value || Object.values(cellData)[0] || '');
      } else {
        value = cellData != null ? String(cellData) : '';
      }
    } else if (typeof row === 'object' && row !== null) {
      value = row.values ? row.values[0] : (row.value || Object.values(row)[0] || '');
    } else {
      value = row != null ? String(row) : '';
    }
    
    // Если строка существует - обновляем ячейку
    if (dataIndex < rows.length) {
      var targetRow = rows[dataIndex];
      var cells = targetRow.querySelectorAll('td');
      
      if (cells[columnIndex]) {
        cells[columnIndex].textContent = value;
        console.log('✅ [TH] Updated row', dataIndex, ':', value);
      }
    } 
    // Если строки нет - создаём новую
    else {
      var newRow = document.createElement('tr');
      
      for (var i = 0; i < columnCount; i++) {
        var newCell = document.createElement('td');
        
        if (i === columnIndex) {
          newCell.textContent = value;
        } else {
          if (rows.length > 0) {
            var lastRow = rows[rows.length - 1];
            var lastCells = lastRow.querySelectorAll('td');
            newCell.textContent = lastCells[i] ? lastCells[i].textContent : '-';
          } else {
            newCell.textContent = '-';
          }
        }
        
        newRow.appendChild(newCell);
      }
      
      tbody.appendChild(newRow);
      rows.push(newRow);
      
      console.log('➕ [TH] Added row', dataIndex);
    }
  });
  
  // ✅ Очищаем лишние ячейки если данных меньше
  if (data.length < rows.length) {
    console.log('🧹 [TH] Clearing excess cells from row', data.length);
    
    for (var i = data.length; i < rows.length; i++) {
      var cells = rows[i].querySelectorAll('td');
      if (cells[columnIndex]) {
        cells[columnIndex].textContent = '-';
      }
    }
  }
  
  // Переинициализируем сортировку
  if (typeof initTableSortStandalone === 'function') {
    setTimeout(function() {
      initTableSortStandalone();
      console.log('✅ [TH] Sort reinitialized');
    }, 50);
  }
  
  console.log('✅ [TH] Column', columnIndex, 'mapping complete with name:', columnName);
}`,
  table: `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  console.log('📊 [Table] Processing table mapping for', data.length, 'rows');
  
  // Находим wrapper и заголовок таблицы
  var wrapper = element.classList && element.classList.contains('table-wrapper') 
    ? element 
    : element.querySelector('.table-wrapper');
    
  if (!wrapper) {
    wrapper = element.closest('.table-wrapper');
  }
  
  if (!wrapper) {
    console.warn('⚠️ [Table] Table wrapper not found');
    return;
  }
  
  var tableHeader = wrapper.querySelector('.table-header');
  
  // ✅ Обновляем заголовок таблицы первым значением из данных
  if (tableHeader && data.length > 0) {
    var firstValue = Array.isArray(data[0]) ? data[0][0] : data[0];
    
    if (typeof firstValue === 'object' && firstValue !== null) {
      var headerText = firstValue.values 
        ? firstValue.values[0] 
        : (firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Table');
    } else {
      var headerText = firstValue != null ? String(firstValue) : 'Table';
    }
    
    tableHeader.textContent = headerText;
    console.log('✅ [Table] Updated table header:', headerText);
  }
  
  console.log('✅ [Table] Table mapping complete');
}`,
  chart: `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  console.log('📊 [Chart] Processing', data.length, 'rows');
  
  var container = element.parentElement;
  if (!container) {
    console.warn('⚠️ [Chart] Parent container not found');
    return;
  }
  
  var isOriginal = !element.hasAttribute('data-cloned');
  
  // ✅ КРИТИЧНО: Если строк больше одной - клонируем chart
  if (isOriginal && data.length > 1) {
    console.log('📋 [Chart] Creating', data.length, 'chart clones');
    
    // Удаляем существующие клоны
    var existingClones = container.querySelectorAll('[data-cloned="true"]');
    existingClones.forEach(function(clone) {
      // ✅ Уничтожаем Chart.js instance у клона
      var cloneCanvas = clone.querySelector('canvas');
      if (cloneCanvas && cloneCanvas.chartInstance) {
        cloneCanvas.chartInstance.destroy();
      }
      clone.remove();
    });
    
    var clones = [];
    
    data.forEach(function(row, index) {
      // Извлекаем значение из строки
      var value = '';
      if (Array.isArray(row)) {
        var cellData = row[0];
        if (typeof cellData === 'object' && cellData !== null) {
          value = cellData.values ? cellData.values[0] : (cellData.value || Object.values(cellData)[0] || '');
        } else {
          value = cellData != null ? String(cellData) : '';
        }
      } else if (typeof row === 'object' && row !== null) {
        value = row.values ? row.values[0] : (row.value || Object.values(row)[0] || '');
      } else {
        value = row != null ? String(row) : '';
      }
      
      // Клонируем chart container
      var clone = element.cloneNode(true);
      clone.setAttribute('data-cloned', 'true');
      clone.setAttribute('data-row-index', index);
      clone.removeAttribute('id');
      
      // Копируем стили
      copyAllStyles(element, clone);
      
      // ✅ КРИТИЧНО: Обновляем data-title атрибут
      clone.setAttribute('data-title', value);
      
      // ✅ Обновляем заголовок если есть .chart-title
      var chartTitle = clone.querySelector('.chart-title');
      if (chartTitle) {
        chartTitle.textContent = value;
      }
      
      // ✅ КРИТИЧНО: Удаляем canvas из клона и создаём новый
      var oldCanvas = clone.querySelector('canvas');
      if (oldCanvas) {
        var newCanvas = document.createElement('canvas');
        newCanvas.setAttribute('data-chart-element', 'true');
        newCanvas.className = oldCanvas.className || 'chart-canvas';
        
        // Заменяем старый canvas на новый
        oldCanvas.parentNode.replaceChild(newCanvas, oldCanvas);
      }
      
      clones.push(clone);
    });
    
    // Прячем оригинал
    element.style.display = 'none';
    element.setAttribute('data-template', 'true');
    
    // Вставляем клоны
    clones.forEach(function(clone) {
      container.insertBefore(clone, element.nextSibling);
    });
    
    // ✅ КРИТИЧНО: Инициализируем Chart.js для каждого клона
    setTimeout(function() {
      clones.forEach(function(clone, idx) {
        var canvas = clone.querySelector('canvas');
        if (!canvas) {
          console.warn('⚠️ [Chart] Canvas not found in clone', idx);
          return;
        }
        
        var chartType = clone.getAttribute('data-chart-type') || 'line';
        var title = clone.getAttribute('data-title') || 'Chart';
        var subTitle = clone.getAttribute('data-sub-title') || '';
        var infoText = clone.getAttribute('data-info-text') || '';
        var chartDataAttr = clone.getAttribute('data-chart-data');
        
        try {
          var chartData = JSON.parse(window.safeDecode ? window.safeDecode(chartDataAttr) : chartDataAttr);
          
          if (chartData && chartData.length > 0) {
            // ✅ Вызываем renderChart из глобального scope
            if (typeof window.renderChart === 'function') {
              window.renderChart(canvas, chartData, chartType, title, subTitle, infoText, clone);
              console.log('✅ [Chart] Initialized clone', idx, 'with title:', title);
            } else {
              console.warn('⚠️ [Chart] renderChart function not found');
            }
          }
        } catch (error) {
          console.error('❌ [Chart] Error initializing clone', idx, ':', error);
        }
      });
    }, 150);
    
    console.log('✅ [Chart] Created', clones.length, 'clones');
  } 
  // ✅ Если строка одна - обновляем оригинальный chart
  else if (isOriginal && data.length === 1) {
    element.style.display = '';
    element.removeAttribute('data-template');
    
    // Извлекаем значение
    var value = '';
    var row = data[0];
    
    if (Array.isArray(row)) {
      var cellData = row[0];
      if (typeof cellData === 'object' && cellData !== null) {
        value = cellData.values ? cellData.values[0] : (cellData.value || Object.values(cellData)[0] || '');
      } else {
        value = cellData != null ? String(cellData) : '';
      }
    } else if (typeof row === 'object' && row !== null) {
      value = row.values ? row.values[0] : (row.value || Object.values(row)[0] || '');
    } else {
      value = row != null ? String(row) : '';
    }
    
    // Обновляем заголовок
    var chartTitle = element.querySelector('.chart-title');
    if (chartTitle) {
      chartTitle.textContent = value;
    }
    
    // Обновляем атрибут
    element.setAttribute('data-title', value);
    
    // ✅ Переинициализируем chart
    var canvas = element.querySelector('canvas');
    if (canvas) {
      // Уничтожаем старый instance
      if (canvas.chartInstance) {
        canvas.chartInstance.destroy();
      }
      
      var chartType = element.getAttribute('data-chart-type') || 'line';
      var subTitle = element.getAttribute('data-sub-title') || '';
      var infoText = element.getAttribute('data-info-text') || '';
      var chartDataAttr = element.getAttribute('data-chart-data');
      
      try {
        var chartData = JSON.parse(window.safeDecode ? window.safeDecode(chartDataAttr) : chartDataAttr);
        
        if (chartData && chartData.length > 0 && typeof window.renderChart === 'function') {
          window.renderChart(canvas, chartData, chartType, value, subTitle, infoText, element);
          console.log('✅ [Chart] Reinitialized with title:', value);
        }
      } catch (error) {
        console.error('❌ [Chart] Error reinitializing:', error);
      }
    }
  }
  
  console.log('✅ [Chart] Processing complete');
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
