import * as React from 'react';
import { LayersProvider } from '@grapesjs/react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useState } from 'react';
import { MAIN_BG_COLOR, MAIN_TXT_COLOR, MAIN_BORDER_COLOR, cx } from './common';
import CustomLayerManager from './CustomLayerManager';
import TreeIcon from '../icons/Tree.icon';
import { DatabaseIcon } from '@/public/icons/Databases.icon';
import MapIcon from '../icons/Map.icon';
import { JavascriptIcon } from '@/public/icons/Javascript.icon';
import { SettingIcon } from '@/public/icons/Setting.icon';

const defaultTabProps = {
  className: '!min-w-0'
};

export default function LeftSidebar({
  className
}: React.HTMLAttributes<HTMLDivElement>) {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <div
      className={cx(
        'gjs-right-sidebar flex flex-col',
        MAIN_BG_COLOR,
        MAIN_TXT_COLOR,
        'p-2.5 rounded border',
        MAIN_BORDER_COLOR,
        className
      )}
      style={{ background: 'rgba(22, 27, 36, 1)', width: 'auto' }}
    >
      <Tabs
        style={{ gap: '8px' }}
        value={selectedTab}
        onChange={(_, v) => setSelectedTab(v)}
        variant='fullWidth'
        className={cx(MAIN_TXT_COLOR)}
        sx={{
          '& .MuiTabs-indicator': {
            display: 'none' // Это скроет индикатор (нижнюю полоску)
          },
          '& .MuiTab-root': {
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '6px',
            width: '56px',
            height: '56px',
            margin: '0 4px'
          },
          '& .MuiTab-root.Mui-selected': {
            background: 'rgba(42, 43, 107, 1)',
            border: '1px solid rgba(65, 112, 255, 1)'
          }
        }}
      >
        <Tab
          {...defaultTabProps}
          label={<TreeIcon />}
        />
        <Tab
          {...defaultTabProps}
          label={<MapIcon />}
        />
        <Tab
          {...defaultTabProps}
          label={<DatabaseIcon />}
        />
        <Tab
          {...defaultTabProps}
          label={<JavascriptIcon />}
        />
        <Tab
          {...defaultTabProps}
          label={<SettingIcon />}
        />
      </Tabs>
      <div
        className={cx('overflow-y-auto flex-grow rounded', MAIN_BORDER_COLOR)}
      >
        {selectedTab === 0 && (
          <LayersProvider>
            {(props) => <CustomLayerManager {...props} />}
          </LayersProvider>
        )}
      </div>
    </div>
  );
}
