import {
	Box,
	IconButton,
	Link,
	Pagination,
	Table,
	TableCell,
	TableRow,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const WrapperBox = styled(Box)(({}) => ({
	display: "flex",
	width: "100vw",
}));

const ContentWrapper = styled(Box)(({}) => ({
	width: "100vw",
	display: "flex",
	flexDirection: "column",
}));

const TableWrapperBox = styled(Box)(({}) => ({
	padding: "0 40px 24px 40px",
}));

const TableRowStyled = styled(TableRow)(({}) => ({
	backgroundColor: "rgba(16, 22, 28, 0.5)",
	borderRadius: "6px",
	"&:last-child": {
		td: {
			borderBottom: "none",
		},
	},
}));

//верхняя левая ячейка в заголовке таблицы
const TableCellLeft = styled(TableCell)(({}) => ({
	borderRadius: "6px 0 0 0",
	borderColor: "transparent",
	paddingLeft: "37px",
	fontFamily: "Montserrat",
	fontSize: "16px",
	fontWeight: 500,
	color: "#FFF",
}));

//верхняя правая ячейка в заголовке таблицы
const TableCellRight = styled(TableCell)(({}) => ({
	borderRadius: "0 6px 0 0",
	borderColor: "transparent",
	paddingLeft: "37px",
	fontFamily: "Montserrat",
	fontSize: "16px",
	fontWeight: 500,
	color: "#FFF",
}));

const TableCellStyled = styled(TableCell)(({}) => ({
	borderColor: "transparent",
	padding: "14px",
	fontFamily: "Montserrat",
	fontSize: "16px",
	fontWeight: 500,
	color: "#FFF",
}));

//согласен, название хуйня, просто не знал как назвать)
const GridBox = styled(Box)(({}) => ({
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	gap: "5px",
}));

const NumberBox = styled(Box)(({}) => ({
	width: "24px",
	height: "22px",
	borderRadius: "3px",
	border: "2px solid #3D3AB8",
	textAlign: "center",
	paddingTop: "2px",
}));

const IconButtonWithoutBackground = styled(IconButton)(({}) => ({
	width: "24px",
	height: "24px",
	padding: "0",
}));

const CenterBox = styled(Box)(({}) => ({
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
}));

const PaginationStyled = styled(Pagination)(({}) => ({
	"& .MuiPagination-text": {
		fontFamily: "Montserrat",
		fontSize: "16px",
		fontWeight: "500",
		color: "#FFF",
	},
	borderColor: "#FFF",
}));

const SmallIconButton = styled(IconButton)(({}) => ({
	width: "24px",
	height: "24px",
	borderRadius: "4px",
	backgroundColor: "#4170FF",
	"&:hover": {
		backgroundColor: "#547FFF",
	},
	"&:active": {
		backgroundColor: "#4170FF",
	},
	padding: 0,
}));

const BlueLink = styled(Link)(({}) => ({
	fontFamily: "Montserrat",
	fontSize: "16px",
	fontWeight: "500",
	color: "#4170FF",
	paddingLeft: "23px",
	textDecoration: "none",
}));

const TableStyled = styled(Table)(({}) => ({
	borderCollapse: "separate",
	borderSpacing: "0 4px",
}));

export {
	WrapperBox,
	ContentWrapper,
	TableWrapperBox,
	TableRowStyled,
	TableCellLeft,
	TableCellRight,
	TableCellStyled,
	GridBox,
	NumberBox,
	IconButtonWithoutBackground,
	CenterBox,
	PaginationStyled,
	SmallIconButton,
	BlueLink,
	TableStyled,
};
