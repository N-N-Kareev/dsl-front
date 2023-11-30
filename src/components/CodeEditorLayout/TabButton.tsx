import { CloudIcon } from "@/public/icons/Cloud.icon";
import { DocumentRegularIcon } from "@/public/icons/DocumentRegular.icon";
import { HousesIcon } from "@/public/icons/Houses.icon";
import CssIcon from "@/public/icons/widgetEditor/Css.icon";
import HtmlIcon from "@/public/icons/widgetEditor/Html.icon";
import JavascriptIcon from "@/public/icons/widgetEditor/Javascript.icon";
import { TypographyMontserrat500 } from "@/src/styles/muiEditorStyles";
import { Button } from "@mui/material";

const TabButton = ({
	IconName,
	TabName,
	selected,
	setEditorMode,
}: {
	IconName?: string;
	TabName: string;
	selected: boolean;
	setEditorMode: React.Dispatch<React.SetStateAction<string>>;
}) => {
	return (
		<Button
			sx={{
				backgroundColor: selected ? "#547FFF" : "rgba(16, 22, 28, 1)",
				width: "150px",
				borderRadius: "6px 6px 0 0",
				gap: "4px",
			}}
			onClick={() => setEditorMode(TabName)}
		>
			{IconName === "html" && <HtmlIcon />}
			{IconName === "javascript" && <JavascriptIcon />}
			{IconName === "css" && <CssIcon />}
			{IconName === "cloud" && <CloudIcon />}
			{IconName === "houses" && <HousesIcon />}
			{IconName === "file" && <DocumentRegularIcon />}

			<TypographyMontserrat500
				fontSize={"14px"}
				textTransform={"none"}
				sx={{ color: TabName === "No errors" ? "#4170FF" : "#FFF" }}
			>
				{TabName}
			</TypographyMontserrat500>
		</Button>
	);
};

export default TabButton;
