import { CloudIcon } from '@/public/icons/Cloud.icon';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Box, Button } from '@mui/material';
import { Stack } from '@mui/system';

const TabButton = ({
  IconName,
  TabName,
  selected,
  setEditorMode,
  fileMode,
  useInTile,
}: {
  IconName?: string;
  TabName: string;
  selected: boolean;
  setEditorMode?: React.Dispatch<React.SetStateAction<string>>;
  fileMode?: boolean;
  useInTile?: boolean;
}) => {
  if (fileMode) {
    return (
      <Button
        sx={{
          //   backgroundColor: selected ? '#547FFF' : 'rgba(16, 22, 28, 1)',
          backgroundColor: useInTile
            ? selected
              ? '#4170FF'
              : '#10161C80'
            : selected
              ? '#547FFF'
              : 'rgba(16, 22, 28, 1)',
          width: '150px',
          borderRadius: '6px 6px 0 0',
          gap: '4px',
        }}
        // onClick={() => null}
      >
        {IconName === 'html' && <HtmlIcon />}
        {IconName === 'javascript' && <JavascriptIcon />}
        {IconName === 'css' && <CssIcon />}
        {IconName === 'cloud' && <CloudIcon />}
        {IconName === 'houses' && <HousesIcon />}
        {IconName === 'file' && <DocumentRegularIcon />}

        <TypographyMontserrat500
          fontSize={'14px'}
          textTransform={'none'}
          sx={{ color: TabName === 'No errors' ? '#4170FF' : '#FFF' }}
        >
          {TabName}
        </TypographyMontserrat500>
      </Button>
    );
  } else if (setEditorMode !== undefined) {
    return (
      <Button
        sx={{
          backgroundColor: selected ? '#6188FF' : 'rgba(16, 22, 28, 0.50)',
          width: '150px',
          borderRadius: '6px 6px 0 0',
          gap: '4px',
        }}
        onClick={() => setEditorMode(TabName)}
      >
        {IconName === 'html' && <HtmlIcon />}
        {IconName === 'javascript' && <JavascriptIcon />}
        {IconName === 'css' && <CssIcon />}
        {IconName === 'cloud' && <CloudIcon />}
        {IconName === 'houses' && <HousesIcon />}
        {IconName === 'file' && <DocumentRegularIcon />}

        <TypographyMontserrat500
          fontSize={'14px'}
          textTransform={'none'}
          sx={{ color: TabName === 'No errors' ? '#4170FF' : '#FFF' }}
        >
          {TabName}
        </TypographyMontserrat500>
      </Button>
    );
  } else {
    return (
      <Stack
        sx={{ color: 'white', alignItems: 'center', margin: '0 10px' }}
        flexDirection={'row'}
      >
        {'Incorrect <TabButton /> props!'}
      </Stack>
    );
  }
};

export default TabButton;
