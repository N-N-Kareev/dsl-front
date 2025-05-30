import { useEditor } from '@grapesjs/react';
import { mdiBorderRadius, mdiFullscreen, mdiXml } from '@mdi/js';
import Icon from '@mdi/react';
import { useEffect, useState } from 'react';
import { BTN_CLS, cx } from './common';
import { Select } from './Select'; // Импортируем ваш кастомный Select

interface CommandButton {
  id: string;
  iconPath?: string;
  iconComponent?: React.ReactNode;
  options?: Record<string, any>;
  disabled?: () => boolean;
}

// Компонент для иконки Undo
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

// Компонент для иконки Redo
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

const OutlineIcon = () => {
  return (
    <svg
      width='18'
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

  // Обработчик изменения масштаба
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

  // Обработчик изменения ширины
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

  // Обработчик изменения высоты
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

  // Debug: Проверяем доступные методы и команды
  useEffect(() => {
    console.log('Canvas methods:', Object.keys(Canvas));
    console.log('Available commands:', Object.keys(Commands.getAll()));
  }, [Canvas, Commands]);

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
      id: 'core:component-outline',
      iconPath: mdiBorderRadius,
      iconComponent: <OutlineIcon />
    },
    // {
    //   id: 'core:fullscreen',
    //   iconPath: mdiFullscreen,
    //   options: { target: '#root' }
    // },
    {
      id: 'core:open-code',
      iconPath: mdiXml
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
    <div className={cx('flex gap-[4px] items-center', className)}>
      <input
        type='number'
        value={canvasWidth}
        onChange={handleWidthChange}
        className={cx(
          'bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px]',
          'focus:ring-2 focus:ring-sky-300'
        )}
        placeholder='Ширина'
        min='100'
      />
      <input
        type='number'
        value={canvasHeight}
        onChange={handleHeightChange}
        className={cx(
          'bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px]',
          'focus:ring-2 focus:ring-sky-300'
        )}
        placeholder='Высота'
        min='100'
      />
      {cmdButtons.map(
        ({ id, iconPath, iconComponent, disabled, options = {} }) => (
          <button
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              height: '44px',
              border: 'none'
            }}
            key={id}
            type='button'
            className={cx(
              BTN_CLS,
              Commands.isActive(id) && 'text-sky-300',
              disabled?.() && 'opacity-50'
            )}
            onClick={() =>
              Commands.isActive(id)
                ? Commands.stop(id)
                : Commands.run(id, options)
            }
            disabled={disabled?.()}
          >
            {iconComponent || (
              <Icon
                path={iconPath!}
                size={1}
              />
            )}
          </button>
        )
      )}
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
    </div>
  );
}

// import { useEditor } from '@grapesjs/react';
// import { mdiBorderRadius, mdiFullscreen, mdiXml } from '@mdi/js';
// import Icon from '@mdi/react';
// import { useEffect, useState } from 'react';
// import { BTN_CLS, cx } from './common';
// import { Select, MenuItem, TextField } from '@mui/material';

// interface CommandButton {
//   id: string;
//   iconPath?: string;
//   iconComponent?: React.ReactNode;
//   options?: Record<string, any>;
//   disabled?: () => boolean;
// }

