import { Pen } from "@/public/icons/Pen.icon";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiEditorStyles";
import { TableWrapperBox } from "@/src/styles/muiStyledGlobal";
import { Avatar, Divider, IconButton } from "@mui/material";
import { Box } from "@mui/system";

export const MyProfileCard = () => {
  return (
    <TableWrapperBox>
      <Box
        sx={{
          background: "rgba(16, 22, 28, 0.50)",
          padding: "40px 40px 40px 91px",
          display: "flex",
          alignItems: "center",
          gap: "83px",
        }}
      >
        <Avatar
          alt="Remy Sharp"
          src="/static/images/avatar/1.jpg"
          sx={{ width: 180, height: 180 }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            width: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "235px",
                justifyContent: "space-between",
              }}
            >
              <TypographyMontserrat600 sx={{ fontSize: "20px" }}>
                Ivan Petrov
              </TypographyMontserrat600>
              <Divider
                sx={{ width: "32px", background: "rgba(255, 255, 255, 0.15)" }}
              />

              <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                Next
              </TypographyMontserrat500>
            </Box>
            <IconButton disableTouchRipple>
              <Pen />
            </IconButton>
          </Box>

          <Divider sx={{ background: "rgba(255, 255, 255, 0.15)" }} />
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Post: Administrator
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Number phone: +7 (000) 000-00-00
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            E-mail: example@mail.com
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
            Role: Administrator
          </TypographyMontserrat500>
        </Box>
      </Box>
    </TableWrapperBox>
  );
};
