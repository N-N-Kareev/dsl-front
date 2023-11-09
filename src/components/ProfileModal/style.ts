export const style = {
  'modal': {
    'width': '150px',
    'position': 'fixed',
    'top': '6.5vh',
    'left': '90vw',
  },
  'wrapper': {
    'display': 'flex',
    'flexDirection': 'column',
    'padding': '12px 6px',
    'backgroundColor': 'rgba(16, 22, 28)',
    'border': '1px solid rgba(255, 255, 255, 0.15)',
    'borderRadius': '10px',
  },
  'item': {
    'display': 'flex',
    'alignItens': 'center',
    'height': '17px',
    'padding': '11px 0px 12px 24px',
    'fontFamily': 'Montserrat',
    'fontSize': '14px',
    'fontWeight': '500',
    'color': '#FFF',
    '&:hover': {
      'background': '#2A2B6B',
      'backdropFilter': 'blur(2px)',
      '&::before': {
        'content': '""',
        'position': 'absolute',
        'top': 0,
        'left': 0,
        'width': '8px',
        'height': '100%',
        'background': '#3D3AB8',
      }
    },
    '&:active': {
      'background': '#2A2B6B',
      'backdropFilter': 'blur(2px)',
      '&::before': {
        'content': '""',
        'position': 'absolute',
        'top': 0,
        'left': 0,
        'width': '8px',
        'height': '100%',
        'background': '#3D3AB8',
      }
    },
  },
  'activeItem': {
    'display': 'flex',
    'alignItens': 'center',
    'height': '17px',
    'padding': '11px 0px 12px 24px',
    'fontFamily': 'Montserrat',
    'fontSize': '14px',
    'fontWeight': '500',
    'color': '#FFF',
    'background': '#2A2B6B',
    'backdropFilter': 'blur(2px)',
    '&::before': {
      'content': '""',
      'position': 'absolute',
      'top': 0,
      'left': 0,
      'width': '8px',
      'height': '100%',
      'background': '#3D3AB8',
    }
  }
}