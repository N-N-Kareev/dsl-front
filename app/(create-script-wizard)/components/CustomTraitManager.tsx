import * as React from 'react';
import { Trait } from 'grapesjs';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { cx } from './common';

interface CustomTraitManagerProps {
  traits: Trait[];
}

export default function CustomTraitManager({
  traits
}: CustomTraitManagerProps) {
  const handleTraitChange = (trait: Trait, value: string | boolean) => {
    console.log(`Setting trait ${trait.getName()} to:`, value);
    trait.setValue(value);
  };

  return (
    <div className={cx('gjs-custom-style-manager text-left mt-3 p-1')}>
      <h3 className='text-lg font-bold mb-2'>Elements</h3>
      {traits.length > 0 ? (
        traits.map((trait) => {
          const type = trait.getType();
          const name = trait.getName();
          const label = trait.getLabel();
          const value = trait.getValue();

          switch (type) {
            case 'text':
              return (
                <div
                  key={name}
                  className='mb-4'
                >
                  <label className='block capitalize mb-1'>{label}</label>
                  <TextField
                    size='small'
                    fullWidth
                    value={value || ''}
                    onChange={(e) => handleTraitChange(trait, e.target.value)}
                  />
                </div>
              );
            case 'select':
              return (
                <div
                  key={name}
                  className='mb-4'
                >
                  <label className='block capitalize mb-1'>{label}</label>
                  <FormControl
                    fullWidth
                    size='small'
                  >
                    <Select
                      value={value || ''}
                      onChange={(e) => handleTraitChange(trait, e.target.value)}
                    >
                      {trait.getOptions().map((option: any) => (
                        <MenuItem
                          key={option.id}
                          value={option.value}
                        >
                          {option.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>
              );
            case 'checkbox':
              return (
                <div
                  key={name}
                  className='mb-4'
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={!!value}
                        onChange={(e) =>
                          handleTraitChange(trait, e.target.checked)
                        }
                      />
                    }
                    label={label}
                  />
                </div>
              );
            default:
              return (
                <div
                  key={name}
                  className='mb-4'
                >
                  <label className='block capitalize mb-1'>{label}</label>
                  <TextField
                    size='small'
                    fullWidth
                    value={value || ''}
                    onChange={(e) => handleTraitChange(trait, e.target.value)}
                  />
                </div>
              );
          }
        })
      ) : (
        <p className='text-gray-400'>No properties available</p>
      )}
    </div>
  );
}

// import * as React from 'react';
// import { Trait } from 'grapesjs';
// import TextField from '@mui/material/TextField';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import { cx } from './common';

// interface CustomTraitManagerProps {
//   traits: Trait[];
// }

// export default function CustomTraitManager({
//   traits
// }: CustomTraitManagerProps) {
//   const handleTraitChange = (trait: Trait, value: string | boolean) => {
//     trait.setValue(value);
//   };

//   return (
//     <div className={cx('gjs-custom-style-manager text-left mt-3 p-1')}>
//       <h3 className='text-lg font-bold mb-2'>Elements</h3>
//       {traits.length > 0 ? (
//         traits.map((trait) => {
//           const type = trait.getType();
//           const name = trait.getName();
//           const label = trait.getLabel();
//           const value = trait.getValue();

//           switch (type) {
//             case 'text':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <TextField
//                     size='small'
//                     fullWidth
//                     value={value || ''}
//                     onChange={(e) => handleTraitChange(trait, e.target.value)}
//                   />
//                 </div>
//               );
//             case 'select':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <label className='block capitalize mb-1'>{label}</label>
//                   <FormControl
//                     fullWidth
//                     size='small'
//                   >
//                     <Select
//                       value={value || ''}
//                       onChange={(e) => handleTraitChange(trait, e.target.value)}
//                     >
//                       {trait.getOptions().map((option: any) => (
//                         <MenuItem
//                           key={option.id}
//                           value={option.value}
//                         >
//                           {option.name}
//                         </MenuItem>
//                       ))}
//                     </Select>
//                   </FormControl>
//                 </div>
//               );
//             case 'checkbox':
//               return (
//                 <div
//                   key={name}
//                   className='mb-4'
//                 >
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={!!value}
//                         onChange={(e) =>
//                           handleTraitChange(trait, e.target.checked)
//                         }
//                       />
//                     }
//                     label={label}
//                   />
//                 </div>
//               );
//             default:
//               return null;
//           }
//         })
//       ) : (
//         <p className='text-gray-400'>No properties available</p>
//       )}
//     </div>
//   );
// }
