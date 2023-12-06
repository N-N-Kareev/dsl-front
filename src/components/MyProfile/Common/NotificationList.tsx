import { DotIcon } from "@/public/icons/DotIcon";
import { TypographyMontserrat500 } from "@/src/styles/muiEditorStyles";
import { BlueLink } from "@/src/styles/muiStyledGlobal";
import { Avatar } from "@mui/material";
import { Box } from "@mui/system";

export const NotificationList = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "80px",
        background: "rgba(16, 22, 28, 0.50)",
        pl: "24px;",
        pr: "60px",
        mt: "4px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <DotIcon />
        <Avatar sx={{ width: 50, height: 50, ml: "24px" }}></Avatar>
        <Box sx={{ display: "flex", flexDirection: "column", ml: "15px" }}>
          <BlueLink sx={{ "&:hover": { cursor: "pointer" } }}>
            <TypographyMontserrat500
              sx={{ fontSize: "16px", color: "#4170FF" }}
            >
              Anna Smith
            </TypographyMontserrat500>
          </BlueLink>

          <TypographyMontserrat500 sx={{ fontSize: "16px", color: "#D3D6E7" }}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi
            fugit iste
          </TypographyMontserrat500>
        </Box>
      </Box>
      <TypographyMontserrat500 sx={{ fontSize: "16px", color: "#D3D6E7" }}>
        14.10.2023 12:45
      </TypographyMontserrat500>
    </Box>
  );
};
