export const style = {
  'header': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'padding': '40.52px 5px 47.16px 30px',
    'width': '271px',
  },
  'wrapperTitle': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '15px',
  },
  'closedWrapperTitle': {
    'display': 'flex',
    'flexDirection': 'column',
    'justifyContent': 'center',
    'alignItems': 'start',
    'gap': '8px',
  },
  'dsl': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeght': '500',
    'color': '#FFF',
  },
  'panelWrapper': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'width': '67px',
    'height': '19.122px',
    'backgroundColor': '#4170FF',
  },
  'panel': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '400',
  },
  'button': {
    'width': '30px',
    'height': '30px',
    'padding': '0px',
  },
  'linksWrapper': {
    'display': 'flex',
    'flexDirection': 'column',
    // 'gap': '5px'
  },
  'closedLink': {
    'display': 'flex',
    'justifyContent': 'const',
    'alignItems': 'center',
    'height': '34px',
    'gap': '13px',
    'paddingLeft': '40px',
  },
  'link': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'height': '34px',
    'paddingLeft': '40px',
  },
  'link2': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'height': '34px',
    'paddingLeft': '70px',
  },
  'link3': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'height': '34px',
    'paddingLeft': '98px',
  },
  'linkActive': {
    'position': 'relative',
    'background': 'rgba(42, 43, 107, 0.3)',
    'backdropFilter': 'blur(2px)',
    '&::before': {
      'content': '""',
      'position': 'absolute',
      'top': 0,
      'left': 0,
      'width': '8px',
      'height': '100%',
      'background': 'rgba(42, 43, 107, 0.6)',
    }
  },
  'titleWrapper': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '10px',
  },
  'title': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '400',
    'color': '#FFF',
  }
}