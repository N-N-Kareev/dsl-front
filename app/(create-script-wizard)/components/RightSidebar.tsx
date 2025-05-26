import {
  BlocksProvider,
  SelectorsProvider,
  StylesProvider,
  TraitsProvider
} from '@grapesjs/react';
import { mdiBrush, mdiViewGridPlus } from '@mdi/js';
import Icon from '@mdi/react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import CustomBlockManager from './CustomBlockManager';
import { MAIN_BG_COLOR, MAIN_TXT_COLOR, MAIN_BORDER_COLOR, cx } from './common';
import CustomSelectorManager from './CustomSelectorManager';
import CustomStyleManager from './CustomStyleManager';
import CustomTraitManager from './CustomTraitManager';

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
    <div
      className={cx(
        'gjs-right-sidebar flex flex-col',
        !!activeTab ? ' w-[200px]' : 'w-[300px]',
        MAIN_BG_COLOR,
        MAIN_TXT_COLOR,
        'rounded border',
        MAIN_BORDER_COLOR
      )}
      style={{
        overflowY: 'scroll',
        height: '100vh',
        paddingBottom: '90px'
      }}
    >
      <Tabs
        value={activeTab}
        onChange={(_, v) => onTabChange(v)}
        variant='fullWidth'
        className={cx(MAIN_TXT_COLOR)}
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
      <div className={cx('overflow-y-auto flex-grow rounded')}>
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
