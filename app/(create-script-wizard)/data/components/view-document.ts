import { ComponentConfig } from '../elements';

export const ViewDocument: ComponentConfig = {
  id: 'view-document',
  type: 'view-document',
  label: 'View Doc',
  category: 'Basic',
  icon: `<svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 11H7M14 11H10" stroke="white" stroke-linecap="round"/>
<path d="M14 7H13M10 7H6" stroke="white" stroke-linecap="round"/>
<path d="M6 15H11" stroke="white" stroke-linecap="round"/>
<path d="M1 13V9C1 5.22876 1 3.34315 2.17157 2.17157C3.34315 1 5.22876 1 9 1H11C14.7712 1 16.6569 1 17.8284 2.17157C18.4816 2.82476 18.7706 3.69989 18.8985 5M19 9V13C19 16.7712 19 18.6569 17.8284 19.8284C16.6569 21 14.7712 21 11 21H9C5.22876 21 3.34315 21 2.17157 19.8284C1.51839 19.1752 1.22937 18.3001 1.10149 17" stroke="white" stroke-linecap="round"/>
</svg>
`,
  content: {
    tagName: 'div',
    attributes: { class: 'view-document' },
    components: [
      {
        tagName: 'input',
        attributes: {
          type: 'file',
          class: 'view-document-input',
          accept:
            'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif',
          style: 'display: none;'
        },
        draggable: false,
        editable: false,
        selectable: false
      },
      {
        tagName: 'div',
        attributes: { class: 'view-document-header' },
        components: [
          {
            tagName: 'img',
            attributes: {
              class: 'view-document-icon',
              src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDYiIGhlaWdodD0iNDYiIHZpZXdCb3g9IjAgMCA0NiA0NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMu b3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzEwMF8xMjg4NykiPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaX AtcnVsZT0iZXZlbm9kZCIgZD0iTTEwLjQ1NzIgMC4wMDEyNTg4NUgzMi4yMTA5TDQ2LjAwMDEgMTIuMjc3NVY0MC44Mjk4QzQ2LjAwMDEgNDMuNjY 1NyA0My4xNjM1IDQ2IDM5LjcxNzIgNDZIMTAuNDU3MkM3LjAwOTkzIDQ2IDQuMTc0MzIgNDMuNjczNyA0LjE3NDMyIDQwLjgyOThWNS4xNzEzNUM0 LjE3NDMyIDIuMzI3NDkgNy4wMDEzIDAuMDAxMjU4ODUgMTAuNDU3MiAwLjAwMTI1ODg1WiIgZmlsbD0iI0U0NEI0RCIvPgo8cGF0aCBmaWxsLXJ1 bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTM3LjI2MjEgMTEuOTk1MUgzNy4yTDQ2LjAwMDEgMTYuOTczVjEyLjI5MTZIND AuMDYwOUMzOS4wMjc1IDEyLjI3ODEgMzguMDk0MyAxMi4xNzcgMzcuMjYyMSAxMS45OTUxWiIgZmlsbD0iI0NENDQ0NSIvPgo8cGF0aCBmaWxs LXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTMyLjIxMDkgMEw0NiAxMi4yNzYxVjEyLjI5MTZINDAuMDYwOEMzNS4xMzY1 IDEyLjIyNyAzMi40ODU1IDEwLjE4NzkgMzIuMjEwOSA2Ljc3MjM1VjBaIiBmaWxsPSIjRkJDRkQwIi8+CjxwYXRoIGQ9Ik0wIDM4LjgzMzZWMjIu Nzg0M0wwLjAwMzA1OTM4IDIzLjY3MTBDMC4wNzYwNDc1IDIxLjE5MjIgMS41NjkxNCAyMCAzLjM4MzI0IDIwSDQuMTc0MDlWMjQuNTQ4Nkg0MS42 NDg4QzQzLjA1NDEgMjQuNTQ4NiA0NC4yMDI2IDI1LjQ5MzYgNDQuMjAyNiAyNi42NVYzOC44MzM2QzQ0LjIwMjYgMzkuOTg3MSA0My4wNTA2IDQ wLjkzNTEgNDEuNjQ4OCA0MC45MzUxSDIuNTUzODJDMS4xNTE3NSAzOS45ODg5IDAgMzkuOTg4OSAwIDM4LjgzMzZaIiBmaWxsPSIjQ0Q0NDQ1Ii 8+CjxwYXRoIGQ9Ik0xNS42NzM3IDIxLjYxMTlDMTUuNTUxOCAyMS42MTE5IDE1LjQzMTEgMjEuNTkyMSAxNS4zMTg0IDIxLjU1MzdDMTUuMjA1O CAyMS41MTUzIDE1LjEwMzUgMjEuNDU5IDE1LjAxNzMgMjEuMzg4MUMxNC45MzExIDIxLjMxNzIgMTQuODYyNyAyMS4yMzI5IDE0LjgxNiAyMS4x NDAyQzE0Ljc2OTQgMjEuMDQ3NiAxNC43NDU0IDIwLjk0ODIgMTQuNzQ1NCAyMC44NDc5QzE0Ljc0NTQgMjAuNzQ3NiAxNC43Njk0IDIwLjY0ODIg MTQuODE2IDIwLjU1NTVDMTQuODYyNyAyMC40NjI4IDE0LjkzMTEgMjAuMzc4NiAxNS4wMTczIDIwLjMwNzdDMTUuMTAzNSAyMC4yMzY3IDE1LjIw NTggMjAuMTgwNCAxNS4zMTg0IDIwLjE0MjBDMTUuNDMxMSAyMC4xMDM3IDE1LjU1MTggMjAuMDgzOSAxNS42NzM3IDIwLjA4MzlaTTMzLjUwMjkg MjEuNjExOUMzMy42MjQ4IDIxLjYxMTkgMzMuNzQ1NiAyMS41OTIxIDMzLjg1ODIgMjEuNTUzN0MzMy45NzA4IDIxLjUxNTMgMzQuMDczMiAyMS 40NTkgMzQuMTU5NCAyMS4zODgxQzM0LjI0NTYgMjEuMzE3MiAzNC4zMTQgMjEuMjMyOSAzNC4zNjA2IDIxLjE0MDJDMzQuNDA3MiAyMS4wNDc2 IDM0LjQzMTIgMjAuOTQ4MiAzNC40MzEyIDIwLjg0NzlDMzQuNDMxMiAyMC43NDc2IDM0LjQwNzIgMjAuNjQ4MiAzNC4zNjA2IDIwLjU1NTVDMz QuMzE0IDIwLjQ2MjggMzQuMjQ1NiAyMC4zNzg2IDM0LjE1OTQgMjAuMzA3N0MzNC4wNzMyIDIwLjIzNjcgMzMuOTcwOCAyMC4xODA0IDMzLjg1 ODIgMjAuMTQyMEMzMy43NDU2IDIwLjEwMzcgMzMuNjI0OCAyMC4wODM5IDMzLjUwMjkgMjAuMDgzOUgxNS42NzM3WiBNMTUuNjczNyAxNi4yOTEy QzE1LjQyNzUgMTYuMjkxMiAxNS4xOTE0IDE2LjIxMDcgMTUuMDE3MyAxNi4wNjc0QzE0Ljg0MzIgMTUuOTI0MiAxNC43NDU0IDE1LjcyOTggMT QuNzQ1NCAxNS41MjcyQzE0Ljc0NTQgMTUuMzI0NiAxNC44NDMyIDE1LjEzMDMgMTUuMDE3MyAxNC45ODcwQzE1LjE5MTQgMTQuODQzOCAxNS40 Mjc1IDE0Ljc2MzMgMTUuNjczNyAxNC43NjMzSDM0LjUwMDNDMzQuNzQ2NSAxNC43NjMzIDM0Ljk4MjYgMTQuODQzOCAzNS4xNTY3IDE0Ljk4Nz BDMzUuMzMwOCAxNS4xMzAzIDM1LjQyODYgMTUuMzI0NiAzNS40Mjg2IDE1LjUyNzJDMzUuNDI4NiAxNS43Mjk4IDM1LjMzMDggMTUuOTI0MiAz NS4xNTY3IDE2LjA2NzRDMzQuOTgyNiAxNi4yMTA3IDM0Ljc0NjUgMTYuMjkxMiAzNC41MDAzIDE2LjI5MTJIMTUuNjczN1oiIGZpbGw9IiM5Nj MyMzIiLz4KPHBhdGggZD0iTTEuMjM3NzkgMjQuODMxNFYzOC43NDM1QzEuMjM3NzkgMzkuNDQ0MiAxLjkzNDkgNDAuMDE4MyAyLjc4NzA0IDQw LjAxODNINDEuNTM5M0M0Mi4zOTE0IDQwLjAxODMgNDMuMDg4NCAzOS40NDQ3IDQzLjA4ODQgMzguNzQzNVYyNi43NDA2QzQzLjA4ODQgMjYuMDM5 NSA0Mi4zOTA0IDI1LjQ2NTggNDEuNTM5MyAyNS40NjU4SDQuMTQwMTZDMi43NjE0NyAyNS40NTcyIDIuMDAwMTMgMjUuMzE4NSAxLjIzNzc5IDI0 LjgzMTRaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTQuODk3NCAzNC4zMjc3SDEzLjAzNjFWMzYuMTA2NkgxMC4xNzI5VjI4Ljc0MzJIMT Qu NjgyNkMxNi43MzQ4IDI4Ljc0MzIgMTcuNzYwNyAyOS42NTA1IDE3Ljc2MDcgMzEuNDY0OEMxNy43NjA3IDMyLjQ2MjMgMTcuNDkzNSAzMy4yMDA3 IDE2Ljk1OTEgMzMuNjc5N0MxNi43NTg2IDMzLjg2MDMgMTYuNDgyIDM0LjAxMzUgMTYuMTI4NyAzNC4xMzkxQzE1Ljc3NTUgMzQuMjY0NyAxNS 4zNjUyIDM0LjMyNzcgMTQuODk3NCAzNC4zMjc3Wk0xMy4wMzYxIDMwLjYyODNWMzIuNDQyNkgxMy42OTQ5QzE0LjAzODUgMzIuNDQyNiAxNC4yO DkwIDMyLjQxMzIgMTQuNDQ2NCAzMi4zNTQzQzE0LjYwNDAgMzIuMjk1NCAxNC42ODI2IDMyLjE1OTkgMTQuNjgyNiAzMS45NDc4VjMxLjEyMzJD MTQuNjgyNiAzMC45MTEgMTQuNjA0MCAzMC43NzU2IDE0LjQ0NjQgMzAuNzE2N0MxNC4yODkwIDMwLjY1NzggMTQuMDM4NSAzMC42MjgzIDEzLjY 5NDkgMzAuNjI4M0gxMy4wMzYxWk0xOC44MzQ2IDM2LjEwNjZWMjguNzQzMkg yMi44NDM0QzI0LjQ1NjMgMjguNzQzMiAyNS41NjM1IDI5LjAyNi AyNi4xNjQ5IDI5LjU5MTZD MjYuNzY2MSAzMC4xNTcgMjcuMDY2OSAzMS4xMDE2IDI3LjA2NjkgMzIuNDI0OUMyNy4wNjY5IDMzLjc0ODQgMjYuNzY2MSAzNC42OTI4IDI2LjE 2NDkgMzUuMjU4NEMyNS41NjM1IDM1LjgyMzkgMjQuNDU2MyAzNi4xMDY2IDIyLjg0MzQgMzYuMTA2NkgxOC44MzQ2Wk0yMi44ODY0IDMwLjYyOD NIMjEuNjk3OVYzNC4yMjE3SDIyLjg4NjRDMjMuMjc3NyAzNC4yMjE3IDIzLjU2MTUgMzQuMTg0MyAyMy43MzgwIDM0LjEwOThDMjMuOTE0NiAz NC4wMzUxIDI0LjAwMzEgMzMuODY0MiAyNC4wMDMxIDMzLjU5NzJWMzEuMjUyN0MyNC4wMDMxIDMwLjk4NTggMjMuOTE0NiAzMC44MTQ4IDIzLj czODAgMzAuNzQwM0MyMy41NjE1IDMwLjY2NTcgMjMuMjc3NyAzMC42MjgzIDIyLjg4NjQgMzAuNjI4M1pNMzMuNTgxMSAzMy4zNzMzSDMxLjE0Nz BW MzYuMTA2Nkg yOC4yODM2VjI4Ljc0MzJIMzQuMTUzN0wzMy43OTU4IDMwLjYyODNIMzEuMTQ3VjMxLjYxOEgzMy41ODExVjMzLjM3MzNaIiBmaWxsPSIjMUE xQTFBIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTAwXzEyODg3Ij4KPHJlY3Qgd2lkdGg9IjQ2IiBoZWlnaHQ9IjQ2IiBmaWxs PSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo='
            },
            draggable: false,
            editable: false,
            selectable: false
          },
          {
            tagName: 'span',
            attributes: { class: 'file-name' },
            content: 'No file selected',
            draggable: false,
            editable: false,
            selectable: false
          },
          {
            tagName: 'img',
            attributes: {
              class: 'upload-button',
              src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iMjMiIHZpZXdCb3g9IjAgMCAyNSAyMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEuNjcxNDcgMTQuNjI4OUMxLjg3MTA1IDE0LjYyODkgMi4wNjI0NiAxNC43MTU1IDIuMjAzNTkgMTQuODY5NkMyLjM0NDcxIDE1LjAyMzggMi40MjQgMTUuMjMyOSAyLjQyNCAxNS40NTA4VjE5LjU2MDZDMi40MjQgMTkuOTk2NSAyLjU4MjU2IDIwLjQxNDcgMi44NjQ4MSAyMC43MjMwQzMuMTQ3MDcgMjEuMDMxMyAzLjUyOTg4IDIxLjIwNDQgMy45MjkwNSAyMS4yMDQ0SDIxLjk4OTdDMjIuMzg4OCAyMS4yMDQ0IDIyLjc3MTYgMjEuMDMxMyAyMy4wNTM5IDIwLjcyMzBDMjMuMzM2MSAyMC40MTQ3IDIzLjQ5NDcgMTkuOTk2NSAyMy40OTQ3IDE5LjU2MDZWMTUuNDUwOEMyMy40OTQ3IDE1LjIzMjkgMjMuNTc0IDE1LjAyMzggMjMuNzE1MSAxNC44Njk2QzIzLjg1NjIgMTQuNzE1NSAyNC4wNDc2IDE0LjYyODkgMjQuMjQ3MiAxNC42Mjg5QzI0LjQ0NjggMTQuNjI4OSAyNC42MzgyIDE0LjcxNTUgMjQuNzc5MyAxNC44Njk2QzI0LjkyMDUgMTUuMDIzOCAyNC45OTk4IDE1LjIzMjkgMjQuOTk5OCAxNS40NTA4VjE5LjU2MDZDMjQuOTk5OCAyMC40MzI1IDI0LjY4MjYgMjEuMjY4OCAyNC4xMTgxIDIxLjg4NTRDMjMuNTUzNiAyMi41MDE5IDIyLjc4ODAgMjIuODQ4MyAyMS45ODk3IDIyLjg0ODNIMy45MjkwNUMzLjEzMDcyIDIyLjg0ODMgMi4zNjUwOSAyMi41MDE5IDEuODAwNTggMjEuODg1NEMxLjIzNjA4IDIxLjI2ODggMC45MTg5NDUgMjAuNDMyNSAwLjkxODk0NSAxOS41NjA2VjE1LjQ1MDhDMC45MTg5NDUgMTUuMjMyOSAwLjk5ODIyOSAxNS4wMjM4IDEuMTM5MzUgMTQuODY5NkMxLjI4MDQ4IDE0LjcxNTUgMS40NzE4OSAxNC42Mjg5IDEuNjcxNDcgMTQuNjI4OVoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xMi40Mjc1IDE3Ljg0MjdDMTIuNDk3NCAxNy45MTkzIDEyLjU4MDQgMTcuOTggMTIuNjcxOSAxOC4wMjE0QzEyLjc2MzMgMTguMDYyOSAxMi44NjEzIDE4LjA4NDIgMTIuOTYwMyAxOC4wODQyQzEzLjA1OTMgMTguMDg0MiAxMy4xNTczIDE4LjA2MjkgMTMuMjQ4NyAxOC4wMjE0QzEzLjM0MDEgMTcuOTgwIDEzLjQzMjEgMTcuOTE5MyAxMy40OTMxIDE3Ljg0MjdMMTguMDA4MiAxMi45MTExQzE4LjE0OTUgMTIuNzU2NyAxOC4yMjg5IDEyLjU0NzQgMTguMjI4OSAxMi4zMjkxQzE4LjIyODkgMTIuMTEwOSAxOC4xNDk1IDExLjkwMTUgMTguMDA4MiAxMS43NDcyQzE3Ljg2NjkgMTEuNTkyOSAxNy42NzUzIDExLjUwNjIgMTcuNDc1NCAxMS41MDYyQzE3LjI3NTYgMTEuNTA2MiAxNy4wODM5IDExLjU5MjkgMTYuOTQyNiAxMS43NDcyTDEzLjcxMjggMTUuMjc2NlYwLjgyMTk0M0MxMy43MTI4IDAuNjAzOTUgMTMuNjMzNSAwLjM5NDg4NSAxMy40OTI0IDAuMjQwNzQxQzEzLjM1MTMgMC4wODY1OTcyIDEzLjE1OTkgMCAxMi45NjAzIDBDMTIuNzYwNyAwIDEyLjU2OTMgMC4wODY1OTcyIDEyLjQyODIgMC4yNDA3NDFDMTIuMjg3IDAuMzk0ODg1IDEyLjIwNzggMC42MDM5NSAxMi4yMDc4IDAuODIxOTQzVjE1LjI3NjZMOS45Nzc5MSAxMS43NDcyQzguODM2MTEgMTEuNTkyOSA4LjY0NDk2IDExLjUwNjIgOC40NDUxMyAxMS41MDYyQzguMjQ1MjkgMTEuNTA2MiA4LjA1MzY0IDExLjU5MjkgNy45MTIzNCAxMS43NDcyQzcuNzcxMDMgMTEuOTAxNSA3LjY5MTY1IDEyLjExMDkgNy42OTE2NSAxMi4zMjkxQzcuNjkxNjUgMTIuNTQ3NCA3Ljc3MTAzIDEyLjc1NjcgNy45MTIzNCAxMi45MTExTDEyLjQyNzUgMTcuODQyN1oiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPg=='
            }
          }
        ]
      }
    ]
  },
  traits: [
    {
      id: 'fileType',
      name: 'fileType',
      label: 'Type',
      type: 'select',
      options: [
        {
          id: 'pdf-docs-xlsx-images',
          value:
            'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif',
          name: 'PDF, DOCX, XLSX & Images'
        },
        {
          id: 'pdf',
          value: 'application/pdf',
          name: 'PDF Only'
        },
        {
          id: 'docx',
          value:
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          name: 'DOCX Only'
        },
        {
          id: 'xlsx',
          value:
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          name: 'XLSX Only'
        },
        {
          id: 'images',
          value: 'image/png,image/jpeg,image/gif',
          name: 'Images Only'
        }
      ],
      changeProp: true,
      value:
        'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif'
    },
    {
      id: 'button-position',
      name: 'button-position',
      label: 'Button Position',
      type: 'select',
      options: [
        { id: 'left', value: 'left', name: 'Left' },
        { id: 'right', value: 'right', name: 'Right' },
        { id: 'center', value: 'center', name: 'Center' }
      ],
      changeProp: true,
      value: 'right'
    },
    {
      id: 'file-icon',
      name: 'file-icon',
      label: 'File Icon',
      type: 'file',
      changeProp: true,
      accept: 'image/*'
    },
    {
      id: 'download-icon',
      name: 'download-icon',
      label: 'Download Icon',
      type: 'file',
      changeProp: true,
      accept: 'image/*'
    }
  ],
  styles: `
  .view-document {
    width: fit-content;
    padding: 16px;
    box-sizing: border-box;
    border-radius: 4px;
  }
  .view-document-header {
    display: flex;
    align-items: center;
    width: 250px;
    gap: 12px;
    margin-bottom: 12px;
  }
  .view-document-header.left {
    flex-direction: row;
    justify-content: flex-start;
  }
  .view-document-header.right {
    flex-direction: row;
    justify-content: flex-end;
  }
  .view-document-header.center {
    flex-direction: row;
    justify-content: center;
  }
  .view-document-icon svg,
  .view-document-icon img {
    width: 46px;
    height: 46px;
    display: block;
  }
  .file-name {
    flex-grow: 1;
    font-size: 16px;
    color: #FFFFFF;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .upload-button {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    background-color: transparent;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  .upload-button:hover {
    background-color: transparent;
  }
  .upload-button svg,
  .upload-button img {
    width: 25px;
    height: 23px;
    display: block;
  }
  .view-document-preview {
    margin-top: 8px;
    width: 100%;
  }
  .view-document-preview iframe {
    width: 100%;
    height: 500px;
    border: none;
    background-color: #f3f4f6;
  }
  .view-document-preview img {
    max-width: 100%;
    height: auto;
    background-color: #f3f4f6;
  }
  .view-document-preview .preview-container {
    width: 100%;
    max-height: 500px;
    overflow: auto;
    border: 1px solid #ccc;
    box-sizing: border-box;
    background-color: #f3f4f6;
  }
`,
  script: `
// Требуются библиотеки mammoth.js и xlsx.js (подключите через CDN или бандлер)
// Пример: 
// <script src="https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"></script>
// <script src="https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js"></script>

function initializeViewDocument(model) {
  if (model.get('script-initialized')) {
    console.log('view-document script already initialized');
    return;
  }
  model.set('script-initialized', true);
  console.log('Initializing view-document script');

  let input, button, header, fileNameSpan, previewContainer, fileIconSpan, downloadIconSpan;
  const defaultFileIcon = \`<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_100_12887)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.4572 0.00125885H32.2109L46.0001 12.2775V40.8298C46.0001 43.6657 43.1635 46 39.7172 46H10.4572C7.00993 46 4.17432 43.6737 4.17432 40.8298V5.17135C4.17432 2.32749 7.0013 0.00125885 10.4572 0.00125885Z" fill="#E44B4D"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M37.2621 11.9951H37.26L46.0001 16.973V12.2916H40.0609C39.0275 12.2781 38.0943 12.177 37.2621 11.9951Z" fill="#CD4445"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M32.2109 0L46 12.2761V12.2916H40.0608C35.1365 12.227 32.4855 10.1879 32.2109 6.77235V0Z" fill="#FBCFD0"/>
<path d="M0 38.8336V22.7843L0.00305938 22.671C0.0760475 21.1922 1.56914 20 3.38324 20H4.17409V24.5486H41.6488C43.0541 24.5486 44.2026 25.4936 44.2026 26.65V38.8336C44.2026 39.9871 43.0506 40.9351 41.6488 40.9351H2.55382C1.15175 40.9351 0 39.9889 0 38.8336Z" fill="#CD4445"/>
<path d="M15.6737 21.6119C15.5518 21.6119 15.4311 21.5921 15.3184 21.5537C15.2058 21.5153 15.1035 21.459 15.0173 21.3881C14.9311 21.3172 14.8627 21.2329 14.816 21.1402C14.7694 21.0476 14.7454 20.9482 14.7454 20.8479C14.7454 20.7476 14.7694 20.6482 14.816 20.5555C14.8627 20.4628 14.9311 20.3786 15.0173 20.3077C15.1035 20.2367 15.2058 20.1804 15.3184 20.142C15.4311 20.1037 15.5518 20.0839 15.6737 20.0839H33.5029C33.6248 20.0839 33.7456 20.1037 33.8582 20.142C33.9708 20.1804 34.0732 20.2367 34.1594 20.3077C34.2456 20.3786 34.314 20.4628 34.3606 20.5555C34.4072 20.6482 34.4312 20.7476 34.4312 20.8479C34.4312 20.9482 34.4072 21.0476 34.3606 21.1402C34.314 21.2329 34.2456 21.3172 34.1594 21.3881C34.0732 21.459 33.9708 21.5153 33.8582 21.5537C33.7456 21.5921 33.6248 21.6119 33.5029 21.6119H15.6737ZM15.6737 16.2912C15.4275 16.2912 15.1914 16.2107 15.0173 16.0674C14.8432 15.9242 14.7454 15.7298 14.7454 15.5272C14.7454 15.3246 14.8432 15.1303 15.0173 14.987C15.1914 14.8438 15.4275 14.7633 15.6737 14.7633H34.5003C34.7465 14.7633 34.9826 14.8438 35.1567 14.987C35.3308 15.1303 35.4286 15.3246 35.4286 15.5272C35.4286 15.7298 35.3308 15.9242 35.1567 16.0674C34.9826 16.2107 34.7465 16.2912 34.5003 16.2912H15.6737Z" fill="#963232"/>
<path d="M1.23779 24.8314V38.7435C1.23779 39.4442 1.9349 40.0183 2.78704 40.0183H41.5393C42.3914 40.0183 43.0884 39.4447 43.0884 38.7435V26.7406C43.0884 26.0395 42.3904 25.4658 41.5393 25.4658H4.14016C2.76147 25.4572 2.00013 25.3185 1.23779 24.8314Z" fill="white"/>
<path d="M14.8974 34.3277H13.0361V36.1066H10.1729V28.7432H14.6826C16.7348 28.7432 17.7607 29.6505 17.7607 31.4648C17.7607 32.4623 17.4935 33.2007 16.9591 33.6797C16.7586 33.8603 16.482 34.0135 16.1287 34.1392C15.7755 34.2647 15.3652 34.3277 14.8974 34.3277ZM13.0361 30.6283V32.4426H13.6949C14.0385 32.4426 14.289 32.4132 14.4464 32.3543C14.604 32.2954 14.6826 32.1599 14.6826 31.9478V31.1232C14.6826 30.9111 14.604 30.7756 14.4464 30.7167C14.289 30.6578 14.0385 30.6283 13.6949 30.6283H13.0361ZM18.8346 36.1066V28.7432H22.8434C24.4563 28.7432 25.5635 29.026 26.1649 29.5916C26.7661 30.157 27.0669 31.1016 27.0669 32.4249C27.0669 33.7484 26.7661 34.6928 26.1649 35.2584C25.5635 35.8239 24.4563 36.1066 22.8434 36.1066H18.8346ZM22.8864 30.6283H21.6979V34.2217H22.8864C23.2777 34.2217 23.5615 34.1843 23.738 34.1098C23.9146 34.0351 24.0031 33.8642 24.0031 33.5972V31.2527C24.0031 30.9858 23.9146 30.8148 23.738 30.7403C23.5615 30.6657 23.2777 30.6283 22.8864 30.6283ZM33.5811 33.3733H31.147V36.1066H28.2836V28.7432H34.1537L33.7958 30.6283H31.147V31.618H33.5811V33.3733Z" fill="#1A1A1A"/>
</g>
<defs>
<clipPath id="clip0_100_12887">
<rect width="46" height="46" fill="white"/>
</clipPath>
</defs>
</svg>\`;
  const defaultDownloadIcon = \`<svg width="25" height="23" viewBox="0 0 25 23" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.67147 14.6289C1.87105 14.6289 2.06246 14.7155 2.20359 14.8696C2.34471 15.0238 2.424 15.2329 2.424 15.4508V19.5606C2.424 19.9965 2.58256 20.4147 2.86481 20.723C3.14707 21.0313 3.52988 21.2044 3.92905 21.2044H21.9897C22.3888 21.2044 22.7716 21.0313 23.0539 20.723C23.3361 20.4147 23.4947 19.9965 23.4947 19.5606V15.4508C23.4947 15.2329 23.574 15.0238 23.7151 14.8696C23.8562 14.7155 24.0476 14.6289 24.2472 14.6289C24.4468 14.6289 24.6382 14.7155 24.7793 14.8696C24.9205 15.0238 24.9998 15.2329 24.9998 15.4508V19.5606C24.9998 20.4325 24.6826 21.2688 24.1181 21.8854C23.5536 22.5019 22.788 22.8483 21.9897 22.8483H3.92905C3.13072 22.8483 2.36509 22.5019 1.80058 21.8854C1.23608 21.2688 0.918945 20.4325 0.918945 19.5606V15.4508C0.918945 15.2329 0.998229 15.0238 1.13935 14.8696C1.28048 14.7155 1.47189 14.6289 1.67147 14.6289Z" fill="white"/>
<path d="M12.4275 17.8427C12.4974 17.9193 12.5804 17.98 12.6719 18.0214C12.7633 18.0629 12.8613 18.0842 12.9603 18.0842C13.0593 18.0842 13.1573 18.0629 13.2487 18.0214C13.3401 17.98 13.4232 17.9193 13.4931 17.8427L18.0082 12.9111C18.1495 12.7567 18.2289 12.5474 18.2289 12.3291C18.2289 12.1109 18.1495 11.9015 18.0082 11.7472C17.8669 11.5929 17.6753 11.5062 17.4754 11.5062C17.2756 11.5062 17.0839 11.5929 16.9426 11.7472L13.7128 15.2766V0.821943C13.7128 0.60395 13.6335 0.394885 13.4924 0.240741C13.3513 0.0865972 13.1599 0 12.9603 0C12.7607 0 12.5693 0.0865972 12.4282 0.240741C12.287 0.394885 12.2078 0.60395 12.2078 0.821943V15.2766L8.97791 11.7472C8.83661 11.5929 8.64496 11.5062 8.44513 11.5062C8.24529 11.5062 8.05364 11.5929 7.91234 11.7472C7.77103 11.9015 7.69165 12.1109 7.69165 12.3291C7.69165 12.5474 7.77103 12.7567 7.91234 12.9111L12.4275 17.8427Z" fill="white"/>
</svg>\`;

  const updateElements = () => {
    const el = model.getEl();
    if (!el) {
      console.warn('Model element not found');
      return false;
    }
    input = el.querySelector('.view-document-input');
    button = el.querySelector('.upload-button');
    header = el.querySelector('.view-document-header');
    fileNameSpan = el.querySelector('.file-name');
    fileIconSpan = el.querySelector('.view-document-icon');
    downloadIconSpan = button?.querySelector('span');
    previewContainer = el.querySelector('.view-document-preview');
    if (!input || !button || !header || !fileNameSpan || !fileIconSpan || !downloadIconSpan) {
      console.error('Required elements not found:', {
        input: !!input,
        button: !!button,
        header: !!header,
        fileNameSpan: !!fileNameSpan,
        fileIconSpan: !!fileIconSpan,
        downloadIconSpan: !!downloadIconSpan
      });
      return false;
    }
    return true;
  };

  if (!updateElements()) return;

  input.multiple = model.get('multiple') || false;
  input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';

  let lastUrl = null;
  const cleanupUrl = () => {
    if (lastUrl) {
      URL.revokeObjectURL(lastUrl);
      lastUrl = null;
      console.log('Revoked last URL');
    }
  };

  const updateButtonPosition = () => {
    if (!updateElements()) return;
    const position = model.get('button-position') || 'right';
    header.classList.remove('left', 'right', 'center');
    header.classList.add(position);
    header.innerHTML = '';
    if (position === 'left') {
      header.appendChild(button);
      header.appendChild(fileIconSpan);
      header.appendChild(fileNameSpan);
    } else if (position === 'center') {
      header.appendChild(fileIconSpan);
      header.appendChild(button);
      header.appendChild(fileNameSpan);
    } else { // right
      header.appendChild(fileIconSpan);
      header.appendChild(fileNameSpan);
      header.appendChild(button);
    }
  };

  const updateFileIcon = () => {
    if (!updateElements()) return;
    const fileIconTrait = model.getTrait('file-icon');
    const file = fileIconTrait?.getValue();
    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fileIconSpan.innerHTML = \`<img src="\${e.target.result}" alt="File Icon" />\`;
        console.log('File icon updated with new file:', e.target.result);
      };
      reader.onerror = (e) => {
        console.error('Error reading file icon:', e);
        fileIconSpan.innerHTML = defaultFileIcon;
      };
      reader.readAsDataURL(file);
    } else {
      fileIconSpan.innerHTML = defaultFileIcon;
      console.log('Using default file icon');
    }
  };

  const updateDownloadIcon = () => {
    if (!updateElements()) return;
    const downloadIconTrait = model.getTrait('download-icon');
    const file = downloadIconTrait?.getValue();
    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        downloadIconSpan.innerHTML = \`<img src="\${e.target.result}" alt="Download Icon" />\`;
        console.log('Download icon updated with new file:', e.target.result);
      };
      reader.onerror = (e) => {
        console.error('Error reading download icon:', e);
        downloadIconSpan.innerHTML = defaultDownloadIcon;
      };
      reader.readAsDataURL(file);
    } else {
      downloadIconSpan.innerHTML = defaultDownloadIcon;
      console.log('Using default download icon');
    }
  };

  const setupButtonHandler = () => {
    if (!updateElements()) return;
    const newButton = button.cloneNode(true);
    newButton.innerHTML = button.innerHTML;
    button.parentNode.replaceChild(newButton, button);
    button = newButton;
    downloadIconSpan = button.querySelector('span');

    button.addEventListener('click', (event) => {
      console.log('Upload button clicked');
      event.preventDefault();
      const testInput = document.createElement('input');
      testInput.type = 'file';
      testInput.accept = input.accept;
      testInput.multiple = input.multiple;
      document.body.appendChild(testInput);

      testInput.addEventListener('change', (event) => {
        const files = event.target.files;
        if (files.length > 0) {
          input.files = files;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
        testInput.remove();
      });
      testInput.click();
    });
  };

  const removePreview = () => {
    if (previewContainer) {
      previewContainer.remove();
      previewContainer = null;
      console.log('Removed preview container');
    }
  };

  const setupInputHandler = () => {
    if (!updateElements()) return;
    input.removeEventListener('change', input.changeHandler);
    input.changeHandler = (event) => {
      console.log('File input changed', event.target.files);
      const file = event.target.files[0];
      const el = model.getEl();
      if (file) {
        cleanupUrl();
        const url = URL.createObjectURL(file);
        lastUrl = url;
        model.set('selectedFile', { name: file.name, url, type: file.type });
        fileNameSpan.textContent = file.name;
        model.set('file-name', file.name);

        removePreview();
        previewContainer = document.createElement('div');
        previewContainer.className = 'view-document-preview';
        el.insertBefore(previewContainer, header.nextSibling);

        if (file.type.startsWith('image/')) {
          const img = document.createElement('img');
          img.src = url;
          previewContainer.appendChild(img);
        } else if (file.type === 'application/pdf') {
          const iframe = document.createElement('iframe');
          iframe.src = url;
          previewContainer.appendChild(iframe);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          const reader = new FileReader();
          reader.onload = async (e) => {
            try {
              const result = await mammoth.convertToHtml({ arrayBuffer: e.target.result });
              const container = document.createElement('div');
              container.className = 'preview-container';
              container.innerHTML = result.value;
              previewContainer.appendChild(container);
            } catch (err) {
              console.error('Error rendering DOCX:', err);
              fileNameSpan.textContent = file.name + ' (Preview failed)';
            }
          };
          reader.readAsArrayBuffer(file);
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const workbook = XLSX.read(e.target.result, { type: 'array' });
              const sheet = workbook.Sheets[workbook.SheetNames[0]];
              const html = XLSX.utils.sheet_to_html(sheet);
              const container = document.createElement('div');
              container.className = 'preview-container';
              container.innerHTML = html;
              previewContainer.appendChild(container);
            } catch (err) {
              console.error('Error rendering XLSX:', err);
              fileNameSpan.textContent = file.name + ' (Preview failed)';
            }
          };
          reader.readAsArrayBuffer(file);
        } else {
          fileNameSpan.textContent = file.name + ' (Preview not available)';
        }
      } else {
        cleanupUrl();
        removePreview();
        model.set('selectedFile', null);
        fileNameSpan.textContent = 'No file selected';
        model.set('file-name', 'No file selected');
      }
    };
    input.addEventListener('change', input.changeHandler);
  };

  setupButtonHandler();
  setupInputHandler();
  updateButtonPosition();
  updateFileIcon();
  updateDownloadIcon();

  model.on('change:multiple', () => {
    if (updateElements()) {
      input.multiple = model.get('multiple') || false;
      console.log('Multiple changed to:', input.multiple);
      setupButtonHandler();
    }
  });

  model.on('change:fileType', () => {
    if (updateElements()) {
      input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
      console.log('FileType changed to:', input.accept);
      setupButtonHandler();
    }
  });

  model.on('change:file-name', () => {
    if (updateElements()) {
      fileNameSpan.textContent = model.get('file-name') || 'No file selected';
      console.log('File name changed to:', fileNameSpan.textContent);
    }
  });

  model.on('change:button-position', () => {
    console.log('Button position changed to:', model.get('button-position'));
    updateButtonPosition();
  });

  model.on('change:file-icon', () => {
    console.log('File icon changed');
    updateFileIcon();
  });

  model.on('change:download-icon', () => {
    console.log('Download icon changed');
    updateDownloadIcon();
  });

  model.on('update', () => {
    if (updateElements()) {
      input.accept = model.get('fileType') || 'application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/png,image/jpeg,image/gif';
      input.multiple = model.get('multiple') || false;
      setupButtonHandler();
      setupInputHandler();
      updateButtonPosition();
      updateFileIcon();
      updateDownloadIcon();
    }
  });
}

initializeViewDocument(model);
`,
  styleConfig: {
    sectors: [
      {
        id: 'file-icon-dimension',
        name: 'File Icon Dimension',
        open: true,
        properties: [
          {
            id: 'file-icon-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 46,
            selector: '.view-document-icon svg, .view-document-icon img'
          },
          {
            id: 'file-icon-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 46,
            selector: '.view-document-icon svg, .view-document-icon img'
          }
        ]
      },
      {
        id: 'download-icon-dimension',
        name: 'Download Icon Dimension',
        open: true,
        properties: [
          {
            id: 'download-icon-width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 25,
            selector: '.upload-button svg, .upload-button img'
          },
          {
            id: 'download-icon-height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 23,
            selector: '.upload-button svg, .upload-button img'
          }
        ]
      },
      {
        id: 'dimension',
        name: 'Dimension',
        open: true,
        properties: [
          {
            id: 'width',
            name: 'Width',
            property: 'width',
            type: 'number',
            units: ['px', '%'],
            default: 'fit-content',
            selector: '.view-document'
          },
          {
            id: 'height',
            name: 'Height',
            property: 'height',
            type: 'number',
            units: ['px', '%'],
            default: 'auto',
            selector: '.view-document'
          },
          {
            id: 'min-width',
            name: 'Min-Width',
            property: 'min-width',
            type: 'number',
            units: ['px', '%'],
            default: 250,
            selector: '.view-document'
          },
          {
            id: 'min-height',
            name: 'Min-Height',
            property: 'min-height',
            type: 'number',
            units: ['px', '%'],
            default: 100,
            selector: '.view-document'
          },
          {
            id: 'max-width',
            name: 'Max-Width',
            property: 'max-width',
            type: 'number',
            units: ['px', '%'],
            default: 500,
            selector: '.view-document'
          },
          {
            id: 'max-height',
            name: 'Max-Height',
            property: 'max-height',
            type: 'number',
            units: ['px', '%'],
            default: 600,
            selector: '.view-document'
          }
        ]
      },
      {
        id: 'header-text',
        name: 'Header Text',
        open: true,
        properties: [
          {
            id: 'header-font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            units: ['px', 'rem', 'em'],
            default: 16,
            selector: '.view-document-header'
          },
          {
            id: 'header-color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#FFFFFF',
            selector: '.view-document-header'
          }
        ]
      },
      {
        id: 'sub-header-text',
        name: 'Sub-Header Text',
        open: true,
        properties: [
          {
            id: 'sub-header-font-size',
            name: 'Font Size',
            property: 'font-size',
            type: 'number',
            units: ['px', 'rem', 'em'],
            default: 16,
            selector: '.file-name'
          },
          {
            id: 'sub-header-color',
            name: 'Color',
            property: 'color',
            type: 'color',
            default: '#FFFFFF',
            selector: '.file-name'
          }
        ]
      }
    ]
  }
};
