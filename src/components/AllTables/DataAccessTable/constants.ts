import { DataBody } from './interfaces';

export const dataBody: DataBody[] = [
  {
    object: 'Department1',
    child: [
      {
        object: 'Dashboards1',
        child: [
          {
            object: 'Widget1',
            child: null
          }
        ]
      }
    ]
  },

  {
    object: 'Widget1',
    child: [
      {
        object: 'Department1',
        child: [
          {
            object: 'Dashboards1',
            child: [
              {
                object: 'Widget1',
                child: null
              }
            ]
          }
        ]
      }
    ]
  }
];
