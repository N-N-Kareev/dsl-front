import * as React from 'react';
import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { cx, MAIN_TXT_COLOR, ROUND_BORDER_COLOR } from './common';
import TopbarButtons from './TopbarButtons';
import CustomPageManager from './CustomPageManager';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';

export default function Topbar({
  className,
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  const [width, setWidth] = React.useState('100%');
  const [height, setHeight] = React.useState('100%');

  const handleWidthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setWidth(event.target.value);
  };

  const handleHeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHeight(event.target.value);
  };

  return (
    <div
      className={cx(
        'gjs-top-sidebar flex items-center justify-between p-2.5 bg-gradient-to-r from-[#0A0F18] to-[#373B44]',
        MAIN_TXT_COLOR,
        ROUND_BORDER_COLOR,
        className
      )}
    >
      {/* Секция 1: Заголовок и описание */}
      <div className='flex-shrink-0'>
        <Stack sx={{ width: '298px' }}>
          <Typography fontSize={20}>Title</Typography>
          <Typography>Description</Typography>
        </Stack>
      </div>

      <div className='flex items-center flex-grow justify-center gap-1'>
        <PagesProvider>
          {(props) => (
            <div className='gap-1 flex items-center h-[44px]'>
              <CustomPageManager {...props} />
            </div>
          )}
        </PagesProvider>

        <div className='flex items-center gap-2 h-[44px]'>
          <DevicesProvider>
            {({ selected, select, devices }) => (
              <FormControl
                size='small'
                className='gap-1 h-full'
              >
                <Select
                  value={selected}
                  onChange={(ev) => select(ev.target.value)}
                  sx={{
                    height: '100%',
                    color: '#fff',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '0.375rem',
                    '& .MuiOutlinedInput-notchedOutline': {
                      padding: '0px 5px',
                      borderColor: 'rgba(255, 255, 255, 0.1)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4170ff'
                    },
                    '& .MuiSelect-icon': {
                      color: '#fff'
                    }
                  }}
                >
                  {devices.map((device) => (
                    <MenuItem
                      value={device.id}
                      key={device.id}
                      sx={{ color: '#fff', backgroundColor: '#333' }}
                    >
                      {device.getName()}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </DevicesProvider>

          <FormControl className='gap-2 h-full'>
            <TextField
              value={width}
              onChange={handleWidthChange}
              sx={{
                height: '100%',
                '& .MuiInputBase-root': {
                  height: '100%'
                },
                '& .MuiInputBase-input': {
                  height: '100%',
                  padding: '0px 5px',
                  color: '#fff',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '0.375rem'
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.1)'
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#4170ff'
                },
                '& .MuiInputLabel-root': {
                  color: '#fff'
                }
              }}
            />
          </FormControl>

          <FormControl className='gap-2 h-full'>
            <TextField
              value={height}
              onChange={handleHeightChange}
              sx={{
                height: '100%',
                '& .MuiInputBase-root': {
                  height: '100%'
                },
                '& .MuiInputBase-input': {
                  height: '100%',
                  padding: '0px 5px',
                  color: '#fff',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '0.375rem'
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.1)'
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#4170ff'
                },
                '& .MuiInputLabel-root': {
                  color: '#fff'
                }
              }}
            />
          </FormControl>
        </div>

        <WithEditor>
          <div className='gap-1 flex items-center h-[44px]'>
            <TopbarButtons className='gap-2' />
          </div>
        </WithEditor>
      </div>

      {/* Секция 3: Кнопки действий */}
      <div className='flex-shrink-0'>
        <div className='flex items-center gap-1'>
          <Button
            variant='contained'
            sx={{
              width: '120px',
              height: '44px',
              backgroundColor: 'rgba(114, 113, 112, 1)',
              color: '#fff',
              borderRadius: '0.375rem',
              textTransform: 'none',
              fontSize: 16,
              '&:hover': {
                backgroundColor: 'rgba(114, 113, 112, 0.8)'
              },
              minWidth: '80px'
            }}
          >
            Back
          </Button>
          <Button
            variant='contained'
            sx={{
              width: '120px',
              height: '44px',
              backgroundColor: 'rgba(65, 112, 255, 1)',
              color: '#fff',
              borderRadius: '0.375rem',
              textTransform: 'none',
              fontSize: 16,
              '&:hover': {
                backgroundColor: 'rgba(65, 112, 255, 0.8)'
              },
              minWidth: '80px'
            }}
          >
            Save
          </Button>
        </div>
      </div>

      {children}
    </div>
  );
}

// import * as React from 'react';
// import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
// import FormControl from '@mui/material/FormControl';
// import MenuItem from '@mui/material/MenuItem';
// import Select from '@mui/material/Select';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import { cx, MAIN_TXT_COLOR, ROUND_BORDER_COLOR } from './common';
// import TopbarButtons from './TopbarButtons';
// import CustomPageManager from './CustomPageManager';
// import { Typography } from '@mui/material';
// import { Stack } from '@mui/system';

// export default function Topbar({
//   className,
//   children
// }: React.HTMLAttributes<HTMLDivElement>) {
//   const [width, setWidth] = React.useState('100%');
//   const [height, setHeight] = React.useState('100%');

//   const handleWidthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setWidth(event.target.value);
//   };

//   const handleHeightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setHeight(event.target.value);
//   };

//   return (
//     <div
//       className={cx(
//         'gjs-top-sidebar flex items-center justify-between p-2.5 bg-gradient-to-r from-[#0A0F18] to-[#373B44]',
//         MAIN_TXT_COLOR,
//         ROUND_BORDER_COLOR,
//         className
//       )}
//     >
//       {/* Секция 1: Заголовок и описание */}
//       <div className='flex-shrink-0'>
//         <Stack sx={{ width: '298px' }}>
//           <Typography fontSize={20}>Title</Typography>
//           <Typography>Description</Typography>
//         </Stack>
//       </div>

//       <div className='flex items-center flex-grow justify-center gap-1'>
//         <PagesProvider>
//           {(props) => (
//             <div className='gap-1 flex'>
//               <CustomPageManager {...props} />
//             </div>
//           )}
//         </PagesProvider>

//         <div className='flex items-center gap-1'>
//           <DevicesProvider>
//             {({ selected, select, devices }) => (
//               <FormControl
//                 size='small'
//                 className='gap-1'
//               >
//                 <Select
//                   value={selected}
//                   onChange={(ev) => select(ev.target.value)}
//                   sx={{
//                     color: '#fff',
//                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                     borderRadius: '0.375rem',
//                     '& .MuiOutlinedInput-notchedOutline': {
//                       padding: '0px 5px',

//                       borderColor: 'rgba(255, 255, 255, 0.1)'
//                     },
//                     '&:hover .MuiOutlinedInput-notchedOutline': {
//                       borderColor: '#4170ff'
//                     },
//                     '& .MuiSelect-icon': {
//                       color: '#fff'
//                     }
//                   }}
//                 >
//                   {devices.map((device) => (
//                     <MenuItem
//                       value={device.id}
//                       key={device.id}
//                       sx={{ color: '#fff', backgroundColor: '#333' }}
//                     >
//                       {device.getName()}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             )}
//           </DevicesProvider>

//           <FormControl
//             className='gap-1'
//             style={{ height: '44px', padding: 'auto' }}
//           >
//             <TextField
//               value={width}
//               onChange={handleWidthChange}
//               style={{ height: '44px', padding: '0px' }}
//               sx={{
//                 '& .MuiInputBase-input': {
//                   height: '44px',
//                   padding: '0px 5px',
//                   color: '#fff',
//                   backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                   borderRadius: '0.375rem'
//                 },
//                 '& .MuiOutlinedInput-notchedOutline': {
//                   borderColor: 'rgba(255, 255, 255, 0.1)'
//                 },
//                 '&:hover .MuiOutlinedInput-notchedOutline': {
//                   borderColor: '#4170ff'
//                 },
//                 '& .MuiInputLabel-root': {
//                   color: '#fff'
//                 }
//               }}
//             />
//           </FormControl>

//           <FormControl className='gap-1'>
//             <TextField
//               value={height}
//               onChange={handleHeightChange}
//               sx={{
//                 '& .MuiInputBase-input': {
//                   height: '44px',
//                   padding: '0px 5px',
//                   color: '#fff',
//                   backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                   borderRadius: '0.375rem'
//                 },
//                 '& .MuiOutlinedInput-notchedOutline': {
//                   borderColor: 'rgba(255, 255, 255, 0.1)'
//                 },
//                 '&:hover .MuiOutlinedInput-notchedOutline': {
//                   borderColor: '#4170ff'
//                 },
//                 '& .MuiInputLabel-root': {
//                   color: '#fff'
//                 }
//               }}
//             />
//           </FormControl>
//         </div>

//         <WithEditor>
//           <div className='gap-1 flex'>
//             <TopbarButtons className='gap-1' />
//           </div>
//         </WithEditor>
//       </div>

//       {/* Секция 3: Кнопки действий */}
//       <div className='flex-shrink-0'>
//         <div className='flex items-center gap-1'>
//           <Button
//             variant='contained'
//             sx={{
//               width: '120px',
//               height: '44px',
//               backgroundColor: 'rgba(114, 113, 112, 1)',
//               color: '#fff',
//               borderRadius: '0.375rem',
//               textTransform: 'none',
//               fontSize: 16,
//               '&:hover': {
//                 backgroundColor: 'rgba(114, 113, 112, 0.8)'
//               },
//               minWidth: '80px'
//             }}
//           >
//             Back
//           </Button>
//           <Button
//             variant='contained'
//             sx={{
//               width: '120px',
//               height: '44px',
//               backgroundColor: 'rgba(65, 112, 255, 1)',
//               color: '#fff',
//               borderRadius: '0.375rem',
//               textTransform: 'none',
//               fontSize: 16,
//               '&:hover': {
//                 backgroundColor: 'rgba(65, 112, 255, 0.8)'
//               },
//               minWidth: '80px'
//             }}
//           >
//             Save
//           </Button>
//         </div>
//       </div>

//       {children}
//     </div>
//   );
// }
