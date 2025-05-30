import { useEditor } from '@grapesjs/react';
import { mdiBorderRadius } from '@mdi/js';
import Icon from '@mdi/react';
import { useEffect, useState } from 'react';
import { Select } from './Select'; // Импортируем ваш кастомный Select

interface CommandButton {
  id: string;
  iconPath?: string;
  iconComponent?: React.ReactNode;
  options?: Record<string, any>;
  disabled?: () => boolean;
}

// Компоненты иконок (без изменений, но убедитесь, что все SVG имеют width="24" height="24")
const UndoIcon: React.FC<{ isActive?: boolean }> = ({ isActive = true }) => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M4.75 2C5.1297 2 5.44349 2.28215 5.49315 2.64823L5.5 2.75V8.44L10.0743 3.88014C12.5163 1.43819 16.4385 1.37863 18.9526 3.70146L19.1385 3.88014C21.6415 6.38313 21.6415 10.4413 19.1385 12.9443L10.2933 21.7835C10.0003 22.0762 9.52558 22.0759 9.23269 21.783C8.93979 21.4901 8.94013 21.0151 9.23315 20.7223L18.0778 11.8836C19.995 9.96641 19.995 6.85801 18.0778 4.9408C16.2187 3.08169 13.2395 3.02535 11.3118 4.77248L11.1342 4.94156L6.562 9.5L12.25 9.50018C12.6297 9.50018 12.9435 9.78234 12.9932 10.1484L13 10.2502C13 10.6299 12.7178 10.9437 12.3518 10.9933L12.25 11.0002H4.75C4.3703 11.0002 4.05651 10.718 4.00685 10.352L4 10.2502V2.75C4 2.33579 4.33579 2 4.75 2Z'
      fill={isActive ? 'white' : '#727170'}
    />
  </svg>
);

const RedoIcon: React.FC<{ isActive?: boolean }> = ({ isActive = true }) => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M19.2501 2C18.8704 2 18.5566 2.28215 18.507 2.64823L18.5001 2.75V8.44L13.9258 3.88014C11.4838 1.43819 7.56165 1.37863 5.0475 3.70146L4.86162 3.88014C2.35863 6.38313 2.35863 10.4413 4.86162 12.9443L13.7068 21.7835C13.9998 22.0762 14.4745 22.0759 14.7674 21.783C15.0603 21.4901 15.06 21.0151 14.767 20.7223L5.92228 11.8836C4.00507 9.96641 4.00507 6.85801 5.92228 4.9408C7.78139 3.08169 10.7606 3.02535 12.6883 4.77248L12.8659 4.94156L17.4381 9.5L11.7501 9.50018C11.3704 9.50018 11.0566 9.78234 11.007 10.1484L11.0001 10.2502C11.0001 10.6299 11.2823 10.9437 11.6483 10.9933L11.7501 11.0002H19.2501C19.6298 11.0002 19.9436 10.718 19.9933 10.352L20.0001 10.2502V2.75C20.0001 2.33579 19.6643 2 19.2501 2Z'
      fill={isActive ? 'white' : '#727170'}
    />
  </svg>
);

const OutlineIcon = () => (
  <svg
    width='18' // Изменено с 18 на 24 для унификации
    height='18'
    viewBox='0 0 18 18'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M1.5 2.75C1.5 2.05964 2.05964 1.5 2.75 1.5H4.75C5.16421 1.5 5.5 1.16421 5.5 0.75C5.5 0.33579 5.16421 0 4.75 0H2.75C1.23122 0 0 1.23122 0 2.75V4.75C0 5.16421 0.33579 5.5 0.75 5.5C1.16421 5.5 1.5 5.16421 1.5 4.75V2.75ZM1.5 15.25C1.5 15.9404 2.05964 16.5 2.75 16.5H4.75C5.16421 16.5 5.5 16.8358 5.5 17.25C5.5 17.6642 5.16421 18 4.75 18H2.75C1.23122 18 0 16.7688 0 15.25V13.25C0 12.8358 0.33579 12.5 0.75 12.5C1.16421 12.5 1.5 12.8358 1.5 13.25V15.25ZM15.25 1.5C15.9404 1.5 16.5 2.05964 16.5 2.75V4.75C16.5 5.16421 16.8358 5.5 17.25 5.5C17.6642 5.5 18 5.16421 18 4.75V2.75C18 1.23122 16.7688 0 15.25 0H13.25C12.8358 0 12.5 0.33579 12.5 0.75C12.5 1.16421 12.8358 1.5 13.25 1.5H15.25ZM16.5 15.25C16.5 15.9404 15.9404 16.5 15.25 16.5H13.25C12.8358 16.5 12.5 16.8358 12.5 17.25C12.5 17.6642 12.8358 18 13.25 18H15.25C16.7688 18 18 16.7688 18 15.25V13.25C18 12.8358 17.6642 12.5 17.25 12.5C16.8358 12.5 16.5 12.8358 16.5 13.25V15.25Z'
      fill='white'
    />
  </svg>
);

const DocumentIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M18.5 20C18.5 20.275 18.276 20.5 18 20.5H6C5.724 20.5 5.5 20.275 5.5 20V4C5.5 3.725 5.724 3.5 6 3.5H12V8C12 9.104 12.896 10 14 10H18.5V20ZM13.5 4.621L17.378 8.5H14C13.724 8.5 13.5 8.275 13.5 8V4.621ZM19.414 8.414L13.585 2.586C13.559 2.56 13.527 2.54 13.5 2.516C13.429 2.452 13.359 2.389 13.281 2.336C13.241 2.309 13.195 2.291 13.153 2.268C13.082 2.228 13.012 2.184 12.937 2.152C12.74 2.07 12.528 2.029 12.313 2.014C12.266 2.011 12.22 2 12.172 2H12.171H12H6C4.896 2 4 2.896 4 4V20C4 21.104 4.896 22 6 22H18C19.104 22 20 21.104 20 20V10V9.828C20 9.298 19.789 8.789 19.414 8.414Z'
      fill='white'
    />
  </svg>
);

const ErrorIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M12 2C17.523 2 22 6.478 22 12C22 17.522 17.523 22 12 22C6.477 22 2 17.522 2 12C2 6.478 6.477 2 12 2ZM12 3.667C7.405 3.667 3.667 7.405 3.667 12C3.667 16.595 7.405 20.333 12 20.333C16.595 20.333 20.333 16.595 20.333 12C20.333 7.405 16.595 3.667 12 3.667ZM11.9987 14.5022C12.5502 14.5022 12.9973 14.9494 12.9973 15.5009C12.9973 16.0524 12.5502 16.4996 11.9987 16.4996C11.4471 16.4996 11 16.0524 11 15.5009C11 14.9494 11.4471 14.5022 11.9987 14.5022ZM11.9945 7C12.3742 6.9997 12.6882 7.2816 12.7381 7.64764L12.7451 7.7494L12.7487 12.251C12.749 12.6652 12.4135 13.0013 11.9993 13.0016C11.6196 13.0019 11.3055 12.72 11.2556 12.354L11.2487 12.2522L11.2451 7.7506C11.2447 7.33639 11.5802 7.00033 11.9945 7Z'
      fill='white'
    />
  </svg>
);

