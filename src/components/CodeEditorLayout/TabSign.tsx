import { CloudIcon } from '@/public/icons/Cloud.icon';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Button, Stack } from '@mui/material';

const TabSign = ({
  IconName,
  TabName,
  useInTile,
  width,
}: {
  IconName?: string;
  TabName: string;
  useInTile?: boolean;
  width?: string;
}) => {
  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        width: width ? width : '150px',
        borderRadius: '6px 6px 0 0',
        gap: '4px',
        backgroundColor: useInTile ? '#10161C80' : 'rgba(16, 22, 28, 1)',
      }}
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
    </Stack>
  );
};

export default TabSign;
