import { TypographyMontserrat500 } from "@/src/styles/muiEditorStyles";
import {
  BlueLink,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox,
} from "@/src/styles/muiStyledGlobal";
import { Button, TableBody, TableContainer, TableHead } from "@mui/material";
import { Box } from "@mui/system";
import router from "next/router";
import { MyProfileLogsList } from "./Common/MyProfileLogsList";
import { fakeProfileData } from "./fakeData";
import { NotificationList } from "./Common/NotificationList";

export const MyProfileLogs = () => {
  return (
    <TableWrapperBox>
      <Box sx={{ mt: "12px" }}>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "20px" }}>
            Activities
          </TypographyMontserrat500>
          <BlueLink sx={{ "&:hover": { cursor: "pointer" } }}>
            <TypographyMontserrat500
              sx={{ fontSize: "14px", color: "#4170FF" }}
            >
              View all
            </TypographyMontserrat500>
          </BlueLink>
        </Box>
        <Box sx={{ mt: "24px" }}>
          <TableContainer>
            <TableStyled sx={{ tableLayout: "fixed" }}>
              <TableHead>
                <TableRowStyled sx={{ width: "100%" }}>
                  <TableCellStyled
                    sx={{
                      height: "44px",
                      pl: "34px",
                      width: "20%",
                      // display: "flex",
                      // flexDirection: "row",
                    }}
                  >
                    Name
                  </TableCellStyled>
                  <TableCellStyled
                    sx={{
                      height: "44px",
                    }}
                    align="center"
                  >
                    Date
                  </TableCellStyled>
                  <TableCellStyled
                    sx={{
                      height: "44px",
                    }}
                    align="center"
                  >
                    Action
                  </TableCellStyled>
                </TableRowStyled>
              </TableHead>
              <TableBody>
                {fakeProfileData.map((item, index) => (
                  <MyProfileLogsList
                    key={index}
                    name={item.name}
                    date={item.date}
                    action={item.action}
                    blueAction={item.blueAction}
                  />
                ))}
                {/* <MyProfileLogsList
                  name={"Name"}
                  date={"111"}
                  action={"adsasd"}
                  blueAction={"#123123123"}
                /> */}
              </TableBody>
            </TableStyled>
          </TableContainer>
        </Box>
      </Box>
    </TableWrapperBox>
  );
};
