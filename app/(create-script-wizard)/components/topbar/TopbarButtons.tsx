import { useTopbarButtons } from './hooks/useTopbarButtons';
import { CustomSelect } from './../Select';

interface TopbarButtonsProps {
  className?: string;
}

export default function TopbarButtons({ className }: TopbarButtonsProps) {
  const {
    isFullscreen,
    isPreview,
    isFrameActive,
    currentZoom,
    canvasWidth,
    canvasHeight,
    handleZoomChange,
    handleWidthChange,
    handleHeightChange,
    handleCommandClick,
    commandButtons,
    zoomSplitIndex,
    stylesConfig,
    zoomConfig,
    UndoManager,
    Commands
  } = useTopbarButtons();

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
            color: white;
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
        className={stylesConfig.input}
        placeholder='Ширина'
        min='100'
      />
      <input
        type='number'
        value={canvasHeight}
        onChange={handleHeightChange}
        className={stylesConfig.input}
        placeholder='Высота'
        min='100'
      />

      {commandButtons
        .slice(0, zoomSplitIndex)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`
              ${stylesConfig.button.base}
              ${
                id === 'core:component-outline'
                  ? isFrameActive
                    ? stylesConfig.button.frameActive
                    : stylesConfig.button.frame
                  : ''
              }
              ${Commands.isActive(id) ? stylesConfig.button.active : ''}
            `}
            onClick={() => handleCommandClick(id, options)}
            disabled={disabled?.(UndoManager)}
            title={id} // Добавляем подсказку для отладки
          >
            {iconComponent}
          </button>
        ))}

      <CustomSelect
        maxWidth={zoomConfig.select.maxWidth}
        options={zoomConfig.options}
        activeOption={zoomConfig.options.find(
          (opt) => opt.value === currentZoom
        )}
        onChange={handleZoomChange}
        size='md'
        color='secondary'
        mainStyles={{
          minWidth: zoomConfig.select.minWidth,
          height: zoomConfig.select.height
        }}
        className='h-full'
        placeholder='Zoom'
      />

      {commandButtons
        .slice(zoomSplitIndex)
        .map(({ id, iconComponent, disabled, options = {} }) => (
          <button
            key={id}
            type='button'
            className={`
              ${stylesConfig.button.base}
              ${id === 'core:fullscreen' && isFullscreen ? stylesConfig.button.fullscreenActive : ''}
              ${id === 'core:preview' && isPreview ? stylesConfig.button.previewActive : ''}
              ${Commands.isActive(id) ? stylesConfig.button.active : ''}
            `}
            onClick={() => handleCommandClick(id, options)}
            disabled={disabled?.(UndoManager)}
            title={id} // Добавляем подсказку для отладки
          >
            {iconComponent}
          </button>
        ))}
    </div>
  );
}

// import { useTopbarButtons } from './hooks/useTopbarButtons';
// import { CustomSelect } from './../Select';

// interface TopbarButtonsProps {
//   className?: string;
// }

// export default function TopbarButtons({ className }: TopbarButtonsProps) {
//   const {
//     isFullscreen,
//     isPreview,
//     isFrameActive,
//     currentZoom,
//     canvasWidth,
//     canvasHeight,
//     handleZoomChange,
//     handleWidthChange,
//     handleHeightChange,
//     handleCommandClick,
//     commandButtons,
//     zoomSplitIndex,
//     stylesConfig,
//     zoomConfig,
//     UndoManager,
//     Commands
//   } = useTopbarButtons();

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
//             color: rgb(125, 211, 252);
//           }
//           .topbar-button.frame {
//             background-color: rgba(255, 255, 255, 0.1);
//             border: 1px solid rgba(255, 255, 255, 0.1) !important;
//           }
//           .topbar-button.frame-active {
//             background-color: rgba(42, 43, 107, 1);
//             border: 1px solid #4170FF !important;
//           }
//           .topbar-button.fullscreen-active {
//             background-color: rgba(42, 43, 107, 1);
//           }
//           .topbar-button.preview-active {
//             background-color: rgba(125, 211, 252, 0.2);
//           }
//         `}
//       </style>

//       <input
//         type='number'
//         value={canvasWidth}
//         onChange={handleWidthChange}
//         className={stylesConfig.input}
//         placeholder='Ширина'
//         min='100'
//       />
//       <input
//         type='number'
//         value={canvasHeight}
//         onChange={handleHeightChange}
//         className={stylesConfig.input}
//         placeholder='Высота'
//         min='100'
//       />

//       {commandButtons
//         .slice(0, zoomSplitIndex)
//         .map(({ id, iconComponent, disabled, options = {} }) => (
//           <button
//             key={id}
//             type='button'
//             className={`
//               ${stylesConfig.button.base}
//               ${
//                 id === 'core:component-outline'
//                   ? isFrameActive
//                     ? stylesConfig.button.frameActive
//                     : stylesConfig.button.frame
//                   : ''
//               }
//               ${Commands.isActive(id) ? stylesConfig.button.active : ''}
//             `}
//             onClick={() => handleCommandClick(id, options)}
//             disabled={disabled?.(UndoManager)}
//           >
//             {iconComponent}
//           </button>
//         ))}

//       <CustomSelect
//         maxWidth={zoomConfig.select.maxWidth}
//         options={zoomConfig.options}
//         activeOption={zoomConfig.options.find(
//           (opt) => opt.value === currentZoom
//         )}
//         onChange={handleZoomChange}
//         size='md'
//         color='secondary'
//         mainStyles={{
//           minWidth: zoomConfig.select.minWidth,
//           height: zoomConfig.select.height
//         }}
//         className='h-full'
//         placeholder='Zoom'
//       />

//       {commandButtons
//         .slice(zoomSplitIndex)
//         .map(({ id, iconComponent, disabled, options = {} }) => (
//           <button
//             key={id}
//             type='button'
//             className={`
//               ${stylesConfig.button.base}
//               ${id === 'core:fullscreen' && isFullscreen ? stylesConfig.button.fullscreenActive : ''}
//               ${id === 'core:preview' && isPreview ? stylesConfig.button.previewActive : ''}
//               ${Commands.isActive(id) ? stylesConfig.button.active : ''}
//             `}
//             onClick={() => handleCommandClick(id, options)}
//             disabled={disabled?.(UndoManager)}
//           >
//             {iconComponent}
//           </button>
//         ))}
//     </div>
//   );
// }
