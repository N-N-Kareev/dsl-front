import React, { useRef, useState } from "react";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import classNames from "classnames";
import { ShevronDownIcon } from "@/assets/icons";
import { useBoolean } from "usehooks-ts";
import WidgetTabTable from "@/src/components/Dashboards/WidgetTable/WidgetTabTable";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { Box, Stack } from "@mui/system";
import { CrossIcon } from "@/public/icons/Cross.icon";
import WidgetFilterTabTable from "./WidgetFilterTabTable";
import { Popover } from "@mui/material";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";

const WidgetTable = ({
  openMenu,
  setOpenMenu,
}: {
  openMenu: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    value: isOpenXAxis,
    setValue: setXAxis,
    toggle: toggleXAxis,
  } = useBoolean(false);
  const {
    value: isOpenYAxis,
    setValue: setYAxis,
    toggle: toggleYAxis,
  } = useBoolean(false);
  const {
    value: isOpenY2Axis,
    setValue: setY2Axis,
    toggle: toggleY2Axis,
  } = useBoolean(false);
  const { value: isOpenStylizationX, toggle: toggleStylizationX } =
    useBoolean(false);
  const { value: isOpenFilterX, toggle: toggleFilterX } = useBoolean(false);
  const { value: isOpenStylizationY, toggle: toggleStylizationY } =
    useBoolean(false);
  const { value: isOpenFilterY, toggle: toggleFilterY } = useBoolean(false);
  const { value: isOpenStylizationY2, toggle: toggleStylizationY2 } =
    useBoolean(false);
  const { value: isOpenFilterY2, toggle: toggleFilterY2 } = useBoolean(false);

  const onToggleYAxis = () => {
    setXAxis(false);
    setY2Axis(false);
    toggleYAxis();
    setOpenMenu(!openMenu);
  };

  const onToggleY2Axis = () => {
    setYAxis(false);
    setXAxis(false);
    toggleY2Axis();
    setOpenMenu(!openMenu);
  };

  const onToggleXAxis = () => {
    setYAxis(false);
    setY2Axis(false);
    toggleXAxis();
    setOpenMenu(!openMenu);
  };

  const onToggleStylizationX = () => {
    toggleStylizationX();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const onToggleFilterX = () => {
    toggleFilterX();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const onToggleStylizationY = () => {
    toggleStylizationY();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const onToggleFilterY = () => {
    toggleFilterY();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const onToggleStylizationY2 = () => {
    toggleStylizationY2();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const onToggleFilterY2 = () => {
    toggleFilterY2();
    if (openMenu === false) {
      setOpenMenu(!openMenu);
    }
  };

  const modalButtons = [
    "View Values",
    "Add Component",
    "Remove Values",
    "Remove Component",
  ];
  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <div className="flex flex-col gap-y-[4px] max-w-xl w-full">
      <Stack direction="row" justifyContent="center">
        <Stack
          sx={{
            padding: "5px 18px",
            border: "1px solid rgba(250, 29, 69, 1)",
            borderRadius: "6px",
          }}
        >
          <TypographyMontserrat500
            fontSize="16px"
            sx={{
              color: "rgba(250, 29, 69, 1)",
            }}
          >
            Link required component
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      <div>
        <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <TypographyMontserrat600
              sx={{
                fontSize: "16px",
              }}
            >
              X axis
              <span style={{ color: "red" }}>*</span>
            </TypographyMontserrat600>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "5px 11px",
                height: "30px",
                borderRadius: "6px",
                background: "rgba(65, 112, 255, 1)",
              }}
            >
              <TypographyMontserrat500
                sx={{
                  fontSize: "16px",
                }}
              >
                column_name
              </TypographyMontserrat500>
            </Box>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "13px",
            }}
          >
            <LightBlueIconButton
              sx={{ width: "30px", height: "30px" }}
              onClick={(event) => {
                setAnchorEl(event.currentTarget);
                setOpenModal(true);
              }}
            >
              <TypographyMontserrat500
                sx={{ color: "white", fontSize: "16px" }}
              >
                ...
              </TypographyMontserrat500>
            </LightBlueIconButton>
            <button
              onClick={onToggleXAxis}
              className={classNames({ "-rotate-90": !isOpenXAxis })}
            >
              <ShevronDownIcon width={24} height={24} />
            </button>
          </Box>
        </div>
        {isOpenXAxis && (
          <>
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Stylization
              </TypographyMontserrat600>
              <button
                onClick={onToggleStylizationX}
                className={classNames({ "-rotate-90": !isOpenStylizationX })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenStylizationX ? <WidgetTabTable /> : null}
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Filter
              </TypographyMontserrat600>
              <button
                onClick={onToggleFilterX}
                className={classNames({ "-rotate-90": !isOpenFilterX })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenFilterX && <WidgetFilterTabTable />}
          </>
        )}
      </div>
      <Stack direction="row" justifyContent="center">
        <Stack
          sx={{
            padding: "5px 18px",
            border: "1px solid rgba(250, 29, 69, 1)",
            borderRadius: "6px",
          }}
        >
          <TypographyMontserrat500
            fontSize="16px"
            sx={{
              color: "rgba(250, 29, 69, 1)",
            }}
          >
            Link required component
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      <div>
        <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <TypographyMontserrat600
              sx={{
                fontSize: "16px",
              }}
            >
              Y axis
              <span style={{ color: "red" }}>*</span>
            </TypographyMontserrat600>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "5px 11px",
                height: "30px",
                borderRadius: "6px",
                background: "rgba(65, 112, 255, 1)",
              }}
            >
              <TypographyMontserrat500
                sx={{
                  fontSize: "16px",
                }}
              >
                column_name
              </TypographyMontserrat500>
            </Box>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "13px",
            }}
          >
            <LightBlueIconButton
              sx={{ width: "30px", height: "30px" }}
              onClick={(event) => {
                setAnchorEl(event.currentTarget);
                setOpenModal(true);
              }}
            >
              <TypographyMontserrat500
                sx={{ color: "white", fontSize: "16px" }}
              >
                ...
              </TypographyMontserrat500>
            </LightBlueIconButton>
            <button
              onClick={onToggleYAxis}
              className={classNames({ "-rotate-90": !isOpenYAxis })}
            >
              <ShevronDownIcon width={24} height={24} />
            </button>
          </Box>
        </div>
        {isOpenYAxis && (
          <>
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Stylization
              </TypographyMontserrat600>
              <button
                onClick={onToggleStylizationY}
                className={classNames({ "-rotate-90": !isOpenStylizationY })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenStylizationY ? <WidgetTabTable /> : null}
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Filter
              </TypographyMontserrat600>
              <button
                onClick={onToggleFilterY}
                className={classNames({ "-rotate-90": !isOpenFilterY })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenFilterY && <WidgetFilterTabTable />}
          </>
        )}
      </div>
      <div>
        <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <TypographyMontserrat600
              sx={{
                fontSize: "16px",
              }}
            >
              Y axis
            </TypographyMontserrat600>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "5px 11px",
                height: "30px",
                borderRadius: "6px",
                background: "rgba(65, 112, 255, 1)",
              }}
            >
              <TypographyMontserrat500
                sx={{
                  fontSize: "16px",
                }}
              >
                column_name
              </TypographyMontserrat500>
            </Box>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "13px",
            }}
          >
            <LightBlueIconButton
              sx={{ width: "30px", height: "30px" }}
              onClick={(event) => {
                setAnchorEl(event.currentTarget);
                setOpenModal(true);
              }}
            >
              <TypographyMontserrat500
                sx={{ color: "white", fontSize: "16px" }}
              >
                ...
              </TypographyMontserrat500>
            </LightBlueIconButton>
            <button
              onClick={onToggleY2Axis}
              className={classNames({ "-rotate-90": !isOpenY2Axis })}
            >
              <ShevronDownIcon width={24} height={24} />
            </button>
          </Box>
        </div>
        {/* {isOpenY2Axis ? <WidgetTabTable /> : null} */}
        {isOpenY2Axis && (
          <>
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Stylization
              </TypographyMontserrat600>
              <button
                onClick={onToggleStylizationY2}
                className={classNames({ "-rotate-90": !isOpenStylizationY2 })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenStylizationY2 ? <WidgetTabTable /> : null}
            <div className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
              <TypographyMontserrat600
                sx={{
                  fontSize: "16px",
                }}
              >
                Filter
              </TypographyMontserrat600>
              <button
                onClick={onToggleFilterY2}
                className={classNames({ "-rotate-90": !isOpenFilterY2 })}
              >
                <ShevronDownIcon width={24} height={24} />
              </button>
            </div>
            {isOpenFilterY2 && <WidgetFilterTabTable />}
          </>
        )}
      </div>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            padding: "11px 10px 13px 18px",
            background: "rgba(250, 0, 14, 1)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: "16px",
              }}
            >
              Input1
            </TypographyMontserrat500>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "5px 11px",
                borderRadius: "6px",
                background: "rgba(65, 112, 255, 1)",
              }}
            >
              <TypographyMontserrat500
                sx={{
                  fontSize: "16px",
                }}
              >
                column_name
              </TypographyMontserrat500>
            </Box>
            <IconButtonWithoutBackground>
              <CrossIcon />
            </IconButtonWithoutBackground>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            padding: "11px 10px 13px 18px",
            background: "rgba(250, 0, 14, 1)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <TypographyMontserrat500
              sx={{
                fontSize: "16px",
              }}
            >
              Input1
            </TypographyMontserrat500>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "5px 11px",
                borderRadius: "6px",
                background: "rgba(65, 112, 255, 1)",
              }}
            >
              <TypographyMontserrat500
                sx={{
                  fontSize: "16px",
                }}
              >
                column_name
              </TypographyMontserrat500>
            </Box>
            <IconButtonWithoutBackground>
              <CrossIcon />
            </IconButtonWithoutBackground>
          </Box>
        </Box>
      </Box>
      <Popover
        open={openModal}
        anchorEl={anchorEl}
        onClose={(e) => setOpenModal(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          marginTop: "25px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "286px",
            padding: "12px 6px",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {modalButtons.map((item, index) => (
            <ModalItemWorking
              selected={false}
              key={index}
              onClick={(e) => {}}
              sx={{
                cursor: "pointer",
                p: "10px 0px 10px 24px",
                textTransform: "capitalize",
              }}
            >
              <TypographyMontserrat500
                noWrap
                sx={{ fontSize: "14px", lineHeight: 1 }}
              >
                {item}
              </TypographyMontserrat500>
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </div>
  );
};

export default WidgetTable;