const FrameIcon = () => {
  return (
    <svg
      width='18'
      height='18'
      viewBox='0 0 18 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M5.75 10C6.99264 10 8 11.0074 8 12.25V15.75C8 16.9926 6.99264 18 5.75 18H2.25C1.00736 18 0 16.9926 0 15.75V12.25C0 11.0074 1.00736 10 2.25 10H5.75ZM15.75 10C16.9926 10 18 11.0074 18 12.25V15.75C18 16.9926 16.9926 18 15.75 18H12.25C11.0074 18 10 16.9926 10 15.75V12.25C10 11.0074 11.0074 10 12.25 10H15.75ZM5.75 11.5H2.25C1.83579 11.5 1.5 11.8358 1.5 12.25V15.75C1.5 16.1642 1.83579 16.5 2.25 16.5H5.75C6.16421 16.5 6.5 16.1642 6.5 15.75V12.25C6.5 11.8358 6.16421 11.5 5.75 11.5ZM15.75 11.5H12.25C11.8358 11.5 11.5 11.8358 11.5 12.25V15.75C11.5 16.1642 11.8358 16.5 12.25 16.5H15.75C16.1642 16.5 16.5 16.1642 16.5 15.75V12.25C16.5 11.8358 16.1642 11.5 15.75 11.5ZM5.75 0C6.99264 0 8 1.00736 8 2.25V5.75C8 6.99264 6.99264 8 5.75 8H2.25C1.00736 8 0 6.99264 0 5.75V2.25C0 1.00736 1.00736 0 2.25 0H5.75ZM15.75 0C16.9926 0 18 1.00736 18 2.25V5.75C18 6.99264 16.9926 8 15.75 8H12.25C11.0074 8 10 6.99264 10 5.75V2.25C10 1.00736 11.0074 0 12.25 0H15.75ZM5.75 1.5H2.25C1.83579 1.5 1.5 1.83579 1.5 2.25V5.75C1.5 6.16421 1.83579 6.5 2.25 6.5H5.75C6.16421 6.5 6.5 6.16421 6.5 5.75V2.25C6.5 1.83579 6.16421 1.5 5.75 1.5ZM15.75 1.5H12.25C11.8358 1.5 11.5 1.83579 11.5 2.25V5.75C11.5 6.16421 11.8358 6.5 12.25 6.5H15.75C16.1642 6.5 16.5 6.16421 16.5 5.75V2.25C16.5 1.83579 16.1642 1.5 15.75 1.5Z'
        fill='white'
      />
    </svg>
  );
};

export default function TopbarButtons({
  className
}: React.HTMLAttributes<HTMLDivElement>) {
  const editor = useEditor();
  const [, setUpdateCounter] = useState(0);
  const { UndoManager, Commands, Canvas } = editor;

  const zoomOptions = [
    { value: '50', label: '50%' },
    { value: '75', label: '75%' },
    { value: '100', label: '100%' },
    { value: '125', label: '125%' },
    { value: '150', label: '150%' },
    { value: '200', label: '200%' }
  ];

  const [currentZoom, setCurrentZoom] = useState('100');
  const [canvasWidth, setCanvasWidth] = useState('800');
  const [canvasHeight, setCanvasHeight] = useState('500');

  useEffect(() => {
    const updateCanvas = () => {
      try {
        const zoom = Canvas.getZoom()?.toString();
        const matchedZoom =
          zoomOptions.find(
            (opt) =>
              Math.abs(parseFloat(opt.value) - parseFloat(zoom) * 100) < 1
          )?.value || '100';
        setCurrentZoom(matchedZoom);

        const canvasElement = document.querySelector('#gjs .gjs-frame');
        if (canvasElement) {
          const width = canvasElement.offsetWidth;
          const height = canvasElement.offsetHeight;
          setCanvasWidth(width.toString());
          setCanvasHeight(height.toString());
        }
      } catch (error) {
        console.warn('Failed to get canvas data:', error);
        setCurrentZoom('100');
        setCanvasWidth('800');
        setCanvasHeight('500');
      }
    };

    editor.on('update', updateCanvas);
    updateCanvas();
    return () => {
      editor.off('update', updateCanvas);
    };
  }, [editor, Canvas]);

  const handleZoomChange = (option: { value: string; label: string }) => {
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
  };

  const handleWidthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const widthValue = parseInt(event.target.value, 10);
    setCanvasWidth(event.target.value);
    try {
      const canvasElement = document.querySelector('#gjs .gjs-frame');
      if (canvasElement) {
        canvasElement.style.width = `${widthValue}px`;
      }
    } catch (error) {
      console.warn('Failed to set canvas width:', error);
    }
  };

  const handleHeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const heightValue = parseInt(event.target.value, 10);
    setCanvasHeight(event.target.value);
    try {
      const canvasElement = document.querySelector('#gjs .gjs-frame');
      if (canvasElement) {
        canvasElement.style.height = `${heightValue}px`;
      }
    } catch (error) {
      console.warn('Failed to set canvas height:', error);
    }
  };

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
      id: 'core:frame',
      iconComponent: <FrameIcon />
    },
    {
      id: 'core:component-outline',
      iconComponent: <OutlineIcon />
    }
  ];

  useEffect(() => {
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
  }, [editor]);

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
            color: rgb(125, 211, 252); /* text-sky-300 */
          }
          .topbar-button.frame {
            background-color: rgba(42, 43, 107, 1);
            border: 1px solid #4170FF !important;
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
        .slice(0, cmdButtons.findIndex((btn) => btn.id === 'core:frame') + 1)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`topbar-button ${id === 'core:frame' ? 'frame' : ''} ${
              Commands.isActive(id) ? 'active' : ''
            }`}
            onClick={() =>
              Commands.isActive(id)
                ? Commands.stop(id)
                : Commands.run(id, options)
            }
            disabled={disabled?.()}
          >
            {iconComponent}
          </button>
        ))}
      <Select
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
        .slice(cmdButtons.findIndex((btn) => btn.id === 'core:frame') + 1)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`topbar-button ${id === 'core:frame' ? 'frame' : ''} ${
              Commands.isActive(id) ? 'active' : ''
            }`}
            onClick={() =>
              Commands.isActive(id)
                ? Commands.stop(id)
                : Commands.run(id, options)
            }
            disabled={disabled?.()}
          >
            {iconComponent}
          </button>
        ))}
    </div>
  );
}

