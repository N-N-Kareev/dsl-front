import { Box, Modal } from "@mui/material";
import { Props } from "./interface";
import { StyledBackdrop } from "@/public/style";

export const SearchModal = ({ search, setSearch }: Props): JSX.Element => {
	const handleSearchClose = () => setSearch(false);
	return (
		<Modal
			open={search}
			onClose={handleSearchClose}
			BackdropComponent={StyledBackdrop}
		>
			<Box
				sx={{
					width: "900px",
					height: "564px",
					borderRadius: "20px",
					border: "1px solid rgba(255, 255, 255, 0.15)",
					background: "linear-gradient(72deg, #0A0F18 0%, #373B44 100%)",
					position: "fixed",
					top: "71px",
					left: "160px",
				}}
			></Box>
		</Modal>
	);
};
