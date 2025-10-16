import * as React from 'react';
import { PagesResultProps } from '@grapesjs/react';
import type { Page } from 'grapesjs'; // Импорт типа Page для типизации
import { cx } from './common';
import { CustomSelect, OptionType } from './Select';

interface ListSelectorProps {
  selectedItem: number;
  allItemsCount: number;
  onLeftClick: () => void;
  onRightClick: () => void;
  size?: 'sm' | 'md';
}

const SquareButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  size?: 'sm' | 'md';
}> = ({ children, onClick, size = 'md' }) => {
  return (
    <button
      type='button'
      className={cx(
        'flex items-center justify-center',
        size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'
      )}
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '4px',
        minWidth: '44px',
        width: 'auto',
        height: '44px',
        border: 'none'
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// ArrowRightIcon component
const ArrowRightIcon: React.FC<{ isActive?: boolean }> = ({
  isActive = true
}) => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M8.46967 4.21967C8.17678 4.51256 8.17678 4.98744 8.46967 5.28033L15.1893 12L8.46967 18.7197C8.17678 19.0126 8.17678 19.4874 8.46967 19.7803C8.76256 20.0732 9.23744 20.0732 9.53033 19.7803L16.7803 12.5303C17.0732 12.2374 17.0732 11.7626 16.7803 11.4697L9.53033 4.21967C9.23744 3.92678 8.76256 3.92678 8.46967 4.21967Z'
      fill={isActive ? 'white' : '#727170'}
    />
  </svg>
);

// ArrowLeftIcon component
const ArrowLeftIcon: React.FC<{ isActive?: boolean }> = ({
  isActive = true
}) => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M15.5303 4.21967C15.8232 4.51256 15.8232 4.98744 15.5303 5.28033L8.81066 12L15.5303 18.7197C15.8232 19.0126 15.8232 19.4874 15.5303 19.7803C15.2374 20.0732 14.7626 20.0732 14.4697 19.7803L7.21967 12.5303C6.92678 12.2374 6.92678 11.7626 7.21967 11.4697L14.4697 4.21967C14.7626 3.92678 15.2374 3.92678 15.5303 4.21967Z'
      fill={isActive ? 'white' : '#727170'}
    />
  </svg>
);

const ListSelector: React.FC<ListSelectorProps> = ({
  selectedItem,
  allItemsCount,
  onLeftClick,
  onRightClick,
  size = 'md'
}) => {
  const isLeftNotActive = React.useMemo(
    () => selectedItem === 1,
    [selectedItem]
  );
  const isRightNotActive = React.useMemo(
    () => selectedItem === allItemsCount,
    [selectedItem, allItemsCount]
  );

  return (
    <div className='flex gap-[4px]'>
      <SquareButton
        size={'md'}
        onClick={isLeftNotActive ? undefined : onLeftClick}
      >
        <ArrowLeftIcon isActive={!isLeftNotActive} />
      </SquareButton>
      <SquareButton size={'md'}>
        {`${selectedItem} / ${allItemsCount}`}
      </SquareButton>
      <SquareButton
        size={'md'}
        onClick={isRightNotActive ? undefined : onRightClick}
      >
        <ArrowRightIcon isActive={!isRightNotActive} />
      </SquareButton>
    </div>
  );
};

export default function CustomPageManager({
  pages,
  selected,
  add,
  select
}: PagesResultProps) {
  const addNewPage = () => {
    const nextIndex = pages.length + 1;
    add({
      name: `New page ${nextIndex}`,
      component: `<h1>Page content ${nextIndex}</h1>`
    });
  };

  const duplicatePage = (page: Page) => {
    if (!page) return;
    const mainComponent = page.getMainComponent();
    const content = mainComponent.toHTML(); // Копируем HTML содержимого страницы
    add({
      name: `${page.getName() || 'Untitled'} copy`,
      component: content
    });
  };

  const selectedIndex =
    selected && pages.includes(selected) ? pages.indexOf(selected) + 1 : 0;

  const handlePrevious = () => {
    if (selectedIndex > 1) {
      select(pages[selectedIndex - 2]);
    }
  };

  const handleNext = () => {
    if (selectedIndex < pages.length) {
      select(pages[selectedIndex]);
    }
  };

  const options: OptionType[] = pages.map((page, index) => ({
    value: page.getId(),
    label: page.getName() || `Untitled page ${index + 1}`,
    onDoubleClick: () => duplicatePage(page) // Добавляем обработчик двойного клика для дублирования
  }));

  const activeOption = selected
    ? options.find((option) => option.value === selected.getId())
    : undefined;

  return (
    <div className='gjs-custom-page-manager'>
      <div className='flex items-center justify-between gap-[6px]'>
        <CustomSelect
          maxWidth='200px'
          options={options}
          activeOption={activeOption}
          onChange={(option) => {
            const page = pages.find((p) => p.getId() === option.value);
            if (page) select(page);
          }}
          placeholder='Select a page...'
          disabled={pages.length === 0}
          color='secondary'
          className='w-[200px]'
          truncateLength={5}
          extendable={{
            label: 'Add New Page',
            onClick: () => {
              addNewPage();
            }
          }}
        />
        <div className='flex items-center gap-[4px]'>
          <ListSelector
            selectedItem={selectedIndex}
            allItemsCount={pages.length}
            onLeftClick={handlePrevious}
            onRightClick={handleNext}
            size='sm'
          />
        </div>
      </div>
    </div>
  );
}

// import * as React from 'react';
// import { PagesResultProps } from '@grapesjs/react';
// import { cx } from './common';
// import { CustomSelect, OptionType } from './Select';

