'use client';

import React from 'react';

interface ColorElementProps {
  mini?: boolean;
  value: string;
  onChange: (value: string) => void;
}

const ColorElement: React.FC<ColorElementProps> = ({
  value,
  onChange,
  mini = false
}) => {
  return (
    <div
      className='color-picker'
      style={{
        position: 'relative',
        minWidth: mini ? '34px' : '150px',
        width: mini ? '34px' : '150px',
        height: '34px',
        padding: 0
      }}
    >
      <input
        type='color'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          position: 'absolute',
          width: mini ? '34px' : '150px',
          height: '34px',
          opacity: 0,
          cursor: 'pointer',
          zIndex: 2
        }}
      />
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '4px',
          border: `1px solid ${value}`,
          backgroundColor: '#333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1
        }}
      >
        <svg
          width='20'
          height='20'
          viewBox='0 0 20 20'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M8.08922 2.68493L2.19672 8.57743C1.88427 8.88997 1.70874 9.31382 1.70874 9.75576C1.70874 10.1977 1.88427 10.6215 2.19672 10.9341L6.91005 15.6483C7.06484 15.8032 7.24865 15.9262 7.45098 16.01C7.65331 16.0939 7.87019 16.1371 8.08922 16.1371C8.30824 16.1371 8.52512 16.0939 8.72745 16.01C8.92978 15.9262 9.1136 15.8032 9.26838 15.6483L15.1601 9.75576L8.08922 2.68493ZM8.08922 2.68493L6.91088 1.50659'
            stroke={value}
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M16.6667 12.5C16.6667 12.5 19.1667 14.9942 19.1667 16.5725C19.1667 17.9517 18.0459 19.0725 16.6667 19.0725C15.2867 19.0725 14.1767 17.9517 14.1667 16.5725C14.1751 14.9933 16.6667 12.5 16.6667 12.5Z'
            stroke={value}
            strokeWidth='1.5'
            strokeMiterlimit='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
    </div>
  );
};

export default ColorElement;

// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { createPortal } from 'react-dom';

// interface ColorElementProps {
//   mini?: boolean;
//   value: string;
//   onChange: (value: string) => void;
// }

// const ColorElement: React.FC<ColorElementProps> = ({
//   value,
//   onChange,
//   mini = false
// }) => {
//   // Разделяем значение цвета на цвет (#RRGGBB) и прозрачность (0-100)
//   const [color, setColor] = useState(
//     value.length === 9 ? value.slice(0, 7) : value || '#ffffff'
//   );
//   const [opacity, setOpacity] = useState(
//     value.length === 9
//       ? Math.round((parseInt(value.slice(7, 9), 16) / 255) * 100)
//       : 100
//   );
//   const [isPickerOpen, setIsPickerOpen] = useState(false);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const pickerRef = useRef<HTMLDivElement>(null);

//   // Синхронизация пропса value с внутренним состоянием
//   useEffect(() => {
//     if (value) {
//       setColor(value.length === 9 ? value.slice(0, 7) : value);
//       setOpacity(
//         value.length === 9
//           ? Math.round((parseInt(value.slice(7, 9), 16) / 255) * 100)
//           : 100
//       );
//     }
//   }, [value]);

//   // Обработка изменения цвета
//   const handleColorChange = (newColor: string) => {
//     setColor(newColor);
//     const opacityHex = Math.round((opacity / 100) * 255)
//       .toString(16)
//       .padStart(2, '0');
//     onChange(`${newColor}${opacityHex}`);
//   };

//   // Обработка изменения прозрачности
//   const handleOpacityChange = (newOpacity: number) => {
//     setOpacity(newOpacity);
//     const opacityHex = Math.round((newOpacity / 100) * 255)
//       .toString(16)
//       .padStart(2, '0');
//     onChange(`${color}${opacityHex}`);
//   };

//   // Закрытие пикера при клике вне
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         pickerRef.current &&
//         !pickerRef.current.contains(event.target as Node) &&
//         containerRef.current &&
//         !containerRef.current.contains(event.target as Node)
//       ) {
//         setIsPickerOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // Позиционирование поповера
//   const getPickerPosition = () => {
//     if (containerRef.current) {
//       const rect = containerRef.current.getBoundingClientRect();
//       return {
//         top: rect.bottom + window.scrollY,
//         left: rect.left + window.scrollX
//       };
//     }
//     return { top: 0, left: 0 };
//   };

//   const { top, left } = getPickerPosition();

