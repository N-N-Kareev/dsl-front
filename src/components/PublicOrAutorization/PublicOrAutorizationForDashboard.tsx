import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Button, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Box } from "@mui/system";

interface Props {
  publicOrAutorizationProp: boolean;
  setPublicOrAutorizationProp: (value: boolean) => void;
}

const PublicOrAutorizationForDashboard: React.FC<Props> = ({
  publicOrAutorizationProp,
  setPublicOrAutorizationProp,
}) => {
  const [publicOrAutorization, setPublicOrAutorization] = useState<boolean>(
    publicOrAutorizationProp,
  );

  useEffect(() => {
    setPublicOrAutorization(publicOrAutorizationProp);
  }, [publicOrAutorizationProp]);

  const handleClick = (value: boolean) => {
    setPublicOrAutorization(value);
    setPublicOrAutorizationProp(value);
  };

  return (
    <Stack direction="column" gap="14px" alignItems="start">
      <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
        Dashboard Access
      </TypographyMontserrat500>

      <Stack direction="row" gap="100px" alignItems="start">
        <Stack direction="row" gap="14px">
          <Button
            sx={{
              width: "18px",
              height: "18px",
              minWidth: 0,
              padding: 0,
              backgroundColor: "transparent",
              borderRadius: "50%",
              border: `1px solid ${
                publicOrAutorization
                  ? "rgba(65, 112, 255, 1)"
                  : "rgba(114, 113, 112, 1)"
              }`,
            }}
            onClick={() => handleClick(true)}
            disabled={publicOrAutorization}
          >
            {publicOrAutorization && (
              <Box
                sx={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "rgba(65, 112, 255, 1)",
                }}
              />
            )}
          </Button>
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
            Public
          </TypographyMontserrat500>
        </Stack>
        <Stack direction="row" gap="14px">
          <Button
            sx={{
              width: "18px",
              height: "18px",
              minWidth: 0,
              padding: 0,
              backgroundColor: "transparent",
              borderRadius: "50%",
              border: `1px solid ${
                !publicOrAutorization
                  ? "rgba(65, 112, 255, 1)"
                  : "rgba(114, 113, 112, 1)"
              }`,
            }}
            onClick={() => handleClick(false)}
            disabled={!publicOrAutorization}
          >
            {!publicOrAutorization && (
              <Box
                sx={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "rgba(65, 112, 255, 1)",
                }}
              />
            )}
          </Button>
          <TypographyMontserrat500 sx={{ fontSize: "14px", color: "white" }}>
            Authorization
          </TypographyMontserrat500>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PublicOrAutorizationForDashboard;
