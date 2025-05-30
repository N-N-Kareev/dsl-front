import * as React from 'react';
import { DevicesProvider, PagesProvider, WithEditor } from '@grapesjs/react';
import { Select } from './Select'; // Импортируем ваш кастомный Select
import Button from '@mui/material/Button';
import { cx } from './common';
import TopbarButtons from './TopbarButtons';
import CustomPageManager from './CustomPageManager';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';

export default function Topbar({
  children
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx(
        'gjs-top-sidebar flex items-center justify-between p-2.5 bg-gradient-to-r from-[#0A0F18] to-[#373B44]'
      )}
    >
      <div className='flex-shrink-0'>
        <Stack sx={{ width: '298px', gap: '4px' }}>
          <Typography fontSize={20}>Title</Typography>
          <Typography>Description</Typography>
        </Stack>
      </div>

      <div className='flex items-center justify-center gap-[6px]'>
        <PagesProvider>
          {(props) => (
            <div className='flex items-center h-[44px]'>
              <CustomPageManager {...props} />
            </div>
          )}
        </PagesProvider>

        <div className='flex items-center gap-[6px] h-[44px]'>
          <DevicesProvider>
            {({ selected, select, devices }) => {
              const options = devices.map((device) => ({
                value: device.id,
                label: device.getName()
              }));

              const activeOption = options.find(
                (option) => option.value === selected
              );

              return (
                <Select
                  maxWidth='200px'
                  options={options}
                  activeOption={activeOption}
                  onChange={(option) => select(option.value)}
                  size='md'
                  color='secondary'
                  mainStyles={{
                    width: '200px',
                    height: '44px'
                  }}
                  className='h-full'
                />
              );
            }}
          </DevicesProvider>
        </div>

        <WithEditor>
          <div className='flex items-center h-[44px] gap-[4px]'>
            <TopbarButtons className='gap-[6px]' />
          </div>
        </WithEditor>
      </div>

      <div className='flex-shrink-0'>
        <div className='flex items-center gap-[4px]'>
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
              border: 'none',
              '&:hover': {
                backgroundColor: 'rgba(114, 113, 112, 0.8)',
                border: 'none'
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
              border: 'none',
              '&:hover': {
                backgroundColor: 'rgba(65, 112, 255, 0.8)',
                border: 'none'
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
// import { cx } from './common'; // Убрали ROUND_BORDER_COLOR
// import TopbarButtons from './TopbarButtons';
// import CustomPageManager from './CustomPageManager';
// import { Typography } from '@mui/material';
// import { Stack } from '@mui/system';

// export default function Topbar({
//   children
// }: React.HTMLAttributes<HTMLDivElement>) {
//   return (
//     <div
//       className={cx(
//         'gjs-top-sidebar flex items-center justify-between p-2.5 bg-gradient-to-r from-[#0A0F18] to-[#373B44]'
//       )}
//     >
//       <div className='flex-shrink-0'>
//         <Stack sx={{ width: '298px', gap: '4px' }}>
//           <Typography fontSize={20}>Title</Typography>
//           <Typography>Description</Typography>
//         </Stack>
//       </div>

//       <div className='flex items-center justify-center gap-[6px]'>
//         <PagesProvider>
//           {(props) => (
//             <div className='flex items-center h-[44px]'>
//               <CustomPageManager {...props} />
//             </div>
//           )}
//         </PagesProvider>

//         <div className='flex items-center gap-[6px] h-[44px]'>
//           <DevicesProvider>
//             {({ selected, select, devices }) => (
//               <FormControl
//                 size='small'
//                 className='h-full'
//               >
//                 <Select
//                   value={selected}
//                   onChange={(ev) => select(ev.target.value)}
//                   sx={{
//                     width: '200px',
//                     height: '100%',
//                     color: '#fff',
//                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                     borderRadius: '6px',
//                     '& .MuiOutlinedInput-notchedOutline': {
//                       border: 'none'
//                     },
//                     '&:hover .MuiOutlinedInput-notchedOutline': {
//                       border: 'none'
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
//         </div>

//         <WithEditor>
//           <div className='flex items-center h-[44px] gap-[4px]'>
//             <TopbarButtons className='gap-[6px]' />
//           </div>
//         </WithEditor>
//       </div>

//       <div className='flex-shrink-0'>
//         <div className='flex items-center gap-[4px]'>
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
//               border: 'none',
//               '&:hover': {
//                 backgroundColor: 'rgba(114, 113, 112, 0.8)',
//                 border: 'none'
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
//               border: 'none', // Убираем границу
//               '&:hover': {
//                 backgroundColor: 'rgba(65, 112, 255, 0.8)',
//                 border: 'none'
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