//   return (
//     <div
//       className='color-picker'
//       ref={containerRef}
//       style={{
//         position: 'relative',
//         minWidth: mini ? '34px' : '150px',
//         width: mini ? '34px' : '150px',
//         height: '34px',
//         padding: 0
//       }}
//     >
//       <div
//         style={{
//           width: '100%',
//           height: '100%',
//           borderRadius: '4px',
//           border: `1px solid ${value}`,
//           backgroundColor: '#333',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           cursor: 'pointer'
//         }}
//         onClick={() => setIsPickerOpen(!isPickerOpen)}
//       >
//         <svg
//           width='20'
//           height='20'
//           viewBox='0 0 20 20'
//           fill='none'
//           xmlns='http://www.w3.org/2000/svg'
//         >
//           <path
//             d='M8.08922 2.68493L2.19672 8.57743C1.88427 8.88997 1.70874 9.31382 1.70874 9.75576C1.70874 10.1977 1.88427 10.6215 2.19672 10.9341L6.91005 15.6483C7.06484 15.8032 7.24865 15.9262 7.45098 16.01C7.65331 16.0939 7.87019 16.1371 8.08922 16.1371C8.30824 16.1371 8.52512 16.0939 8.72745 16.01C8.92978 15.9262 9.1136 15.8032 9.26838 15.6483L15.1601 9.75576L8.08922 2.68493ZM8.08922 2.68493L6.91088 1.50659'
//             stroke={value}
//             strokeWidth='1.5'
//             strokeLinecap='round'
//             strokeLinejoin='round'
//           />
//           <path
//             d='M16.6667 12.5C16.6667 12.5 19.1667 14.9942 19.1667 16.5725C19.1667 17.9517 18.0459 19.0725 16.6667 19.0725C15.2867 19.0725 14.1767 17.9517 14.1667 16.5725C14.1751 14.9933 16.6667 12.5 16.6667 12.5Z'
//             stroke={value}
//             strokeWidth='1.5'
//             strokeMiterlimit='1.5'
//             strokeLinecap='round'
//             strokeLinejoin='round'
//           />
//         </svg>
//       </div>
//       {isPickerOpen &&
//         createPortal(
//           <div
//             ref={pickerRef}
//             style={{
//               position: 'absolute',
//               top: `${top}px`,
//               left: `${left}px`,
//               backgroundColor: '#333',
//               border: '1px solid #4170FF',
//               borderRadius: '8px',
//               padding: '8px',
//               zIndex: 1000,
//               width: mini ? '120px' : '180px',
//               display: 'flex',
//               flexDirection: 'column',
//               gap: '8px',
//               boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
//             }}
//           >
//             <input
//               type='color'
//               value={color}
//               onChange={(e) => handleColorChange(e.target.value)}
//               style={{
//                 width: '100%',
//                 height: '40px',
//                 cursor: 'pointer',
//                 transform: 'scale(0.8)', // Уменьшаем размер пипетки
//                 transformOrigin: 'center'
//               }}
//             />
//             <div
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '4px'
//               }}
//             >
//               <span
//                 style={{
//                   color: '#fff',
//                   fontSize: '12px',
//                   fontFamily: 'Montserrat'
//                 }}
//               >
//                 Прозрачность: {opacity}%
//               </span>
//               <input
//                 type='range'
//                 min='0'
//                 max='100'
//                 value={opacity}
//                 onChange={(e) => handleOpacityChange(parseInt(e.target.value))}
//                 style={{
//                   width: '100%',
//                   height: '6px',
//                   padding: 0,
//                   margin: 0,
//                   cursor: 'pointer',
//                   background: `linear-gradient(to right, transparent 0%, ${color} ${opacity}%)`,
//                   borderRadius: '3px',
//                   appearance: 'none',
//                   outline: 'none'
//                 }}
//                 className='opacity-slider'
//               />
//               <style jsx>{`
//                 .opacity-slider::-webkit-slider-thumb {
//                   appearance: none;
//                   width: 12px;
//                   height: 12px;
//                   background: #fff;
//                   border: 1px solid #4170ff;
//                   border-radius: 50%;
//                   cursor: pointer;
//                 }
//                 .opacity-slider::-moz-range-thumb {
//                   width: 12px;
//                   height: 12px;
//                   background: #fff;
//                   border: 1px solid #4170ff;
//                   border-radius: 50%;
//                   cursor: pointer;
//                 }
//               `}</style>
//             </div>
//           </div>,
//           document.body
//         )}
//     </div>
//   );
// };

// export default ColorElement;
