import { TileWidgets } from "@/src/components/TileWidgets/TileWidgets";
import { Box } from "@mui/material";

export default function Test(): JSX.Element {
	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				width: "100vw",
				// height: "100%",
				// padding: "0 40px",
				paddingTop: "204px",
				// paddingBottom: "60px",
			}}
		>
			<TileWidgets />
		</Box>
	);
}
