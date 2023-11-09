import { Box, Modal } from "@mui/material";

import { data } from "./constants";
import { Props } from "./interfaces";

import { style } from "./style";
import { StyledBackdrop } from "@/public/style";

export const ProfileModal = ({
  open,
  setOpen
}: Props): JSX.Element => {
  const handleClose = () => setOpen(false);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      sx={style.modal}
      BackdropComponent={StyledBackdrop}
    >
      <Box sx={style.wrapper}>
        {
          data.map((item, index) => (
            <Box
              key={index}
              sx={index === 0 ? style.activeItem : style.item}
            >
              {item}
            </Box>
          ))
        }
      </Box>
    </Modal>
  )
}