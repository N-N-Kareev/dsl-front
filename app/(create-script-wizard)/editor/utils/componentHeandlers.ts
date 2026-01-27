export const HANDLER_TEMPLATES = {
  container: `function(element, data, config) {
  if (!element || !data) return;

  if (element.hasAttribute('data-cloned-from')) {
      console.log('🛑 [Container] Skip: element is a clone');
      return;
  }

  console.log('📦 [Container] Init Repeater for', data.length, 'rows');

  var parent = element.parentElement;
  var templateId = element.getAttribute('data-template-id') || element.id;
  if (!element.id) element.id = templateId;

  var existingClones = parent.querySelectorAll('[data-cloned-from="' + templateId + '"]');
  console.log('🗑️ [Container] Removing', existingClones.length, 'old clones for', templateId);
  existingClones.forEach(function(el) {
    var canvases = el.querySelectorAll('canvas');
    canvases.forEach(function(canvas) {
      if (canvas.chartInstance) {
        console.log('💥 [Container] Destroying chart instance');
        canvas.chartInstance.destroy();
        canvas.chartInstance = null;
      }
    });
    el.remove();
  });

  if (data.length === 0) {
      element.style.display = 'none';
      console.log('⚠️ [Container] No data, hiding template');
      return;
  }

  var originalDisplay = window.getComputedStyle(element).display;
  if (originalDisplay === 'none') {
      originalDisplay = 'flex';
  }

  element.style.display = 'none';
  element.setAttribute('data-is-template', 'true');
  element.setAttribute('data-template-id', templateId);

  var fragment = document.createDocumentFragment();

  data.forEach(function(row, index) {
      var clone = element.cloneNode(true);

      clone.removeAttribute('id');
      clone.removeAttribute('data-is-template');
      clone.removeAttribute('data-template-id');
      clone.setAttribute('data-cloned-from', templateId);
      clone.setAttribute('data-row-index', index);

      copyAllStylesDeep(element, clone);
      clone.style.setProperty('display', originalDisplay, 'important');

      var originalWalker = document.createTreeWalker(
          element,
          NodeFilter.SHOW_ELEMENT,
          null,
          false
      );

      var cloneWalker = document.createTreeWalker(
          clone,
          NodeFilter.SHOW_ELEMENT,
          null,
          false
      );

      var originalNode;
      var cloneNode;
      var mappedCount = 0;

      while (originalNode = originalWalker.nextNode()) {
          cloneNode = cloneWalker.nextNode();

          if (originalNode && cloneNode && originalNode.id) {
              var componentType = originalNode.getAttribute('data-component-type');
              if (componentType) {
                  cloneNode.setAttribute('data-original-id', originalNode.id);
                  cloneNode.setAttribute('data-row-index', index);
                  mappedCount++;

                  if (cloneNode.tagName === 'CANVAS') {
                      var uniqueId = 'chart-clone-' + templateId + '-row-' + index + '-' + Date.now();
                      cloneNode.id = uniqueId;
                      cloneNode.removeAttribute('data-is-template');

                      // Удаляем старый Chart.js экземпляр если есть
                      if (cloneNode.chartInstance) {
                          cloneNode.chartInstance.destroy();
                          cloneNode.chartInstance = null;
                      }

                      console.log('🎨 [Container] Prepared canvas for chart:', uniqueId);
                  }
              }
          }
      }

      console.log('📋 [Container] Mapped', mappedCount, 'components in clone', index);

      var childrenWithId = clone.querySelectorAll('[id]');
      childrenWithId.forEach(function(child) {
          if (child.tagName !== 'CANVAS') {
              child.removeAttribute('id');
          }
          if (child.hasAttribute('data-template-id')) {
              child.removeAttribute('data-template-id');
          }
      });

      fragment.appendChild(clone);
  });

  parent.insertBefore(fragment, element);
  console.log('✅ [Container] Generated', data.length, 'clones for', templateId);

  // ✅ КРИТИЧНО: Переинициализируем Chart.js и Table после клонирования
  setTimeout(function() {
      var allClones = parent.querySelectorAll('[data-cloned-from="' + templateId + '"]');
      console.log('🔄 [Container] Re-initializing', allClones.length, 'clones');

      allClones.forEach(function(cloneEl, idx) {
          console.log('🔄 [Container] Processing clone', idx);

          // ✅ Переинициализируем Charts
          var chartContainers = cloneEl.querySelectorAll('[data-component-id="chart"], [data-component-type="chart"]');
          chartContainers.forEach(function(chartContainer) {
              console.log('📊 [Container] Found chart in clone', idx);

              var canvas = chartContainer.querySelector('canvas');
              if (canvas) {
                  console.log('🎨 [Container] Re-initializing chart on canvas:', canvas.id);

                  // Уничтожаем старый экземпляр если есть
                  if (canvas.chartInstance) {
                      canvas.chartInstance.destroy();
                      canvas.chartInstance = null;
                  }

                  // Вызываем глобальную функцию инициализации если есть
                  if (typeof window.initChartComponents === 'function') {
                      window.initChartComponents('chart');
                  } else if (typeof window.initChart === 'function') {
                      window.initChart(canvas);
                  }
              }
          });

          // ✅ Переинициализируем Bar Charts
          var barChartContainers = cloneEl.querySelectorAll('[data-component-id="bar-chart"], [data-component-type="bar-chart"]');
          barChartContainers.forEach(function(chartContainer) {
              var canvas = chartContainer.querySelector('canvas');
              if (canvas && typeof window.initBarChartComponents === 'function') {
                  console.log('📊 [Container] Re-initializing bar chart');
                  if (canvas.chartInstance) {
                      canvas.chartInstance.destroy();
                      canvas.chartInstance = null;
                  }
                  window.initBarChartComponents('bar-chart');
              }
          });

          // ✅ Переинициализируем Pie Charts
          var pieChartContainers = cloneEl.querySelectorAll('[data-component-id="pie-chart-json"], [data-component-type="pie-chart"]');
          pieChartContainers.forEach(function(chartContainer) {
              var canvas = chartContainer.querySelector('canvas');
              if (canvas && typeof window.initPieChartComponents === 'function') {
                  console.log('🥧 [Container] Re-initializing pie chart');
                  if (canvas.chartInstance) {
                      canvas.chartInstance.destroy();
                      canvas.chartInstance = null;
                  }
                  window.initPieChartComponents('pie-chart-json');
              }
          });

          // ✅ Переинициализируем Tables
          var tableContainers = cloneEl.querySelectorAll('[data-component-type="table"], .table-wrapper');
          tableContainers.forEach(function(tableContainer) {
              console.log('📋 [Container] Re-initializing table');
              if (typeof initTableSortStandalone === 'function') {
                  initTableSortStandalone();
              }
          });
      });

      console.log('✅ [Container] All nested components re-initialized');
  }, 300);
}`,

  // ✅ LABEL-TEXT - с динамическим определением типа
  'label-text': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    if (element.closest('[data-cloned-from]')) {
        console.log('🛑 [Label] Skip: element is inside cloned container');
        return;
    }

    var parentContainer = element.closest('[data-component-type="container"]');

    if (parentContainer) {
        var containerId = parentContainer.id;
        var elementId = element.id;

        console.log('🔍 [Label] Found parent container:', containerId, 'for element:', elementId);

        waitForContainer(containerId, function() {
            // ✅ ИСПРАВЛЕНО: Получаем реальный тип из элемента
            var componentType = element.getAttribute('data-component-type') || 'label-text';

            // ✅ КРИТИЧНО: Находим клоны ТОЛЬКО этого конкретного элемента
            var repeaterItems = document.querySelectorAll('[data-cloned-from] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

            if (repeaterItems.length > 0) {
                var updatedCount = 0;
                repeaterItems.forEach(function(item) {
                    var container = item.closest('[data-row-index]');
                    if (container) {
                        var index = parseInt(container.getAttribute('data-row-index'));
                        if (data[index] !== undefined) {
                            var val = Array.isArray(data[index]) ? data[index][0] : data[index];
                            item.textContent = val != null ? String(val) : '';
                            updatedCount++;
                        }
                    }
                });

                if (updatedCount > 0) {
                    console.log('🔄 [Label] Updated', updatedCount, 'items for element:', elementId);
                    return;
                }
            }

            processLabelStandard(element, data);
        });
    } else {
        processLabelStandard(element, data);
    }

    function processLabelStandard(element, data) {
        console.log('📊 [Label] Standard processing', data.length, 'rows');
        var container = element.parentElement;
        var isOriginal = !element.hasAttribute('data-cloned');

        if (isOriginal && data.length > 1) {
          var existingClones = container.querySelectorAll('[data-cloned="true"]');
          existingClones.forEach(function(clone) { clone.remove(); });

          var originalDisplay = window.getComputedStyle(element).display;
          if (originalDisplay === 'none') originalDisplay = 'inline-flex';

          var clones = [];
          data.forEach(function(row, index) {
            var value = Array.isArray(row) ? row[0] : row;
            var clone = element.cloneNode(true);
            clone.setAttribute('data-cloned', 'true');
            clone.setAttribute('data-row-index', index);
            clone.removeAttribute('id');

            copyAllStylesDeep(element, clone);
            clone.style.setProperty('display', originalDisplay, 'important');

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
    }
  }`,

  // ✅ TEXT-INPUT - с динамическим определением типа
  'text-input': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    if (element.closest('[data-cloned-from]')) {
        console.log('🛑 [Input] Skip: element is inside cloned container');
        return;
    }

    var parentContainer = element.closest('[data-component-type="container"]');

    if (parentContainer) {
        var containerId = parentContainer.id;
        var elementId = element.id;

        console.log('🔍 [Input] Found parent container:', containerId, 'for element:', elementId);

        waitForContainer(containerId, function() {
            // ✅ ИСПРАВЛЕНО: Получаем реальный тип из элемента
            var componentType = element.getAttribute('data-component-type') || 'text-input';

            // ✅ КРИТИЧНО: Находим клоны ТОЛЬКО этого конкретного элемента
            var repeaterItems = document.querySelectorAll('[data-cloned-from] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

            if (repeaterItems.length > 0) {
                var updatedCount = 0;
                repeaterItems.forEach(function(item) {
                    var container = item.closest('[data-row-index]');
                    if (container) {
                        var index = parseInt(container.getAttribute('data-row-index'));
                        if (data[index] !== undefined) {
                            var val = Array.isArray(data[index]) ? data[index][0] : data[index];
                            var inputEl = item.querySelector('input, textarea');
                            if (inputEl) {
                                inputEl.value = val != null ? String(val) : '';
                                updatedCount++;
                            }
                        }
                    }
                });

                if (updatedCount > 0) {
                    console.log('🔄 [Input] Updated', updatedCount, 'items for element:', elementId);
                    return;
                }
            }

            processInputStandard(element, data);
        });
    } else {
        processInputStandard(element, data);
    }

    function processInputStandard(element, data) {
        console.log('📊 [Input] Standard processing', data.length, 'rows');
        var container = element.parentElement;
        var isOriginal = !element.hasAttribute('data-cloned');

        if (isOriginal && data.length > 1) {
          var existingClones = container.querySelectorAll('[data-cloned="true"]');
          existingClones.forEach(function(clone) { clone.remove(); });

          var originalDisplay = window.getComputedStyle(element).display;
          if (originalDisplay === 'none') originalDisplay = 'block';

          var clones = [];
          data.forEach(function(row, index) {
            var value = Array.isArray(row) ? row[0] : row;
            var clone = element.cloneNode(true);
            clone.setAttribute('data-cloned', 'true');
            clone.setAttribute('data-row-index', index);
            clone.removeAttribute('id');

            copyAllStylesDeep(element, clone);
            clone.style.setProperty('display', originalDisplay, 'important');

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
    }
  }`,

  'custom-button': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    // --- 1. ЛОГИКА ДЛЯ РЕПИТЕРА (НОВАЯ) ---
    // Если кнопка внутри клона (уже создана контейнером), пропускаем создание, 
    // но если нужно обновить текст, мы не делаем return сразу, а проверяем контекст.
    if (element.closest('[data-cloned-from]')) {
        return; 
    }

    var parentContainer = element.closest('[data-component-type="container"]');
    
    // Если кнопка внутри шаблона контейнера (но еще не клонирована)
    if (parentContainer) {
        var containerId = parentContainer.id;
        var elementId = element.id;

        // Ждем, пока контейнер создаст клоны
        waitForContainer(containerId, function() {
            var componentType = element.getAttribute('data-component-type') || 'custom-button';
            // Ищем все клоны этой кнопки по original-id
            var repeaterItems = document.querySelectorAll('[data-cloned-from] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

            if (repeaterItems.length > 0) {
                repeaterItems.forEach(function(item) {
                    var container = item.closest('[data-row-index]');
                    if (container) {
                        var index = parseInt(container.getAttribute('data-row-index'));
                        if (data[index] !== undefined) {
                            var val = Array.isArray(data[index]) ? data[index][0] : data[index];
                            var textVal = val != null ? String(val) : '';
                            
                            // Обновляем текст кнопки-клона
                            var labelSpan = item.querySelector('.button-label');
                            if (labelSpan) {
                                labelSpan.textContent = textVal;
                            } else {
                                item.textContent = textVal;
                            }
                            
                            // Обновляем value (важно для обработчика клика)
                            item.setAttribute('value', textVal);
                            item.setAttribute('data-text', textVal);
                            
                            // Можно явно обновить события, если нужно
                            if (typeof setupComponentEvents === 'function') {
                                setupComponentEvents(item, componentType, item.id);
                            }
                        }
                    }
                });
                return; // Успешно обновили клоны
            }
            
            // Если клоны не найдены (странно, но бывает), запускаем стандартную логику
            processButtonStandard(element, data);
        });
    } else {
        processButtonStandard(element, data);
    }
    
    // --- 2. СТАНДАРТНАЯ ЛОГИКА (ВЫНЕСЕНА В ФУНКЦИЮ) ---
    function processButtonStandard(element, data) {
        // Если это контейнер кнопок (группа)
        if (element.classList.contains('button-group-container')) {
          var existingButtons = Array.from(element.querySelectorAll('.component-button[data-cloned="true"]'));
          existingButtons.forEach(function(btn) { btn.remove(); });
          
          var templateButton = element.querySelector('.component-button:not([data-cloned="true"])');
          if (!templateButton) {
            templateButton = element.querySelector('.component-button[data-is-template="true"]');
          }

          if (!templateButton) {
            console.warn('custom-button: No template button found in', element.id);
            return;
          }
          
          templateButton.style.display = 'none';
          templateButton.setAttribute('data-is-template', 'true');
          
          data.forEach(function(row, index) {
            var value = Array.isArray(row) ? row[0] : row;
            if (value == null) value = 'Button ' + (index + 1);
            
            var buttonClone = templateButton.cloneNode(true);
            buttonClone.removeAttribute('id');
            buttonClone.setAttribute('data-cloned', 'true');
            buttonClone.setAttribute('data-row-index', index);
            buttonClone.setAttribute('value', value);
            buttonClone.setAttribute('data-text', value);
            buttonClone.style.display = '';
            
            var labelSpan = buttonClone.querySelector('.button-label');
            if (labelSpan) {
              labelSpan.textContent = value;
            } else {
              buttonClone.textContent = value;
            }
            
            copyAllStylesDeep(templateButton, buttonClone);
            element.appendChild(buttonClone); // MutationObserver сам навесит события
          });
          
        } else if (element.classList.contains('component-button') || element.getAttribute('data-component-type') === 'custom-button') {
          // Одиночная кнопка (вне контейнера)
          var value = Array.isArray(data[0]) ? data[0][0] : data[0];
          if (value == null) value = 'Button';
          
          element.setAttribute('value', value);
          element.setAttribute('data-text', value);
          
          var labelSpan = element.querySelector('.button-label');
          if (labelSpan) {
            labelSpan.textContent = value;
          } else {
            element.textContent = value;
          }
        }
    }
  }`,
  // Остальные хендлеры БЕЗ изменений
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
    if (!wrapper) {
      console.warn('⚠️ [Checkbox] .checkbox-wrapper not found');
      return;
    }

    var container = element;
    var isOriginal = !wrapper.hasAttribute('data-cloned');

    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('.checkbox-wrapper[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });

      var originalDisplay = window.getComputedStyle(wrapper).display;
      if (originalDisplay === 'none') originalDisplay = 'flex';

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

        copyAllStylesDeep(wrapper, clone);
        clone.style.setProperty('display', originalDisplay, 'important');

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

  tabs: `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Tabs] Processing', data.length, 'rows');

    var tabsNav = element.querySelector('.tabs-nav');
    var tabsContent = element.querySelector('.tabs-content');
    if (!tabsNav || !tabsContent) return;

    var existingPanes = tabsContent.querySelectorAll('.tab-pane');
    existingPanes.forEach(function(pane) {
      var canvases = pane.querySelectorAll('canvas');
      canvases.forEach(function(canvas) {
        if (canvas.chartInstance) {
          canvas.chartInstance.destroy();
          canvas.chartInstance = null;
        }
      });
    });

    var templateContent = null;
    var firstPane = tabsContent.querySelector('.tab-pane');

    if (firstPane) {
      var allChildren = Array.from(firstPane.children);
      templateContent = allChildren.map(function(el) {
        if (el.classList.contains('placeholder-text')) {
          var hasRealContent = el.querySelector('[data-component-id], [data-component-type]');
          if (!hasRealContent && !el.textContent.trim()) return null;
        }
        return el.cloneNode(true);
      }).filter(function(el) { return el !== null; });
    }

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

      var tabButton = document.createElement('button');
      tabButton.className = 'tab-button' + (isFirst ? ' active' : '');
      tabButton.setAttribute('data-tab', tabId);
      tabButton.textContent = labelText;
      tabsNav.appendChild(tabButton);

      var tabPane = document.createElement('div');
      tabPane.className = 'tab-pane' + (isFirst ? ' active' : '');
      tabPane.setAttribute('data-tab', tabId);
      tabPane.setAttribute('data-container', 'true');

      if (templateContent && templateContent.length > 0) {
        templateContent.forEach(function(el) {
          var clone = el.cloneNode(true);
          if (!isFirst) {
            var allElements = [clone].concat(Array.from(clone.querySelectorAll('[id]')));
            allElements.forEach(function(elem) {
              if (elem.id) elem.id = elem.id + '-tab-' + index;
            });
          }
          tabPane.appendChild(clone);
        });

        if (contentText) {
          var contentDiv = document.createElement('div');
          contentDiv.className = 'placeholder-text';
          contentDiv.textContent = contentText;
          tabPane.appendChild(contentDiv);
        }
      } else {
        var contentDiv = document.createElement('div');
        contentDiv.className = 'placeholder-text';
        contentDiv.textContent = contentText || ('Content for ' + labelText);
        tabPane.appendChild(contentDiv);
      }

      tabsContent.appendChild(tabPane);
    });

    if (typeof initTabsStandalone === 'function') initTabsStandalone();

    setTimeout(function() {
      var allChartContainers = element.querySelectorAll('[data-component-id="chart"], [data-component-id="bar-chart"], [data-component-id="pie-chart-json"]');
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
    }, 200);
  }`,

  th: `function(element, data, config) {
  if (!element || !data || data.length === 0) return;

  var th = element.tagName === 'TH' ? element : element.closest('th');
  if (!th) return;

  var table = th.closest('table');
  if (!table) return;

  var thead = table.querySelector('thead');
  var tbody = table.querySelector('tbody');
  if (!thead || !tbody) return;

  var headerRow = th.parentElement;
  var thId = th.id || th.getAttribute('data-original-id');

  if (!thId) {
    thId = 'th-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    th.id = thId;
  }

  // Сохраняем оригинальный индекс ДО клонирования
  var originalColumnIndex = Array.from(headerRow.children).indexOf(th);

  // Мультимаппинг: определяем количество колонок
  var numColumns = data.length === 0 ? 1 : (Array.isArray(data[0]) ? data[0].length : 1);
  console.log('th: Processing', numColumns, 'column(s) for', thId);

  // Удаляем существующие клоны этого th
  var existingClones = headerRow.querySelectorAll('[data-cloned-from="' + thId + '"]');
  existingClones.forEach(function(clone) { clone.remove(); });

  // Скрываем оригинал и делаем его шаблоном
  th.style.display = 'none';
  th.setAttribute('data-is-template', 'true');
  th.setAttribute('data-original-column-index', originalColumnIndex);

  // Создаём клоны th для каждой колонки
  var createdThs = [];
  for (var colIdx = 0; colIdx < numColumns; colIdx++) {
    var thClone = th.cloneNode(true);
    thClone.removeAttribute('id');
    thClone.setAttribute('data-cloned-from', thId);
    thClone.setAttribute('data-column-index', colIdx);
    thClone.style.display = '';

    // Определяем имя колонки
    var colName = config && config.columnName ?
      (Array.isArray(config.columnName) ? config.columnName[colIdx] : config.columnName) :
      'Column ' + (colIdx + 1);

    // Обновляем текст заголовка в клоне
    var thContentSpan = thClone.querySelector('.th-content span');
    if (thContentSpan) {
      thContentSpan.textContent = colName;
    } else {
      var sortBtn = thClone.querySelector('.sort-btn');
      if (sortBtn) {
        var updated = false;
        thClone.childNodes.forEach(function(node) {
          if (node.nodeType === 3) {
            node.textContent = colName + ' ';
            updated = true;
          }
        });
        if (!updated) {
          var textNode = document.createTextNode(colName + ' ');
          thClone.insertBefore(textNode, sortBtn);
        }
      } else {
        thClone.textContent = colName;
      }
    }

    createdThs.push(thClone);
  }

  // Вставляем клоны на место оригинального th
  var insertReference = th.nextSibling;
  createdThs.forEach(function(thClone) {
    if (insertReference) {
      headerRow.insertBefore(thClone, insertReference);
    } else {
      headerRow.appendChild(thClone);
    }
  });

  // Обрабатываем данные tbody для каждой колонки
  var rows = Array.from(tbody.querySelectorAll('tr'));
  var existingRowCount = rows.length;

  // Удаляем старые td на месте оригинальной колонки
  rows.forEach(function(row) {
    var cells = Array.from(row.querySelectorAll('td'));
    if (cells[originalColumnIndex]) {
      cells[originalColumnIndex].remove();
    }
  });

  for (var colIdx = 0; colIdx < numColumns; colIdx++) {
    // Извлекаем данные для текущей колонки
    var columnData = data.map(function(row) {
      if (Array.isArray(row)) {
        var cellData = row[colIdx];
        if (typeof cellData === 'object' && cellData !== null) {
          return cellData.values ? cellData.values[0] : (cellData.value || Object.values(cellData)[0] || '-');
        }
        return cellData != null ? String(cellData) : '-';
      } else if (typeof row === 'object' && row !== null) {
        return row.values ? row.values[0] : (row.value || Object.values(row)[0] || '-');
      }
      return row != null ? String(row) : '-';
    });

    var targetColumnIndex = originalColumnIndex + colIdx;

    // Заполняем существующие строки
    for (var rowIdx = 0; rowIdx < existingRowCount; rowIdx++) {
      var targetRow = rows[rowIdx];
      var cells = Array.from(targetRow.querySelectorAll('td'));

      // Значение для этой ячейки (данные или прочерк)
      var cellValue = rowIdx < columnData.length ? columnData[rowIdx] : '-';

      var newCell = document.createElement('td');
      newCell.textContent = cellValue;

      // Вставляем на правильную позицию
      if (cells[targetColumnIndex]) {
        targetRow.insertBefore(newCell, cells[targetColumnIndex]);
      } else {
        // Добавляем недостающие пустые ячейки если нужно
        while (cells.length < targetColumnIndex) {
          var emptyCell = document.createElement('td');
          emptyCell.textContent = '-';
          targetRow.appendChild(emptyCell);
          cells.push(emptyCell);
        }
        targetRow.appendChild(newCell);
      }
    }
  }

  // Делаем таблицу адаптивной с горизонтальным скроллом
  var tableWrapper = table.parentElement;
  if (tableWrapper && tableWrapper.classList.contains('table-wrapper')) {
    tableWrapper.style.overflowX = 'auto';
    tableWrapper.style.maxWidth = '100%';
  } else {
    table.style.display = 'block';
    table.style.overflowX = 'auto';
    table.style.maxWidth = '100%';
  }

  // Устанавливаем минимальную ширину для всех th и td
  var allThs = headerRow.querySelectorAll('th:not([data-is-template="true"])');
  allThs.forEach(function(header) {
    header.style.minWidth = '100px';
    header.style.whiteSpace = 'nowrap';
  });

  rows.forEach(function(row) {
    var cells = row.querySelectorAll('td');
    cells.forEach(function(cell) {
      cell.style.minWidth = '100px';
      cell.style.whiteSpace = 'nowrap';
    });
  });

  if (typeof initTableSortStandalone === 'function') {
    setTimeout(function() { initTableSortStandalone(); }, 50);
  }
}`,

  table: `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    var wrapper = element.classList && element.classList.contains('table-wrapper') ? element : element.querySelector('.table-wrapper');
    if (!wrapper) wrapper = element.closest('.table-wrapper');
    if (!wrapper) return;

    var tableHeader = wrapper.querySelector('.table-header');

    if (tableHeader && data.length > 0) {
      var firstValue = Array.isArray(data[0]) ? data[0][0] : data[0];
      var headerText = 'Table';

      if (typeof firstValue === 'object' && firstValue !== null) {
        headerText = firstValue.values ? firstValue.values[0] : (firstValue.value || firstValue.name || Object.values(firstValue)[0] || 'Table');
      } else {
        headerText = firstValue != null ? String(firstValue) : 'Table';
      }
      tableHeader.textContent = headerText;
    }
  }`,

  chart: `function(element, data, config) {
  if (!element.chartDataStorage) {
    element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };
  }

  var storage = element.chartDataStorage;

  // КРИТИЧНО: Получаем индекс маппинга из config
  var mappingIndex = (config && typeof config.mappingIndex !== 'undefined') ? config.mappingIndex : 0;

  // ОСНОВНОЕ ИЗМЕНЕНИЕ: Сохраняем данные ПО ИНДЕКСУ, не перезаписываем!
  if (config && config.axis) {
    var axis = config.axis; // 'X' или 'Y'

    // Убедимся, что массив существует
    if (!Array.isArray(storage[axis])) {
      storage[axis] = [];
    }

    // ГЛАВНОЕ: Сохраняем в storage[axis][mappingIndex], а не storage[axis] = data
    storage[axis][mappingIndex] = data;

    console.log('📦 [Chart] Stored', axis, 'series at index', mappingIndex, '| Total', axis, 'series:', storage[axis].length);
  } else if (config && config.layerId) {
    if (!storage.layers[config.layerId]) {
      storage.layers[config.layerId] = [];
    }
    storage.layers[config.layerId][mappingIndex] = data;

    if (config.columnName) {
      var legendKey = config.layerId + '_' + mappingIndex;
      storage.layerNames[legendKey] = config.columnName;
    }
  }

  // Проверяем готовность данных
  var hasX = storage.X && storage.X.length > 0;
  var hasY = storage.Y && storage.Y.length > 0;

  if (!hasX || !hasY) {
    console.log('⏳ [Chart] Waiting for data... X ready:', hasX, 'Y ready:', hasY);
    return;
  }

  // ДЕБАУНС: Ждем 50мс перед рендером, чтобы собрать все синхронные вызовы
  if (element.renderChartTimer) clearTimeout(element.renderChartTimer);

  element.renderChartTimer = setTimeout(function() {
    renderChartWithLayers(element);
  }, 50);
}`,

  'chart-axis-x': `function(element, data, config) {
  var chartHandler = componentHandlers['chart'];
  if (!chartHandler) return;

  if (!element.chartDataStorage) {
    element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };
  }

  // Определяем количество колонок по первой строке
  var numColumns = (data.length > 0 && Array.isArray(data[0])) ? data[0].length : 1;

  console.log('📊 [chart-axis-x] Processing columns:', numColumns);

  // Итерируемся по индексам КОЛОНОК (0, 1, 2...)
  for (var colIdx = 0; colIdx < numColumns; colIdx++) {

      // Извлекаем N-ю колонку из всех строк
      var columnData = data.map(function(row) {
          return Array.isArray(row) ? row[colIdx] : row;
      });

      // Авто-инкремент индекса для сохранения
      var mappingIndex = element.chartDataStorage.X.length;

      chartHandler(element, columnData, {
          axis: 'X',
          mappingIndex: mappingIndex
      });
  }
}`,

  'chart-axis-y': `function(element, data, config) {
  var chartHandler = componentHandlers['chart'];
  if (!chartHandler) return;

  if (!element.chartDataStorage) {
    element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };
  }

  // Определяем количество колонок по первой строке
  var numColumns = (data.length > 0 && Array.isArray(data[0])) ? data[0].length : 1;

  console.log('📊 [chart-axis-y] Processing columns:', numColumns);

  // Итерируемся по индексам КОЛОНОК (0, 1, 2...)
  for (var colIdx = 0; colIdx < numColumns; colIdx++) {

      // Извлекаем N-ю колонку из всех строк
      var columnData = data.map(function(row) {
          return Array.isArray(row) ? row[colIdx] : row;
      });

      // Авто-инкремент индекса для сохранения
      var mappingIndex = element.chartDataStorage.Y.length;

      // Формируем имя колонки (если их много, добавляем индекс)
      var colName = config && config.columnName ? config.columnName : '';
      if (numColumns > 1 && colName) {
          colName += ' ' + (colIdx + 1);
      }

      chartHandler(element, columnData, {
          axis: 'Y',
          mappingIndex: mappingIndex,
          columnName: colName
      });
  }
}`,

  'chart-layer': `function(element, data, config) {
    var chartHandler = componentHandlers['chart'];
    if (chartHandler) chartHandler(element, data, config);
  }`,
  // Add to HANDLER_TEMPLATES
  points: `
  function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    // Clear existing points
    var existingPoints = element.querySelectorAll('.chart-point');
    existingPoints.forEach(function(point) { point.remove(); });

    console.log('📍 [Points] Generating', data.length, 'points');

    // Assume data = [{label, value, color}, ...] from chartData
    data.forEach(function(pointData, index) {
      if (!pointData || pointData.value == null) return;

      var point = document.createElement('div');
      point.className = 'chart-point';
      point.setAttribute('data-point-index', index);
      point.style.position = 'absolute';
      point.style.left = (index / data.length * 100) + '%';  // X position from index
      point.style.bottom = (pointData.value / 100 * 80) + '%';  // Y scaled 0-80%
      point.style.width = '12px';
      point.style.height = '12px';
      point.style.backgroundColor = pointData.color || '#4170FF';
      point.style.borderRadius = '50%';
      point.style.cursor = 'pointer';
      point.style.transform = 'translate(-50%, -50%)';
      point.style.transition = 'all 0.3s ease';
      point.style.zIndex = '10';

      // Click handler for interactivity
      point.addEventListener('click', function() {
        console.log('🔍 [Point Clicked]', pointData);
        // Emit to WZ or trigger filter
        if (window.WZ && window.WZ.emitEvent) {
          window.WZ.emitEvent('POINT_CLICK', { index: index, data: pointData });
        }
      });

      // Hover effects
      point.addEventListener('mouseenter', function() {
        this.style.transform = 'translate(-50%, -50%) scale(1.5)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
      });
      point.addEventListener('mouseleave', function() {
        this.style.transform = 'translate(-50%, -50%) scale(1)';
        this.style.boxShadow = 'none';
      });

      element.appendChild(point);
    });

    console.log('✅ [Points] Generated clickable points');
  }
