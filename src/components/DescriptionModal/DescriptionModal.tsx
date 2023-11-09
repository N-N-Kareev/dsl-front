import { Box, IconButton, Modal, Typography } from "@mui/material";

import { Props } from "./interfaces";

import { CrossIcon } from "@/public/icons/Cross.icon";
import { PictureIcon } from "@/public/icons/Picture.icon";

import { style } from "./style";
import { StyledBackdrop } from "@/public/style";

export const DescriptionModal = ({
  openDescriptionModal,
  handleDescriptionModal
}: Props): JSX.Element => {
  return (
    <Modal
      open={openDescriptionModal}
      onClose={handleDescriptionModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box sx={style.modal}>
        <Box sx={style.headerModal}>
          <Typography sx={style.title}>
            Description
          </Typography>
          <IconButton
            sx={style.iconButton}
            disableTouchRipple={true}
            onClick={handleDescriptionModal}
          >
            <CrossIcon />
          </IconButton>
        </Box>
        <Box sx={style.image}>
          <PictureIcon />
        </Box>
        <Box sx={style.textWrapper}>
          <Typography sx={style.text}>
            Porem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra.
          </Typography>
        </Box>
      </Box>
    </Modal>
  );
} 