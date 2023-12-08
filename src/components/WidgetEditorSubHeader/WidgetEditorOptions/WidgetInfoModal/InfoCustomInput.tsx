import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Box } from '@mui/system';

interface InfoCustomInputProps {
  label: string;
  description: string;
  id: number;
}
export const InfoCustomInput = ({
  label,
  description,
  id
}: InfoCustomInputProps) => {
  console.log(id);
  return (
    <Box sx={{ mb: '14px', width: '432px' }}>
      <TypographyMontserrat500 fontSize={'14px'}>
        {label}
      </TypographyMontserrat500>
      <TextFieldConfCustom
        sx={{ mt: '6px' }}
        variant='outlined'
        multiline={id === 1 ? true : false}
        inputProps={{
          style: { minHeight: '34px', padding: id === 1 ? 0 : '0 14px' }
        }}
        value={description}
        size='small'
      />
    </Box>
  );
};
