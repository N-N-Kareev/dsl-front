export const HANDLER_TEMPLATES = {
  container: `function(element, data, config) {
  if (!element || !data) return;

  if (element.hasAttribute('data-cloned-from')) {
      // console.log('🛑 [Container] Skip: element is a clone');
      return;
  }

  // console.log('📦 [Container] Init Repeater for', data.length, 'rows');

  var parent = element.parentElement;
  var templateId = element.getAttribute('data-template-id') || element.id;
  if (!element.id) element.id = templateId;

  // Очистка старых клонов
  var existingClones = parent.querySelectorAll('[data-cloned-from="' + templateId + '"]');
  existingClones.forEach(function(el) {
    var canvases = el.querySelectorAll('canvas');
    canvases.forEach(function(canvas) {
      if (canvas.chartInstance) {
        canvas.chartInstance.destroy();
        canvas.chartInstance = null;
      }
    });
    el.remove();
  });

  if (data.length === 0) {
      element.style.display = 'none';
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

      var cloneId = templateId + '-row-' + index;
      clone.id = cloneId;
      clone.setAttribute('data-component-id', cloneId);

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

      while (originalNode = originalWalker.nextNode()) {
          cloneNode = cloneWalker.nextNode();

          if (originalNode && cloneNode && originalNode.id) {
              var componentType = originalNode.getAttribute('data-component-type');
              if (componentType) {
                  cloneNode.setAttribute('data-original-id', originalNode.id);
                  cloneNode.setAttribute('data-row-index', index);

                  if (cloneNode.tagName === 'CANVAS') {
                      var uniqueId = 'chart-clone-' + templateId + '-row-' + index + '-' + Date.now();
                      cloneNode.id = uniqueId;
                      cloneNode.removeAttribute('data-is-template');

                      if (cloneNode.chartInstance) {
                          cloneNode.chartInstance.destroy();
                          cloneNode.chartInstance = null;
                      }
                  } else {
                      // Генерируем уникальный ID для дочерних компонентов, чтобы избежать конфликтов
                      var newId = (originalNode.id || componentType) + '-row-' + index;
                      cloneNode.id = newId;
                  }
              }
          }
      }

      var childrenWithId = clone.querySelectorAll('[id]');
      childrenWithId.forEach(function(child) {
          if (child.tagName !== 'CANVAS' && !child.hasAttribute('data-component-type')) {
              child.removeAttribute('id');
          }
          if (child.hasAttribute('data-template-id')) {
              child.removeAttribute('data-template-id');
          }
      });

      fragment.appendChild(clone);
  });

  parent.insertBefore(fragment, element);

  // Инициализация событий
  setTimeout(function() {
      var allClones = parent.querySelectorAll('[data-cloned-from="' + templateId + '"]');

      allClones.forEach(function(cloneEl, idx) {

          if (typeof setupComponentEvents === 'function') {
              setupComponentEvents(cloneEl, 'container', cloneEl.id);

              var interactiveChildren = cloneEl.querySelectorAll('[data-component-type]');
              interactiveChildren.forEach(function(child) {
                  var cType = child.getAttribute('data-component-type');
                  setupComponentEvents(child, cType, child.id);
              });
          }

          // Charts re-init
          var chartContainers = cloneEl.querySelectorAll('[data-component-type="chart"]');
          chartContainers.forEach(function(chartContainer) {
              var canvas = chartContainer.querySelector('canvas');
              if (canvas) {
                  if (canvas.chartInstance) {
                      canvas.chartInstance.destroy();
                      canvas.chartInstance = null;
                  }

                  if (typeof window.initChartComponents === 'function') {
                      window.initChartComponents('chart');
                  } else if (typeof window.initChart === 'function') {
                      window.initChart(canvas);
                  }
              }
          });

          // Table re-init
          var tableContainers = cloneEl.querySelectorAll('[data-component-type="table"], .table-wrapper');
          tableContainers.forEach(function(tableContainer) {
              if (typeof initTableSortStandalone === 'function') {
                  initTableSortStandalone();
              }
          });
      });
  }, 300);
}`,

  'label-text': `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  if (element.closest('[data-cloned-from]')) return;

  var parentContainer = element.closest('[data-component-type="container"]');

  // Функция для обработки клика и перехода между дашбордами
  function attachDashboardAction(el, originalId) {
    var actions = componentsWithActions[originalId];
    if (!actions) return;

    var actionInfo = actions.find(function(a) { return a.wzComp.action === 'OPEN_DASHBOARD'; });
    if (!actionInfo) return;

    // Делаем текст визуально кликабельным
    el.style.cursor = 'pointer';

    // Очищаем старые слушатели через клонирование (если это не ломает верстку)
    // Либо просто добавляем слушатель, если мы уверены, что el — новый клон
    el.onclick = function(e) {
      e.stopPropagation();
      console.log('🖱️ Label clicked:', originalId);

      if (window.WZ && typeof window.WZ.sendOpenDashboard === 'function') {
        var mappingValues = [];
        var params = actionInfo.wzComp.parameters || [];

        params.forEach(function(param) {
          var colName = param.columnName;
          // Ищем в dataset по точному имени колонки или в data-value
          var value = el.dataset[colName] || el.getAttribute('data-value');

          if (value !== undefined && value !== null) {
            mappingValues.push({
              dashboardParameterId: param.dashboardParameterId,
              columnName: colName,
              mappingValueString: String(value)
            });
          }
        });

        console.log('🚀 Label: Opening dashboard with values:', mappingValues);
        window.WZ.sendOpenDashboard(
          actionInfo.wzComp.targetId,
          'OPEN_DASHBOARD',
          mappingValues
        );
      }
    };
  }

  if (parentContainer) {
    var containerId = parentContainer.id;
    var elementId = element.id;

    waitForContainer(containerId, function() {
      var componentType = element.getAttribute('data-component-type') || 'label-text';
      var repeaterItems = document.querySelectorAll('[data-cloned-from="' + (parentContainer.getAttribute('data-template-id') || containerId) + '"] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

      if (repeaterItems.length > 0) {
        repeaterItems.forEach(function(item) {
          var container = item.closest('[data-row-index]');
          if (container) {
            var index = parseInt(container.getAttribute('data-row-index'));
            if (data[index] !== undefined) {
              var val = Array.isArray(data[index]) ? data[index][0] : data[index];
              var textVal = val != null ? String(val) : '';
              item.textContent = textVal;

              item.setAttribute('data-value', textVal);
              if (config && config.columnName) {
                item.dataset[config.columnName] = textVal;
              }

              attachDashboardAction(item, elementId);
            }
          }
        });
        return;
      }
      processLabelStandard(element, data, config);
    });
  } else {
    processLabelStandard(element, data, config);
  }

  function processLabelStandard(element, data, config) {
    var container = element.parentElement;
    var isOriginal = !element.hasAttribute('data-cloned');
    var elementId = element.id;

    if (isOriginal && data.length > 1) {
      var existingClones = container.querySelectorAll('[data-cloned="true"]');
      existingClones.forEach(function(clone) { clone.remove(); });

      var originalDisplay = window.getComputedStyle(element).display;
      if (originalDisplay === 'none') originalDisplay = 'inline-flex';

      data.forEach(function(row, index) {
        var val = Array.isArray(row) ? row[0] : row;
        var textVal = val != null ? String(val) : '';
        var clone = element.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');

        copyAllStylesDeep(element, clone);
        clone.style.setProperty('display', originalDisplay, 'important');
        clone.textContent = textVal;

        clone.setAttribute('data-value', textVal);
        if (config && config.columnName) {
          clone.dataset[config.columnName] = textVal;
        }

        container.insertBefore(clone, element.nextSibling);
        attachDashboardAction(clone, elementId);

        if (typeof setupComponentEvents === 'function') setupComponentEvents(clone, 'label-text');
      });

      element.style.display = 'none';
      element.setAttribute('data-template', 'true');
    } else if (isOriginal && data.length === 1) {
      element.style.display = '';
      element.removeAttribute('data-template');
      var val = Array.isArray(data[0]) ? data[0][0] : data[0];
      var textVal = val != null ? String(val) : '';
      element.textContent = textVal;

      element.setAttribute('data-value', textVal);
      if (config && config.columnName) {
        element.dataset[config.columnName] = textVal;
      }

      attachDashboardAction(element, elementId);
    }
  }
}`,

  'text-input': `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    if (element.closest('[data-cloned-from]')) return;

    var parentContainer = element.closest('[data-component-type="container"]');

    if (parentContainer) {
        var containerId = parentContainer.id;
        var elementId = element.id;

        waitForContainer(containerId, function() {
            var componentType = element.getAttribute('data-component-type') || 'text-input';
            var repeaterItems = document.querySelectorAll('[data-cloned-from] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

            if (repeaterItems.length > 0) {
                repeaterItems.forEach(function(item) {
                    var container = item.closest('[data-row-index]');
                    if (container) {
                        var index = parseInt(container.getAttribute('data-row-index'));
                        if (data[index] !== undefined) {
                            var val = Array.isArray(data[index]) ? data[index][0] : data[index];
                            var textVal = val != null ? String(val) : '';
                            var inputEl = item.querySelector('input, textarea');
                            if (inputEl) {
                                inputEl.value = textVal;
                                // [TRANSITION DATA]
                                inputEl.setAttribute('data-value', textVal);
                                if (config && config.columnName) {
                                    var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
                                    inputEl.setAttribute('data-' + safeKey, textVal);
                                    if (inputEl.dataset) inputEl.dataset[safeKey] = textVal;
                                }
                            }
                        }
                    }
                });
                return;
            }
            processInputStandard(element, data, config);
        });
    } else {
        processInputStandard(element, data, config);
    }

    function processInputStandard(element, data, config) {
        var container = element.parentElement;
        var isOriginal = !element.hasAttribute('data-cloned');

        if (isOriginal && data.length > 1) {
          var existingClones = container.querySelectorAll('[data-cloned="true"]');
          existingClones.forEach(function(clone) { clone.remove(); });

          var originalDisplay = window.getComputedStyle(element).display;
          if (originalDisplay === 'none') originalDisplay = 'block';

          var clones = [];
          data.forEach(function(row, index) {
            var val = Array.isArray(row) ? row[0] : row;
            var textVal = val != null ? String(val) : '';
            var clone = element.cloneNode(true);
            clone.setAttribute('data-cloned', 'true');
            clone.setAttribute('data-row-index', index);
            clone.removeAttribute('id');

            copyAllStylesDeep(element, clone);
            clone.style.setProperty('display', originalDisplay, 'important');

            var inputEl = clone.querySelector('input, textarea');
            if (inputEl) {
              inputEl.value = textVal;
              inputEl.removeAttribute('id');
              // [TRANSITION DATA]
              inputEl.setAttribute('data-value', textVal);
              if (config && config.columnName) {
                  var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
                  inputEl.setAttribute('data-' + safeKey, textVal);
                  if (inputEl.dataset) inputEl.dataset[safeKey] = textVal;
              }
            }
            clones.push(clone);
          });

          element.style.display = 'none';
          element.setAttribute('data-template', 'true');
          clones.forEach(function(clone) {
            container.insertBefore(clone, element.nextSibling);
            if (typeof setupComponentEvents === 'function') setupComponentEvents(clone, 'text-input');
          });
        } else if (isOriginal && data.length === 1) {
          element.style.display = '';
          element.removeAttribute('data-template');
          var val = Array.isArray(data[0]) ? data[0][0] : data[0];
          var textVal = val != null ? String(val) : '';
          var inputEl = element.querySelector('input, textarea');
          if (inputEl) {
             inputEl.value = textVal;
             // [TRANSITION DATA]
             inputEl.setAttribute('data-value', textVal);
             if (config && config.columnName) {
                 var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
                 inputEl.setAttribute('data-' + safeKey, textVal);
                 if (inputEl.dataset) inputEl.dataset[safeKey] = textVal;
             }
          }
        }
    }
  }`,

  //   'custom-button': `function(element, data, config) {
  //   if (!element || !data || data.length === 0) return;
  //   if (element.closest('[data-cloned-from]')) return;
  //
  //   var parentContainer = element.closest('[data-component-type="container"]');
  //
  //   // Функция для обработки клика и перехода между дашбордами
  //   function attachDashboardAction(btn, originalId) {
  //     // Удаляем старые слушатели, если они есть (предотвращаем дублирование)
  //     var newBtn = btn.cloneNode(true);
  //     if (btn.parentNode) btn.parentNode.replaceChild(newBtn, btn);
  //
  //     newBtn.addEventListener('click', function(e) {
  //       e.stopPropagation();
  //       console.log('🖱️ Button clicked:', originalId);
  //
  //       var actions = componentsWithActions[originalId];
  //       if (!actions) {
  //           console.warn('No actions found for ID:', originalId);
  //           return;
  //       }
  //
  //       var actionInfo = actions.find(function(a) { return a.wzComp.action === 'OPEN_DASHBOARD'; });
  //
  //       if (actionInfo && window.WZ && typeof window.WZ.sendOpenDashboard === 'function') {
  //         var mappingValues = [];
  //         var params = actionInfo.wzComp.parameters || [];
  //
  //         console.log('Params to map:', params);
  //         console.log('Button dataset:', newBtn.dataset);
  //
  //         params.forEach(function(param) {
  //           var colName = param.columnName;
  //           // Ищем значение сначала в dataset (по имени колонки), затем в data-value
  //           var value = newBtn.dataset[colName] || newBtn.getAttribute('data-value');
  //
  //           if (value !== undefined && value !== null) {
  //             mappingValues.push({
  //               dashboardParameterId: param.dashboardParameterId,
  //               columnName: colName,
  //               mappingValueString: String(value)
  //             });
  //           }
  //         });
  //
  //         console.log('🚀 Sending OPEN_DASHBOARD with values:', mappingValues);
  //
  //         window.WZ.sendOpenDashboard(
  //           actionInfo.wzComp.targetId,
  //           'OPEN_DASHBOARD',
  //           mappingValues
  //         );
  //       }
  //     });
  //     return newBtn;
  //   }
  //
  //   if (parentContainer) {
  //     var containerId = parentContainer.id;
  //     var elementId = element.id;
  //
  //     waitForContainer(containerId, function() {
  //       var componentType = element.getAttribute('data-component-type') || 'custom-button';
  //       var repeaterItems = document.querySelectorAll('[data-cloned-from="' + (parentContainer.getAttribute('data-template-id') || containerId) + '"] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');
  //
  //       if (repeaterItems.length > 0) {
  //         repeaterItems.forEach(function(item) {
  //           var container = item.closest('[data-row-index]');
  //           if (container) {
  //             var index = parseInt(container.getAttribute('data-row-index'));
  //             if (data[index] !== undefined) {
  //               var val = Array.isArray(data[index]) ? data[index][0] : data[index];
  //               var textVal = val != null ? String(val) : '';
  //
  //               var labelSpan = item.querySelector('.button-label');
  //               if (labelSpan) labelSpan.textContent = textVal;
  //               else item.textContent = textVal;
  //
  //               // Записываем данные для экшена
  //               item.setAttribute('data-value', textVal);
  //               if (config && config.columnName) {
  //                 item.dataset[config.columnName] = textVal;
  //               }
  //
  //               attachDashboardAction(item, elementId);
  //             }
  //           }
  //         });
  //         return;
  //       }
  //       processButtonStandard(element, data, config);
  //     });
  //   } else {
  //     processButtonStandard(element, data, config);
  //   }
  //
  //   function processButtonStandard(element, data, config) {
  //     var elementId = element.id;
  //     if (element.classList.contains('button-group-container')) {
  //       var existingClones = Array.from(element.querySelectorAll('.component-button[data-cloned="true"]'));
  //       existingClones.forEach(function(btn) { btn.remove(); });
  //
  //       var templateButton = element.querySelector('.component-button:not([data-cloned="true"])')
  //                         || element.querySelector('.component-button[data-is-template="true"]');
  //       if (!templateButton) return;
  //
  //       templateButton.style.display = 'none';
  //       templateButton.setAttribute('data-is-template', 'true');
  //
  //       data.forEach(function(row, index) {
  //         var val = Array.isArray(row) ? row[0] : row;
  //         var textVal = String(val != null ? val : 'Button ' + (index + 1));
  //
  //         var buttonClone = templateButton.cloneNode(true);
  //         buttonClone.removeAttribute('id');
  //         buttonClone.setAttribute('data-cloned', 'true');
  //         buttonClone.setAttribute('data-row-index', index);
  //         buttonClone.setAttribute('data-value', textVal);
  //
  //         if (config && config.columnName) {
  //           buttonClone.dataset[config.columnName] = textVal;
  //         }
  //
  //         buttonClone.style.display = '';
  //         var labelSpan = buttonClone.querySelector('.button-label');
  //         if (labelSpan) labelSpan.textContent = textVal;
  //         else buttonClone.textContent = textVal;
  //
  //         copyAllStylesDeep(templateButton, buttonClone);
  //         element.appendChild(buttonClone);
  //
  //         attachDashboardAction(buttonClone, elementId);
  //       });
  //     } else {
  //       var val = Array.isArray(data[0]) ? data[0][0] : data[0];
  //       var textVal = val != null ? String(val) : 'Button';
  //
  //       element.setAttribute('data-value', textVal);
  //       if (config && config.columnName) {
  //         element.dataset[config.columnName] = textVal;
  //       }
  //
  //       var labelSpan = element.querySelector('.button-label');
  //       if (labelSpan) labelSpan.textContent = textVal;
  //       else element.textContent = textVal;
  //
  //       attachDashboardAction(element, elementId);
  //     }
  //   }
  // }`,
  //

  'custom-button': `function(element, data, config) {
  if (!element || !data || data.length === 0) return;
  if (element.closest('[data-cloned-from]')) return;

  var parentContainer = element.closest('[data-component-type="container"]');

  function attachDashboardAction(btn, originalId) {
    var newBtn = btn.cloneNode(true);
    if (btn.parentNode) btn.parentNode.replaceChild(newBtn, btn);

    newBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      var actions = componentsWithActions[originalId];
      if (!actions) return;

      var actionInfo = actions.find(function(a) { return a.wzComp.action === 'OPEN_DASHBOARD'; });

      if (actionInfo && window.WZ && typeof window.WZ.sendOpenDashboard === 'function') {
        var mappingValues = [];
        var params = actionInfo.wzComp.parameters || [];

        params.forEach(function(param) {
          var colName = param.columnName;
          var value = newBtn.dataset[colName] || newBtn.getAttribute('data-value');

          if (value !== undefined && value !== null) {
            mappingValues.push({
              dashboardParameterId: param.dashboardParameterId,
              columnName: colName,
              mappingValueString: String(value)
            });
          }
        });

        window.WZ.sendOpenDashboard(
          actionInfo.wzComp.targetId,
          'OPEN_DASHBOARD',
          mappingValues
        );
        console.log('🚀 Dashboard opened with values:', mappingValues);
      }
    });
    return newBtn;
  }

  if (parentContainer) {
    var containerId = parentContainer.id;
    var elementId = element.id;

    waitForContainer(containerId, function() {
      var componentType = element.getAttribute('data-component-type') || 'custom-button';
      var repeaterItems = document.querySelectorAll('[data-cloned-from="' + (parentContainer.getAttribute('data-template-id') || containerId) + '"] [data-component-type="' + componentType + '"][data-original-id="' + elementId + '"]');

      if (repeaterItems.length > 0) {
        repeaterItems.forEach(function(item) {
          var container = item.closest('[data-row-index]');
          if (container) {
            var index = parseInt(container.getAttribute('data-row-index'));
            if (data[index] !== undefined) {
              var val = Array.isArray(data[index]) ? data[index][0] : data[index];
              var textVal = val != null ? String(val) : '';

              item.setAttribute('data-value', textVal);
              if (config && config.columnName) {
                item.dataset[config.columnName] = textVal;
              }

              attachDashboardAction(item, elementId);
            }
          }
        });
        return;
      }
      processButtonStandard(element, data, config);
    });
  } else {
    processButtonStandard(element, data, config);
  }

  function processButtonStandard(element, data, config) {
    var elementId = element.id;
    if (element.classList.contains('button-group-container')) {
      var existingClones = Array.from(element.querySelectorAll('.component-button[data-cloned="true"]'));
      existingClones.forEach(function(btn) { btn.remove(); });

      var templateButton = element.querySelector('.component-button:not([data-cloned="true"])')
                        || element.querySelector('.component-button[data-is-template="true"]');
      if (!templateButton) return;

      templateButton.style.display = 'none';
      templateButton.setAttribute('data-is-template', 'true');

      data.forEach(function(row, index) {
        var val = Array.isArray(row) ? row[0] : row;
        var textVal = String(val != null ? val : '');

        var buttonClone = templateButton.cloneNode(true);
        buttonClone.removeAttribute('id');
        buttonClone.setAttribute('data-cloned', 'true');
        buttonClone.setAttribute('data-row-index', index);

        buttonClone.setAttribute('data-value', textVal);
        if (config && config.columnName) {
          buttonClone.dataset[config.columnName] = textVal;
        }

        buttonClone.style.display = '';

        copyAllStylesDeep(templateButton, buttonClone);
        element.appendChild(buttonClone);

        attachDashboardAction(buttonClone, elementId);
      });
    } else {
      var val = Array.isArray(data[0]) ? data[0][0] : data[0];
      var textVal = val != null ? String(val) : '';

      element.setAttribute('data-value', textVal);
      if (config && config.columnName) {
        element.dataset[config.columnName] = textVal;
      }

      attachDashboardAction(element, elementId);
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

    var wrapper = element.querySelector('.checkbox-wrapper');
    if (!wrapper) return;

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
               isChecked = checkValue === true || checkValue === 'true' || checkValue === 1;
             } else {
               isChecked = secondValue === true || secondValue === 'true' || secondValue === 1;
             }
          }
        }

        var textVal = String(labelText);

        var clone = wrapper.cloneNode(true);
        clone.setAttribute('data-cloned', 'true');
        clone.setAttribute('data-row-index', index);
        clone.removeAttribute('id');

        // [TRANSITION DATA]
        clone.setAttribute('data-value', textVal);
        if (config && config.columnName) {
             var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
             clone.setAttribute('data-' + safeKey, textVal);
             if (clone.dataset) clone.dataset[safeKey] = textVal;
        }

        copyAllStylesDeep(wrapper, clone);
        clone.style.setProperty('display', originalDisplay, 'important');

        var labelEl = clone.querySelector('.checkbox-label');
        if (labelEl) labelEl.textContent = textVal;

        var inputEl = clone.querySelector('.checkbox-input, input[type="checkbox"]');
        if (inputEl) {
          inputEl.checked = isChecked;
          inputEl.removeAttribute('id');
          var uniqueId = 'chk-' + index + '-' + Date.now();
          inputEl.id = uniqueId;
          if (labelEl) labelEl.setAttribute('for', uniqueId);

          // [TRANSITION DATA INPUT]
          inputEl.setAttribute('data-value', textVal);
          if (config && config.columnName) {
             var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
             inputEl.setAttribute('data-' + safeKey, textVal);
             if (inputEl.dataset) inputEl.dataset[safeKey] = textVal;
          }
        }
        clones.push(clone);
      });

      wrapper.style.display = 'none';
      wrapper.setAttribute('data-template', 'true');
      clones.forEach(function(clone) {
          container.appendChild(clone);
          if (typeof setupComponentEvents === 'function') setupComponentEvents(clone, 'checkbox-group');
      });

    } else if (isOriginal && data.length === 1) {
      wrapper.style.display = '';
      wrapper.removeAttribute('data-template');
      var row = data[0];
      var labelText = 'Checkbox';
      var isChecked = false;
      if (Array.isArray(row)) {
         var firstValue = row[0];
         labelText = firstValue != null ? String(firstValue) : 'Checkbox';
      }
      var textVal = String(labelText);

      // [TRANSITION DATA]
      element.setAttribute('data-value', textVal);
      if (config && config.columnName) {
           var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
           element.setAttribute('data-' + safeKey, textVal);
           if (element.dataset) element.dataset[safeKey] = textVal;
      }

      var labelEl = wrapper.querySelector('.checkbox-label');
      if (labelEl) labelEl.textContent = textVal;
    }
  }`,

  tabs: `function(element, data, config) {
    if (!element || !data || data.length === 0) return;

    var tabsNav = element.querySelector('.tabs-nav');
    var tabsContent = element.querySelector('.tabs-content');
    if (!tabsNav || !tabsContent) return;

    var existingPanes = tabsContent.querySelectorAll('.tab-pane');
    existingPanes.forEach(function(pane) {
      var canvases = pane.querySelectorAll('canvas');
      canvases.forEach(function(c) { if (c.chartInstance) c.chartInstance.destroy(); });
    });

    var templateContent = null;
    var firstPane = tabsContent.querySelector('.tab-pane');
    if (firstPane) {
      var allChildren = Array.from(firstPane.children);
      templateContent = allChildren.map(function(el) { return el.cloneNode(true); });
    }

    tabsNav.innerHTML = '';
    tabsContent.innerHTML = '';

    data.forEach(function(row, index) {
      var labelText = 'Tab';
      var contentText = '';
      if (Array.isArray(row)) {
        var firstValue = row[0];
        if (typeof firstValue === 'object' && firstValue !== null) labelText = firstValue.values ? firstValue.values[0] : (firstValue.value || 'Tab');
        else labelText = firstValue != null ? String(firstValue) : 'Tab';

        if (row.length > 1) contentText = row[1] != null ? String(row[1]) : '';
      }

      var tabId = 'tab-' + index + '-' + Date.now();
      var isFirst = index === 0;

      var tabButton = document.createElement('button');
      tabButton.className = 'tab-button' + (isFirst ? ' active' : '');
      tabButton.setAttribute('data-tab', tabId);
      tabButton.textContent = labelText;
      tabButton.setAttribute('data-component-type', 'tab-button');

      // [TRANSITION DATA]
      var textVal = labelText;
      tabButton.setAttribute('data-value', textVal);
      if (config && config.columnName) {
          var safeKey = config.columnName.replace(/[^a-zA-Z0-9_-]/g, '');
          tabButton.setAttribute('data-' + safeKey, textVal);
          if (tabButton.dataset) tabButton.dataset[safeKey] = textVal;
      }

      tabsNav.appendChild(tabButton);
      if (typeof setupComponentEvents === 'function') setupComponentEvents(tabButton, 'tab-button');

      var tabPane = document.createElement('div');
      tabPane.className = 'tab-pane' + (isFirst ? ' active' : '');
      tabPane.setAttribute('data-tab', tabId);
      tabPane.setAttribute('data-container', 'true');

      if (templateContent) {
          templateContent.forEach(function(el) {
              var clone = el.cloneNode(true);
              var allElements = [clone].concat(Array.from(clone.querySelectorAll('[id]')));
              allElements.forEach(function(elem) { if(elem.id) elem.id = elem.id + '-tab-' + index; });
              tabPane.appendChild(clone);
          });
      }
      tabsContent.appendChild(tabPane);
    });

    if (typeof initTabsStandalone === 'function') initTabsStandalone();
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
     if (!element.chartDataStorage) element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };
     var storage = element.chartDataStorage;
     var mappingIndex = (config && typeof config.mappingIndex !== 'undefined') ? config.mappingIndex : 0;

     if (config && config.axis) {
         var axis = config.axis;
         if (!Array.isArray(storage[axis])) storage[axis] = [];
         storage[axis][mappingIndex] = data;
     } else if (config && config.layerId) {
         if (!storage.layers[config.layerId]) storage.layers[config.layerId] = [];
         storage.layers[config.layerId][mappingIndex] = data;
     }

     // Сохраняем имя колонки для handler'а points
     if (config && config.columnName) {
        if (!element.chartConfig) element.chartConfig = {};
        element.chartConfig[config.axis || 'Y'] = config.columnName;
     }

     var hasX = storage.X && storage.X.length > 0;
     var hasY = storage.Y && storage.Y.length > 0;
     if (!hasX || !hasY) return;

     if (element.renderChartTimer) clearTimeout(element.renderChartTimer);
     element.renderChartTimer = setTimeout(function() { renderChartWithLayers(element); }, 50);
  }`,

  'chart-axis-x': `function(element, data, config) {
     var chartHandler = componentHandlers['chart'];
     if (!chartHandler) return;
     if (!element.chartDataStorage) element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };

     var numColumns = (data.length > 0 && Array.isArray(data[0])) ? data[0].length : 1;
     for (var colIdx = 0; colIdx < numColumns; colIdx++) {
        var columnData = data.map(function(row) { return Array.isArray(row) ? row[colIdx] : row; });
        var mappingIndex = element.chartDataStorage.X.length;
        chartHandler(element, columnData, { axis: 'X', mappingIndex: mappingIndex });
     }
  }`,

  'chart-axis-y': `function(element, data, config) {
     var chartHandler = componentHandlers['chart'];
     if (!chartHandler) return;
     if (!element.chartDataStorage) element.chartDataStorage = { X: [], Y: [], layers: {}, layerNames: {} };

     var numColumns = (data.length > 0 && Array.isArray(data[0])) ? data[0].length : 1;
     for (var colIdx = 0; colIdx < numColumns; colIdx++) {
        var columnData = data.map(function(row) { return Array.isArray(row) ? row[colIdx] : row; });
        var mappingIndex = element.chartDataStorage.Y.length;
        var colName = config && config.columnName ? config.columnName : '';
        if (numColumns > 1 && colName) colName += ' ' + (colIdx + 1);
        chartHandler(element, columnData, { axis: 'Y', mappingIndex: mappingIndex, columnName: colName });
     }
  }`,

  points: `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    var existingPoints = element.querySelectorAll('.chart-point');
    existingPoints.forEach(function(point) { point.remove(); });

    // Пытаемся получить имя колонки из родительского графика
    var chartEl = element.closest('[data-component-type="chart"]');
    var colName = null;
    if (chartEl && chartEl.chartConfig) colName = chartEl.chartConfig['Y'];

    data.forEach(function(pointData, index) {
      if (!pointData || pointData.value == null) return;
      var point = document.createElement('div');
      point.className = 'chart-point';
      // ... стили (сокращено) ...
      point.style.position = 'absolute';
      point.style.left = (index / data.length * 100) + '%';
      point.style.bottom = (pointData.value / 100 * 80) + '%';
      point.style.width = '12px';
      point.style.height = '12px';
      point.style.backgroundColor = pointData.color || '#4170FF';

      // [TRANSITION DATA]
      point.setAttribute('data-value', pointData.value);
      if (colName) {
          var safeKey = colName.replace(/[^a-zA-Z0-9_-]/g, '');
          point.setAttribute('data-' + safeKey, pointData.value);
          if (point.dataset) point.dataset[safeKey] = pointData.value;
      }

      point.addEventListener('click', function() {
        if (window.WZ && window.WZ.emitEvent) window.WZ.emitEvent('POINT_CLICK', { index: index, data: pointData });
      });
      element.appendChild(point);
    });
  }`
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
