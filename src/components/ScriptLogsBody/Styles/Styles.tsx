export const BodyWrapper = {
  display: 'flexbox',
  height: '700px',
  marginTop: '4px',
  border: '1px',
  borderRadius: '6px',
};

export const WrapperOfButtons = {
  display: 'flex',
  paddingTop: '14px',
  paddingBottom: '4px',
  background: 'rgba(16, 22, 28, 0.50)',
  gap: '4px',
  borderRadius: '6px 6px 0px 0px',
};

export const DataWrapper = {
  width: 'auto',
  height: '100%',
  padding: '14px',
  marginTop: '2px',
  background: 'rgba(16, 22, 28, 0.50)',
  borderRadius: '0px 0px 6px 6px',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
};

export const DisableStyleButton = {
  borderRadius: '6px 6px 0px 0px',
  maxWidth: '200px',
  maxHeight: '34px',
  minWidth: '200px',
  minHeight: '34px',
  background: '#10161C',
};

export const ActiveStyleButton = {
  ...DisableStyleButton,
  background: '#4170FF',
};

export const StyleTextButton = {
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  textTransform: 'none',
};
