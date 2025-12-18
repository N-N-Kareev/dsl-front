import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Stack } from "@mui/system";
import { ErrorTypography } from "./ErrorTypography";

interface CustomInputProps {
  title: string;
  value: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  error: boolean;
  placeholder: string;
  disabled?: boolean;
}

export const CustomInput = (props: CustomInputProps) => {
  const {
    title,
    value,
    handleChange,
    onBlur,
    onKeyDown,
    error,
    placeholder,
    disabled,
  } = props;
  return (
    <Stack
      flexDirection={"column"}
      sx={{
        width: "100%",
        borderRadius: "6px",
        gap: "6px",
        position: "relative",
      }}
    >
      {title && (
        <TypographyMontserrat500 fontSize={"14px"}>
          {title}
        </TypographyMontserrat500>
      )}
      <TextFieldConfCustom
        placeholder={placeholder}
        InputLabelProps={{ shrink: false, style: { height: "34px" } }}
        variant="outlined"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        disabled={disabled}
        inputProps={{ style: { height: "34px", padding: "0 14px" } }}
        sx={
          error
            ? {
                "& fieldset": {
                  borderColor: "#BB382F !important",
                },
                "&:hover fieldset": {
                  borderColor: "#BB382F !important",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#BB382F !important",
                },
              }
            : null
        }
      />
      {error && <ErrorTypography>Data entered incorrectly</ErrorTypography>}
    </Stack>
  );
};
