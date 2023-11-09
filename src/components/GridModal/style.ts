export const style = {
  'modal': {
    'position': 'absolute' as 'absolute',
    'top': '50%',
    'left': '50%',
    'transform': 'translate(-50%, -50%)',
    'width': '480px',
    'height': '501px',
    'display': 'flex',
    'flexDirection': 'column',
    'justifyContent': 'center',
    'alignItems': 'center',
    'padding': '24px',
    'border': '1px solid rgba(255, 255, 255, 0.15)',
    'background': 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
    'borderRadius': '12px',
  },
  'headerModal': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'width': '100%'
  },
  'title': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '600',
    'color': '#FFF'
  },
  'iconButton': {
    'width': '24px',
    'height': '24px',
    'backgroundColor': '#3D3AB8',
    'borderRadius': '3px',
    'padding': '0',
    '&:hover': {
      'backgroundColor': '#4441CC'
    },
    '&:active': {
      'backgroundColor': '#504DE3'
    }
  },
  'wrapperData': {
    'display': 'flex',
    'justifyContent': 'flex-start',
    'alignItems': 'center',
    'gap': '24px',
    'width': '100%',
    'marginTop': '26px'
  },
  'containerData': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '10px'
  },
  'number': {
    'width': '24px',
    'height': '22px',
    'borderRadius': '3px',
    'border': '2px solid #3D3AB8',
    'textAlign': 'center',
    'paddingTop': '2px',
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '600',
    'color': '#FFF',
  },
  'grid': {
    'width': '100%',
    'height': '339px',
    'backgroundColor': '#10161C',
    'borderRadius': '12px',
    'margin': '14px 0'
  },
  'buttonsWrapper': {
    'display': 'flex',
    'justifyContent': 'end',
    'alignItems': 'center',
    'width': '100%',
    'gap': '4px',
  },
  'backButton': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'width': '140px',
    'height': '44px',
    'borderRadius': '6px',
    'textTransform': 'capitalize',
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '600',
    'color': '#FFF',
    'backgroundColor': '#727170',
    '&.MuiButton-root': {
      '&:hover': {
        'backgroundColor': '#898887',
      },
      '&:active': {
        'backgroundColor': '#959595',
      }
    }
  },
  'saveButton': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'width': '140px',
    'height': '44px',
    'borderRadius': '6px',
    'textTransform': 'capitalize',
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '600',
    'color': '#FFF',
    'backgroundColor': '#3D3AB8',
    '&.MuiButton-root': {
      '&:hover': {
        'backgroundColor': '#4441CC',
      },
      '&:active': {
        'backgroundColor': '#504DE3',
      }
    }
  },
}