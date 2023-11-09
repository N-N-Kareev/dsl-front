export const style = {
  'signIn': {
    'display': 'flex',
    'alignItems': 'center',
    'flexDirection': 'column',
    'width': '550px',
    'height': '502px',
    'borderRadius': '12px',
    'backgroundColor': 'rgba(16, 22, 28, 0.50)',
    'padding': '40px 75px',
  },
  'h1': {
    'fontFamily': 'Montserrat',
    'fontSize': '32px',
    'fontWeight': '500',
    'color': '#FFF'
  },
  'inputsWrapper': {
    'display': 'flex',
    'flexDirection': 'column',
    'justifyContent': 'center',
    'gap': '33px',
    'marginTop': '56px',
    'marginBottom': '14px'
  },
  'inputContainer': {
    'display': 'flex',
    'width': '400px',
    'height': '57px',
    'flexDirection': 'column',
    'justifyContent': 'center',
    'alignItems': 'flex-start',
    'gap': '6px',
  },
  'lable': {
    'fontFamily': 'Montserrat',
    'fontSize': '14px',
    'fontWeight': '500',
    'color': '#FFF'
  },
  'input': {
    'disableUnderline': true,
    sx: {
      'width': '400px',
      'height': '34px',
      'flexShrink': 0,
      'borderRadius': '6px',
      'radius': 'none',
      'background': 'rgba(255, 255, 255, 0.15)',
      'fontFamily': 'Montserrat',
      'fontSize': '13px',
      'fontWeight': '500',
      'color': '#FFF',
      '& .MuiInputBase-input::placeholder': {
        'fontFamily': 'Montserrat',
        'fontSize': '13px',
        'fontWeight': '500',
        'color': '#FFF'
      },
    }
  },
  'wrapperForgotPassword': {
    'display': 'flex',
    'width': '400px',
    'justifyContent': 'end'
  },
  'linkForgotPassword': {
    'fontFamily': 'Montserrat',
    'fontSize': '14px',
    'fontWeight': '500',
    'color': '#FFF',
    'textDecoration': 'none',
  },
  'button': {
    'width': '400px',
    'height': '44px',
    'marginTop': '56px',
    'borderRadius': '6px',
    'backgroundColor': '#4170FF',
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '500',
    'color': '#FFF',
  }
}