// export default function TopbarButtons({
//   className
// }: React.HTMLAttributes<HTMLDivElement>) {
//   const editor = useEditor();
//   const [, setUpdateCounter] = useState(0);
//   const { UndoManager, Commands, Canvas } = editor;

//   const zoomOptions = [
//     { value: '50', label: '50%' },
//     { value: '75', label: '75%' },
//     { value: '100', label: '100%' },
//     { value: '125', label: '125%' },
//     { value: '150', label: '150%' },
//     { value: '200', label: '200%' }
//   ];

//   const [currentZoom, setCurrentZoom] = useState('100');
//   const [canvasWidth, setCanvasWidth] = useState('800');
//   const [canvasHeight, setCanvasHeight] = useState('500');

//   useEffect(() => {
//     const updateCanvas = () => {
//       try {
//         const zoom = Canvas.getZoom()?.toString();
//         const matchedZoom =
//           zoomOptions.find(
//             (opt) =>
//               Math.abs(parseFloat(opt.value) - parseFloat(zoom) * 100) < 1
//           )?.value || '100';
//         setCurrentZoom(matchedZoom);

//         const canvasElement = document.querySelector('#gjs .gjs-frame');
//         if (canvasElement) {
//           const width = canvasElement.offsetWidth;
//           const height = canvasElement.offsetHeight;
//           setCanvasWidth(width.toString());
//           setCanvasHeight(height.toString());
//         }
//       } catch (error) {
//         console.warn('Failed to get canvas data:', error);
//         setCurrentZoom('100');
//         setCanvasWidth('800');
//         setCanvasHeight('500');
//       }
//     };
//     editor.on('update', updateCanvas);
//     updateCanvas();
//     return () => {
//       editor.off('update', updateCanvas);
//     };
//   }, [editor, Canvas]);

//   const handleZoomChange = (option: { value: string; label: string }) => {
//     const zoomValue = parseFloat(option.value);
//     setCurrentZoom(option.value);
//     try {
//       Canvas.setZoom(zoomValue);
//     } catch (error) {
//       console.warn('Failed to set zoom level:', error);
//       try {
//         Commands.run('core:canvas-zoom', { zoom: zoomValue });
//       } catch (cmdError) {
//         console.warn('Failed to run zoom command:', cmdError);
//       }
//     }
//   };

//   const handleWidthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const widthValue = parseInt(event.target.value, 10);
//     setCanvasWidth(event.target.value);
//     try {
//       const canvasElement = document.querySelector('#gjs .gjs-frame');
//       if (canvasElement) {
//         canvasElement.style.width = `${widthValue}px`;
//       }
//     } catch (error) {
//       console.warn('Failed to set canvas width:', error);
//     }
//   };

