import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import {
<<<<<<< HEAD
  OptionsMenuItem,
  TypographyMontserrat500,
} from '@/src/styles/muiEditorStyles';
import { Button, Menu, Modal } from '@mui/material';
import { Box } from '@mui/system';
import { useEffect, useState } from 'react';
import DisplaysOption from './DisplaysOption/DisplaysOption';
import WidgetConfigurationModal from './WidgetConfigurationModal/WidgetConfigurationModal';
import { WidgetInfoModal } from '@/src/components/WidgetEditorSubHeader/WidgetEditorOptions/WidgetInfoModal/WidgetInfoModel';
=======
	OptionsMenuItem,
	TypographyMontserrat500,
} from "@/src/styles/muiEditorStyles";
import { Button, Menu, Modal } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import DisplaysOption from "./DisplaysOption/DisplaysOption";
import WidgetConfigurationModal from "./WidgetConfigurationModal/WidgetConfigurationModal";
import { WidgetInfoModal } from "@/src/components/WidgetEditorSubHeader/WidgetEditorOptions/WidgetInfoModal/WidgetInfoModel";
>>>>>>> 62db384b82aa65af64626f2ec9841ce24e34c80d

const WidgetEditorOptions = ({
	marginRight,
	displaysOption,
	setDisplaysOption,
}: {
	marginRight: string;
	displaysOption: boolean;
	setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);
	const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const [openedOption, setOpenedOption] = useState<string | null>(null);

	const handleOptionClose = () => {
		// console.log('chick');
		setOpenedOption(null);
	};

<<<<<<< HEAD
  return (
    <Box sx={{ marginRight: `${marginRight}` }}>
      {openedOption === 'Configuration' ? (
        <WidgetConfigurationModal
          openModal={true}
          handleCloseModal={handleOptionClose}
        />
      ) : null}
      {openedOption === 'Info' && (
        <WidgetInfoModal
          openModal={true}
          handleCloseModal={handleOptionClose}
        />
      )}
      <Button
        id="widgetEditorOptions-btn"
        onClick={handleClick}
        aria-controls={open ? 'widgetEditorOptions-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        disableTouchRipple={true}
        sx={{
          backgroundColor: 'rgba(16, 22, 28)',
          height: '44px',
          width: '202px',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          borderRadius: '6px',
          '&:hover': {
            backgroundColor: 'rgba(16, 22, 28)',
          },
          '&:active': {
            backgroundColor: 'rgba(16, 22, 28)',
          },
        }}
      >
        <TypographyMontserrat500
          sx={{ textTransform: 'capitalize', fontSize: '14px' }}
        >
          Info
        </TypographyMontserrat500>
        <OptionsOpenIcon />
      </Button>
      <Menu
        id="widgetEditorOptions-menu"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
        open={open}
        onClose={handleClose}
        MenuListProps={{ 'aria-labelledby': 'scriptEditorOptions-btn' }}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: 'rgba(16, 22, 28)',
            width: '190px',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '6px 6px',
          },
          fontStyle: '',
        }}
        elevation={0}
      >
        <OptionsMenuItem
          onClick={() => {
            setOpenedOption('Info');
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Info
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem
          onClick={() => {
            setOpenedOption('Configuration');
          }}
        >
          <Box
            sx={{
              justifyContent: 'start',
              width: '100%',
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
              Configuration
            </TypographyMontserrat500>
          </Box>
        </OptionsMenuItem>
        <OptionsMenuItem>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Versions
          </TypographyMontserrat500>
        </OptionsMenuItem>
        <OptionsMenuItem>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Displays
          </TypographyMontserrat500>
          <DisplaysOption
            displaysOption={displaysOption}
            setDisplaysOption={setDisplaysOption}
          />
        </OptionsMenuItem>
        <OptionsMenuItem>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Remove
          </TypographyMontserrat500>
        </OptionsMenuItem>
      </Menu>
    </Box>
  );
=======
	return (
		<Box sx={{ marginRight: `${marginRight}` }}>
			{openedOption === "Configuration" ? (
				<WidgetConfigurationModal
					openModal={true}
					handleCloseModal={handleOptionClose}
				/>
			) : null}
			{openedOption === "Info" && (
				<WidgetInfoModal
					openModal={true}
					handleCloseModal={handleOptionClose}
				/>
			)}
			<Button
				id="widgetEditorOptions-btn"
				onClick={handleClick}
				aria-controls={open ? "widgetEditorOptions-menu" : undefined}
				aria-haspopup="true"
				aria-expanded={open ? "true" : undefined}
				disableTouchRipple={true}
				sx={{
					backgroundColor: "rgba(16, 22, 28)",
					height: "44px",
					width: "202px",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "0 16px",
					borderRadius: "6px",
					"&:hover": {
						backgroundColor: "rgba(16, 22, 28)",
					},
					"&:active": {
						backgroundColor: "rgba(16, 22, 28)",
					},
				}}
			>
				<TypographyMontserrat500
					sx={{ textTransform: "capitalize", fontSize: "14px" }}
				>
					Info
				</TypographyMontserrat500>
				<OptionsOpenIcon />
			</Button>
			<Menu
				id="widgetEditorOptions-menu"
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: "bottom",
					horizontal: "center",
				}}
				transformOrigin={{
					vertical: "top",
					horizontal: "center",
				}}
				open={open}
				onClose={handleClose}
				MenuListProps={{ "aria-labelledby": "scriptEditorOptions-btn" }}
				sx={{
					"& .MuiPaper-root": {
						backgroundColor: "rgba(16, 22, 28)",
						width: "190px",
						borderRadius: "10px",
						border: "1px solid rgba(255, 255, 255, 0.15)",
						padding: "6px 6px",
					},
					fontStyle: "",
				}}
				elevation={0}
			>
				<OptionsMenuItem
					onClick={() => {
						setOpenedOption("Info");
					}}
				>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Info
					</TypographyMontserrat500>
				</OptionsMenuItem>
				<OptionsMenuItem
					onClick={() => {
						setOpenedOption("Configuration");
					}}
				>
					<Box
						sx={{
							justifyContent: "start",
							width: "100%",
						}}
					>
						<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
							Configuration
						</TypographyMontserrat500>
					</Box>
				</OptionsMenuItem>
				<OptionsMenuItem>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Versions
					</TypographyMontserrat500>
				</OptionsMenuItem>
				<OptionsMenuItem>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Displays
					</TypographyMontserrat500>
					<DisplaysOption
						displaysOption={displaysOption}
						setDisplaysOption={setDisplaysOption}
					/>
				</OptionsMenuItem>
				<OptionsMenuItem>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Remove
					</TypographyMontserrat500>
				</OptionsMenuItem>
			</Menu>
		</Box>
	);
>>>>>>> 62db384b82aa65af64626f2ec9841ce24e34c80d
};

export default WidgetEditorOptions;
