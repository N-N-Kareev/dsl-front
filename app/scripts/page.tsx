import { Box } from "@mui/material";
import { style } from "./style";
import { SideBarDashboard } from "@/src/components/SideBarDashboard/SideBarDashboard";
import { HeaderDashboard } from "@/src/components/HeaderDashboard/HeaderDashboard";
import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";

export default function Scripts(): JSX.Element {
	return (
		<Box sx={style.wrapper}>
			<SideBarDashboard />
			<Box sx={style.contentWrapper}>
				<HeaderDashboard openSearch={true} />
				<PageSubHeader pageName="Scripts" />
			</Box>
		</Box>
	);
}