// interface ListSelectorProps {
//   selectedItem: number;
//   allItemsCount: number;
//   onLeftClick: () => void;
//   onRightClick: () => void;
//   size?: 'sm' | 'md';
// }

// const SquareButton: React.FC<{
//   children: React.ReactNode;
//   onClick?: () => void;
//   size?: 'sm' | 'md';
// }> = ({ children, onClick, size = 'md' }) => {
//   return (
//     <button
//       type='button'
//       className={cx(
//         'flex items-center justify-center',
//         size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'
//       )}
//       style={{
//         background: 'rgba(255, 255, 255, 0.1)',
//         borderRadius: '4px',
//         minWidth: '44px',
//         width: 'auto',
//         height: '44px',
//         border: 'none'
//       }}
//       onClick={onClick}
//     >
//       {children}
//     </button>
//   );
// };

// // ArrowRightIcon component
// const ArrowRightIcon: React.FC<{ isActive?: boolean }> = ({
//   isActive = true
// }) => (
//   <svg
//     width='24'
//     height='24'
//     viewBox='0 0 24 24'
//     fill='none'
//     xmlns='http://www.w3.org/2000/svg'
//   >
//     <path
//       d='M8.46967 4.21967C8.17678 4.51256 8.17678 4.98744 8.46967 5.28033L15.1893 12L8.46967 18.7197C8.17678 19.0126 8.17678 19.4874 8.46967 19.7803C8.76256 20.0732 9.23744 20.0732 9.53033 19.7803L16.7803 12.5303C17.0732 12.2374 17.0732 11.7626 16.7803 11.4697L9.53033 4.21967C9.23744 3.92678 8.76256 3.92678 8.46967 4.21967Z'
//       fill={isActive ? 'white' : '#727170'}
//     />
//   </svg>
// );

// // ArrowLeftIcon component
// const ArrowLeftIcon: React.FC<{ isActive?: boolean }> = ({
//   isActive = true
// }) => (
//   <svg
//     width='24'
//     height='24'
//     viewBox='0 0 24 24'
//     fill='none'
//     xmlns='http://www.w3.org/2000/svg'
//   >
//     <path
//       d='M15.5303 4.21967C15.8232 4.51256 15.8232 4.98744 15.5303 5.28033L8.81066 12L15.5303 18.7197C15.8232 19.0126 15.8232 19.4874 15.5303 19.7803C15.2374 20.0732 14.7626 20.0732 14.4697 19.7803L7.21967 12.5303C6.92678 12.2374 6.92678 11.7626 7.21967 11.4697L14.4697 4.21967C14.7626 3.92678 15.2374 3.92678 15.5303 4.21967Z'
//       fill={isActive ? 'white' : '#727170'}
//     />
//   </svg>
// );

// const ListSelector: React.FC<ListSelectorProps> = ({
//   selectedItem,
//   allItemsCount,
//   onLeftClick,
//   onRightClick,
//   size = 'md'
// }) => {
//   const isLeftNotActive = React.useMemo(
//     () => selectedItem === 1,
//     [selectedItem]
//   );
//   const isRightNotActive = React.useMemo(
//     () => selectedItem === allItemsCount,
//     [selectedItem, allItemsCount]
//   );

//   return (
//     <div className='flex gap-[4px]'>
//       <SquareButton
//         size={'md'}
//         onClick={isLeftNotActive ? undefined : onLeftClick}
//       >
//         <ArrowLeftIcon isActive={!isLeftNotActive} />
//       </SquareButton>
//       <SquareButton size={'md'}>
//         {`${selectedItem} / ${allItemsCount}`}
//       </SquareButton>
//       <SquareButton
//         size={'md'}
//         onClick={isRightNotActive ? undefined : onRightClick}
//       >
//         <ArrowRightIcon isActive={!isRightNotActive} />
//       </SquareButton>
//     </div>
//   );
// };

// export default function CustomPageManager({
//   pages,
//   selected,
//   add,
//   select
// }: PagesResultProps) {
//   const addNewPage = () => {
//     const nextIndex = pages.length + 1;
//     add({
//       name: `New page ${nextIndex}`,
//       component: `<h1>Page content ${nextIndex}</h1>`
//     });
//   };

//   const selectedIndex =
//     selected && pages.includes(selected) ? pages.indexOf(selected) + 1 : 0;

//   const handlePrevious = () => {
//     if (selectedIndex > 1) {
//       select(pages[selectedIndex - 2]);
//     }
//   };

//   const handleNext = () => {
//     if (selectedIndex < pages.length) {
//       select(pages[selectedIndex]);
//     }
//   };

//   const options: OptionType[] = pages.map((page, index) => ({
//     value: page.getId(),
//     label: page.getName() || `Untitled page ${index + 1}`
//   }));

//   const activeOption = selected
//     ? options.find((option) => option.value === selected.getId())
//     : undefined;

//   return (
//     <div className='gjs-custom-page-manager'>
//       <div className='flex items-center justify-between gap-[6px]'>
//         <CustomSelect
//           maxWidth='200px'
//           options={options}
//           activeOption={activeOption}
//           onChange={(option) => {
//             const page = pages.find((p) => p.getId() === option.value);
//             if (page) select(page);
//           }}
//           placeholder='Select a page...'
//           disabled={pages.length === 0}
//           color='secondary'
//           className='w-[200px]'
//           truncateLength={5}
//           extendable={{
//             label: 'Add New Page',
//             onClick: () => {
//               addNewPage();
//             }
//           }}
//         />
//         <div className='flex items-center gap-[4px]'>
//           <ListSelector
//             selectedItem={selectedIndex}
//             allItemsCount={pages.length}
//             onLeftClick={handlePrevious}
//             onRightClick={handleNext}
//             size='sm'
//           />
//         </div>
//       </div>
//     </div>
//   );
// }
