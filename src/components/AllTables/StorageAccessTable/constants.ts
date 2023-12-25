import { DataTable } from './interfaces';

export const titles = ['Import', 'Export', 'Add', 'White', 'Read'];

export const dataTable: DataTable[] = [
  {
    object: 'Department',
    isImport: true,
    isExport: true,
    add: true,
    white: true,
    read: true,
    children: [
      {
        object: 'Table Type',
        isImport: true,
        isExport: true,
        add: true,
        white: true,
        read: true,
        children: [
          {
            object: 'Table Name 1',
            isImport: true,
            isExport: true,
            add: true,
            white: true,
            read: true,
            children: [
              {
                object: 'Column Name 1',
                isImport: true,
                isExport: true,
                add: true,
                white: true,
                read: true,
                children: null
              },
              {
                object: 'Column Name 1',
                isImport: true,
                isExport: true,
                add: true,
                white: true,
                read: true,
                children: null
              }
            ]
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
    white: true,
    read: true,
    children: [
      {
        object: 'Card Name 1',
        
        white: true,
        read: true,
        children: [
          {
            object: 'asdasd 1',
            white: true,
            read: true,
            children: [
              {
                object: 'asdasd 1',
                
                white: true,
                read: true,
                children: null
              },
              {
                object: 'asdasdasdName 1',
             
                white: true,
                read: true,
                children: null
              }
            ]
          }
        ]
      }
    ]
  },
  {
    object: 'Widget',
    isImport: true,
    isExport: true,
    add: true,
    white: true,
    read: true,
    children: []
  },
  {
    object: 'Components',
    isImport: true,
    isExport: true,
    add: true,
    white: true,
    read: true,
    children: []
  }
];
