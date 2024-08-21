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
            isCreate: false,
            isFull: true,
            children: [
              {
                object: 'Table 1',
                isRead: true,
                isWrite: true,
                isCreate: false,
                isFull: true,
                children: null
              },
              {
                object: 'Column',
                isRead: true,
                isWrite: true,
                isCreate: false,
                isFull: true,
                children: null
              }
            ]
          }
        ]
      },
      {
        object: 'Documents',
        isRead: false,
        isWrite: false,
        isCreate: false,
        isFull: false,
        isHighlighted: true,
        children: [
          {
            object: 'Documents Type',
            isRead: true,
            isWrite: true,
            isCreate: false,
            isFull: true,
            children: [
              {
                object: 'Documents 1',
                isRead: true,
                isWrite: true,
                isCreate: false,
                isFull: true,
                children: null
              },
              {
                object: 'Documents 2',
                isRead: true,
                isWrite: true,
                isCreate: false,
                isFull: true,
                children: null
              }
            ]
          }
        ]
      },
      {
        object: 'Tasks',
        isRead: false,
        isWrite: false,
        isCreate: false,
        isFull: false,
        isHighlighted: true,
        children: [
          {
            object: 'Task Type',
            isRead: false,
            isWrite: false,
            isCreate: false,
            isFull: false,
            children: [
              {
                object: 'Task 1',
                isRead: true,
                isWrite: true,
                isCreate: false,
                isFull: true,
                children: null
              },
              {
                object: 'Task 2',
                isRead: true,
                isWrite: true,
                isCreate: false,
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
