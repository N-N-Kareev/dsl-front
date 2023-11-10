import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const WrapperBox = styled(Box)(({}) => ({
  display: 'flex',
  width: '100vw',
}));

const ContentWrapper = styled(Box)(({}) => ({
  width: '100vw',
  display: 'flex',
  flexDirection: 'column',
}));

const TableWrapperBox = styled(Box)(({}) => ({
  padding: '0 40px 24px 40px',
}));

export { WrapperBox, ContentWrapper, TableWrapperBox };
