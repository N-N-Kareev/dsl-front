import { TypographyMontserrat500 } from "@/src/styles/muiEditorStyles";
import {
  BlueLink,
  TableCellStyled,
  TableRowStyled,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";

interface MyProfileLogsListProps {
  name: string;
  date: string;
  action: string;
  blueAction?: string;
}
export const MyProfileLogsList = (props: MyProfileLogsListProps) => {
  const { name, date, action, blueAction } = props;

  return (
    <TableRowStyled sx={{ width: "100%" }}>
      <TableCellStyled sx={{ height: "64px", pl: "34px", width: "33%" }}>
        <BlueLink sx={{ "&:hover": { cursor: "pointer" } }}>
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "#4170FF" }}>
            {name}
          </TypographyMontserrat500>
        </BlueLink>
      </TableCellStyled>
      <TableCellStyled sx={{ height: "64px", width: "33%" }} align="center">
        {date}
      </TableCellStyled>
      <TableCellStyled
        sx={{
          height: "64px",

          // width: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        align="center"
      >
        {action}
        &nbsp;
        <BlueLink sx={{ "&:hover": { cursor: "pointer" } }}>
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "#4170FF" }}>
            {blueAction}
          </TypographyMontserrat500>
        </BlueLink>
      </TableCellStyled>
    </TableRowStyled>
  );
};
