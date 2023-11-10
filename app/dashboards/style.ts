export const style = {
  'wrapper': {
    'display': 'flex',
    'width': '100vw',
  },
  'wrapperHead': {
    'display': 'flex',
    'justifyContent': 'space-between',
    'alignItems': 'center',
    'padding': '42px 40px 43px 40px',
  },
  'title': {
    'fontFamily': 'Montserrat',
    'fontSize': '32px',
    'fontWeight': '500',
    'color': '#FFF',
  },
  'contentWrapper': {
    'width': '100vw',
    'display': 'flex',
    'flexDirection': 'column',
  },
  'buttonsWrapper': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '14px',
  },
  'filterButton': {
    'width': '80px',
    'height': '44px',
    'borderRadius': '4px',
    'backgroundColor': '#4170FF',
    '&.MuiButton-root': {
      '&:hover': {
        'backgroundColor': '#547FFF',
      },
      '&:active': {
        'backgroundColor': '#6188FF'
      }
    }
  },
  'iconWrapper': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '8px',
  },
  'plusButton': {
    'width': '44px',
    'height': '44px',
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'backgroundColor': '#3D3AB8',
    'borderRadius': '4px',
    '&:hover': {
      'backgroundColor': '#4441CC',
    },
    '&:active': {
      'backgroundColor': '#504DE3'
    }
  },
  'wrapperTable': {
    'padding': '0px 40px 24px 40px',
  },
  'table': {
    'borderCollapse': 'separate',
    'borderSpacing': '0 4px',
  },
  'tableHeader': {
    'borderRadius': '6px 6px 0px 0px',
    'height': '44px',
  },
  'tableCell': {
    'borderColor': 'transparent',
  },
  'tableCellLeft': {
    'borderRadius': '6px 0 0 0',
    'borderColor': 'transparent',
    'paddingLeft': '37px',
  },
  'tableCellRight': {
    'borderRadius': '0 6px 0 0',
    'borderColor': 'transparent',
  },
  'tableRow': {
    'backgroundColor': 'rgba(16, 22, 28, 0.5)',
    'borderRadius': '6px',
    '&:last-child': {
      'td': {
        'borderBottom': 'none',
      },
    },
  },
  'text': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': 500,
    'color': '#FFF'
  },
  'name': {
    'fontFamily': 'Montserrat',
    'fontSize': '16px',
    'fontWeight': '500',
    'color': '#4170FF',
    'paddingLeft': '23px',
    'textDecoration': 'none',
  },
  'descriptionButton': {
    'width': '24px',
    'height': '24px',
    'borderRadius': '4px',
    'backgroundColor': '#4170FF',
    '&:hover': {
      'backgroundColor': '#547FFF',
    },
    '&:active': {
      'backgroundColor': '#4170FF'
    },
    'padding': 0,
  },
  'number': {
    'width': '24px',
    'height': '22px',
    'borderRadius': '3px',
    'border': '2px solid #3D3AB8',
    'textAlign': 'center',
    'paddingTop': '2px'
  },
  'grid': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
    'gap': '5px'
  },
  'questionButton': {
    'width': '24px',
    'height': '24px',
    'padding': '0',
  },
  'paginationWrapper': {
    'display': 'flex',
    'justifyContent': 'center',
    'alignItems': 'center',
  },
  'pagination': {
    '& .MuiPagination-text': {
      'fontFamily': 'Montserrat',
      'fontSize': '16px',
      'fontWeight': '500',
      'color': '#FFF'
    },
    'borderColor': '#FFF'
  }
}