//   const handleHeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const heightValue = parseInt(event.target.value, 10);
//     setCanvasHeight(event.target.value);
//     try {
//       const canvasElement = document.querySelector('#gjs .gjs-frame');
//       if (canvasElement) {
//         canvasElement.style.height = `${heightValue}px`;
//       }
//     } catch (error) {
//       console.warn('Failed to set canvas height:', error);
//     }
//   };

//   const cmdButtons: CommandButton[] = [
//     {
//       id: 'core:undo',
//       iconComponent: <UndoIcon isActive={UndoManager.hasUndo()} />,
//       disabled: () => !UndoManager.hasUndo()
//     },
//     {
//       id: 'core:redo',
//       iconComponent: <RedoIcon isActive={UndoManager.hasRedo()} />,
//       disabled: () => !UndoManager.hasRedo()
//     },
//     {
//       id: 'core:error',
//       iconComponent: <ErrorIcon />
//     },
//     {
//       id: 'core:open-code',
//       iconComponent: <DocumentIcon />
//     },
//     {
//       id: 'core:frame',
//       iconComponent: <FrameIcon />
//     },
//     {
//       id: 'core:component-outline',
//       iconComponent: <OutlineIcon />
//     }
//   ];

//   useEffect(() => {
//     const cmdEvent = 'run stop';
//     const updateEvent = 'update';
//     const updateCounter = () => setUpdateCounter((value) => value + 1);
//     const onCommand = (id: string) => {
//       cmdButtons.find((btn) => btn.id === id) && updateCounter();
//     };
//     editor.on(cmdEvent, onCommand);
//     editor.on(updateEvent, updateCounter);

//     return () => {
//       editor.off(cmdEvent, onCommand);
//       editor.off(updateEvent, updateCounter);
//     };
//   }, [editor]);

//   return (
//     <div className={`flex gap-[4px] items-center ${className || ''}`}>
//       <style>
//         {`
//           .topbar-button {
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             width: 44px;
//             height: 44px;
//             border-radius: 4px;
//             background-color: rgba(255, 255, 255, 0.1);
//             border: none;
//             transition: background-color 0.2s;
//             cursor: pointer;
//           }
//           .topbar-button:hover {
//             background-color: rgba(255, 255, 255, 0.2);
//           }
//           .topbar-button:disabled {
//             opacity: 0.5;
//             cursor: not-allowed;
//           }
//           .topbar-button.active {
//             color: rgb(125, 211, 252); /* text-sky-300 */
//           }
//           .topbar-button.frame {
//             background-color: rgba(42, 43, 107, 1);
//             border: 1px solid #4170FF !important;
//           }
//         `}
//       </style>
//       <input
//         type='number'
//         value={canvasWidth}
//         onChange={handleWidthChange}
//         className='bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px] focus:ring-2 focus:ring-sky-300'
//         placeholder='Ширина'
//         min='100'
//       />
//       <input
//         type='number'
//         value={canvasHeight}
//         onChange={handleHeightChange}
//         className='bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px] focus:ring-2 focus:ring-sky-300'
//         placeholder='Высота'
//         min='100'
//       />
//       {cmdButtons.map(({ id, iconComponent, disabled, options = {} }) => (
//         <button
//           key={id}
//           type='button'
//           className={`topbar-button ${id === 'core:frame' ? 'frame' : ''} ${
//             Commands.isActive(id) ? 'active' : ''
//           }`}
//           onClick={() =>
//             Commands.isActive(id)
//               ? Commands.stop(id)
//               : Commands.run(id, options)
//           }
//           disabled={disabled?.()}
//         >
//           {iconComponent}
//         </button>
//       ))}
//       <Select
//         maxWidth='120px'
//         options={zoomOptions}
//         activeOption={zoomOptions.find((opt) => opt.value === currentZoom)}
//         onChange={handleZoomChange}
//         size='md'
//         color='secondary'
//         mainStyles={{
//           minWidth: '120px',
//           height: '44px'
//         }}
//         className='h-full'
//         placeholder='Zoom'
//       />
//     </div>
//   );
// }
