import * as React from 'react';
import {
  BlocksProvider,
  LayersProvider,
  PagesProvider,
  SelectorsProvider,
  StylesProvider,
  TraitsProvider
} from '@grapesjs/react';
import {
  mdiBrush,
  mdiLayers,
  mdiViewGridPlus,
  mdiTextBoxMultiple,
  mdiCog
} from '@mdi/js';
import Icon from '@mdi/react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import CustomBlockManager from './CustomBlockManager';
import { MAIN_BORDER_COLOR, cx } from './common';
import CustomSelectorManager from './CustomSelectorManager';
import CustomStyleManager from './CustomStyleManager';
import CustomTraitManager from './CustomTraitManager';
import { Editor } from 'grapesjs';

const defaultTabProps = {
  className: '!min-w-0'
};

interface RightSidebarProps {
  className?: string;
  activeTab: number;
  onTabChange: (tabIndex: number) => void;
}

export default function RightSidebar({
  className,
  activeTab,
  onTabChange
}: RightSidebarProps) {
  return (
    <div className={cx('gjs-right-sidebar flex flex-col', className)}>
      <Tabs
        value={activeTab}
        onChange={(_, v) => onTabChange(v)}
        variant='fullWidth'
      >
        <Tab
          {...defaultTabProps}
          label={
            <Icon
              size={1}
              path={mdiBrush}
            />
          }
        />
        <Tab
          {...defaultTabProps}
          label={
            <Icon
              size={1}
              path={mdiViewGridPlus}
            />
          }
        />
      </Tabs>
      <div
        className={cx('overflow-y-auto flex-grow border-t', MAIN_BORDER_COLOR)}
      >
        {activeTab === 0 && (
          <>
            <SelectorsProvider>
              {(props) => <CustomSelectorManager {...props} />}
            </SelectorsProvider>
            <TraitsProvider>
              {(props) => <CustomTraitManager {...props} />}
            </TraitsProvider>
            <StylesProvider>
              {(props) => <CustomStyleManager {...props} />}
            </StylesProvider>
          </>
        )}
        {activeTab === 1 && (
          <BlocksProvider>
            {(props) => <CustomBlockManager {...props} />}
          </BlocksProvider>
        )}
      </div>
    </div>
  );
}
