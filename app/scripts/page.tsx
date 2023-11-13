"use client";

import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";
import { useEffect, useState } from "react";
import { SideBar } from "@/src/components/SideBar/SideBar";
import {
	CenterBox,
	ContentWrapper,
	PaginationStyled,
	WrapperBox,
	theme,
} from "@/src/styles/muiStyledGlobal";
import { Header } from "@/src/components/Header/Header";
import { Box } from "@mui/system";
import { Text } from "./style";
import { ScriptsTable } from "@/src/components/ScriptsTable/ScriptsTable";
import { Data } from "./interfaces";
import { ThemeProvider } from "@mui/material";
import { data } from "@/src/components/ScriptsTable/constants";

export default function Scripts(): JSX.Element {
	const [page, setPage] = useState(1);
	const [dataPage, setDataPage] = useState<Data[] | null>(null);
	const [filter, setFilter] = useState<string>("Deals");
	const [filteredData, setFilteredData] = useState<Data[] | []>([]);

	useEffect(() => {
		setFilteredData(data);
	}, [filter]);

	useEffect(() => {
		const startIndex = (page - 1) * 9;
		const endIndex = startIndex + 9;
		setDataPage(filteredData.slice(startIndex, endIndex));
	}, [filteredData, page]);

	const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
		setPage(value);
	};

	return (
		<WrapperBox>
			<SideBar />
			<ContentWrapper>
				<Header openSearch={true} />
				<PageSubHeader
					pageName="Scripts"
					filter={filter}
					setFilter={setFilter}
				/>
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						alignItems: "start",
						gap: "4px",
						marginLeft: "40px",
						marginTop: "-36px",
						marginBottom: "24px",
					}}
				>
					<Text>
						List of all scripts tasks. Each scripts task is dedicatet for single
						consumer.
					</Text>
					<Text>{`Updated at: ${"16:20:29"}`}</Text>
				</Box>
				<ScriptsTable dataPage={dataPage} />
				<CenterBox>
					<ThemeProvider theme={theme}>
						<PaginationStyled
							count={Math.ceil(filteredData.length / 9)}
							variant="outlined"
							shape="rounded"
							onChange={handleChange}
						/>
					</ThemeProvider>
				</CenterBox>
			</ContentWrapper>
		</WrapperBox>
	);
}
