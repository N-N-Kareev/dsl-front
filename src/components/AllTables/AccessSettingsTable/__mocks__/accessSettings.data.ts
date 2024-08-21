import { DataTable } from '../interfaces';

export const titles = ['Read', 'Write', 'Create', 'Full'];

export const dataTable: DataTable[] = [
  {
    object: 'Department1',
    isRead: false,
    isWrite: false,
    isCreate: false,
    isFull: true,
    children: [
      {
        object: 'Dashboard',
        isRead: false,
        isWrite: false,
        isCreate: false,
        isFull: false,
        isHighlighted: true,
        children: [
          {
            object: 'Widget',
            isRead: true,
            isWrite: true,
            isCreate: true,
            isFull: true,
            children: [
              {
                object: 'Components',
                isRead: true,
                isWrite: true,
                isCreate: true,
                isFull: true,
                children: [
                  {
                    object: 'Component 1',
                    isRead: true,
                    isWrite: true,
                    isCreate: true,
                    isFull: true,
                    children: null
                  },
                  {
                    object: 'Component 2',
                    isRead: true,
                    isWrite: true,
                    isCreate: true,
                    isFull: true,
                    children: null
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        object: 'Tables',
        isRead: false,
        isWrite: false,
        isCreate: false,
        isFull: false,
        isHighlighted: true,
        children: [
          {
            object: 'Table Type',
            isRead: true,
            isWrite: true,
            isCreate: true,
            isFull: true,
            children: [
              {
                object: 'Table 1',
                isRead: true,
                isWrite: true,
                isCreate: true,
                isFull: true,
                children: null
              }
            ]
          }
        ]
      }
    ]
  }
];