`
};

export const DEFAULT_HANDLER = `function(element, data, config) {
  if (!element || !data || data.length === 0) return;

  if (element.closest('[data-cloned-from]')) {
      console.log('🛑 [Default] Skip: element is inside cloned container');
      return;
  }

  var parentContainer = element.closest('[data-component-type="container"]');

  if (parentContainer) {
      var containerId = parentContainer.id;
      var elementId = element.id;

      console.log('🔍 [Default] Found parent container:', containerId, 'for element:', elementId);

      waitForContainer(containerId, function() {
          var componentType = element.getAttribute('data-component-type');
          if (componentType) {
              var repeaterItems = document.querySelectorAll('[data-cloned-from] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');
              if (repeaterItems.length > 0) {
                  var updatedCount = 0;
                  repeaterItems.forEach(function(item) {
                      var container = item.closest('[data-row-index]');
                      if (container) {
                          var index = parseInt(container.getAttribute('data-row-index'));
                          if (data[index] !== undefined) {
                              var val = Array.isArray(data[index]) ? data[index][0] : data[index];
                              if (item.tagName === 'INPUT' || item.tagName === 'TEXTAREA') {
                                  item.value = val != null ? String(val) : '';
                              } else {
                                  item.textContent = val != null ? String(val) : '';
                              }
                              updatedCount++;
                          }
                      }
                  });
                  if (updatedCount > 0) {
                      console.log('🔄 [Default] Updated', updatedCount, 'items for element:', elementId);
                      return;
                  }
              }
          }

          processDefaultStandard(element, data);
      });
  } else {
      processDefaultStandard(element, data);
  }

  function processDefaultStandard(element, data) {
      var container = element.parentElement;
      var isOriginal = !element.hasAttribute('data-cloned');

      if (isOriginal && data.length > 1) {
        var existingClones = container.querySelectorAll('[data-cloned="true"]');
        existingClones.forEach(function(clone) { clone.remove(); });

        var originalDisplay = window.getComputedStyle(element).display;
        if (originalDisplay === 'none') originalDisplay = 'block';

        var clones = [];
        data.forEach(function(row, index) {
          var value = Array.isArray(row) ? row[0] : row;
          var clone = element.cloneNode(true);
          clone.setAttribute('data-cloned', 'true');
          clone.setAttribute('data-row-index', index);
          clone.removeAttribute('id');

          copyAllStylesDeep(element, clone);
          clone.style.setProperty('display', originalDisplay, 'important');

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
  }
}`;
