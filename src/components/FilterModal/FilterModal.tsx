import { Box, Modal } from "@mui/material";

import { data } from "./constants";
import { Props } from "./interfaces";

import { style } from "./style";
import { StyledBackdrop } from "@/public/style";

export const FilterModal = ({
  open,
  filter,
  setOpen,
  setFilter,
}: Props): JSX.Element => {
  const handleClose = () => setOpen(false);

  const handleItemClick = (item: string, event: React.ChangeEvent<unknown>) => {
    setFilter(item);
    handleClose();
  };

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
              onClick={(event) => {
                handleItemClick(item, event);
              }}
              sx={filter === item ? style.activeItem : style.item}
            >
              {item}
            </Box>
          ))
        }
      </Box>
    </Modal>
  )
}