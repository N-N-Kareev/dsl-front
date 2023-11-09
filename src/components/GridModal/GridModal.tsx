import { Box, Button, IconButton, Modal, Typography } from "@mui/material";

import { Props } from "./interfaces";

import { CrossIcon } from "@/public/icons/Cross.icon";

import { style } from "./style";
import { StyledBackdrop } from "@/public/style";

export const GridModal = ({
  x,
  y,
  openGridModal,
  handleGridModal,
}: Props): JSX.Element => {
  return (
    <Modal
      open={openGridModal}
      onClose={handleGridModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box sx={style.modal}>
        <Box sx={style.headerModal}>
          <Typography sx={style.title}>
            Grid
          </Typography>
          <IconButton
            sx={style.iconButton}
            disableTouchRipple={true}
            onClick={handleGridModal}
          >
            <CrossIcon />
          </IconButton>
        </Box>
        <Box sx={style.wrapperData}>
          <Box sx={style.containerData}>
            <Typography sx={style.title}>
              x
            </Typography>
            <Typography sx={style.title}>
              -
            </Typography>
            <Box sx={style.number}>
              {x}
            </Box>
          </Box>
          <Box sx={style.containerData}>
            <Typography sx={style.title}>
              y
            </Typography>
            <Typography sx={style.title}>
              -
            </Typography>
            <Box sx={style.number}>
              {y}
            </Box>
          </Box>
        </Box>
        <Box sx={style.grid} />
        <Box sx={style.buttonsWrapper}>
          <Button
            onClick={handleGridModal}
            disableTouchRipple={true}
            sx={style.backButton}
          >
            Back
          </Button>
          <Button
            onClick={handleGridModal}
            disableTouchRipple={true}
            sx={style.saveButton}
          >
            Save
          </Button>
        </Box>
      </Box>
    </Modal>
  );
} 