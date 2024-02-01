import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';

interface CustomInputProps {
  title: string;
  value: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error: boolean;
}

export const CustomInput = (props: CustomInputProps) => {
  const { title, value, handleChange, error } = props;
  return (
    <Stack
      flexDirection={'column'}
      sx={{
        width: '100%',
        borderRadius: '6px',
        gap: '6px',
        position: 'relative'
      }}
    >
      <TypographyMontserrat500 fontSize={'14px'}>
        {title}
      </TypographyMontserrat500>
      <TextFieldConfCustom
        placeholder='Enter name'
        InputLabelProps={{ shrink: false, style: { height: '34px' } }}
        variant='outlined'
        value={value}
        onChange={handleChange}
        inputProps={{ style: { height: '34px', padding: '0 14px' } }}
        sx={
          error
            ? {
                '& fieldset': {
                  borderColor: '#BB382F !important'
                },
                '&:hover fieldset': {
                  borderColor: '#BB382F !important'
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#BB382F !important'
                }
              }
            : null
        }
      />
      {error && (
        <TypographyMontserrat600
          sx={{
            fontSize: '12px',
            color: '#BA584F',
            position: 'absolute',
            bottom: '-23px',
            left: 0
          }}
        >
          Data entered incorrectly
        </TypographyMontserrat600>
      )}
    </Stack>
  );
};
