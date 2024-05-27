import { DataTable } from './interfaces';

export const titles = ['Import', 'Export', 'Add', 'Write', 'Read'];

export const dataTable: DataTable[] = [
  {
    object: 'Department',
    isImport: true,
    isExport: true,
    add: true,
    write: true,
    read: true,
    children: [
      {
        object: 'Table Type',
        isImport: true,
        isExport: true,
        add: true,
        write: true,
        read: true,
        isHighlighted: true,
        children: [
          {
            object: 'Table Name 1',
            isImport: true,
            isExport: true,
            add: true,
            write: true,
            read: true,
            children: [
              {
                object: 'Column Name 1',
                isImport: true,
                isExport: true,
                add: true,
                write: true,
                read: true,
                children: null
              },
              {
                object: 'Column Name 2',
                isImport: true,
                isExport: true,
                add: true,
                write: true,
                read: true,
                children: null
              }
            ]
          }
        ]
      },
      {
        object: 'Card Type ',
        isImport: true,
        isExport: true,
        add: true,
        write: true,
        read: true,
        isHighlighted: true,
        children: [
          {
            object: 'Card Name 1',
            write: true,
            read: true,
            children: [
              {
                object: 'Sections Name 1',
                write: true,
                read: true,
                children: null
              }
            ]
          }
        ]
      }
    ]
  }
];
