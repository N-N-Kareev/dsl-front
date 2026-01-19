// componentHandlers.ts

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

  // ... остальные обработчики БЕЗ 'type': в начале

  tabs: `function(element, data, config) {
    if (!element || !data || data.length === 0) return;
    console.log('📊 [Tabs] Processing', data.length, 'rows');
    
    var tabsNav = element.querySelector('.tabs-nav');
    var tabsContent = element.querySelector('.tabs-content');
    if (!tabsNav || !tabsContent) return;
    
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
      
      var contentDiv = document.createElement('div');
      contentDiv.className = 'placeholder-text';
      contentDiv.textContent = contentText || ('Content for ' + labelText);
      tabPane.appendChild(contentDiv);
      
      tabsContent.appendChild(tabPane);
    });
    
    if (typeof initTabsStandalone === 'function') {
      initTabsStandalone();
    }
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
