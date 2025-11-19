import { useEditor } from '@grapesjs/react';
import { mdiBorderRadius } from '@mdi/js';
import Icon from '@mdi/react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { CustomSelect } from './Select';
import { UndoIcon } from './icons/Undo';
import { RedoIcon } from './icons/Redo';
import { ErrorIcon } from './icons/Error';
import { DocumentIcon } from './icons/Document';
import { FrameIcon } from './icons/Frame';
import { JsCodeIcon } from './icons/JsCode';
import { FullscreenIcon } from './icons/Fullscreen';
import { PreviewIcon } from './icons/Preview';
import { zoomOptions } from '../editor/editorConfig';

interface CommandButton {
  id: string;
  iconPath?: string;
  iconComponent?: React.ReactNode;
  options?: Record<string, any>;
  disabled?: () => boolean;
}

export default function TopbarButtons({
  className
}: React.HTMLAttributes<HTMLDivElement>) {
  const editor = useEditor();
  const [, setUpdateCounter] = useState(0);
  const { UndoManager, Commands, Canvas } = editor;

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [isFrameActive, setIsFrameActive] = useState(false);

  const [currentZoom, setCurrentZoom] = useState('1');
  const [canvasWidth, setCanvasWidth] = useState('800');
  const [canvasHeight, setCanvasHeight] = useState('500');

  const isUpdatingRef = useRef(false);

  const updateCanvas = useCallback(() => {
    if (isUpdatingRef.current) return;

    isUpdatingRef.current = true;

    try {
      const zoom = Canvas.getZoom();

      if (zoom !== undefined && zoom !== null) {
        // Ищем ближайшее значение из zoomOptions
        const matchedOption = zoomOptions.find(
          (opt) => Math.abs(parseFloat(opt.value) - zoom) < 0.01
        );

        const newZoom = matchedOption?.value || '1';

        setCurrentZoom((prev) => {
          if (prev !== newZoom) {
            return newZoom;
          }
          return prev;
        });
      }

      const canvasElement = document.querySelector('#gjs .gjs-frame');
      if (canvasElement) {
        const width = canvasElement.offsetWidth;
        const height = canvasElement.offsetHeight;
        setCanvasWidth((prev) =>
          prev !== width.toString() ? width.toString() : prev
        );
        setCanvasHeight((prev) =>
          prev !== height.toString() ? height.toString() : prev
        );
      }
    } catch (error) {
      console.warn('Failed to get canvas data:', error);
    }

    setTimeout(() => {
      isUpdatingRef.current = false;
    }, 100);
  }, [Canvas, zoomOptions]);

  useEffect(() => {
    const handleUpdate = () => {
      updateCanvas();
    };

    const handleZoom = () => {
      updateCanvas();
    };

    // Отслеживаем состояние frame outline
    const handleFrameToggle = () => {
      setIsFrameActive(Commands.isActive('core:component-outline'));
    };

    editor.on('update', handleUpdate);
    editor.on('canvas:zoom', handleZoom);
    editor.on('canvasScroll', handleZoom);
    editor.on('component:outline:toggle', handleFrameToggle);
    editor.on('run:core:component-outline', handleFrameToggle);
    editor.on('stop:core:component-outline', handleFrameToggle);

    // Инициализируем начальное состояние
    setIsFrameActive(Commands.isActive('core:component-outline'));
    updateCanvas();

    return () => {
      editor.off('update', handleUpdate);
      editor.off('canvas:zoom', handleZoom);
      editor.off('canvasScroll', handleZoom);
      editor.off('component:outline:toggle', handleFrameToggle);
      editor.off('run:core:component-outline', handleFrameToggle);
      editor.off('stop:core:component-outline', handleFrameToggle);
    };
  }, [editor, updateCanvas, Commands]);

  const handleZoomChange = useCallback(
    (option: { value: string; label: string }) => {
      const zoomValue = parseFloat(option.value);
      setCurrentZoom(option.value);

      try {
        Canvas.setZoom(zoomValue);
      } catch (error) {
        console.warn('Failed to set zoom level:', error);

        try {
          Commands.run('core:canvas-zoom', { zoom: zoomValue });
        } catch (cmdError) {
          console.warn('Failed to run zoom command:', cmdError);
        }
      }
    },
    [Canvas, Commands]
  );

  const handleWidthChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const widthValue = parseInt(event.target.value, 10);
      if (isNaN(widthValue) || widthValue < 100) return;

      setCanvasWidth(event.target.value);
      try {
        const canvasElement = document.querySelector('#gjs .gjs-frame');
        if (canvasElement) {
          canvasElement.style.width = `${widthValue}px`;
        }
      } catch (error) {
        console.warn('Failed to set canvas width:', error);
      }
    },
    []
  );

  const handleHeightChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const heightValue = parseInt(event.target.value, 10);
      if (isNaN(heightValue) || heightValue < 100) return;

      setCanvasHeight(event.target.value);
      try {
        const canvasElement = document.querySelector('#gjs .gjs-frame');
        if (canvasElement) {
          canvasElement.style.height = `${heightValue}px`;
        }
      } catch (error) {
        console.warn('Failed to set canvas height:', error);
      }
    },
    []
  );

  const toggleFullscreen = useCallback(() => {
    const grapesJsContainer = document.getElementById('gjs');
    if (!grapesJsContainer) return;

    if (!isFullscreen) {
      if (grapesJsContainer.requestFullscreen) {
        grapesJsContainer.requestFullscreen();
      } else if ((grapesJsContainer as any).webkitRequestFullscreen) {
        (grapesJsContainer as any).webkitRequestFullscreen();
      } else if ((grapesJsContainer as any).msRequestFullscreen) {
        (grapesJsContainer as any).msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      } else if ((document as any).msExitFullscreen) {
        (document as any).msExitFullscreen();
      }
    }
  }, [isFullscreen]);

  const togglePreview = useCallback(() => {
    if (!isPreview) {
      Commands.run('core:preview');
      setIsPreview(true);

      const checkPreviewClose = () => {
        const modal = editor.Modal;
        if (!modal.isOpen()) {
          setIsPreview(false);
          editor.off('modal:close', checkPreviewClose);
        }
      };

      editor.on('modal:close', checkPreviewClose);
    } else {
      Commands.stop('core:preview');
      setIsPreview(false);
    }
  }, [isPreview, Commands, editor]);

  // Обработчик полноэкранного режима
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'msfullscreenchange',
        handleFullscreenChange
      );
    };
  }, []);

  const cmdButtons: CommandButton[] = [
    {
      id: 'core:undo',
      iconComponent: <UndoIcon isActive={UndoManager.hasUndo()} />,
      disabled: () => !UndoManager.hasUndo()
    },
    {
      id: 'core:redo',
      iconComponent: <RedoIcon isActive={UndoManager.hasRedo()} />,
      disabled: () => !UndoManager.hasRedo()
    },
    {
      id: 'core:error',
      iconComponent: <ErrorIcon />
    },
    {
      id: 'core:open-code',
      iconComponent: <DocumentIcon />
    },
    {
      id: 'core:component-outline',
      iconComponent: <FrameIcon />,
      options: {}
    },
    {
      id: 'core:open-js-code',
      iconComponent: <JsCodeIcon />,
      options: {}
    },
    {
      id: 'core:fullscreen',
      iconComponent: <FullscreenIcon />,
      options: {}
    },
    {
      id: 'core:preview',
      iconComponent: <PreviewIcon />,
      options: {}
    }
  ];
  const zoomSplitIndex =
    cmdButtons.findIndex((btn) => btn.id === 'core:open-js-code') + 1;

  const handleCommandClick = useCallback(
    (id: string, options: any = {}) => {
      if (id === 'core:fullscreen') {
        toggleFullscreen();
      } else if (id === 'core:preview') {
        togglePreview();
      } else {
        Commands.isActive(id) ? Commands.stop(id) : Commands.run(id, options);

        // Обновляем состояние frame кнопки
        if (id === 'core:component-outline') {
          setIsFrameActive(Commands.isActive(id));
        }
      }
    },
    [Commands, toggleFullscreen, togglePreview]
  );

  useEffect(() => {
    editor.Commands.add('core:fullscreen', {
      run(editor) {
        toggleFullscreen();
      }
    });

    editor.Commands.add('core:preview', {
      run(editor) {
        togglePreview();
      },
      stop(editor) {
        togglePreview();
      }
    });

    editor.Commands.add('core:open-js-code', {
      run(editor) {
        let jsCode = editor.getJs();
        console.log('jsCode', editor.getJs());

        const components = editor.getComponents();
        let inlineScripts = '';
        components.forEach((comp) => {
          if (comp.get('tagName') === 'script') {
            inlineScripts += comp.get('content') + '\n';
          }
        });
        const allJsCode = `${jsCode}\n${inlineScripts}`.trim();

        const textarea = document.createElement('textarea');
        textarea.style.width = '100%';
        textarea.style.height = '400px';
        textarea.style.color = 'black';
        textarea.style.fontFamily = 'monospace';
        textarea.value = allJsCode || '// No JavaScript code found';

        const saveButton = document.createElement('button');
        saveButton.innerText = 'Save';
        saveButton.style.marginTop = '10px';
        saveButton.onclick = () => {
          editor.Modal.close();
        };

        const content = document.createElement('div');
        content.appendChild(textarea);
        content.appendChild(saveButton);

        editor.Modal.open({
          title: 'JavaScript Code',
          content: content
        });
      }
    });

    const cmdEvent = 'run stop';
    const updateEvent = 'update';

    const updateCounter = () => setUpdateCounter((value) => value + 1);
    const onCommand = (id: string) => {
      cmdButtons.find((btn) => btn.id === id) && updateCounter();
    };

    editor.on(cmdEvent, onCommand);
    editor.on(updateEvent, updateCounter);

    return () => {
      editor.off(cmdEvent, onCommand);
      editor.off(updateEvent, updateCounter);
    };
  }, [editor, cmdButtons, toggleFullscreen, togglePreview]);

  return (
    <div className={`flex gap-[4px] items-center ${className || ''}`}>
      <style>
        {`
          .topbar-button {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 44px;
            height: 44px;
            border-radius: 4px;
            background-color: rgba(255, 255, 255, 0.1);
            border: none;
            transition: background-color 0.2s;
            cursor: pointer;
          }
          .topbar-button:hover {
            background-color: rgba(255, 255, 255, 0.2);
          }
          .topbar-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          .topbar-button.active {
            color: rgb(125, 211, 252);
          }
          .topbar-button.frame {
            background-color: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
          }
          .topbar-button.frame-active {
        background-color: rgba(42, 43, 107, 1);
            border: 1px solid #4170FF !important;
          }
          .topbar-button.fullscreen-active {
           background-color: rgba(42, 43, 107, 1);
          }
          .topbar-button.preview-active {
            background-color: rgba(125, 211, 252, 0.2);
          }
        `}
      </style>

      <input
        type='number'
        value={canvasWidth}
        onChange={handleWidthChange}
        className='bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px] focus:ring-2 focus:ring-sky-300'
        placeholder='Ширина'
        min='100'
      />
      <input
        type='number'
        value={canvasHeight}
        onChange={handleHeightChange}
        className='bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px] focus:ring-2 focus:ring-sky-300'
        placeholder='Высота'
        min='100'
      />
      {cmdButtons
        .slice(0, zoomSplitIndex)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`topbar-button ${
              id === 'core:component-outline'
                ? isFrameActive
                  ? 'frame-active'
                  : 'frame'
                : ''
            } ${Commands.isActive(id) ? 'active' : ''}`}
            onClick={() => handleCommandClick(id, options)}
            disabled={disabled?.()}
          >
            {iconComponent}
          </button>
        ))}

      <CustomSelect
        maxWidth='120px'
        options={zoomOptions}
        activeOption={zoomOptions.find((opt) => opt.value === currentZoom)}
        onChange={handleZoomChange}
        size='md'
        color='secondary'
        mainStyles={{
          minWidth: '120px',
          height: '44px'
        }}
        className='h-full'
        placeholder='Zoom'
      />
      {cmdButtons
        .slice(zoomSplitIndex)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`topbar-button ${
              id === 'core:fullscreen' && isFullscreen
                ? 'fullscreen-active'
                : ''
            } ${id === 'core:preview' && isPreview ? 'preview-active' : ''} ${
              Commands.isActive(id) ? 'active' : ''
            }`}
            onClick={() => handleCommandClick(id, options)}
            disabled={disabled?.()}
          >
            {iconComponent}
          </button>
        ))}
    </div>
  );
}
