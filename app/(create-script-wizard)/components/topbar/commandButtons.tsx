import { DocumentIcon } from '../icons/Document';
import { ErrorIcon } from '../icons/Error';
import { FrameIcon } from '../icons/Frame';
import { FullscreenIcon } from '../icons/Fullscreen';
import { JsCodeIcon } from '../icons/JsCode';
import { PreviewIcon } from '../icons/Preview';
import { RedoIcon } from '../icons/Redo';
import { UndoIcon } from '../icons/Undo';

export interface CommandButtonConfig {
  id: string;
  iconPath?: string;
  iconComponent?: React.ReactNode;
  options?: Record<string, any>;
  disabled?: (undoManager: any) => boolean;
  customHandler?: boolean;
}

export const COMMAND_BUTTONS: CommandButtonConfig[] = [
  {
    id: 'core:undo',
    iconComponent: <UndoIcon />,
    disabled: (undoManager) => !undoManager?.hasUndo?.()
  },
  {
    id: 'core:redo',
    iconComponent: <RedoIcon />,
    disabled: (undoManager) => !undoManager?.hasRedo?.()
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
    customHandler: true
  },
  {
    id: 'core:preview',
    iconComponent: <PreviewIcon />,
    customHandler: true
  }
];

export const ZOOM_SPLIT_INDEX =
  COMMAND_BUTTONS.findIndex((btn) => btn.id === 'core:open-js-code') + 1;

export const CUSTOM_COMMAND_HANDLERS = {
  'core:fullscreen': 'toggleFullscreen',
  'core:preview': 'togglePreview'
} as const;