// // Компонент для иконки Undo
// const UndoIcon: React.FC<{ isActive?: boolean }> = ({ isActive = true }) => (
//   <svg
//     width='24'
//     height='24'
//     viewBox='0 0 24 24'
//     fill='none'
//     xmlns='http://www.w3.org/2000/svg'
//   >
//     <path
//       d='M4.75 2C5.1297 2 5.44349 2.28215 5.49315 2.64823L5.5 2.75V8.44L10.0743 3.88014C12.5163 1.43819 16.4385 1.37863 18.9526 3.70146L19.1385 3.88014C21.6415 6.38313 21.6415 10.4413 19.1385 12.9443L10.2933 21.7835C10.0003 22.0762 9.52558 22.0759 9.23269 21.783C8.93979 21.4901 8.94013 21.0151 9.23315 20.7223L18.0778 11.8836C19.995 9.96641 19.995 6.85801 18.0778 4.9408C16.2187 3.08169 13.2395 3.02535 11.3118 4.77248L11.1342 4.94156L6.562 9.5L12.25 9.50018C12.6297 9.50018 12.9435 9.78234 12.9932 10.1484L13 10.2502C13 10.6299 12.7178 10.9437 12.3518 10.9933L12.25 11.0002H4.75C4.3703 11.0002 4.05651 10.718 4.00685 10.352L4 10.2502V2.75C4 2.33579 4.33579 2 4.75 2Z'
//       fill={isActive ? 'white' : '#727170'}
//     />
//   </svg>
// );

// // Компонент для иконки Redo
// const RedoIcon: React.FC<{ isActive?: boolean }> = ({ isActive = true }) => (
//   <svg
//     width='24'
//     height='24'
//     viewBox='0 0 24 24'
//     fill='none'
//     xmlns='http://www.w3.org/2000/svg'
//   >
//     <path
//       d='M19.2501 2C18.8704 2 18.5566 2.28215 18.507 2.64823L18.5001 2.75V8.44L13.9258 3.88014C11.4838 1.43819 7.56165 1.37863 5.0475 3.70146L4.86162 3.88014C2.35863 6.38313 2.35863 10.4413 4.86162 12.9443L13.7068 21.7835C13.9998 22.0762 14.4745 22.0759 14.7674 21.783C15.0603 21.4901 15.06 21.0151 14.767 20.7223L5.92228 11.8836C4.00507 9.96641 4.00507 6.85801 5.92228 4.9408C7.78139 3.08169 10.7606 3.02535 12.6883 4.77248L12.8659 4.94156L17.4381 9.5L11.7501 9.50018C11.3704 9.50018 11.0566 9.78234 11.007 10.1484L11.0001 10.2502C11.0001 10.6299 11.2823 10.9437 11.6483 10.9933L11.7501 11.0002H19.2501C19.6298 11.0002 19.9436 10.718 19.9933 10.352L20.0001 10.2502V2.75C20.0001 2.33579 19.6643 2 19.2501 2Z'
//       fill={isActive ? 'white' : '#727170'}
//     />
//   </svg>
// );

// const OutlineIcon = () => {
//   return (
//     <svg
//       width='18'
//       height='18'
//       viewBox='0 0 18 18'
//       fill='none'
//       xmlns='http://www.w3.org/2000/svg'
//     >
//       <path
//         d='M1.5 2.75C1.5 2.05964 2.05964 1.5 2.75 1.5H4.75C5.16421 1.5 5.5 1.16421 5.5 0.75C5.5 0.33579 5.16421 0 4.75 0H2.75C1.23122 0 0 1.23122 0 2.75V4.75C0 5.16421 0.33579 5.5 0.75 5.5C1.16421 5.5 1.5 5.16421 1.5 4.75V2.75ZM1.5 15.25C1.5 15.9404 2.05964 16.5 2.75 16.5H4.75C5.16421 16.5 5.5 16.8358 5.5 17.25C5.5 17.6642 5.16421 18 4.75 18H2.75C1.23122 18 0 16.7688 0 15.25V13.25C0 12.8358 0.33579 12.5 0.75 12.5C1.16421 12.5 1.5 12.8358 1.5 13.25V15.25ZM15.25 1.5C15.9404 1.5 16.5 2.05964 16.5 2.75V4.75C16.5 5.16421 16.8358 5.5 17.25 5.5C17.6642 5.5 18 5.16421 18 4.75V2.75C18 1.23122 16.7688 0 15.25 0H13.25C12.8358 0 12.5 0.33579 12.5 0.75C12.5 1.16421 12.8358 1.5 13.25 1.5H15.25ZM16.5 15.25C16.5 15.9404 15.9404 16.5 15.25 16.5H13.25C12.8358 16.5 12.5 16.8358 12.5 17.25C12.5 17.6642 12.8358 18 13.25 18H15.25C16.7688 18 18 16.7688 18 15.25V13.25C18 12.8358 17.6642 12.5 17.25 12.5C16.8358 12.5 16.5 12.8358 16.5 13.25V15.25Z'
//         fill='white'
//       />
//     </svg>
//   );
// };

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

