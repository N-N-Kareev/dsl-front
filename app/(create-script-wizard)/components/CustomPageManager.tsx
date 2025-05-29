import * as React from 'react';
import { PagesResultProps } from '@grapesjs/react';
import { BTN_CLS, cx } from './common'; // Убрали MAIN_BORDER_COLOR
import Icon from '@mdi/react';
import { mdiDelete } from '@mdi/js';
import classNames from 'classnames';
import { Select, OptionType } from './Select';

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
        border: 'none' // Убираем границу
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const ArrowRightIcon: React.FC = () => (
  <svg
    width='16'
    height='16'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
  >
    <path d='M5 12h14M12 5l7 7-7 7' />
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
        <div
          className={classNames(
            {
              'opacity-30': isLeftNotActive,
              'opacity-100 cursor-pointer': !isLeftNotActive
            },
            'rotate-180'
          )}
        >
          <ArrowRightIcon />
        </div>
      </SquareButton>
      <SquareButton size={'md'}>
        {`${selectedItem} / ${allItemsCount}`}
      </SquareButton>
      <SquareButton
        size={'md'}
        onClick={isRightNotActive ? undefined : onRightClick}
      >
        <div
          className={classNames({
            'opacity-30': isRightNotActive,
            'opacity-100 cursor-pointer': !isRightNotActive
          })}
        >
          <ArrowRightIcon />
        </div>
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
    label: page.getName() || `Untitled page ${index + 1}`
  }));

  const activeOption = selected
    ? options.find((option) => option.value === selected.getId())
    : undefined;

  return (
    <div className='gjs-custom-page-manager'>
      <div className='p-4'>
        <div className='flex items-center justify-between gap-[4px]'>
          <Select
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
            truncateLength={9}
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
            <button
              type='button'
              className={cx(BTN_CLS, 'w-10 h-10')}
              onClick={addNewPage}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                width: '44px',
                height: '44px',
                border: 'none' // Убираем границу
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