//   // Обработчик изменения масштаба
//   const handleZoomChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
//     const zoomValue = parseFloat(event.target.value);
//     setCurrentZoom(event.target.value);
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

//   // Обработчик изменения ширины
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

//   // Обработчик изменения высоты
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

//   // Debug: Проверяем доступные методы и команды
//   useEffect(() => {
//     console.log('Canvas methods:', Object.keys(Canvas));
//     console.log('Available commands:', Object.keys(Commands.getAll()));
//   }, [Canvas, Commands]);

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
//       id: 'core:component-outline',
//       iconPath: mdiBorderRadius,
//       iconComponent: <OutlineIcon />
//     },
//     // {
//     //   id: 'core:fullscreen',
//     //   iconPath: mdiFullscreen,
//     //   options: { target: '#root' }
//     // },
//     {
//       id: 'core:open-code',
//       iconPath: mdiXml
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
//     <div className={cx('flex gap-[4px] items-center', className)}>
//       <input
//         type='number'
//         value={canvasWidth}
//         onChange={handleWidthChange}
//         className={cx(
//           'bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px]',
//           'focus:ring-2 focus:ring-sky-300'
//         )}
//         placeholder='Ширина'
//         min='100'
//       />
//       <input
//         type='number'
//         value={canvasHeight}
//         onChange={handleHeightChange}
//         className={cx(
//           'bg-[rgba(255,255,255,0.1)] text-white border-none rounded h-[44px] px-2 outline-none w-[100px]',
//           'focus:ring-2 focus:ring-sky-300'
//         )}
//         placeholder='Высота'
//         min='100'
//       />
//       {cmdButtons.map(
//         ({ id, iconPath, iconComponent, disabled, options = {} }) => (
//           <button
//             style={{
//               backgroundColor: 'rgba(255, 255, 255, 0.1)',
//               height: '44px',
//               border: 'none'
//             }}
//             key={id}
//             type='button'
//             className={cx(
//               BTN_CLS,
//               Commands.isActive(id) && 'text-sky-300',
//               disabled?.() && 'opacity-50'
//             )}
//             onClick={() =>
//               Commands.isActive(id)
//                 ? Commands.stop(id)
//                 : Commands.run(id, options)
//             }
//             disabled={disabled?.()}
//           >
//             {iconComponent || (
//               <Icon
//                 path={iconPath!}
//                 size={1}
//               />
//             )}
//           </button>
//         )
//       )}
//       <Select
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
//       {/* <Select
//         value={currentZoom}
//         onChange={handleZoomChange}
//         className={cx(
//           'bg-[rgba(255,255,255,0.1)] text-white rounded h-[44px] px-2 outline-none'
//         )}
//         sx={{
//           '.MuiSelect-select': {
//             padding: '0 24px 0 8px',
//             height: '44px',
//             display: 'flex',
//             alignItems: 'center'
//           },
//           '.MuiOutlinedInput-notchedOutline': { border: 'none' },
//           '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
//           '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none' }
//         }}
//         MenuProps={{
//           PaperProps: {
//             sx: {
//               backgroundColor: 'rgba(16, 22, 28, 0.9)',
//               color: 'white'
//             }
//           }
//         }}
//         style={{ minWidth: '120px' }}
//       >
//         {zoomOptions.map(({ value, label }) => (
//           <MenuItem
//             key={value}
//             value={value}
//             sx={{ color: 'white' }}
//           >
//             {label}
//           </MenuItem>
//         ))}
//       </Select> */}
//     </div>
//   );
// }
